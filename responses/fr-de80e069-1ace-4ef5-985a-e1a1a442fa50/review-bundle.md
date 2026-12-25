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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at bbe91f609843cf56ecab9ebfa6c9a6d595a749e4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.0,
  "detail": "run by the remote factory executor at bbe91f609843cf56ecab9ebfa6c9a6d595a749e4"
 }
]
```

## lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c

- inputSha256: `28371d6f223b21cdf9c0a8bb5f27ddffb701974d0fa203e577a93b2449ae773f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e7710e3981b3572eca59ec52 (context), flemish-vlarem-ii-1995/p-4026e9f42b4fc21cec648144 (cited), flemish-vlarem-ii-1995/p-ea4f02aaa79d9a12b535ce6c (cited), flemish-vlarem-ii-1995/p-64c0d467e1dd4c0c24f6dcdb (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (context), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (cited), flemish-vlarem-ii-1995/p-3d162f367b04abe444413af8 (context), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-bb774e36514c37f40fcb221f (context), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-c8f37c4ff8928518442c92f3 (cited), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-f6588a4e5aded8638b697c12 (context), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-55e06e3adb101c18dde711cb (context), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-adf02303995314f3cfe5c9de (cited), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-bff798f73c8b1e262f9909a4 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-5967124b1d41b550b774c5f4 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-29bbad36c11baa6c20d044f3 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-2668b2eb6182126b0dd95070 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-04d9eb01013a3d10f32b8713 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d83190e145aa5bb85c4c22a0 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-8f871f57bf09321d7177a45b (context), flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette/p-7867cec44c7439a47994d69c (context), flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette/p-d6ce3226f9fa938ac4d45fbe (cited), flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette/p-2e63e1827be74abdd95594e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c","kind":"obligation","title":"VLAREM II art. 5.53.6.1/2.2 (drainage, subrubric 53.3, version from 6 October 2024): unless the environmental permit states otherwise, a drainage built from 1 July 2025, or whose underground construction is completely renewed from that date, is built so that the discharge of soil and groundwater can be controlled according to the use of the land and completely stopped, and no more and no longer is drained than necessary for the intended use; this applies only within areas designated by the Flemish minister on slope, permeability and groundwater supply, and not to drainage that rubric 53 leaves unclassified (at private dwellings, to comply with legal obligations for operating installations, or for operating public roads or public transport infrastructure)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4026e9f42b4fc21cec648144","versionStart":"2024-10-06","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"ART 5.53.6.1/2.2. (vanaf 2024-10-06)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:\n1° hellingsgraad;\n2° doorlatendheid;\n3° grondwateraanvoer."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3."},{"id":"e6","sourceId":"flemish-dewatering-areas-ministerial-decree-2025-05-19","passageId":"p-c8f37c4ff8928518442c92f3","quote":"de gebieden aan, vermeld in artikel 5.53.6.1/2.2, tweede lid, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne."},{"id":"e7","sourceId":"flemish-dewatering-areas-ministerial-decree-2025-05-19","passageId":"p-adf02303995314f3cfe5c9de","quote":"Inwerkingtreding : 13 juni 2025"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e9","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-29bbad36c11baa6c20d044f3","quote":"c) na het nieuw ingevoegde punt d wordt de volgende zinsnede ingevoegd:\n\"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer\";"},{"id":"e10","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025."},{"id":"e11","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-d83190e145aa5bb85c4c22a0","quote":"Door de invoering van de extra uitzondering, ongeacht de ligging in beschermingszone type III, worden drainages bij particuliere woningen niet gevat door een meldingsplicht. Ook voor drainages die wettelijk verplicht zijn wordt geen meldingsplicht ingevoerd. Constructievoorschriften e.d. vallen hier uiteraard niet onder. Ook voor drainage onder openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer is de uitzondering van toepassing."},{"id":"e12","sourceId":"flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette","passageId":"p-d6ce3226f9fa938ac4d45fbe","quote":"Enig artikel. De kaart in bijlage bij dit besluit duidt ter uitvoering van artikel 63 van het besluit van de Vlaamse\nRegering van 21 juni 2024"}],"actor":{"text":"Operator of a drainage classified under subrubric 53.3.","evidenceIds":["e1","e5"]},"action":{"text":"Builds the drainage so that the discharge of soil and groundwater can be controlled on the basis of the use of the land or site and completely stopped, and discharges no more and no longer than necessary for the intended use.","evidenceIds":["e3"]},"conditions":[{"text":"Only within areas the Flemish minister designates, on advice of the groundwater entity of the Flemish Environment Agency (VMM), on the criteria slope, permeability and groundwater supply. The ministerial decree of 19 May 2025 designates these areas on the map in its annex.","evidenceIds":["e4","e6","e12"]}],"exceptions":[{"text":"The environmental permit may provide otherwise.","evidenceIds":["e3"]},{"text":"Drainage that the introduction to rubric 53 leaves unclassified, wherever it lies (also in protection zone type III), is not an activity of subrubric 53.3, so this rule does not apply to it: drainage at private dwellings, drainage to comply with legal obligations for operating installations, and drainage for operating public roads (including tunnels) or public transport infrastructure. According to the explanatory report to the amending decree, building rules and the like ('constructievoorschriften e.d.') do not count as such a legal obligation.","evidenceIds":["e1","e8","e11"]}],"timing":[{"text":"Drainages built, or whose underground construction is completely renewed, from 1 July 2025.","evidenceIds":["e3"]},{"text":"Article version from 6 October 2024.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.53.6.1/2.1 to 5.53.6.1/2.3 only in their version from 6 October 2024 and art. 5.53.3.1 in its version from 26 November 2022, with the quoted wording. The amending decree of 21 June 2024 was read in its archived Codex Vlaanderen text, not in the Belgian Official Gazette.","Scope: subsection 5.53.6.1/2 applies to the activities of subrubric 53.3 of the classification list (art. 5.53.6.1/2.1): drainage to make or keep the use or exploitation of land possible, where the drained groundwater is discharged by gravity (VLAREM II annex 1, subrubric 53.3, archived version from 3 November 2026 to 25 September 2027). Drainage that the introduction to rubric 53 leaves unclassified falls outside it: at private dwellings, to comply with legal obligations for operating installations, or for operating public roads (including tunnels) or public transport infrastructure. The Dutch sentence can also be read as covering only drainage that is legally required for operating public roads or public transport; the explanatory report to the amending decree treats drainage under them as exempt in its own right, and this record follows that reading. The report explains the text but is not itself the rule. 'Private dwelling' ('particuliere wooneenheid') is not defined in the texts read, so whether drainage for, for example, an apartment building or a house still under construction is exempt stays open. The archived version of annex 1 from 26 September 2027 keeps this exemption and the description of subrubric 53.3 but splits point 3° (historical drainage) by distance to a habitat-directive area, which changes the class, not the subrubric.","The minister designated the areas by ministerial decree of 19 May 2025, in force on 13 June 2025 (Belgian Official Gazette of 3 June 2025). The archived Justel text leaves out the map, but the map annex is archived from the Gazette (p. 51923; flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette). It is one small map of the whole Flemish Region with two classes, 'Geen verplichting' (no obligation) and 'Met verplichting' (with obligation). Its scale is too small to decide whether a given parcel lies in a designated area, so this record cannot say so; a more detailed version of the map was not found in the archive. Later changes to the designation, and permit or notification conditions that may depart from this rule, were not checked.","Art. 5.53.6.1/2.3 (no measuring device, a derogation from art. 5.53.3.1) is a separate rule, held in lk-440f909f-6cb9-4470-8f39-052bc6265508. The actor is the operator, as the binding text names no installer.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7","evidenceIds":["e3"],"note":"Atomic successor: art. 5.53.6.1/2.2 (controllable drainage design in designated areas)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e3","e2","e4","e6","e7","e9","e10"],"note":"VLAREM II art. 5.53.6.1/2.2 is printed in its version from 6 October 2024 but covers only drainages built, or whose underground construction is completely renewed, from 1 July 2025. The areas in which it applies were designated before that day, by the ministerial decree of 19 May 2025, in force on 13 June 2025. The exemption in the introduction to rubric 53 was inserted by art. 55, 6°, c), of the Flemish government decree of 21 June 2024, in force on 8 April 2025 (ministerial decree of 30 September 2024), so it applied before that day too."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked. The quoted annex 1 version ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted words on the exemption and on subrubric 53.3."},"verifiedOn":"2026-12-25"}}
```

## lk-d5af63bf-0091-4659-aa09-bda8925bdead

- inputSha256: `87068f7bceb4201000c69ac10dc38bd7b62efdf695448290d67a43d0c5be445d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d0fbf5a8f1bee3c6137112da (context), flemish-vlarem-ii-1995/p-8b0742966925110d35627a22 (cited), flemish-vlarem-ii-1995/p-e134a9e5c214bd1d237095e7 (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d5af63bf-0091-4659-aa09-bda8925bdead","kind":"obligation","title":"VLAREM II art. 5.53.2.2 (classified groundwater extractions of rubric 53, version from 6 October 2024): except where vacuum pumps are used, the groundwater level must always be measurable at rest and in operation; unless the permit states otherwise, every borehole of an extraction with a diameter below 600 mm whose water is not pumped by a surface pump gets a straight, non-deformable observation tube with an inside diameter of at least 18 mm, placed under annex 5.53.1","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8b0742966925110d35627a22","versionStart":"2024-10-06","quote":"ART. 5.53.2.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8b0742966925110d35627a22","versionStart":"2024-10-06","quote":"Het grondwaterpeil in elke installatie voor de winning van grondwater, met uitzondering van grondwaterwinningen door middel van vacuümpompen, moet zowel met de winning in rust als in werking altijd gemeten kunnen worden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8b0742966925110d35627a22","versionStart":"2024-10-06","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt er daarom bij elke installatie voor de winning van grondwater met een diameter van minder dan 600 mm, waarbij het water niet via een bovengrondse pomp wordt opgepompt, in elk boorgat een rechte onvervormbare peilbuis geplaatst met een binnendiameter van ten minste 18 mm. De peilbuis wordt geplaatst conform de voorschriften in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Winning van grondwater"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de waterbeheersing van mijnverzakkingsgebieden"}],"actor":{"text":"Operator of a classified groundwater extraction.","evidenceIds":["e2"]},"action":{"text":"Ensures the groundwater level can always be measured, at rest and in operation, and fits each qualifying borehole with an observation tube.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Chapter 5.53 applies to the installations of rubric 53 of the classification list, groundwater extraction, which includes dewatering for works and utilities (rubric 53.2) (art. 5.53.1.1 § 1, version from 26 November 2022).","evidenceIds":["e4","e5","e6"]},{"text":"Tube requirement: extraction diameter below 600 mm and water not pumped by an above-ground pump.","evidenceIds":["e3"]}],"exceptions":[{"text":"Extractions by vacuum pumps.","evidenceIds":["e2"]},{"text":"The environmental permit may provide otherwise for the observation tube.","evidenceIds":["e3"]},{"text":"Not classified in rubric 53, and so outside chapter 5.53, if they lie outside protection zone type III: extraction only with a hand, foot or nose pump; extraction of at most 150 m³ a year used only for household purposes; dewatering of at most 150 m³ net a year needed to make or keep the use or operation of structures or sites possible, or for maintenance works on the structures on the site, except the dewatering classified in rubric 53.5, 1° (operation of public roads, tunnels included, or public transport infrastructure) or 53.5, 2° (water control in mining subsidence areas); and dewatering technically necessary for works, utilities or preliminary archaeological research with less than 1,000 m³ a day and less than 10,000 m³ a year, a lowering of the groundwater to at most 4 m below ground level and a period of at most 14 days after start-up (annex 1, version from 3 November 2026).","evidenceIds":["e7","e4","e9","e10"]},{"text":"Drainage at private housing units, or to comply with legal duties for operating installations, public roads (tunnels included) or public transport infrastructure, is not classified in any zone. Chapter 5.53 then does not apply.","evidenceIds":["e8","e4"]}],"timing":[{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"quantities":[{"text":"Observation tube inside diameter at least 18 mm.","evidenceIds":["e3"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…). Art. 5.53.2.2 is shown in its version from 6 October 2024, also in the archived copy with the versions in force on 13 December 2026. Later amendments and the Belgian Official Gazette text were not checked.","How this general rule interacts with the specific observation-well rules for construction dewatering (art. 5.53.6.1.2 § 4) was not analysed; vacuum wellpoint systems are excluded by the text.","Chapter 6.9 of VLAREM II covers groundwater extractions that are not classified. Its archived articles 6.9.1.1 to 6.9.1.4 contain no rule on an observation tube in each borehole, but art. 6.9.1.1 makes the code of good practice of annex 5.53.1 apply; that code was not compared here.","The article has no transitional rule for wells built before 6 October 2024; how it applies to them is not settled here.","Research proposition only. Whether an extraction is classified and what its permit says must be checked first. Not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e5","e7","e8","e9"],"note":"Latest start among the quoted parts: rubric 53 of the classification list, with its exclusions, is archived in the version from 3 November 2026. The duty itself, art. 5.53.2.2, applies in this wording from 6 October 2024, with an earlier version of the list."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version of rubric 53 ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d

- inputSha256: `ccb2eb07962da0d07cd64bceb658c0c24d36db24d9d4c61a2955b1aad3f14686`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b0b831da3c4246752330e22c (context), flemish-vlarem-ii-1995/p-dc72be728b176b3805d2b9d9 (cited), flemish-vlarem-ii-1995/p-9f53fd27eec3fbe90b761429 (context), flemish-vlarem-ii-1995/p-c608d367eeaccc16ad48542e (context), flemish-vlarem-ii-1995/p-a0b74376fdcf3c78108c966e (cited), flemish-vlarem-ii-1995/p-6eb424741a9f3027c662b231 (context), flemish-vlarem-ii-1995/p-a46850660d3fb5606a479aa3 (context), flemish-vlarem-ii-1995/p-a141c62ce520c22f5603ea60 (cited), flemish-vlarem-ii-1995/p-c4bb227662c871635a9bdb4b (context), flemish-vlarem-ii-1995/p-f9c6df1e21c104e36d899267 (context), flemish-vlarem-ii-1995/p-2e50cef0a6e66de6549382e1 (cited), flemish-vlarem-ii-1995/p-1a6cb9a1435e28069e6c1553 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d","kind":"obligation","title":"VLAREM II art. 5.2.5.6.3 § 6 (monolandfill for dredging spoil, section 5.2.5, version from 1 March 2009): the operator reports adverse environmental effects found during aftercare without delay to the supervisory authority and OVAM, with the planned corrective measures","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc72be728b176b3805d2b9d9","versionStart":"2009-03-01","quote":"§ 6. Indien naar aanleiding van de uitvoering van de nazorgactiviteiten nadelige gevolgen voor het milieu worden ontdekt, stelt de exploitant onverwijld de toezichthoudende overheid en de Openbare Vlaamse Afvalstoffenmaatschappij hiervan in kennis. Hij vermeldt ook de aard en het tijdstip van uitvoering van de voorgenomen corrigerende maatregelen. Deze maatregelen, door de exploitant te bekostigen dienen, naargelang het grondwateraspecten betreft of andere aspecten, de goedkeuring van de Openbare Vlaamse Afvalstoffenmaatschappij of van de toezichthoudende overheid te dragen. Indien de exploitant de aldus al of niet gewijzigde maatregelen niet zelf uitvoert of laat uitvoeren binnen de gestelde termijn, kan de Openbare Vlaamse Afvalstoffenmaatschappij de bedoelde maatregelen laten uitvoeren voor rekening van de exploitant."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0b74376fdcf3c78108c966e","quote":"Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"ART. 5.2.5.1.1. (vanaf 2017-02-23)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"Tenzij anders bepaald in de toepasselijke reglementeringen of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moeten de inrichtingen bedoeld in de rubriek 2.3.7, a) van de indelingslijst voldoen aan de door deze subafdeling vastgestelde milieuvoorwaarden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van de door deze afdeling vastgestelde milieuvoorwaarden op voorwaarde dat wordt voldaan aan de bepalingen van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2e50cef0a6e66de6549382e1","versionStart":"2009-03-01","quote":"ART. 5.2.5.6.3. (vanaf 2009-03-01)"}],"actor":{"text":"Operator of a monolandfill for dredging spoil from surface waters of the public hydrographic network (VLAREM II section 5.2.5), during aftercare.","evidenceIds":["e1","e2"]},"action":{"text":"Immediately notify the supervisory authority and OVAM of the adverse environmental effects, state the nature and timing of the planned corrective measures, obtain approval for them (from OVAM for groundwater aspects, from the supervisory authority for other aspects) and bear their cost. If the operator does not carry out the measures within the set period, OVAM may have them carried out at the operator's expense.","evidenceIds":["e1"]},"conditions":[{"text":"The rule belongs to section 5.2.5, which covers monolandfills for dredging spoil, the installations of rubric 2.3.7, a) of the classification list (art. 5.2.5.1.1). It does not cover other landfills.","evidenceIds":["e2","e4"]},{"text":"Adverse environmental effects discovered during aftercare.","evidenceIds":["e1"]}],"exceptions":[{"text":"The applicable regulations or the environmental permit may provide otherwise. The permit may derogate from the conditions of section 5.2.5, provided Directive 1999/31/EC on the landfill of waste is complied with (art. 5.2.5.1.1).","evidenceIds":["e4","e5"]}],"timing":[{"text":"Without delay.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the archived copy with the versions in force on 13 December 2026 shows the same version of art. 5.2.5.6.3. Later amendments and the Belgian Official Gazette text were not checked.","Other landfills fall under section 5.2.4 of VLAREM II, which is not covered here. The conditions of the individual permit must be checked. The length of the aftercare period is in lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e3","e4","e5","e6","e1"],"note":"Start of the archived version of VLAREM II art. 5.2.5.1.1 (scope and permit derogation). Later than strictly necessary: art. 5.2.5.6.3, which holds the duty, is archived in its version from 1 March 2009 and applied earlier with an older wording of art. 5.2.5.1.1."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c

- inputSha256: `15552df71f279453ad559cfcdffa53a8c120659b72960b2bcd85f9c75f4cfeb8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9f25b060a2ff10d0a28390bc (cited), flemish-vlarem-ii-1995/p-e5f6f53b998938b8706f8122 (cited), flemish-vlarem-ii-1995/p-1e581bf262950539f4b08be0 (context), flemish-vlarem-ii-1995/p-93f6a434e3a851ccb4f8290c (context), flemish-vlarem-ii-1995/p-34606cdbb1116e1d5e493f07 (context), flemish-vlarem-ii-1995/p-bc0c5469cbe9103666b05df8 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c","kind":"deadline","title":"Historical deadline, passed: the first classification of bathing waters had to be completed by the end of the 2015 bathing season (VLAREM II art. 2.3.7.3.2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e5f6f53b998938b8706f8122","versionStart":"2008-05-15","quote":"De eerste indeling overeenkomstig de voorschriften van deze onderafdeling wordt uiterlijk op het einde van het badseizoen van 2015 voltooid."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e5f6f53b998938b8706f8122","versionStart":"2008-05-15","quote":"ART. 2.3.7.3.2. (vanaf 2008-05-15)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f25b060a2ff10d0a28390bc","versionStart":"2008-05-15","quote":"deelt de Vlaamse Milieumaatschappij het zwemwater, overeenkomstig de criteria, vermeld in artikel 4 van deel II van de bijlage 2.3.3., als volgt in :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bc0c5469cbe9103666b05df8","versionStart":"2008-05-15","quote":"uiterlijk op 31 maart van elk kalenderjaar, alle zwemwateren aan. Bij de aanwijzingen worden de aanvang en de duur van het badseizoen bepaald."}],"actor":{"text":"Flemish Environment Agency (VMM), which classifies bathing waters under art. 2.3.7.3.1; art. 2.3.7.3.2 itself names no one.","evidenceIds":["e1","e3"]},"action":{"text":"Had to complete the first classification under subsection 2.3.7.3 by the end of the 2015 bathing season.","evidenceIds":["e1"]},"timing":[{"text":"By the end of the 2015 bathing season; this deadline has passed.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II. The article is still printed there, but it only set a deadline for the first classification. The classification itself goes on under art. 2.3.7.3.1: lk-9f25b060-a2ff-40d0-b283-90bcb8d51c0b.","Historical date or transition, not a new future compliance deadline.","The start and length of the 2015 bathing season were set in a yearly decision that is not archived.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-05-15","evidenceIds":["e2","e1"],"note":"Start of the archived version of VLAREM II art. 2.3.7.3.2."},"applicationUntil":{"status":"KNOWN","value":"2016-01-01","evidenceIds":["e1","e4"],"note":"Exclusive, calculated, at the latest. The deadline was the end of the 2015 bathing season. Bathing waters and the season are set per calendar year (art. 2.3.7.2.1), so the season ended in 2015 at the latest on 31 December. The exact last day is not archived; it was probably earlier."},"verifiedOn":"2026-12-25"}}
```

## lk-e8b14ca5-8aef-462d-a002-d201a7c49b18

- inputSha256: `4d3be4af710293c6306dcd134066b6d7837457921be56d1c4f5ac477eed69030`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-77429acdab900d1a1e5f00cd (context), flemish-vlarem-ii-1995/p-e8b14ca58aef362d6002d201 (cited), flemish-vlarem-ii-1995/p-ad4420b8574e9971c7577416 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d962927103e28698ba772ae8 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8b14ca5-8aef-462d-a002-d201a7c49b18","kind":"prohibition","title":"VLAREM II art. 5.2.2.3.6 (facilities that compost only green waste, rubric 2.2.3, a)): only compostable waste from the maintenance of gardens and parks may be accepted","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b14ca58aef362d6002d201","versionStart":"2009-03-01","quote":"In de inrichtingen vermeld in de subrubriek 2.2.3, a) mogen uitsluitend composteerbare afvalstoffen afkomstig van het onderhoud van tuinen en plantsoenen worden aanvaard."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b14ca58aef362d6002d201","versionStart":"2009-03-01","quote":"ART. 5.2.2.3.6. (vanaf 2009-03-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"2.2.3. | a) | | compostering van uitsluitend groenafval met:"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"2.2.3. | opslag en biologische behandeling van: plantaardig materiaal dat vrijkomt bij een particulier of op een boerderij en dat wordt gecomposteerd bij respectievelijk die particulier of op die boerderij, is geen afvalstof als de geproduceerde compost uitsluitend bestemd is voor gebruik op de eigen percelen"}],"actor":{"text":"Operator of a facility that composts only green waste (rubric 2.2.3, a) of the classification list). The article names the facility, not the operator.","evidenceIds":["e1","e3"]},"action":{"text":"Accept only compostable waste from maintenance of gardens and parks.","evidenceIds":["e1"]},"conditions":[{"text":"The facility falls under rubric 2.2.3, a): composting of green waste only (annex 1 of VLAREM II, version from 3 November 2026). Facilities for other waste streams, under b) to e) of the rubric, are not covered by this article.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Plant material that arises at a private person's home or on a farm and is composted there is not waste if the compost is only used on their own plots, so rubric 2.2.3 does not cover it (introduction of rubric 2.2.3).","evidenceIds":["e4"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II; the archived copy with the versions in force on 13 December 2026 shows the same version of art. 5.2.2.3.6. Later amendments and the Belgian Official Gazette text were not checked.","Whether a facility is classified under rubric 2.2.3, a) and what its permit says must be checked first.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e2","e1"],"note":"Later than strictly necessary. Start of the archived version of rubric 2.2.3 of the classification list, whose content the record states. Art. 5.2.2.3.6 itself is archived in its version from 1 March 2009, so the restriction applied earlier with an older version of the list."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-e7710e3981b3572eca59ec52 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
ART 5.53.6.1/1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bestaat de meetinrichting uit een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-4026e9f42b4fc21cec648144 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
ART 5.53.6.1/2.1. (vanaf 2024-10-06)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ea4f02aaa79d9a12b535ce6c (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
ART 5.53.6.1/2.2. (vanaf 2024-10-06)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik.
Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:
1° hellingsgraad;
2° doorlatendheid;
3° grondwateraanvoer.
```

### flemish-vlarem-ii-1995 p-64c0d467e1dd4c0c24f6dcdb (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
ART 5.53.6.1/2.3. (vanaf 2024-10-06)
In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | 2 | G
49.3. | […] | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
1° | inrichtingen voor activiteiten van risiconiveau 1 | 3
2° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
3° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
4° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
51.2. | Pathogene organismen
andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
```

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | 3
2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
| 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
```

### flemish-vlarem-ii-1995 p-3d162f367b04abe444413af8 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | 1
2° andere bestaande drainering dan de drainering, vermeld in punt 1° | 3
3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | 3 | | N
4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | 2
5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
1° | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
| a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | 3
| b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | 2 | W
2° | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | 3
| | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | 1 | W | N
| 3° | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | 3
| | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-bb774e36514c37f40fcb221f (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Tekst
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-c8f37c4ff8928518442c92f3 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Artikel 1. Enig artikel. De kaart in bijlage bij dit besluit duidt ter uitvoering van artikel 63 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, de gebieden aan, vermeld in artikel 5.53.6.1/2.2, tweede lid, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
BIJLAGE.
Art. N.
(Beeld niet opgenomen om technische redenen, zie B.St. van 03-06-2025, p. 51923)
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-f6588a4e5aded8638b697c12 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Handtekening
Brussel, 19 mei 2025.
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-55e06e3adb101c18dde711cb (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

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
Dossiernummer : 2025051904
Naar boven
Naar boven
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-adf02303995314f3cfe5c9de (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Titel
2025004194
19 MEI 2025. - Ministerieel besluit tot vaststelling van de gebieden, vermeld in artikel 63 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft
Bron: Vlaamse Overheid
Publicatie: 3 juni 2025
Nummer: 2025004194
bladzijde: 51921
Dossiernummer: 2025-05-19/04
Inwerkingtreding : 13 juni 2025
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-bff798f73c8b1e262f9909a4 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Inhoudstafel
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-5967124b1d41b550b774c5f4 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
ART 55. (vanaf )
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 mei 2023, worden de volgende wijzigingen aangebracht:
1° in indelingsrubriek 3 worden de volgende wijzigingen aangebracht:
a) in het opschrift van de rubrieksomschrijving worden de woorden "Afvalwater en koelwater" vervangen door de zinsnede "Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54";
b) aan punt 2 worden een punt h), een punt i) en een punt j) toegevoegd, die luiden als volgt:
"h) de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
i) het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
j) het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.";
2° er wordt een indelingsrubriek 3.8 ingevoegd, die luidt als volgt:
"Rubriek 3.8.
rubriek | omschrijving | klasse | opmer-kingen | coör- dinator | audit | jaar-verslag | VLAREBO
3.8. | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit, met een maximaal debiet van 1000 m3 per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000 m3 per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000 m3 per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m3 per dag a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit, en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | 3 2 | M,T
| 2° | met een geloosd debiet van meer dan 2500 m3 per dag | 1 | M,T
3° indelingsrubriek 52 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
4° indelingsrubriek 52.1 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-29bbad36c11baa6c20d044f3 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
52.1.1. | indirecte lozing in grondwater:
| 1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
| 2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | P | | O
5° indelingsrubriek 52.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar-verslag | VLAREBO
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | | O
6° in indelingsrubriek 53 worden de volgende wijzigingen aangebracht:
a) punt b wordt vervangen door wat volgt:
"b. een grondwaterwinning tot maximaal 150 m3 per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt;";
b) er worden een punt c en een punt d toegevoegd, die luiden als volgt:
"c. een bemaling met een netto opgepompt debiet van maximaal 150 m3 per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren:
1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden;
2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst;
d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m3 per dag en minder dan 10.000 m3 per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m3 bemalingswater per jaar is inbegrepen in deze uitzondering.";
c) na het nieuw ingevoegde punt d wordt de volgende zinsnede ingevoegd:
"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer";
7° in indelingsrubriek 53.1 wordt in de tabel de rij:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | boren van grondwaterwinningsputten of grondwaterwinning voor de uitvoering van proefpompingen gedurende minder dan drie maanden | 3
vervangen door de rij
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-2668b2eb6182126b0dd95070 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m3 grondwater, voor de uitvoering van: 1° proefbemalingen gedurende minder dan één maand; 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3 3
8° indelingsrubriek 53.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m3 bemalingswater per jaar:
| 1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3; | 3
| 2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m3, en
| | a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| | | 1° | het netto opgepompt volume per dag bedraagt maximaal 1000 m3; | 3
| | | 2° | het netto opgepompt volume per dag bedraagt meer dan 1000 m3; | 2 | W,T | N
| | b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m3 | 1 | W, T | N
9° indelingsrubriek 53.3 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.9, 53.10 of 53.11, en niet rubriek 53.3. 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer 2° andere bestaande drainering dan de drainering, vermeld in punt 1° 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 1 3 3 2 3 | | N
10° indelingsrubriek 53.3 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.9, 53.10 of 53.11, en niet rubriek 53.3. 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer 2° andere bestaande drainering dan de drainering, vermeld in punt 1° 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° a) die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van een habitatrichtlijngebied (SBZ-H) ligt b) andere drainering dan de drainering, vermeld in a) 4° andere drainering dan de drainering, vermeld in punt 1°, punt 2° en punt 3°, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt 5° andere drainering dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 1 3 2 3 2 3 | | N N N
11° indelingsrubriek 53.4 wordt opgeheven;
12° indelingsrubriek 53.5 wordt vervangen door wat volgt:
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-04d9eb01013a3d10f32b8713 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c; excerpt; retrieve the complete passage with source.passages)

```text
Indien er geen gevaarlijke stoffen aanwezig zijn in concentraties hoger dan toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4° van dit besluit, mag aangenomen worden dat de impact op de ontvangende waterloop of riolering aanvaardbaar is en hoeft dit niet het voorwerp te zijn van een aanvraag. Dit wordt gevat in de uitzondering a).
Voor lozingen van bemalingen beperkt in tijd (zes maanden) en debiet (maximaal 1000 m³/dag) laten we bij de lozing een zekere mate van verontreiniging toe (tot 10 x de toetsingswaarde voor alle gevaarlijke stoffen) omdat we ervan uitgaan dat met deze 10-malige verdunning de kwaliteit van het ontvangende oppervlaktewater niet in het gedrang zal komen. Lozingen van bemalingen beperkt in tijd en debiet en met concentraties van maximaal 10 keer de toetsingwaarde (gebaseerd op de jaargemiddelde milieukwaliteitsnorm (JG-MKN)) zullen over het algemeen een beperkt risico inhouden voor het milieu. Bij kortlopende bemalingen is voornamelijk de acute impact van de lozing van belang. De maximale concentraties en maximale debieten zullen immers maar tijdelijk (en bovendien vaak niet gelijktijdig) geloosd worden. De milieukwaliteitsnorm voor het maximum (MAC-MKN) is hierbij de meest relevante waarde om de kortdurende impact van dergelijke bemalingen mee te vergelijken. Deze MAC-MKN is over het algemeen een factor 10 hoger dan het indelingscriterium.
Voor de periode van 6 maanden kijkt men naar de termijn van de bemaling (dus de termijn tussen de start- en stop van de bemaling). Het lozingsdebiet van 1.000 m³ per dag is het debiet aan bemalingswater dat wordt geloosd. Dit wordt gevat in uitzondering b).
Lozingen van bemalingen beperkt in tijd (zes maanden) en debiet (maximum 1000 m³ per dag) van niet potentieel verontreinigd bemalingswater zijn eveneens uitgezonderd. Voor deze bemalingen is te verwachten dat het bemalingswater niet verontreinigd zal zijn. De debieten of tijdsduur zijn beperkt waardoor de impact indien er onverwacht toch nog verontreinigende stoffen in het bemalingswater zouden zitten boven de toetsingswaarde, beperkt is. Dit wordt gevat in uitzondering c).
Uitzondering d) is een variant op uitzondering c) voor de aanleg van lijninfrastructuur met een openbaar karakter (bv. riolering, waterleiding, andere nutsleidingen). Dergelijke projecten worden gekenmerkt door een bemaling die mee opschuift met de werken en waarvoor per traject de bemalingsduur beperkt is. Daarom is het te verantwoorden om voor dergelijke projecten de beperking in de tijd te laten samenvallen met de duur van de werken.
De klasse 1 of 2-indeling wordt gemaakt naargelang het debiet van de bemaling. Het opgenomen dagdebiet van 2500 m³/dag is overeenkomstig MER-plicht voor het onttrekken van grondwater i.k.v. infrastructuurwerken, zoals opgenomen in bijlage II, rubriek 10 o) van het project-mer-besluit. Ongeacht de tijdsduur wordt er vanuit gegaan dat bij dergelijke lozingen hinderlijke milieu-effecten niet uit te sluiten zijn en bijgevolg een vergunningsplicht en advisering door de VMM voor deze klasse 1 en 2-dossiers aangewezen zijn.
Enkel voor de bemalingen die niet onder de uitzonderingen vallen en met een duurtijd tot maximaal twaalf maanden, waarbij het geloosde debiet maximaal 2.500 m³ per dag bedraagt en waarbij de concentraties in het geloosde bemalingswater lager zijn dan de 1 x de toetsingswaarden voor de prioritair gevaarlijke stoffen, en lager zijn dan 10 x de toetsingswaarden voor de overige gevaarlijke stoffen, kan een melding volstaan (= klasse 3-melding).
Voor de tijdelijke lozingen van bemalingswater waarvoor meldingsplicht volstaat, worden de toegelaten concentraties van de prioritaire gevaarlijke stoffen beperkt tot maximaal 1 keer de toetsingswaarde omdat deze stoffen persistent, bioaccumelerend en toxisch zijn (bv. PFAS). Hiervoor wordt rekening houdend met de tijdsduur (maximale duur van 12 maanden) en het debiet (maximaal 2500 m³ per dag) niet uitgegaan van een standaardverdunning van 10. Indien hoger dan 1 keer de toetsingswaarde bij een prioritair gevaarlijke stof zal de impact ervan op het ontvangende oppervlaktewater bekeken worden tijdens de vergunningsprocedure. Zonodig kunnen bijkomende lozingsvoorwaarden worden opgelegd om de milieu-impact te beperken.
3. Verschillende activiteiten kunnen worden uitgesloten van het toepassingsgebied van rubriek 52 aangezien de milieutechnische aspecten ervan al elders worden of zullen worden geregeld:
Uitzondering 1°: De Europese verordening 2020/741 voorziet in een kader voor hergebruik van gezuiverd RWZI-water. Hieraan wordt een vergunningenkader gekoppeld dat herzienbaar moet zijn en dit alsook voor korte duur. Dit kader, met garanties naar kwaliteit & gebruik, is in de Vlaamse wetgeving omgezet via het Besluit van de Vlaamse Regering houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van het teruggewonnen water (VR 14/07/2023), maar dan buiten de omgevingsvergunning aangezien hier voornamelijk het permanente karakter centraal staat. Activiteiten die in uitvoering van dit besluit een toelating hebben of die in een periode van droogte of waterschaarste van vrijstelling genieten en onder de meldingsplicht zullen vallen tijdens die periode van vrijstelling, moeten niet bijkomend over een vergunning voor rubriek 52 beschikken.
Uitzondering 2°a): De milieutechnische effecten van het uitspreiden van meststoffen en pesticiden worden reeds ondervangen via wettelijke bepalingen in andere decreten en het mestdecreet en de uitvoeringsbesluiten ervan evenals in het Waterwetboek. Het verspreiden van meststoffen wordt geregeld in het Decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen. Het verspreiden van pesticiden wordt geregeld op verschillende bestuursniveaus in zowel het Decreet van 8 februari 2013 betreffende het duurzaam gebruik van pesticiden in het Vlaamse Gewest en zijn uitvoeringsbesluiten, het Besluit van 5 december 2
[... 3634 more characters]
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-d83190e145aa5bb85c4c22a0 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c; excerpt; retrieve the complete passage with source.passages)

```text
[... 3289 characters before]
 de aanleg van ondergrondse prefab constructies zoals regenwaterputten en de kortstondige herstellingen aan ondergrondse leidingen en rioleringen niet ingedeeld. Met deze uitzondering wordt de administratieve last aanzienlijk verminderd. In het kader van de opvolging van de voorwaarden van de uitzondering (max. debiet en termijn) worden onder hoofdstuk 6.9 wel voorwaarden voor dergelijke niet-ingedeelde bemalingen voorzien rond o.a. rapportering van installatie, ontmanteling en debieten.
Ook wanneer in het kader van een archeologisch vooronderzoek, zoals bedoeld in het Onroerenderfgoeddecreet van 12 juli 2013, door de aangesteld erkende archeoloog beslist wordt tot het uitvoeren van een vooronderzoek met ingreep in de bodem, en hiervoor is een bemaling noodzakelijk (vb. voor proefsleuven) dan kan de bemaling eveneens als niet ingedeeld beschouwd worden, onder dezelfde voorwaarden. De uitzondering beperkt zich tot het archeologisch vooronderzoek, aangezien dit een wettelijke verplichting is vooraleer een omgevingsvergunningsaanvraag wordt ingediend. Wanneer uit de archeologienota blijkt dat verdere opgravingen nodig zijn, en als hiervoor ook een bemaling nodig is, dan dient deze bemaling aangevraagd/geakteerd te worden in het kader van de vergunningsprocedure.
De uitzondering geldt enkel voor bemalingen die uitgevoerd worden binnen een aaneengesloten periode van 14 kalenderdagen, met een beperkt debiet en een beperkte verlaging, waarvan de impact beperkt en zeer tijdelijk is.
Door de invoering van de extra uitzondering, ongeacht de ligging in beschermingszone type III, worden drainages bij particuliere woningen niet gevat door een meldingsplicht. Ook voor drainages die wettelijk verplicht zijn wordt geen meldingsplicht ingevoerd. Constructievoorschriften e.d. vallen hier uiteraard niet onder. Ook voor drainage onder openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer is de uitzondering van toepassing. Deze uitzondering is van toepassing ongeacht de ligging in beschermingszone type III. Dergelijke draineringen hebben een ondiepe ligging. Bij een diepe ligging zal er verpompt worden vanuit een verzamelput en betreft het een bemaling.
7. Met deze aanpassing wordt een onderscheid gemaakt tussen enerzijds proefbemalingen, en anderzijds proefpompingen voor andere grondwaterwinningen dan bemalingen.
Bij een proefbemaling kunnen o.a. volgende zaken worden onderzocht: K-waarde, verwachte debieten, zettingsproeven (geotechnisch onderzoek), analyse op grondwater.
Het is mogelijk – zeker voor onderzoek naar zettingen – dat de hele bemaling reeds wordt geplaatst. Het is evenwel verboden om al enige uitgraving onder de natuurlijke grondwatertafel voor het project in deze proeffase te doen. De resultaten van de proefbemalingen worden gebruikt om de aanvraag voor de effectieve bemaling te onderbouwen. In die zin is het niet aangewezen om tegelijkertijd de rubrieken R53.1 en R53.2 aan te vragen aangezien de resultaten van de proefbemaling net dienen te worden gebruikt als staving voor de volumes, verlaging en tijdsduur van de effectieve bemaling. Door het toevoegen van de zinsnede “met inbegrip van het terug in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttig gebruik tot maximaal 5.000m³ grondwater” worden ook retourproeven gevat in de rubriek 53.1.1. en wordt het nuttig gebruik van het grondwater dan niet terug in de ondergrond kan worden gebracht, gefaci
[... 919 characters after]
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-8f871f57bf09321d7177a45b (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c; excerpt; retrieve the complete passage with source.passages)

```text
8. Gelet op het beperkt aantal meldingen en aanvragen voor de rubriek 53.2.1 (in 2021 slechts 1,3 % van de gemelde of aangevraagde bemalingen voor rubriek 53.2) wordt geoordeeld dat deze specifieke indeling op basis van bestemming van het gebied (niet enkel op gewestplan, maar ook de latere plannen van aanleg) niet langer aangewezen is. Enerzijds zorgt de soms moeilijk te achterhalen bestemming voor onnodig opzoekwerk, en geldt er in duingebied een bouwverbod, en anderzijds is de rubriek 53.11 m.b.t. effecten op speciale beschermingszones (SBZ’s) nog steeds van toepassing (rubriek ingevoerd in 2006). Algemeen kan gesteld worden dat in de rubriek 53.2 het opgepompt debiet en de gewenste verlaging van het grondwaterpeil bepalend is voor de indeling.
Een belangrijke aanpassing voor de tijdelijke bemalingen is om het debiet niet langer op jaarbasis te bepalen, maar per IIOA. IIOA wordt in artikel 5.1.1, 8° van het DABM gedefinieerd als volgt: “één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd.”
Elke bemaling met een netto opgepompt debiet tot 30 000 m³ (met minder dan 1000 m³/dag) blijft klasse 3. Met een netto opgepompt debiet voor de IIOA van 30 000 m³ tot 180 000 m³ wordt de klasse afhankelijk gemaakt van de verlaging én het dagdebiet. Bemalingen die maximaal tot 4 meter onder maaiveld verlagen en met een opgepompt debiet minder dan 1 000 m³/dag zijn klasse 3, en bemalingen die meer dan 4 meter onder maaiveld verlagen of met een opgepompt debiet van 1 000 m³/dag of meer zijn klasse 2. Dit is een verstrenging van de vergunningsplicht. Bemalingen met een opgepompt debiet voor de IIOA van meer dan 180 000 m³ worden klasse 1. Vandaag zijn deze in de 2de klasse ingedeeld. De grens voor indeling in klasse 1 werd op 180.000 m³, grofweg betekent dit dat een bemaling die langer duurt dan 6 maanden aan 1.000m³/d, gevat wordt als klasse 1.
Voor de daggrens van 1.000 m³ werd rekening gehouden met een klassieke bemalingsinstallatie met één pomp (met een capaciteit van 40 m³/u). Indien deze een etmaal pompt, wordt er ca. 1.000 m³ grondwater opgepompt.
Het terug in de ondergrond brengen kan zowel door het er in te pompen, als het bemalingswater gravitair in de ondergrond te laten dringen. De generieke verplichting om bemalingswater terug in de grond te brengen in dezelfde watervoerende laag wordt vermeld in de sectorale bepalingen, maar niet meer in de rubrieksomschrijving. Op deze wijze is een gemotiveerde afwijking in uitzonderlijke gevallen mogelijk. De rubrieksindeling is op netto opgepompte volumes. Deze zijn vastgelegd in een definitie en aftrek van het terug in de grond gebrachte volume bemalingswater kan enkel als het wordt teruggebracht in dezelfde watervoerende laag.
9. In de omschrijving van de rubriek 53.3 wordt cultuurgrond vervangen door gronden of terreinen om de onduidelijkheid die er nu soms heerst weg te nemen. Er is voorzien dat herinfiltratie en lozing van drainagewater kan zonder dat dit een bijkomende rubriek vereist. In deze rubriek wordt tevens verduidelijkt dat voor het niet-gravitair afvoeren van grondwater, vb. door het effectief oppompen van grondwater na de drainage ervan, andere specifieke rubrieken van toepassing zijn.
Omwille van het opheffen van de rubriek 53.10.2°, wordt een nieuwe eerste subrubriek van 53.3 ingevoerd voor draineringen voor landbouwdoeleinden op aaneengesloten percelen met een totale oppervlakte van 50 ha of meer. De opheffing van de rubriek 53.10.3° wordt, wat betreft draineringen, opgevangen door de nieuwe subrubrieken 53.3.3° en 53.3.4° waar een vergunningsplicht gekoppeld is aan de ligging in of ten opzichte van de bijzonder beschermde gebieden. Dit wordt meer in detail beschreven in volgende paragraaf.
De klasse-indeling van draineringen wordt gewijzigd zoals vastgelegd in het Vlaams Klimaatadaptatieplan:
1. Voor bestaande draineringen (zie definitie in artikel 1) blijft de huidige klasse 3 behouden, ongeacht de ligging. Omdat een bestaande drainering ook een historische drainering kan zijn (vb. als de drainering werd aangelegd voor 1/5/1999 en voor 8/10/2022 werd geakteerd, zie definitie in artikel 1) wordt de bestaande drainering in de tweede subrubriek van 53.3 vermeld (namelijk rubriek 53.3.2°).
2. De derde subrubriek van 53.3 handelt over de historische draineringen (tenzij het over een drainering voor landbouwdoeleinden gaat op aaneengesloten percelen met een totale oppervlakte van 50 ha of meer), die geen bestaande drainering zijn. Het gaat hier dus enkel over de draineringen die aangelegd werden voor 1/5/1999 en die niet geakteerd werden voor 8/10/2022. Tijdens de 1ste stap (9°) zijn deze ingedeeld in klasse 3. In de 2de stap (10°) wordt vanaf 3 jaar na bekendmaking van dit besluit in het Belgisch Staatsblad (gelet op de slotbepaling in artikel 64) een vergunningsplicht ingevoerd als deze draineringen minstens gedeeltelijk gelegen zijn in of op een afstand van minder dan 500 m van een habitatrichtlijngebied. Indien niet minstens gedeeltelijk gelegen in of op een afstand van minder dan 500 m van een habitatrichtlijngebied, blijft de indeling in de 2de stap (10°) klasse 3.
3. De vierde subrubriek van 53.3 handelt in de 1ste stap (9°) over de nieuwe draineringen (tenzij het over een drainering voor landbouwdoeleinden gaat op aaneengesloten percelen met een totale oppervlakte van 50 ha of meer) die minstens deels gelegen zijn in of op een afstand van minder dan 500 meter van een speciale beschermingszone of het Vlaams Ecologisch Netwerk of “valleigebied” of “vallei- en brongebied” en waarvoor een ve
[... 3413 more characters]
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette p-7867cec44c7439a47994d69c (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
artikel 1.2.2, gewijzigd bij het decreet van 1 maart 2024, en artikel 2.2.1, gewijzigd bij de decreten van 26 april 2019 en
24 juni 2022;
- het decreet van 25 april 2014 betreffende de omgevingsvergunning, artikel 18, gewijzigd bij de decreten van
15 juli 2016, 8 december 2017 en 26 april 2019, artikel 24 en artikel 68, gewijzigd bij de decreten van 18 december 2015,
15 juli 2016, 8 december 2017 en 19 april 2024;
- het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van
1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en
het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende
de omgevingsvergunning, wat de waterregelgeving betreft, artikel 63.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Raad van State heeft advies 77.671/1 gegeven op 14 mei 2025, met toepassing van artikel 84, § 1, eerste lid,
2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Motivering
Dit besluit is gebaseerd op het volgende motief:
- Artikel 63 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse
Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van
19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van
25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, bevat een delegatie aan de
Vlaamse minister, bevoegd voor de omgeving en de natuur, om uiterlijk zes maanden na de inwerkingtreding van
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette p-d6ce3226f9fa938ac4d45fbe (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
artikel 26 van dat besluit de gebieden aan te duiden, vermeld in artikel 5.53.6.1/2.2, tweede lid, van het besluit van de
Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne. Het betreft de
gebieden waarbinnen een drainering zoals bedoeld in rubriek 53.3, als die wordt aangelegd vanaf 1 juli 2025, of
wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd moet worden dat de
afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden.
- Artikel 26 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse
Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van
19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van
25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, stelt dat de Vlaamse minister deze
gebieden aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwaterad-
visering. De gebieden worden aangeduid op basis van de volgende criteria:
1° hellingsgraad;
2° doorlatendheid;
3° grondwateraanvoer.
DE VLAAMSE MINISTER VAN OMGEVING EN LANDBOUW BESLUIT:
Enig artikel. De kaart in bijlage bij dit besluit duidt ter uitvoering van artikel 63 van het besluit van de Vlaamse
Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene
en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse
Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning,
wat de waterregelgeving betreft, de gebieden aan, vermeld in artikel 5.53.6.1/2.2, tweede lid, van het besluit van de
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette p-2e63e1827be74abdd95594e4 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
Brussel, 19 mei 2025.
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
MONITEUR BELGE — 03.06.2025 — BELGISCH STAATSBLAD 51923
)6*2+92692332532626866
 366329369322428646232
9896,2--5328)62.253262..253262#/01
262
4923662
53
202)2 
24
2
336692624369943
43 6243962546256936
2
49253
202)2 
224236627462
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

### flemish-vlarem-ii-1995 p-428476a844aaeede9f702335 (context by lk-d5af63bf-0091-4659-aa09-bda8925bdead)

```text
ART. 5.53.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-c72543cbe603ddb9a990141e (cited by lk-d5af63bf-0091-4659-aa09-bda8925bdead)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-68bbf34722ac16e9d3759fd5 (context by lk-d5af63bf-0091-4659-aa09-bda8925bdead)

```text
§ 2....
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-d5af63bf-0091-4659-aa09-bda8925bdead)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-d5af63bf-0091-4659-aa09-bda8925bdead)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (cited by lk-d5af63bf-0091-4659-aa09-bda8925bdead)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-b9dbddf4eef21b1827f6c1d6 (context by lk-d5af63bf-0091-4659-aa09-bda8925bdead)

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

### flemish-vlarem-ii-1995 p-c608d367eeaccc16ad48542e (context by lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d)

```text
5.2.4.5.2.
5.2.4.5.2. (23/02/2017 - ...)
5.2.4.5.3.
5.2.4.5.3. (23/02/2017 - ...)
5.2.4.5.4.
5.2.4.5.4. (20/09/2013 - ...)
[Subafdeling 5.2.4.6. Controle- en toezichtsprocedures in de exploitatie- en nazorgfase]
5.2.4.6.1.
5.2.4.6.1. (21/05/2008 - ...)
5.2.4.6.2.
5.2.4.6.2. (04/10/2014 - ...)
5.2.4.6.3.
5.2.4.6.3. (23/02/2017 - ...)
5.2.4.6.4.
5.2.4.6.4. (... - ...)
5.2.4.6.6.
5.2.4.6.6. (20/09/2013 - ...)
5.2.4.6.5.
5.2.4.6.5. (01/10/2019 - ...)
[Subafdeling 5.2.4.7 Financiële zekerheid]
```

### flemish-vlarem-ii-1995 p-a0b74376fdcf3c78108c966e (cited by lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d)

```text
5.2.4.7.1.
5.2.4.7.1. (23/02/2017 - ...)
5.2.4.7.2.
5.2.4.7.2. (21/05/2008 - ...)
[Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net (ing. BVR 19 september 2008)]
Subafdeling 5.2.5.1. Algemene bepalingen
5.2.5.1.1.
5.2.5.1.1. (23/02/2017 - ...)
5.2.5.1.2.
5.2.5.1.2. (01/03/2009 - ...)
Subafdeling 5.2.5.2. De aanvaarding van baggerspecie op de monostortplaats
5.2.5.2.1.
5.2.5.2.1. (01/06/2015 - ...)
5.2.5.2.2.
5.2.5.2.2. (01/06/2012 - ...)
5.2.5.2.3.
5.2.5.2.3. (01/03/2009 - ...)
Subafdeling 5.2.5.3. Criteria voor de aanvaarding van baggerspecie
5.2.5.3.1.
5.2.5.3.1. (25/07/2009 - ...)
```

### flemish-vlarem-ii-1995 p-6eb424741a9f3027c662b231 (context by lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d)

```text
5.2.5.3.2.
5.2.5.3.2. (08/04/2024 - ...)
5.2.5.3.3.
5.2.5.3.3. (01/10/2019 - ...)
Subafdeling 5.2.5.4. Werkplan
5.2.5.4.1.
5.2.5.4.1. (20/09/2013 - ...)
5.2.5.4.2.
5.2.5.4.2. (... - ...)
5.2.5.4.3.
5.2.5.4.3. (... - ...)
5.2.5.4.4.
5.2.5.4.4. (... - ...)
5.2.5.4.5.
5.2.5.4.5. (... - ...)
5.2.5.4.6.
5.2.5.4.6. (... - ...)
Subafdeling 5.2.5.5. Inrichting, infrastructuur en afwerking van de stortplaats
5.2.5.5.1.
5.2.5.5.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-a46850660d3fb5606a479aa3 (context by lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d)

```text
§ 10. Het proces-verbaal, vermeld in § 7, 8 en 9 dient door de toezichthoudende overheid te worden opgesteld binnen de 90 werkdagen na ontvangst van de vraag van de exploitant.
```

### flemish-vlarem-ii-1995 p-a141c62ce520c22f5603ea60 (cited by lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d)

```text
ART. 5.2.5.1.1. (vanaf 2017-02-23)
Tenzij anders bepaald in de toepasselijke reglementeringen of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moeten de inrichtingen bedoeld in de rubriek 2.3.7, a) van de indelingslijst voldoen aan de door deze subafdeling vastgestelde milieuvoorwaarden.
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van de door deze afdeling vastgestelde milieuvoorwaarden op voorwaarde dat wordt voldaan aan de bepalingen van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen.
```

### flemish-vlarem-ii-1995 p-c4bb227662c871635a9bdb4b (context by lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d)

```text
ART. 5.2.5.5.1. (vanaf 2017-02-23)
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden opgelegd dat een installatie voor wielwassing, al of niet manueel te bedienen, aan de uitrit wordt geïnstalleerd. In bevestigend geval waakt de exploitant er over dat de wielwassing wordt uitgevoerd.
Het indringen van grondwater of afvloeiwater van naburige percelen wordt voorkomen. Dat kan gebeuren door het aanleggen van een kwelsloot rond de stortplaats of een drainagesysteem. De diepte en de plaats van de kwelsloot of de uitvoering van het drainagesysteem worden bepaald op basis van de hydrogeologische toestand van de vestigingsplaats zoals deze blijkt uit de hydrogeologische studie en/of het aanvraagdossier, en desgevallend nader in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is bepaald.
```

### flemish-vlarem-ii-1995 p-f9c6df1e21c104e36d899267 (context by lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d)

```text
ART. 5.2.5.4.2. (vanaf )
[... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004) ]
```

### flemish-vlarem-ii-1995 p-2e50cef0a6e66de6549382e1 (cited by lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d)

```text
ART. 5.2.5.6.3. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-1a6cb9a1435e28069e6c1553 (context by lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d)

```text
§ 1. De periode van nazorg voor de monostortplaats bedraagt ten minste 30 jaar. De periode van nazorg vangt aan op datum van het proces-verbaal van de toezichthoudende overheid houdende vaststelling van de definitieve afwerking van de monostortplaats. De vergunningverlenende overheid kan de periode van nazorg verlengen op verzoek van de toezichthoudende overheid of van de Openbare Vlaamse Afvalstoffenmaatschappij en op basis van de evolutie van de grondwaterkwaliteit, het gedrag van de stortplaats, zettingen, de vorming van percolaat of stortgassen, of andere gebeurtenissen die een nadelige invloed op het milieu hebben.
```

### flemish-vlarem-ii-1995 p-9f25b060a2ff10d0a28390bc (cited by lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c)

```text
ART. 2.3.7.3.1. (vanaf 2008-05-15)
Op basis van de resultaten van de zwemwaterkwaliteitsbeoordeling, uitgevoerd overeenkomstig artikel 3 van deel II van bijlage 2.3.3, deelt de Vlaamse Milieumaatschappij het zwemwater, overeenkomstig de criteria, vermeld in artikel 4 van deel II van de bijlage 2.3.3., als volgt in :
1° slecht;
2° aanvaardbaar;
3° goed, of
4° uitstekend.
```

### flemish-vlarem-ii-1995 p-e5f6f53b998938b8706f8122 (cited by lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c)

```text
ART. 2.3.7.3.2. (vanaf 2008-05-15)
De eerste indeling overeenkomstig de voorschriften van deze onderafdeling wordt uiterlijk op het einde van het badseizoen van 2015 voltooid.
```

### flemish-vlarem-ii-1995 p-1e581bf262950539f4b08be0 (context by lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c)

```text
ART. 2.3.7.3.3. (vanaf 2008-05-15)
De bevoegde instanties nemen realistische en evenredige maatregelen die naar hun oordeel passend zijn om het aantal als "uitstekend" of "goed" ingedeelde zwemwateren te doen toenemen. Op het einde van het badseizoen van 2015 moeten alle zwemwateren ten minste "aanvaardbaar" zijn. De Vlaamse Milieumaatschappij ziet erop toe dat die maatregelen tijdig worden genomen, neemt daartoe zo nodig zelf initiatieven of formuleert voorstellen aan de bevoegde instanties.
```

### flemish-vlarem-ii-1995 p-93f6a434e3a851ccb4f8290c (context by lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c)

```text
ART. 2.3.7.2.3. (vanaf 2008-05-15)
Het besluit vermeld in artikel 2.3.7.2.1 wordt bekendgemaakt in het Belgisch Staatsblad. De vaststelling als zwemwater in de zin van dit besluit wordt ook uiterlijk de dag voor de aanvang van het badseizoen ter plaatse kenbaar gemaakt overeenkomstig artikel 2.3.7.2.1. De Commissie wordt onverwijld in kennis gesteld van het besluit en, in voorkomend geval, van de redenen van een wijziging in de lijst van zwemwateren.
```

### flemish-vlarem-ii-1995 p-34606cdbb1116e1d5e493f07 (context by lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c)

```text
ART. 2.3.3.1. (vanaf 2008-05-15)
De milieukwaliteitsnormen waaraan de zwemwateren moeten voldoen, zijn bepaald in artikel 1 van deel II van bijlage 2.3.3.
De bemonstering, controle, kwaliteitsbeoordeling en de indeling en kwaliteitsstatus worden uitgevoerd conform artikel 1 tot en met 3 van deel II van bijlage 2.3.3.
```

### flemish-vlarem-ii-1995 p-bc0c5469cbe9103666b05df8 (cited by lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c)

```text
ART. 2.3.7.2.1. (vanaf 2008-05-15)
De Vlaamse ministers bevoegd voor leefmilieu en waterbeleid, en de Vlaamse minster bevoegd voor gezondheidsbeleid wijzen gezamenlijk, uiterlijk op 31 maart van elk kalenderjaar, alle zwemwateren aan. Bij de aanwijzingen worden de aanvang en de duur van het badseizoen bepaald.
```

### flemish-vlarem-ii-1995 p-77429acdab900d1a1e5f00cd (context by lk-e8b14ca5-8aef-462d-a002-d201a7c49b18)

```text
ART. 5.2.2.3.4. (vanaf 2009-03-01)
De exploitant houdt een compostdagboek bij met vermelding van gegevens inzake temperatuurmetingen, data van het omzetten en afoogsten.
```

### flemish-vlarem-ii-1995 p-e8b14ca58aef362d6002d201 (cited by lk-e8b14ca5-8aef-462d-a002-d201a7c49b18)

```text
ART. 5.2.2.3.6. (vanaf 2009-03-01)
In de inrichtingen vermeld in de subrubriek 2.2.3, a) mogen uitsluitend composteerbare afvalstoffen afkomstig van het onderhoud van tuinen en plantsoenen worden aanvaard.
```

### flemish-vlarem-ii-1995 p-ad4420b8574e9971c7577416 (context by lk-e8b14ca5-8aef-462d-a002-d201a7c49b18)

```text
ART. 5.2.2.3bis. 1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in de subrubriek 2.2.3, d) van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d962927103e28698ba772ae8 (context by lk-e8b14ca5-8aef-462d-a002-d201a7c49b18)

```text
| e) | | 4° | | | | | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | N | | B
2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven. Het persen van papier, karton, textiel, kunststoffen, rubber en metaal in een perscontainer op de plaats van inzameling (containerpark) van die afvalstoffen wordt in deze context niet beschouwd als een behandeling van afvalstoffen.
2.2.2. | a) | | inerte afvalstoffen, met een opslagcapaciteit van:
2.2.2. | a) | | 1° | | | | | maximaal 1000 m3 | | | | | | 2 | O,T | | | A
2.2.2. | a) | | 2° | | | | | meer dan 1000 m3 | | | | | | 1 | O,T | B | M2 | A
2.2.2. | b) | | niet-gevaarlijke afvalstoffen uit 2.2.1.c, met een opslagcapaciteit van:
2.2.2. | b) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | b) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | c) | | niet-gevaarlijk schroot, met een opslagcapaciteit van:
2.2.2. | c) | | 1° | | | | | maximaal 10 ton | | | | | | 3 | | | | O
2.2.2. | c) | | 2° | | | | | meer dan 10 ton tot en met 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | c) | | 3° | | | | | meer dan 100 ton tot en met 500 ton | | | | | | 2 | O,T | B | | B
2.2.2. | | | 4° | | | | | meer dan 500 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | d) | | voertuigwrakken met een opslagcapaciteit van:
2.2.2. | d) | | | | | | | uitzonderingen:
2.2.2. | d) | | | | | | | 1° | | | | | ...
2.2.2. | d) | | | | | | | 2° | | | | | In afwijking van de algemeen geldende uitzondering, vermeld in rubriekstitel 2, is het demonteren, klieven, knippen, persen of zagen van voertuigwrakken op de plaats van de productie ingedeeld in deze rubriek 2.2.2.d).
2.2.2. | d) | | 1° | | | | | a)maximaal 25 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 3 | | | | O
2.2.2. | d) | | 1° | | | | | b) maximaal 5 ton voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 3 | | | | O
2.2.2. | d) | | 2° | | | | | a) meer dan 25 ton tot maximaal 100 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 2 | O,T | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c9e0fb7c6da089eb59498de1 (cited by lk-e8b14ca5-8aef-462d-a002-d201a7c49b18)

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

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-a2813122220ef653add589ed (context by lk-e8b14ca5-8aef-462d-a002-d201a7c49b18)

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

