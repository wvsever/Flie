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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a

- inputSha256: `d8cba0d339a0259ec67a0a73d8ba36e556598ebaa754ecd1ff93395cd7eb1d67`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e2c17a683d18253824b0bf2e (context), flemish-vlarem-ii-1995/p-e0e10f44d8d991926264bdb4 (cited), flemish-vlarem-ii-1995/p-b9ec46674464ef73449fedb3 (cited), flemish-vlarem-ii-1995/p-2d5ecdb1b1193f4e9643fb90 (cited), flemish-vlarem-ii-1995/p-1a4c4b4a236960aa177e98a8 (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a","kind":"prohibition","title":"VLAREM II art. 4.2.1.3 §§ 1-3: for classified installations, discharging industrial wastewater into artificial rainwater drains or the rainwater part of a separated sewer is prohibited unless expressly permitted under special permit conditions; discharging class 1 or 2 cooling water into public sewers is prohibited except into the rainwater part of a separated sewer; and discharging domestic wastewater into ordinary surface water or a rainwater drain is prohibited where the public road has a public sewer, unless the permit expressly says otherwise and the outlying-area discharge conditions are met","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0e10f44d8d991926264bdb4","versionStart":"2019-10-01","quote":"§ 1. De lozing van bedrijfsafvalwater in de kunstmatige afvoerwegen voor hemelwater of in het gedeelte van een gescheiden riolering voor de afvoer van hemelwater is verboden, behalve - mits uitdrukkelijke vergunning - indien het bedrijfsafvalwater betreft dat voldoet aan de bijzondere voorwaarden zoals bepaald in de vergunning."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9ec46674464ef73449fedb3","versionStart":"2019-10-01","quote":"§ 2. De lozing van koelwater, ingedeeld in klasse 1 of 2, is verboden in openbare riolering en collectoren, behalve in het gedeelte van een gescheiden riolering, bestemd voor de afvoer van hemelwater."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d5ecdb1b1193f4e9643fb90","versionStart":"2019-10-01","quote":"§ 3. De lozing van huishoudelijk afvalwater in de gewone oppervlaktewateren of in een kunstmatige afvoerweg voor hemelwater is verboden, wanneer de openbare weg van openbare riolering is voorzien, tenzij dat uitdrukkelijk anders is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en op voorwaarde dat de lozingsvoorwaarden voor lozingen in het individueel te optimaliseren buitengebied, vermeld in subafdeling 4.2.8.1, worden nageleefd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."}],"actor":{"text":"Operator of a classified installation or activity that discharges wastewater.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Do not discharge industrial wastewater into rainwater drains or the rainwater part of a separated sewer, class 1 or 2 cooling water into public sewers, or domestic wastewater into surface water or a rainwater drain where the road has a public sewer.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chapter 4.2 applies to the discharge of industrial wastewater, dewatering water and cooling water of rubrics 3.4, 3.5, 3.7 and 3.8, of wastewater from the treatment plants of rubric 3.6 and of domestic wastewater of rubric 3.2.","evidenceIds":["e4"]}],"exceptions":[{"text":"Industrial wastewater meeting special conditions set in an express permit.","evidenceIds":["e1"]},{"text":"Cooling water into the rainwater part of a separated sewer.","evidenceIds":["e2"]},{"text":"Domestic wastewater where the environmental permit expressly provides otherwise and the conditions for discharges in individually optimised outlying areas (subsection 4.2.8.1) are met.","evidenceIds":["e3"]}],"limitations":["Part 4 of VLAREM II applies to classified installations; part 6 contains separate rules for non-classified buildings (already proposed as lk-7016b71a-2f4a-42a2-af92-000000000034 and lk-7016b71a-2f4a-42a2-af92-000000000035), and under art. 4.2.1.1 part 6 also holds the conditions for domestic wastewater from dwellings and for other domestic wastewater up to 600 m3 per year. Art. 4.2.1.1 (version from 8 April 2025) names dewatering water (bemalingswater) next to industrial wastewater as a separate kind of discharge, and § 1 of art. 4.2.1.3 names only industrial wastewater; the passages read do not say that § 1 also covers site dewatering water. See the existing proposition on art. 6.2.1.2 for uncontaminated dewatering water.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The quoted article versions are marked as applying from the date in their heading with no recorded end in the archived table of contents, but force on 9 December 2026, later amendments (several VLAREM II provisions change from 11 December 2026) and the authentic Belgian Official Gazette text were not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."]}
```

## lk-1129938a-9706-4715-98d3-de5154ae4b72

- inputSha256: `38a6f75955d555b1d56f382677800c30defaa2008e5a60c34c49820e28c3d903`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a4c71208efb69baa6507bc67 (context), flemish-vlarem-ii-1995/p-cd3534fa18b591974dfbb630 (cited), flemish-vlarem-ii-1995/p-7e1ca4313060913858131773 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1129938a-9706-4715-98d3-de5154ae4b72","kind":"threshold","title":"VLAREM II annex 1, rubric 29.5.4 (version from 3 November 2026): installations for blasting metals or metal objects, or blasting with sand or other products, are classified by installed motive power (class 3 from 5 kW, class 2 above 200 kW in an industrial area or above 100 kW elsewhere, class 1 above 1,000 kW in an industrial area or above 500 kW elsewhere); blasting of a building or another fixed structure is excluded from the rubric","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"29.5.4. | inrichtingen voor het stralen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of een andere vaste constructie) met een geïnstalleerde totale drijfkracht van:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O\nb) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A\nb) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | B\nb) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | B"}],"actor":{"text":"The operator of a blasting installation (for example a contractor's own blasting workshop).","evidenceIds":["e1"]},"action":{"text":"The blasting installation is classified in class 3, 2 or 1 of rubric 29.5.4 according to its total installed motive power and whether it lies wholly in an industrial area.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The rubric covers installations for blasting metals or metal objects, or blasting with sand or other products, classified by total installed motive power and by location in or outside an industrial area.","evidenceIds":["e1"]}],"exceptions":[{"text":"Blasting of a building or another fixed structure is excluded from rubric 29.5.4, so façade or structure blasting on site is not classified under this rubric (other rubrics or rules may still apply).","evidenceIds":["e1"]}],"quantities":[{"text":"Class 3: 5 kW to 200 kW in an industrial area, 5 kW to 100 kW wholly or partly outside one.","evidenceIds":["e2"]},{"text":"Class 2: more than 200 kW to 1,000 kW in an industrial area, more than 100 kW to 500 kW elsewhere.","evidenceIds":["e3"]},{"text":"Class 1: more than 1,000 kW in an industrial area, more than 500 kW elsewhere.","evidenceIds":["e4"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubric 29.5.4 is shown in the annex 1 version headed 'Rubriek 21 tot 29.5.10. (vanaf 2026-11-03)'; whether it is still in force on 9 December 2026 was not verified. The rows for 3° b) of rubric 29.5.3 and 29.5.4 have identical wording, so the class-1 row quoted here also occurs at the start of the passage for rubric 29.5.3.","Only the description and the class (1, 2 or 3) are read from each row; what each class requires (notification or environmental permit) follows from the Decree on the environmental permit, not read here, and the further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","Not established here: whether façade blasting on site is covered by other rules (noise, dust, asbestos, waste, the Codex on well-being at work); the exclusion only takes it out of this rubric.","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-1552a91d-9974-4626-a675-616905e223b6

- inputSha256: `e194487ddb9bbd2816870f63b2caa7dedbc5a12bae65b5b281472b398ee973c3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0757740560e4a7619726e12c (context), flemish-vlarem-ii-1995/p-c80de41d10af3293dd2dcbae (cited), flemish-vlarem-ii-1995/p-4aeaca627ce4744b4b4277bc (cited), flemish-vlarem-ii-1995/p-da569a922f88b1773fe8e3f6 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1552a91d-9974-4626-a675-616905e223b6","kind":"obligation","title":"Flemish VLAREM II arts. 5.6.1.1.12-5.6.1.1.13 (storage of flammable liquids, rubric 6.4): the operator holds certificates for the construction proofs, inspections and tests prescribed by the section, stating the codes of good practice used, the checks made and the relevant findings, and keeps them available to the supervisor; tanks are transported, placed and connected according to the applicable Belgian or European standards","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c80de41d10af3293dd2dcbae","versionStart":"2015-06-01","quote":"De exploitant beschikt aangaande de bouwbewijzen, keuringen en beproevingen die door deze afdeling zijn voorgeschreven, over attesten waarin de gebruikte codes van goede praktijk, de uitgevoerde controles en de relevante vaststellingen duidelijk vermeld zijn."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c80de41d10af3293dd2dcbae","versionStart":"2015-06-01","quote":"Hij houdt de vermelde attesten steeds ter beschikking van de toezichthouder."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aeaca627ce4744b4b4277bc","versionStart":"2015-06-01","quote":"Met behoud van de toepassing van dit hoofdstuk, gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c80de41d10af3293dd2dcbae","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.12. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"}],"actor":{"text":"The operator of a classified storage of flammable liquids. Art. 5.6.1.1.13 is worded in the passive and names no addressee; whoever transports, places and connects the tanks carries it out in practice.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Holds and keeps available certificates of construction, inspections and tests, and has tanks transported, placed and connected according to the applicable standards.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The certificates concern the construction proofs, inspections and tests that the section prescribes.","evidenceIds":["e1"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels labelled GHS02 are classified under rubric 17.3 instead (diesel, gas oil, light heating oil and similar liquids with a flash point of 55 °C or more under rubric 17.3.2.1.1).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"The certificates are kept available to the supervisor at all times.","evidenceIds":["e2"]}],"quantities":[{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1. For comparison, rubric 17.3.2.1.1: 100 kg up to 20 tonnes class 3 (5 to 20 tonnes when serving a dwelling), more than 20 up to 500 tonnes class 2, more than 500 tonnes class 1.","evidenceIds":["e5","e6","e9","e10"]}],"limitations":["Research package rq-3bbb36bcb5d1053d4266ad364c46e1cb (flemish-vlarem-ii-1995). Assigned passages p-c80de41d10af3293dd2dcbae, p-4aeaca627ce4744b4b4277bc.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.12 (version from 1 June 2015) and art. 5.6.1.1.13 (version from 1 June 2015) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, context passage p-3635f90ffdd36990cb507b64). Classification (phase-2 follow-up): annex 1 (classification list, version from 3 November 2026, Codex article versions 1553163 for rubrics 4-7.14 and 1553166 for rubrics 16-18.7, archived as readable per-rubric copies) is now quoted for rubrics 6.4 and 17.3.2.1.1; Codex shows no later or announced version of these parts on 9 December 2026. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point as stated on its label or safety data sheet, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of 'brandbare vloeistoffen' sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. The art. 1.1.2 versions of 11 and 12 December 2026 leave these definitions unchanged (compared word for word with the saved copies on 10 December 2026); the version from 12 December 2026 is quoted. A GHS02-labelled diesel, gas oil or heating oil stored in the same depot falls under rubric 17.3.2.1.1, for which chapter 5.17 has its own rules (for example lk-a8c8df04 on bund capacity).","Phase-2 follow-up: the 2025 versions of arts. 5.6.1.2.6 and 5.6.1.3.3 (report of the construction check, or a declaration of conformity per series-built tank, under annex 5.17.2) and 5.6.1.2.7 and 5.6.1.3.4 (checks before placement and before first use under a recognised expert) were read; Codex shows them as current on 9 December 2026. The inspection certificates and the green/orange/red filling label are proposed in lk-6fdadc6a-677f-4814-8051-e6d010cd6126. The periodic inspections and their intervals (arts. 5.6.1.2.8 and 5.6.1.3.14) were not claimed. The applicable Belgian or European standards are not named.","For Flie: an installer that places or connects a tank could attach the certificates and test reports to the work order so the client receives them at handover; Flie does not judge whether they are complete.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-189406a7-bc38-4f11-a484-00abfcd5bf3d

- inputSha256: `7f9fb90c796ac386626b3ffdfacf8fe7c128ef5b5b4d759be65d4349e4f504b8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-17031be3c8fba332794300aa (context), flemish-vlarem-ii-1995/p-f522ea02bfad44a43dd99d94 (cited), flemish-vlarem-ii-1995/p-e50cdda28c7dbd3483c85b83 (context), flemish-dabm-decree-1995/p-726c8a726f96d8ab662d07fe (context), flemish-dabm-decree-1995/p-3ba4554a7fab5e107f0d3313 (cited), flemish-dabm-decree-1995/p-291f56bf02cf85c506305669 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-189406a7-bc38-4f11-a484-00abfcd5bf3d","kind":"threshold","title":"VLAREM II annex 1, rubric 55.1 (version from 3 November 2026 to 25 September 2027): foundation borings, borings for monitoring wells for soil and groundwater analyses or for environmental conditions, borings to meet legal obligations and geotechnical borings up to 2.5 m below ground level are not classified under rubric 55.1; outside protection zone type III deeper geotechnical borings and borehole thermal energy storage borings no deeper than the depth criterion of annex 2quinquies are not classified either; other vertical borings are class 3 up to the depth criterion outside zone III, class 2 if deeper or inside zone III (less than 500 m), and borings from 500 m are class 1 (rubric 55.2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | 3\n2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | 2 | W | N"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | 1 | W,N | N"},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist"},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist"}],"actor":{"text":"Whoever has a vertical boring made that is not a boring of rubric 52, 53, 54 or 55.3 (for example a geothermal heat-pump borehole or a geotechnical boring for a building project).","evidenceIds":["e1"]},"action":{"text":"Must notify (class 3) or obtain an environmental permit (class 2 or 1) for the boring according to rubric 55.1 or 55.2, unless the boring is one of the non-classified types.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Not classified under rubric 55.1: borings for monitoring wells for soil and groundwater analyses, borings for monitoring wells to meet environmental conditions for operating installations, borings to meet legal obligations, foundation borings, and geotechnical borings for ground-stability research up to 2.5 m below ground level.","evidenceIds":["e1"]},{"text":"Not classified under rubric 55.1 outside protection zone type III: geotechnical borings deeper than 2.5 m, and borings for borehole thermal energy storage no deeper than the depth criterion on the map of annex 2quinquies.","evidenceIds":["e2"]}],"quantities":[{"text":"Other vertical borings: class 3 up to the depth criterion and outside protection zone type III; class 2 if deeper than the criterion or inside protection zone type III, with a depth of less than 500 m.","evidenceIds":["e3"]},{"text":"Borings from 500 m below ground level not classified in 53.6.3: class 1 (rubric 55.2).","evidenceIds":["e4"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubrics 46 to 56.2 are shown in the annex 1 version headed 'Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)'. Codex lists a later version from 26 September 2027 whose text is not archived, so the thresholds may change from that date. Whether the archived version is in force on 9 December 2026 was not verified against the Belgian Official Gazette.","Only the description and the class (1, 2 or 3; class 3 is a notification, classes 1 and 2 need an environmental permit) are read from each row; the further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","The depth criterion is a map in annex 2quinquies, not part of the quoted text. Drilling for these borings may be reserved to a VLAREL-recognised drilling company (discipline for vertical borings of rubric 55.1, lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b); non-classified borings also fall under part 6 of VLAREM II (art. 6.9.1.x, see research result P1-090). Neither was re-checked here.","The non-classified borings are taken out of rubric 55.1 only; a related activity can still fall under another rubric (for example pumping groundwater from a well under rubric 53).","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-1897df65-3477-4f58-8505-ffa5150911d7

- inputSha256: `a92351eda61e8e73d05615c6895f9701ea95aae2d4b60fbf6f1a9dfc5547dd62`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-201430e6108c892b7088d560 (context), flemish-vlarem-ii-1995/p-d6eb4f121fc17f4de327100e (cited), flemish-vlarem-ii-1995/p-49485fc9ef475d381f7fc595 (cited), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (cited), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (context), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-db3c3675f6f960b55a3167a5 (cited), flemish-vlarem-ii-1995/p-11da2751c659d1575dd4e89d (cited), flemish-vlarem-ii-1995/p-8687630e38d85738c443e568 (cited), flemish-vlarem-ii-1995/p-c4875976d2ba53a0357235c5 (context), flemish-vlarem-ii-1995/p-8ec21e11a4ba8fa5d05b60e3 (context), flemish-vlarem-ii-1995/p-725efafd3b85f63f3e659451 (cited), flemish-vlarem-ii-1995/p-734d9dc076b33c99e85c211a (cited), flemish-vlarem-ii-1995/p-da3757e6f797170f40884a2f (cited), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (context), flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (context), flemish-vlarem-ii-1995/p-a636efc2cbda2bce2197cbb0 (cited), flemish-vlarem-ii-1995/p-1ce30c8210fef96fa74e0b67 (cited), flemish-vlarem-ii-1995/p-50f8fa1db5cb2a9814d9ebf9 (cited), flemish-vlarem-ii-1995/p-ffcd7dc2ffd53049c7630b34 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-0b93a1b4e6a5e09a58472443 (context), flemish-vlarem-ii-1995/p-d3fd8573a377fb5130632281 (cited), flemish-vlarem-ii-1995/p-0a95d3cce81cec2c4b4dc4a5 (context), flemish-vlarem-ii-1995/p-223087ae37642202a3e71fc6 (context), flemish-vlarem-ii-1995/p-88e819f3bbeb143290e03574 (cited), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1897df65-3477-4f58-8505-ffa5150911d7","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.4 § 2, 5.6.1.2.5 § 2, 5.17.4.2.4 § 2 and 5.17.4.2.5 § 2 (underground tanks buried directly or placed in a pit, versions from 1 January 2025): every tank has a permanent leak-detection system meeting annex 5.17.3, except reinforced thermosetting plastic or stainless steel tanks built before 1 January 2025, outside a water-catchment area or protection zone, with an individual capacity below 10,000 l (flammable liquids and group 2 dangerous liquids) or below 5,000 l (other dangerous liquids)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6eb4f121fc17f4de327100e","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71137739682a5404e5cde1e2","versionStart":"2025-01-01","quote":"§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db3c3675f6f960b55a3167a5","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.5. (vanaf 2025-01-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8687630e38d85738c443e568","versionStart":"2025-01-01","quote":"§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-725efafd3b85f63f3e659451","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.4. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da3757e6f797170f40884a2f","versionStart":"2025-01-01","quote":"§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da3757e6f797170f40884a2f","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a636efc2cbda2bce2197cbb0","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.5. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-50f8fa1db5cb2a9814d9ebf9","versionStart":"2025-01-01","quote":"§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-49485fc9ef475d381f7fc595","versionStart":"2025-01-01","quote":"Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-11da2751c659d1575dd4e89d","versionStart":"2025-01-01","quote":"Houders die in een groeve worden geplaatst"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-734d9dc076b33c99e85c211a","versionStart":"2025-01-01","quote":"Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ce30c8210fef96fa74e0b67","versionStart":"2025-01-01","quote":"Houders die in een groeve worden geplaatst"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3fd8573a377fb5130632281","quote":"Subafdeling 5.6.1.2. Opslag van brandbare vloeistoffen in ondergrondse houders"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-88e819f3bbeb143290e03574","quote":"Subafdeling 5.17.4.2. Opslag van gevaarlijke vloeistoffen in ondergrondse houders"}],"actor":{"text":"Operator of a classified underground tank for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4), buried directly in the ground or placed in a pit.","evidenceIds":["e2","e4","e6","e9","e10","e11","e12","e13","e14","e15","e16","e17"]},"action":{"text":"Equips every such tank with a permanent leak-detection system; art. 5.17.4.2.4 § 2 (dangerous liquids, buried directly) adds that the system meets the corresponding provisions of annex 5.17.3.","evidenceIds":["e2","e4","e6","e7","e9"]},"exceptions":[{"text":"Flammable liquids: no obligation for reinforced thermosetting plastic or stainless steel tanks built before 1 January 2025, located outside a water-catchment area or protection zone, with an individual capacity below 10,000 l.","evidenceIds":["e2","e4"]},{"text":"Dangerous liquids: the same exemption applies below 5,000 l, or below 10,000 l for tanks storing group 2 dangerous liquids.","evidenceIds":["e6","e9"]}],"timing":[{"text":"Article versions from 1 January 2025; the exemption concerns tanks built before that date.","evidenceIds":["e1","e3","e5","e8","e2","e6"]}],"quantities":[{"text":"Exemption thresholds: individual water capacity below 10,000 l (flammable liquids, group 2 dangerous liquids) or below 5,000 l (other dangerous liquids).","evidenceIds":["e2","e6","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.4, 5.6.1.2.5, 5.17.4.2.4 and 5.17.4.2.5 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","Tanks that count as existing tanks or that became classified on 1 June 2015 have their own leak-detection exemptions (see the proposition on arts. 5.6.1.2.11 § 5, 5.6.1.2.12 § 3, 5.17.4.2.11 § 6 and 5.17.4.2.12 § 3). What a permanent leak-detection system is (acoustic and visual signal) is set in annex 5.17.3.","Of the four paragraphs only art. 5.17.4.2.4 § 2 itself names annex 5.17.3. For the other three the link to that annex follows from arts. 5.6.1.1.14 (p-c6a3338c6e1a5a4193a5d705, read as context) and 5.17.4.1.21 (lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4), under which leak-detection systems are made and checked according to annex 5.17.3.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4

- inputSha256: `5faab44d005ee434b1061cd251bda40a5c9f40b4d1d34397ae3faec824a7f6f0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-77878aa4724510438b539c7d (context), flemish-vlarem-ii-1995/p-5ef71edd6efdaf71a703d209 (cited), flemish-vlarem-ii-1995/p-2ff500f71fd29374388142db (cited), flemish-vlarem-ii-1995/p-34c43b57ae46c4c0caa471a7 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4","kind":"obligation","title":"VLAREM II arts. 5.17.4.1.17 and 5.17.4.1.21 (stores of dangerous liquids, versions from 1 January 2025): overfill-prevention systems and leak-detection systems are made under a code of good practice of annexes 5.17.7 and 5.17.3 respectively; their construction control follows those annexes, the operator holds the construction-control report (individually built system) or a declaration of conformity per system (series-built, one prototype inspection per model), and each system carries an identification plate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"ART. 5.17.4.1.17. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie vervaardigde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"ART 5.17.4.1.21. (vanaf 2025-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde lekdetectiesystemen kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd lekdetectiesysteem over een verklaring van conformiteit conform bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"Op elk lekdetectiesysteem wordt een kenplaat aangebracht conform bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."}],"actor":{"text":"Operator of a classified store of dangerous liquids with an overfill-prevention system or leak-detection system.","evidenceIds":["e3","e8","e11"]},"action":{"text":"Uses systems made under a code of good practice of annex 5.17.7 (overfill) or annex 5.17.3 (leak detection) and holds the construction-control report or declaration of conformity; each system carries an identification plate.","evidenceIds":["e2","e3","e4","e5","e7","e8","e9","e10"]},"conditions":[{"text":"Series-built systems may be checked by one prototype inspection per model; the operator then holds a declaration of conformity for each system.","evidenceIds":["e4","e9"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.17.4.1.17 and 5.17.4.1.21 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Section 5.17.4 applies to stores of dangerous liquids classified under rubric 17 (scope in art. 5.17.4.1.1, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); subsection 5.17.4.2 covers underground tanks and 5.17.4.3 above-ground tanks. Groups 1, 2 and 3 of dangerous liquids are defined in art. 1.1.2, which was not re-read; whether a given tank is classified, and in which class, was not verified.","The annexes apply to systems built from 1 January 2025; older systems follow the earlier annexes, with the alarm-whistle and single-signal transitions described in the annex 5.17.3 and 5.17.7 propositions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae

- inputSha256: `324232992a35b4925fceb870f3b9895480898be5dba7a6286c729cd4d0125dad`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8fd9bf1f5938e6455e0a5c59 (context), flemish-vlarem-ii-1995/p-eaa4555c75b276f1ba6e29dc (cited), flemish-vlarem-ii-1995/p-600883dd85b882527207f3e8 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-2a1e70f94722b5347f742966 (context), flemish-vlarem-ii-1995/p-7a35ec4dea494716b8d145bf (cited), flemish-vlarem-ii-1995/p-2f86736cd593167aa248f475 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae","kind":"obligation","title":"VLAREM II art. 4.1.7.1 (version from 23 February 2017): unless the applicable rules or the environmental permit provide otherwise, bulk solids containing leachable substances of annex 2B or hazardous products under the CLP Regulation must be stored on a liquid-tight floor with a collection system; not applicable to landfills","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eaa4555c75b276f1ba6e29dc","versionStart":"2017-02-23","quote":"Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eaa4555c75b276f1ba6e29dc","versionStart":"2017-02-23","quote":"moeten vaste stoffen in bulk, die uitloogbare stoffen van bijlage 2B en gevaarlijke producten volgens de CLP-verordening bevatten, worden opgeslagen op een vloeistofdichte ondergrond, voorzien van een opvangsysteem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eaa4555c75b276f1ba6e29dc","versionStart":"2017-02-23","quote":"Deze bepaling is niet van toepassing op afvalstortplaatsen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7a35ec4dea494716b8d145bf","versionStart":"2017-02-23","quote":"Bijlage 2B LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN GRONDWATER"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7a35ec4dea494716b8d145bf","versionStart":"2017-02-23","quote":"7. | minerale oliën en koolwaterstoffen"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7a35ec4dea494716b8d145bf","versionStart":"2017-02-23","quote":"1) | De volgende metalloïden en metalen, alsook verbindingen ervan: 1. | zink 2. | koper 3. | nikkel 4. | chroom 5. | lood"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7a35ec4dea494716b8d145bf","versionStart":"2017-02-23","quote":"4. | stoffen die in of via het water een kankerverwekkende, mutagene of teratogene werking hebben"}],"actor":{"text":"The operator of a classified installation that stores solids in bulk.","evidenceIds":["e2","e4"]},"action":{"text":"Stores bulk solids that contain leachable substances of annex 2B and hazardous products under the CLP Regulation on a liquid-tight floor with a collection system.","evidenceIds":["e2"]},"conditions":[{"text":"Annex 2B (list of dangerous substances for discharge into groundwater) names, among others, in list I mineral oils and hydrocarbons and substances with a carcinogenic, mutagenic or teratogenic effect in or via water, and in list II metals and their compounds such as zinc, copper, nickel, chromium and lead.","evidenceIds":["e5","e6","e7","e8"]}],"exceptions":[{"text":"Other applicable rules or the environmental permit may provide otherwise.","evidenceIds":["e1"]},{"text":"Not applicable to landfills.","evidenceIds":["e3"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-eaa4555c75b276f1ba6e29dc; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.7.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.7.1 and art. 3.1.1 (both from 23 February 2017) and of annex 2 with annex 2B (from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.7.1, art. 3.1.1 or annex 2 with annex 2B (the industrial-emissions decree repeals annex 1.1.2, not annex 2B). The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 202 (p-900424043dbf1fbbc48d7a8d) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in art. 4.1.7.1, its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1, and its art. 544 (p-a03333d2323e911495279edd) inserts annex 2 into VLAREM II, but the archived copy holds only the headings of that decree's annexes, not their text. The decrees that wrote the rest of art. 4.1.7.1 were not traced in the archive, so that wording and the text of annex 2 with annex 2B still rest on Codex.","The Dutch text joins the two kinds of content with 'en' ('uitloogbare stoffen van bijlage 2B en gevaarlijke producten'); whether both must be present or either suffices is not clear from the passage and was not resolved by reading annex 2B. Phase 2 (9 December 2026): annex 2B was read (p-7a35ec4dea494716b8d145bf and p-2f86736cd593167aa248f475 of flemish-vlarem-ii-1995). It lists families and groups of substances, not concentrations, so it does not say from which content a bulk material counts as containing 'leachable substances'; that threshold was not found in the archive.","For Flie: relevant to a yard storing, for example, contaminated soil, tar-containing rubble or metal-bearing residues in bulk; Flie can record the storage location the office enters, not classify the material.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-1e9b9015-0166-45d9-adf1-691ab5e839e0

- inputSha256: `8b1dd3dc6118224c6b33ca84bb8119cfc69a0aac00ffa83829d486b4e5556ee3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-89adb266b24b90d8eaf084f0 (cited), flemish-vlarem-ii-1995/p-344d2acc6424eb3f1c86cf79 (cited), flemish-vlarem-ii-1995/p-ae2463e9880941c278caabf4 (cited), flemish-vlarem-ii-1995/p-36f3df8fa4033bb7f3af6812 (cited), flemish-vlarem-ii-1995/p-0852d0c945efa0be7ca642f6 (cited), flemish-vlarem-ii-1995/p-dbf8cc3216ae0602702e5d5b (context), flemish-vlarem-ii-1995/p-4f413e0598b86dc694f12ed4 (context), flemish-vlarem-ii-1995/p-b95b1a92e573493492d2bc08 (context), flemish-vlarem-ii-1995/p-65acd787428e85290efed60b (cited), flemish-vlarem-ii-1995/p-80dd5837db061cfd140ad471 (context), flemish-vlarem-ii-1995/p-63760dffdb558c0babdaa1c1 (context), flemish-vlarem-ii-1995/p-ff4b6a4e009c3c82c3d3037f (cited), flemish-vlarem-ii-1995/p-be6e023e597e4fd96d7edcff (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1e9b9015-0166-45d9-adf1-691ab5e839e0","kind":"threshold","title":"Flemish VLAREM II art. 4.5.3.1 (noise of new class 1 and 2 installations and of changes to existing ones): the specific outdoor noise is limited, depending on the original ambient LA95,1h, to that ambient level minus 5 dB(A) and the annex 4.5.4 guide values (when ambient is at or above the annex 2.2.1 guide value), to the ambient level and the annex 4.5.4 guide values minus 5 dB(A) (when lower, in areas 1°, 4°, 6° or 7° of annex 2.2.1), or to the annex 4.5.4 guide values minus 5 dB(A) (when lower, in areas 2°, 3°, 5°, 8°, 9° or 10°); installations sharing a wall or floor with inhabited rooms keep indoor noise, windows and doors closed, to the annex 2.2.2 guide values minus 3 dB(A)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-344d2acc6424eb3f1c86cf79","versionStart":"2014-10-04","quote":"§ 1. LA95,1h van het oorspronkelijke omgevingsgeluid is gelijk aan of hoger dan de richtwaarde van bijlage 2.2.1 bij dit besluit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-344d2acc6424eb3f1c86cf79","versionStart":"2014-10-04","quote":"In dat geval moet het specifieke geluid, in open lucht voortgebracht door de nieuwe inrichting of door het geheel, respectievelijk door het onderdeel van een bestaande inrichting dat het voorwerp van een verandering heeft uitgemaakt, beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid verminderd met 5 dB(A) enerzijds alsmede tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden anderzijds."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae2463e9880941c278caabf4","versionStart":"2014-10-04","quote":"§ 2. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 1°, 4°, 6° of 7° van de bijlage 2.2.1 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae2463e9880941c278caabf4","versionStart":"2014-10-04","quote":"beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid enerzijds en tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A) anderzijds."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36f3df8fa4033bb7f3af6812","versionStart":"2014-10-04","quote":"§ 3. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 2°, 3°, 5°, 8°, 9° of 10° van de bijlage 2.2.1 bij dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36f3df8fa4033bb7f3af6812","versionStart":"2014-10-04","quote":"beperkt worden tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A)."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0852d0c945efa0be7ca642f6","versionStart":"2014-10-04","quote":"§ 4. Onverminderd de bepalingen van § 1, 2 en 3 moeten nieuwe inrichtingen van klasse 1 of 2, alsmede veranderingen van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken voldoen aan volgende bepalingen:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0852d0c945efa0be7ca642f6","versionStart":"2014-10-04","quote":"Het specifieke geluid binnenshuis van de inrichting gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn, dient beperkt te worden tot de in bijlage 2.2.2 bij dit besluit bepaalde richtwaarden verminderd met 3 dB(A)."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89adb266b24b90d8eaf084f0","versionStart":"2014-10-04","quote":"ART. 4.5.3.1. (vanaf 2014-10-04)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"GEBIED | MILIEUKWALITEITSNORMEN IN dB(A) IN OPEN LUCHT\nOverdag | ‘s Avonds | ‘s Nachts"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"1˚ Landelijke gebieden en gebieden voor verblijfsrecreatie | 40 | 35 | 30"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"4˚ Woongebieden | 45 | 40 | 35"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"5˚ Industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 60 | 55 | 55"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"10° Agrarische gebieden | 45 | 40 | 35"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"Opmerking: Als een gebied valt onder twee of meer punten van de tabel dan is in dat gebied de hoogste milieukwaliteitsnorm van toepassing."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff4b6a4e009c3c82c3d3037f","quote":"| Richtwaarden in dB(A) voor binnenshuis\nGebied | overdag | ‘s avonds | ’s nachts\n1° landelijke gebieden en gebieden voor verblijfsrecreatie | 30 | 25 | 25\n2° industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 36 | 31 | 31\nwoongebieden en alle andere gebieden uitgezonderd deze sub 1° en sub 2° | 33 | 28 | 28"}],"actor":{"text":"The operator of a new class 1 or 2 installation, or of a changed part of an existing class 1 or 2 installation.","evidenceIds":["e2","e7","e9"]},"action":{"text":"Limits the specific noise produced outdoors, and indoors in adjoining inhabited rooms, to the levels derived from the ambient noise and the annex guide values.","evidenceIds":["e2","e4","e6","e8"]},"conditions":[{"text":"The outdoor limit depends on whether the original ambient LA95,1h is at or above the annex 2.2.1 guide value or lower, and on the area type of annex 2.2.1.","evidenceIds":["e1","e3","e5"]},{"text":"The indoor limit applies where the installation shares a wall or floor with inhabited rooms, measured with windows and doors closed.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Ambient LA95,1h minus 5 dB(A); annex 4.5.4 guide values minus 5 dB(A); annex 2.2.2 indoor guide values minus 3 dB(A).","evidenceIds":["e2","e4","e6","e8"]},{"text":"Annex 2.2.1 outdoor values in dB(A) (day / evening / night), for example: rural areas and holiday-residence areas 40/35/30; residential areas 45/40/35; agricultural areas 45/40/35; industrial, service, public-facility areas and extraction areas during extraction 60/55/55; where an area falls under several rows the highest value applies.","evidenceIds":["e10","e11","e12","e13","e14","e15"]},{"text":"Annex 2.2.2 indoor guide values in dB(A) (day / evening / night): rural and holiday-residence areas 30/25/25; industrial, service and public-facility areas 36/31/31; residential and all other areas 33/28/28.","evidenceIds":["e16"]}],"limitations":["Research package rq-8826e021a271aa861ead8cd6de6369e7 (§§ 1-2) and rq-8d3da36a5c2f0b91ce9b70406ea19634 (§§ 3-4) (flemish-vlarem-ii-1995). Assigned passages p-89adb266b24b90d8eaf084f0, p-344d2acc6424eb3f1c86cf79, p-ae2463e9880941c278caabf4, p-36f3df8fa4033bb7f3af6812, p-0852d0c945efa0be7ca642f6.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 4.5.3.1 (version from 4 October 2014) as the current version, with no later or announced future version. Annex 2.2.1 is cited in its version from 4 October 2014 and annex 2.2.2 in its version without a start date (inserted by the decree of 19 January 1999 from 1 May 1999), both current on that date. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Section 4.5.3 is headed 'Voorwaarden voor nieuwe inrichtingen van klasse 1 en 2 en voor veranderingen van bestaande inrichtingen van klasse 1 en 2'. Phase-2 follow-up: annexes 2.2.1 and 2.2.2 are now quoted; only some rows of annex 2.2.1 are repeated here, the others (areas 2°, 3°, 6°-9°) are in the same passage. Wording difference, recorded with both readings: art. 4.5.3.1 calls the annex 2.2.1 values 'richtwaarde(n)' (guide values), while annex 2.2.1 heads its table 'MILIEUKWALITEITSNORMEN IN dB(A) IN OPEN LUCHT' (environmental quality standards); the numbers are the same table either way, so no value differs. The annex 4.5.4 values and day, evening and night periods were not re-read here. Exceptions in other articles of chapter 4.5 (for example for temporary activities or construction works) were not examined.","The annex 4.5.4 guide values and the rules for existing installations are proposed in concurrent batches (lk-30dbf77f-69c0-43b4-919b-6fca63a13f1d, lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d); they were not re-read here.","Construction works on a site are not, as such, classified installations; this article concerns installations such as a company depot, workshop or classified crushing plant. Municipal noise and working-hour rules (REG-bc1cc87f) are separate.","For Flie: no noise measurement or computation belongs in Flie. At most the office records a depot's permit conditions as the company's own data (ADR 0036 site permits).","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-22f89633-660f-4684-ac77-139c33896d7d

- inputSha256: `c4dab2e1fc2034ce3326c27d24e3dd2c11eb3bbedefee72c17203489be4e965c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-599b3be0ed38b2c2bf51e60c (context), flemish-vlarem-ii-1995/p-79d652f0e63ca83410c6a23e (cited), flemish-vlarem-ii-1995/p-968c4f301acbc7ed3dced8ac (context), flemish-vlarem-ii-1995/p-7effc43565faaf2df9cda26a (cited), flemish-vlarem-ii-1995/p-c277a5d3b6437fbc31e032ca (cited), flemish-vlarem-ii-1995/p-12b3b020f55841c39f8fa13a (context), flemish-vlarem-ii-1995/p-2ee4d8bf7903dc8d94b6c228 (context), flemish-vlarem-ii-1995/p-46f5e9aff12824bf6d02c9a3 (cited), flemish-vlarem-ii-1995/p-0d6efa5e2e392e4905e18222 (context), flemish-vlarem-ii-1995/p-d4ead5ad16b8014282764032 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (cited), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-22f89633-660f-4684-ac77-139c33896d7d","kind":"deadline","title":"VLAREM II arts. 5.6.1.3.19 §§ 2-3 and 5.17.4.3.21 § 3 (above-ground tanks for flammable and dangerous liquids, versions from 1 January 2025): a professionally repaired above-ground tank for flammable liquids is used again only after a certificate from an environmental expert, a competent expert or, for heating storage, a recognised fuel-oil technician; on permanent decommissioning a tank is emptied, cleaned and removed within 36 months, without prejudice to the VLAREMA, or if removal is materially impossible emptied and cleaned with explosion-protection and soil and groundwater measures in consultation with such an expert, and since 1 June 2015 the expert or technician certifies that decommissioning followed the rules of the trade","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79d652f0e63ca83410c6a23e","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.19. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7effc43565faaf2df9cda26a","versionStart":"2025-01-01","quote":"§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c277a5d3b6437fbc31e032ca","versionStart":"2025-01-01","quote":"§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c277a5d3b6437fbc31e032ca","versionStart":"2025-01-01","quote":"Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd en gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c277a5d3b6437fbc31e032ca","versionStart":"2025-01-01","quote":"Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46f5e9aff12824bf6d02c9a3","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.21. (vanaf 2025-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03e73f6c3f5f174fa8148992","versionStart":"2025-01-01","quote":"§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03e73f6c3f5f174fa8148992","versionStart":"2025-01-01","quote":"Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03e73f6c3f5f174fa8148992","versionStart":"2025-01-01","quote":"Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus."}],"actor":{"text":"Operator of a classified above-ground tank for flammable or dangerous liquids; the environmental expert, competent expert or, for heating storage, recognised fuel-oil technician.","evidenceIds":["e2","e3","e7"]},"action":{"text":"Re-uses a repaired tank only after an expert certificate, and on permanent decommissioning empties, cleans and removes the tank within 36 months, or empties and cleans it in place with the necessary safety measures where removal is materially impossible; the expert certifies the decommissioning.","evidenceIds":["e2","e3","e4","e5","e7","e8","e9"]},"conditions":[{"text":"Decommissioning applies whether or not because of leaks and is without prejudice to the VLAREMA (decision of 17 February 2012 on materials and waste).","evidenceIds":["e3","e7"]},{"text":"Where removal is materially impossible the work is done in consultation with the expert or technician and measures are taken for explosion protection and to prevent soil and groundwater pollution.","evidenceIds":["e4","e8"]}],"timing":[{"text":"Within 36 months of permanent decommissioning; certificates from 1 June 2015.","evidenceIds":["e3","e7","e5","e9"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e6"]}],"quantities":[{"text":"36 months.","evidenceIds":["e3","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.3.19 and 5.17.4.3.21 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Art. 5.17.4.3.21 § 2 (re-use after repair for dangerous liquids, p-d4ead5ad16b8014282764032) and § 1 of both articles (measures when leaks are found) lie outside this batch and were read as context only. Unlike underground tanks, the above-ground text does not require filling with inert material when removal is impossible.","Relevant to demolition and renovation work that removes tanks; waste and soil rules apply separately and were not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-23148df0-7bd1-44a4-8920-78446336e1f4

- inputSha256: `179c30a076c647e8d5b36782e3f26239277dd104165d308b6a3bb4dafc2a2373`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e9d07d7d5fcb08f12e22c0db (context), flemish-vlarem-ii-1995/p-b67e08f980da06907f2109f7 (cited), flemish-vlarem-ii-1995/p-f9cffd465bfceeb4e3e3db94 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23148df0-7bd1-44a4-8920-78446336e1f4","kind":"obligation","title":"VLAREM II annex 5.28 (version from 1 October 2019), chapter I, binding through art. 5.28.2.3, § 2, a) and art. 5.28.4.3, § 2, 1°: manure cellar base slab construction","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"De grondplaat is een betonplaat, die minstens licht gewapend moet zijn en een dikte heeft van minimum 15 cm."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"een cement met een hoge sulfaatbestendigheid en low alkali moet gebruikt worden;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"maximum water-cementfaktor van 0,5 en een minimum cementgehalte van 300 kg per m3;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"het beton behoort minstens tot sterkteklasse C 25/30;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b67e08f980da06907f2109f7","versionStart":"2019-10-01","quote":"De ontwerper dient rekening te houden met de draagkracht en de zettingsgevoeligheid van de grond en met al de krachten, die zullen aangrijpen op de plaat."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"}],"actor":{"text":"The operator of a slurry store in a classified animal-manure installation (subrubric 28.2) or of a store for other liquid fertilisers (rubric 28.4), who must have the store built to these rules of good workmanship; the designer and builder carry them out.","evidenceIds":["e6","e8","e10"]},"action":{"text":"Build the base slab as at least lightly reinforced concrete of minimum 15 cm, with high sulphate-resistant low-alkali cement, designed for soil bearing capacity, settlement and all acting forces.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The rules bind through art. 5.28.2.3, § 2, a) for slurry stores of installations in subrubric 28.2, and through art. 5.28.4.3, § 2, 1° for stores of other liquid fertilisers (rubric 28.4), which are built under the control of an architect or one of the listed engineers.","evidenceIds":["e6","e7","e8","e9","e10"]}],"exceptions":[{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e11"]}],"quantities":[{"text":"Minimum thickness 15 cm.","evidenceIds":["e1"]},{"text":"Maximum water-cement ratio 0.5 and minimum 300 kg cement per m3.","evidenceIds":["e3"]},{"text":"Minimum strength class C 25/30.","evidenceIds":["e4"]}],"limitations":["How the annex binds: annex 5.28 has no force of its own. Art. 5.28.2.3, § 2, a) (version from 1 October 2019) requires every slurry store (opslagplaats voor mengmest) of an installation in subrubric 28.2 (storage of animal manure, art. 5.28.2.1, § 1) to be built according to the rules of good workmanship of annex 5.28 (chapter 1 manure cellar, chapter 2 manure silo, chapter 3 foil basin or manure bag); art. 5.28.4.3, § 2, 1° does the same for stores of other liquid fertilisers (rubric 28.4), built under the control of an architect or one of the engineers it lists. Chapters I to III are therefore binding conditions on the operator of those stores, not a recommendation; a) names no alternative code, and departures rest on the annex's own expert-study clauses or on the environmental permit. Art. 5.28.2.3, § 9 applies only § 2, b) to f) to slurry stores that already existed (from 1 January 1998), so a) and the annex do not reach those by that route. A contractor is bound only through the operator's order; the text sets no duty on the builder as such.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","The cited Belgian standards (NBN N 15-001, NBN B 15-103, NBN B 15-104, ENV 1992) may have been withdrawn or replaced by Eurocodes; the current equivalents were not checked.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-e2c17a683d18253824b0bf2e (context by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
ART. 4.2.1.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-e0e10f44d8d991926264bdb4 (cited by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
§ 1. De lozing van bedrijfsafvalwater in de kunstmatige afvoerwegen voor hemelwater of in het gedeelte van een gescheiden riolering voor de afvoer van hemelwater is verboden, behalve - mits uitdrukkelijke vergunning - indien het bedrijfsafvalwater betreft dat voldoet aan de bijzondere voorwaarden zoals bepaald in de vergunning.
```

### flemish-vlarem-ii-1995 p-b9ec46674464ef73449fedb3 (cited by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
§ 2. De lozing van koelwater, ingedeeld in klasse 1 of 2, is verboden in openbare riolering en collectoren, behalve in het gedeelte van een gescheiden riolering, bestemd voor de afvoer van hemelwater.
```

### flemish-vlarem-ii-1995 p-2d5ecdb1b1193f4e9643fb90 (cited by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
§ 3. De lozing van huishoudelijk afvalwater in de gewone oppervlaktewateren of in een kunstmatige afvoerweg voor hemelwater is verboden, wanneer de openbare weg van openbare riolering is voorzien, tenzij dat uitdrukkelijk anders is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en op voorwaarde dat de lozingsvoorwaarden voor lozingen in het individueel te optimaliseren buitengebied, vermeld in subafdeling 4.2.8.1, worden nageleefd.
```

### flemish-vlarem-ii-1995 p-1a4c4b4a236960aa177e98a8 (context by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
§ 4. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in het uitvoeringsplan.
Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd.
Onder bestaande gebouwen wordt verstaan: de gebouwen die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet het voorwerp van die verordening uitmaken.
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-a4c71208efb69baa6507bc67 (context by lk-1129938a-9706-4715-98d3-de5154ae4b72)

```text
29.4.1. | gieterijen met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
a) | 1 dm3 tot en met 1 m3 | 2 | | | | A
b) | meer dan 1 m3 | 1 | M | A | M2 | B
29.4.2. | metaalpoeders (inrichtingen voor het vervaardigen van) | 2 | | | | B
29.4.3. | inrichtingen voor het vervaardigen van metaaloxiden | 1 | M | A | M2 | B
29.5. | metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.1. | smederijen
1° smeden met hamers met een slagarbeid van meer dan 50 kilojoule per hamer | 1 | E,M,X | A | M1 | B,S
2° smeden met een smeedpers met een kracht van meer dan 30 meganewton (MN) per pers | 1 | E,M,X | A | M1 | B,S
29.5.2. | Smederijen, andere dan deze vermeld in rubriek 29.5.1, en inrichtingen voor het mechanisch of fysisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | A
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
29.5.3. | inrichtingen voor het thermisch behandelen van metalen of voorwerpen uit metaal met een thermisch vermogen van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | B
```

### flemish-vlarem-ii-1995 p-cd3534fa18b591974dfbb630 (cited by lk-1129938a-9706-4715-98d3-de5154ae4b72)

```text
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | B
29.5.4. | inrichtingen voor het stralen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of een andere vaste constructie) met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | B
29.5.5. | oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de gezamenlijke inhoud van de gebruikte behandelingsbaden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën, als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, uit de volgende volumes bestaat: opmerking:
1° | a) | 10 liter tot en met 1000 liter, als de inrichting volledig in een industriegebied ligt | 3
| b) | 10 liter tot en met 300 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 3
2° | a) | meer dan 1000 liter tot en met 5000 liter, als de inrichting volledig in een industriegebied ligt | 2 | | | | A
| b) | meer dan 300 liter tot en met 5000 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 2 | | | | A
3° | meer dan 5000 liter, voor een andere installatie dan de installatie, vermeld in punt 4 | 1 | M | B | M2 | B
4° | meer dan 30.000 liter inhoud van alleen de behandelingsbaden (exclusief spoelbaden) | 1 | M,X | B | M1 | B,S
29.5.6. | aanbrengen van deklagen van gesmolten metaal:
a) | met een verwerkingscapaciteit van meer dan 2 ton ruwstaal per uur | 1 | M,X | B | M1 | B,S
b) | door indompeling, in baden met een vloeibaar metaal (verzinken, vertinnen enzovoort) en met een gezamenlijk inhoudsvermogen van de baden en de spoelbaden:
1° | 10 l tot en met 300 l | 3
2° | meer dan 300 l tot en met 5000 l | 2 | | | | B
```

### flemish-vlarem-ii-1995 p-7e1ca4313060913858131773 (context by lk-1129938a-9706-4715-98d3-de5154ae4b72)

```text
3° | meer dan 5000 l | 1 | | | | B
Er kan overlapping zijn tussen a) en b).
29.5.7. | ontvetten van metalen of voorwerpen van metaal door middel van: opmerkingen:
1° | gehalogeneerde oplosmiddelen of oplosmiddelen met een vlampunt tot en met 55 °C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) | 1) | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
2) | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
b) | 1) | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | B
2) | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | B
c) | meer dan 5000 l | 1 | M | B | M2 | B
2° | andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) | 1) | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3
2) | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
b) | 1) | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | B
2) | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | B
c) | meer dan 5000 l | 1 | T | B | M2 | B
29.5.8. | inrichting voor het uitstampen van metalen door middel van springstoffen | 1 | M | B | M2 | O
29.5.9. | [...]
29.5.10. | thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
1° | tot en met 0,2 MW (vermogen zonder naverbrander of ontstoffing), waarbij: - geen verwijdering van halogeenhoudende stoffen, zoals vinyl, chloropreen, pvc, PVDC, gechloreerde polymeren, teflon, PVDF gebeurt - geen rubbers of viscosehoudende producten verwijderd worden - geen asbestcontaminanten verwijderd worden | 3
2° | Overige
```

### flemish-vlarem-ii-1995 p-0757740560e4a7619726e12c (context by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
ART. 5.6.1.1.8. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen brandbare vloeistoffen en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste éénmaal per jaar worden deze instructies door de exploitant geëvalueerd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-c80de41d10af3293dd2dcbae (cited by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
ART. 5.6.1.1.12. (vanaf 2015-06-01)
De exploitant beschikt aangaande de bouwbewijzen, keuringen en beproevingen die door deze afdeling zijn voorgeschreven, over attesten waarin de gebruikte codes van goede praktijk, de uitgevoerde controles en de relevante vaststellingen duidelijk vermeld zijn. Hij houdt de vermelde attesten steeds ter beschikking van de toezichthouder.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-4aeaca627ce4744b4b4277bc (cited by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
ART. 5.6.1.1.13. (vanaf 2015-06-01)
Met behoud van de toepassing van dit hoofdstuk, gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen.
```

### flemish-vlarem-ii-1995 p-da569a922f88b1773fe8e3f6 (context by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
ART. 5.6.1.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-1552a91d-9974-4626-a675-616905e223b6)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-1552a91d-9974-4626-a675-616905e223b6)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-1552a91d-9974-4626-a675-616905e223b6)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (cited by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
17.3.2.3. | 3° | meer dan 50 ton | | | | | 1 | | B | M2 | B*
17.3.3. | oxiderende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS03 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.3. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.3. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.3. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.3. | 2° | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.3. | 3° | meer dan 50 ton | | | | | 1 | | B | P, M2 | B
17.3.4. | bijtende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS05 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.4. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.4. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.4. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.4. | 2° | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.4. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.5. | 1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | | | | 3
17.3.5. | | b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 3
17.3.5. | 2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | | | | 2 | | | | A
17.3.5. | | b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 2 | | | | A
| 3° | meer dan 5 ton | | | | | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-17031be3c8fba332794300aa (context by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
1° | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
| a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | 3
| b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 2 | W | N
2° | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 2 | W | N
| 3° | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | 1 | W | N
| 4° | met een diepte van 500 m of meer ten opzichte van het maaiveld. | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
1° | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | 3
b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | 2 | T, W | N
| c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | 3
2° | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | 2 | T, W | N
3° | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
1° | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | 1 | W | N
2° | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
```

### flemish-vlarem-ii-1995 p-f522ea02bfad44a43dd99d94 (cited by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
1° | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | 2 | W | N
2° | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m³ per dag, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 2 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N
| b) met een debiet van 2500 m³ per dag of meer, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 1 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N
55. | Boringen
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | 3
2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | 2 | W | N
55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | 1 | W,N | N
55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | 1 | W,N | N
56. | Stuwen en overbrenging van water
56.1. | andere overbrenging van water dan de overbrenging van via leidingen aangevoerd drinkwater
```

### flemish-vlarem-ii-1995 p-e50cdda28c7dbd3483c85b83 (context by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
1° | projecten voor de overbrenging van water tussen de stroomgebieden als die overbrenging tot doel heeft eventuele waterschaarste te voorkomen en de hoeveelheid overgebracht water 75 miljoen m³ of meer per jaar bedraagt | 1 | W | B | M2
2° | in alle andere gevallen, projecten voor de overbrenging van water tussen stroomgebieden als het meerjarige gemiddelde jaardebiet van het bekken waaraan het water wordt onttrokken, meer bedraagt dan 2000 miljoen m3 en de hoeveelheid overgebracht water 5% van dat debiet overschrijdt | 1 | W | B | M2
56.2. | stuwdammen en andere inrichtingen voor het stuwen of permanent of voor lange termijn opslaan van water
1° | als een nieuwe of extra hoeveelheid water:
a) van 1 tot en met 10 miljoen m³ wordt gestuwd of opgeslagen | 2 | W | N
b) van meer dan 10 miljoen m³ wordt gestuwd of opgeslagen | 1 | W | B | M2
2° | met een oppervlakte van 15 ha of meer of met een nuttige inhoud van 1 miljoen m³ of meer | 1 | W | B | M2
Art. Rubriek 57 tot 63. (vanaf 2026-11-03)
57. | Vliegvelden
57.1. | terreinen voor vliegvelden met een start- en landingsbaan: Voor de toepassing van deze rubriek wordt onder vliegvelden verstaan de vliegvelden die beantwoorden aan de definitie van het verdrag van Chicago van 1944 tot oprichting van de internationale burgerluchtvaartorganisatie (bijlage 14 begrip “aerodrome”)
1° | van minder dan 800 meter | 2 | G | | | A
2° | van ten minste 800 meter | 1 | G | B | M2 | A
57.2. | terreinen voor opstijg- of landingsplaats voor uitsluitend ultralichte motorluchtvaartuigen (ULM's), zoals gedefinieerd in het koninklijk besluit van 25 mei 1999 tot vaststelling der bijzondere voorwaarden opgelegd voor de toelating tot het luchtverkeer van ULM's | 2 | G
57.3. | terreinen voor opstijg- of landingsplaats voor uitsluitend zweefluchtvaartuigen zonder motor | 3
57.4. | helihavens Voor de toepassing van deze rubriek wordt onder helihavens verstaan terreinen of plaatsen op constructies die niet alleen occasioneel gebruikt worden voor de aankomst, het vertrek en de verplaatsing van helikopters. Als afwisselend of opeenvolgend percelen die, al dan niet aan elkaar grenzend, in elkaars nabijheid zijn gelegen, worden gebruikt, worden die als één terrein beschouwd. Onder het toepassingsgebied van deze rubriek vallen in ieder geval de helihavens die beantwoorden aan de definitie van het verdrag van Chicago van 1944 tot oprichting van de internationale burgerluchtvaartorganisatie (bijlage 14 begrip “helistation”). | 2 | G
58. | Crematoria en andere lijkbezorging
1° crematoria | 1 | G | N
2° Alkalische hydrolyse | 1 | | N
59. | Activiteiten die gebruikmaken van organische oplosmiddelen De in deze rubriek vermelde activiteiten omvatten de reiniging van de procesapparatuur, maar niet de reiniging van de producten, tenzij andersluidende vermeldingen zijn opgenomen.
59.1. | drukken een activiteit waarbij tekst of afbeeldingen worden gereproduceerd door met behulp van een beelddrager inkt op ongeacht welk soort oppervlak aan te brengen. Hieronder vallen ook daarmee samenhangende lak-, coating- en lamineertechnieken.
```

### flemish-dabm-decree-1995 p-726c8a726f96d8ab662d07fe (context by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse.
```

### flemish-dabm-decree-1995 p-3ba4554a7fab5e107f0d3313 (cited by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
§ 6. Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist als vermeld in artikel 6, eerste lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist als vermeld in artikel 6, tweede lid, van het voormelde decreet.
```

### flemish-dabm-decree-1995 p-291f56bf02cf85c506305669 (context by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
ART. 5.2.2. (vanaf 2017-02-23)
De Vlaamse overheid houdt een databank bij van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten.
De Vlaamse Regering bepaalt de inhoud van die databank, de gegevens die door de gemeenten en de provincies aan de voormelde afdeling worden aangeleverd en de wijze waarop dat gebeurt.
```

### flemish-vlarem-ii-1995 p-201430e6108c892b7088d560 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen duidelijk en leesbaar aangebracht:
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen brandbare vloeistof;
3° het waterinhoudsvermogen van de houder.
Deze paragraaf is niet van toepassing op opslagplaatsen voor brandbare vloeistoffen die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-d6eb4f121fc17f4de327100e (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
ART. 5.6.1.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-49485fc9ef475d381f7fc595 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-71137739682a5404e5cde1e2 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c8eb7cb63a5b359c049016fc (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-3f8e12cc0872ee0ce846c621 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-db3c3675f6f960b55a3167a5 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
ART. 5.6.1.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-11da2751c659d1575dd4e89d (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-8687630e38d85738c443e568 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c4875976d2ba53a0357235c5 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-8ec21e11a4ba8fa5d05b60e3 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen vloeistof;
3° de gevarenpictogrammen;
4° het waterinhoudsvermogen van de houder.
De aanduidingen moeten duidelijk leesbaar zijn.
Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-725efafd3b85f63f3e659451 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
ART. 5.17.4.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-734d9dc076b33c99e85c211a (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-da3757e6f797170f40884a2f (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3.
```

### flemish-vlarem-ii-1995 p-423e269bbe29bc276653c710 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-c5fd880d4397da222221ded9 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt.
Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-a636efc2cbda2bce2197cbb0 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
ART. 5.17.4.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1ce30c8210fef96fa74e0b67 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-50f8fa1db5cb2a9814d9ebf9 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-ffcd7dc2ffd53049c7630b34 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-1897df65-3477-4f58-8505-ffa5150911d7, lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7, lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7, lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-0b93a1b4e6a5e09a58472443 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
5.5.2.3.
5.5.2.3. (20/09/2013 - ...)
5.5.2.4.
5.5.2.4. (20/09/2013 - ...)
5.5.2.5.
5.5.2.1 (20/09/2013 - ...)
[HOOFDSTUK 5.6. BRANDSTOFFEN EN BRANDBARE VLOEISTOFFEN (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
[Afdeling 5.6.1. Brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
[Subafdeling 5.6.1.1. Algemene bepalingen (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
5.6.1.1.1.
5.6.1.1.1. (01/06/2015 - ...)
5.6.1.1.2.
5.6.1.1.2. (23/02/2017 - ...)
5.6.1.1.3.
5.6.1.1.3. (23/02/2017 - ...)
5.6.1.1.4.
5.6.1.1.4. (23/02/2017 - ...)
5.6.1.1.5.
5.6.1.1.5. (01/06/2015 - ...)
5.6.1.1.6.
```

### flemish-vlarem-ii-1995 p-d3fd8573a377fb5130632281 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
5.6.1.1.6. (01/06/2015 - ...)
5.6.1.1.7.
5.6.1.1.7. (01/06/2015 - ...)
5.6.1.1.8.
5.6.1.1.8. (01/06/2015 - ...)
5.6.1.1.9.
5.6.1.1.9. (01/10/2019 - ...)
5.6.1.1.10.
5.6.1.1.10. (01/01/2025 - ...)
5.6.1.1.11.
5.6.1.1.11. (01/01/2025 - ...)
5.6.1.1.12.
5.6.1.1.12. (01/06/2015 - ...)
5.6.1.1.13.
5.6.1.1.13. (01/06/2015 - ...)
5.6.1.1.14.
5.6.1.1.14. (01/01/2025 - ...)
[Subafdeling 5.6.1.2. Opslag van brandbare vloeistoffen in ondergrondse houders (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
5.6.1.2.1.
5.6.1.2.1. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-0a95d3cce81cec2c4b4dc4a5 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
5.6.1.2.2.
5.6.1.2.2. (01/01/2025 - ...)
5.6.1.2.3.
5.6.1.2.3. (01/06/2015 - ...)
5.6.1.2.4.
5.6.1.2.4. (01/01/2025 - ...)
5.6.1.2.5.
5.6.1.2.5. (01/01/2025 - ...)
5.6.1.2.6.
5.6.1.2.6. (01/01/2025 - ...)
5.6.1.2.7.
5.6.1.2.7. (01/01/2025 - ...)
5.6.1.2.8.
5.6.1.2.8. (01/01/2025 - ...)
5.6.1.2.9.
5.6.1.2.9. (01/01/2025 - ...)
5.6.1.2.10.
5.6.1.2.10. (01/01/2025 - ...)
5.6.1.2.11.
5.6.1.2.11. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-223087ae37642202a3e71fc6 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
5.17.4.1.4. (23/02/2017 - ...)
5.17.4.1.5.
5.17.4.1.5. (01/06/2015 - ...)
5.17.4.1.6.
5.17.4.1.6. (23/02/2017 - ...)
5.17.4.1.7.
5.17.4.1.7. (01/06/2015 - ...)
5.17.4.1.8.
5.17.4.1.8. (01/10/2019 - ...)
5.17.4.1.9.
5.17.4.1.9. (01/10/2019 - ...)
5.17.4.1.10.
5.17.4.1.10. (26/11/2022 - ...)
5.17.4.1.11.
5.17.4.1.11. (01/06/2015 - ...)
5.17.4.1.12.
5.17.4.1.12. (23/02/2017 - ...)
5.17.4.1.13.
5.17.4.1.13. (01/10/2019 - ...)
5.17.4.1.14.
```

### flemish-vlarem-ii-1995 p-88e819f3bbeb143290e03574 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
5.17.4.1.14. (01/06/2015 - ...)
5.17.4.1.15.
5.17.4.1.15. (23/02/2017 - ...)
5.17.4.1.16.
5.17.4.1.16. (01/01/2025 - ...)
5.17.4.1.17.
5.17.4.1.17. (01/01/2025 - ...)
5.17.4.1.18.
5.17.4.1.18. (23/02/2017 - ...)
5.17.4.1.19.
5.17.4.1.19. (01/06/2015 - ...)
5.17.4.1.20.
5.17.4.1.20. (01/06/2015 - ...)
5.17.4.1.21.
5.17.4.1.21. (01/01/2025 - ...)
[Subafdeling 5.17.4.2. Opslag van gevaarlijke vloeistoffen in ondergrondse houders (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
5.17.4.2.1.
5.17.4.2.1. (01/06/2015 - ...)
5.17.4.2.2.
5.17.4.2.2. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-b30bef1f81f2714c4bf3fd8f (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
5.17.4.2.3.
5.17.4.2.3. (01/06/2015 - ...)
5.17.4.2.4.
5.17.4.2.4. (01/01/2025 - ...)
5.17.4.2.5.
5.17.4.2.5. (01/01/2025 - ...)
5.17.4.2.6.
5.17.4.2.6. (01/01/2025 - ...)
5.17.4.2.7.
5.17.4.2.7. (01/01/2025 - ...)
5.17.4.2.8.
5.17.4.2.8. (01/01/2025 - ...)
5.17.4.2.9.
5.17.4.2.9. (01/01/2025 - ...)
5.17.4.2.10.
5.17.4.2.10. (01/01/2025 - ...)
5.17.4.2.11.
5.17.4.2.11. (01/01/2025 - ...)
5.17.4.2.12.
5.17.4.2.12. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-77878aa4724510438b539c7d (context by lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4)

```text
8° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk; het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
9° een houder kan niet worden gevuld met een andere vloeistof dan een vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegde deskundige is bewezen dat die houder daarvoor geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld.
Voor vaste houders waarvoor de opslag van gevaarlijke vloeistoffen van groep 1 of groep 2 vergund is vóór 1 januari 2025, en nog altijd vergund is, zijn de strengere voorwaarden, vermeld in het eerste lid, 6°, voor de brandbestendigheid van de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie niet van toepassing. De voormelde houders blijven, zonder afbreuk te doen aan de bijzondere voorwaarden, voldoen aan de voormelde sectorale voorwaarden zoals die golden vóór 1 januari 2025.
```

### flemish-vlarem-ii-1995 p-5ef71edd6efdaf71a703d209 (cited by lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4)

```text
ART. 5.17.4.1.17. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie vervaardigde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-2ff500f71fd29374388142db (cited by lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4)

```text
ART 5.17.4.1.21. (vanaf 2025-01-01)
Het lekdetectiesysteem wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde lekdetectiesystemen kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd lekdetectiesysteem over een verklaring van conformiteit conform bijlage 5.17.3, die bij dit besluit is gevoegd.
Op elk lekdetectiesysteem wordt een kenplaat aangebracht conform bijlage 5.17.3, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-34c43b57ae46c4c0caa471a7 (context by lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4)

```text
ART. 5.17.4.2.2. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-8fd9bf1f5938e6455e0a5c59 (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 4.1.6.3. (vanaf 2017-02-23)
Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moeten de definitief door de exploitant buiten bedrijf gestelde installaties of onderdelen ervan, binnen de 36 maanden na de buitengebruikstelling zo zijn aangepast dat schade aan het milieu of hinder uitgesloten zijn.
```

### flemish-vlarem-ii-1995 p-eaa4555c75b276f1ba6e29dc (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 4.1.7.1. (vanaf 2017-02-23)
Vaste stoffen in bulk
Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten vaste stoffen in bulk, die uitloogbare stoffen van bijlage 2B en gevaarlijke producten volgens de CLP-verordening bevatten, worden opgeslagen op een vloeistofdichte ondergrond, voorzien van een opvangsysteem. Deze bepaling is niet van toepassing op afvalstortplaatsen.
```

### flemish-vlarem-ii-1995 p-600883dd85b882527207f3e8 (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 4.1.9.1. (vanaf 2017-02-23)
De bepalingen van deze afdeling zijn getroffen in uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
Zij zijn van toepassing op de inrichtingen die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-2a1e70f94722b5347f742966 (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
d) een beschrijving van de aan de werknemers verstrekte informatie;
e) de informatie die nodig is om de bevoegde overheid in staat te stellen om de nodige rampenplannen voor gebruik buiten de installatie op te stellen;
7. een uitgebreide evaluatie van de risico’s voor de menselijke gezondheid en het milieu van het voorgestelde ingeperkte gebruik.
BIJLAGE 2. (vanaf 2017-02-23)
Bijlage 2. Lozing van verontreinigende stoffen, prioritaire stoffen en gevaarlijke stoffen
Bijlage 2A INDICATIEVE LIJST VAN DE BELANGRIJKSTE VERONTREINIGENDE STOFFEN IN AFVALWATER
BIJLAGE 2A
INDICATIEVE LIJST VAN DE BELANGRIJKSTE VERONTREINIGENDE STOFFEN IN AFVALWATER
(Bijlage VIII bij de EG-richtlijn 2000/60/EG van 23 oktober 2000 tot vaststelling van een kader voor communautaire maatregelen betreffende het waterbeleid)
1) | organische halogeenverbindingen en stoffen die in water dergelijke verbindingen kunnen vormen
2) | organische fosforverbindingen
3) | organische tinverbindingen
4) | stoffen en preparaten, of de afbraakproducten daarvan, waarvan is aangetoond dat ze carcinogene of mutagene eigenschappen hebben, of eigenschappen die in of via het aquatische milieu gevolgen kunnen hebben voor steroïdogene functies, schildklierfuncties, de voortplanting of andere hormonale functies
5) | persistente koolwaterstoffen en persistente en bioaccumuleerbare organische toxische stoffen
6) | cyaniden
7) | metalen en metaalverbindingen
8) | arseen en arseenverbindingen
9) | biociden en gewasbeschermingsmiddelen
10) | stoffen in suspensie
11) | stoffen die bijdragen tot de eutrofiëring (namelijk nitraten en fosfaten)
```

### flemish-vlarem-ii-1995 p-7a35ec4dea494716b8d145bf (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
12) | stoffen die een ongunstige invloed uitoefenen op de zuurstofbalans (en die kunnen worden gemeten met behulp van parameters zoals BZV en CZV)
Bijlage 2B LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN GRONDWATER
2B LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN GRONDWATER (EG-richtlijn 2000/60/EG van 23 oktober 2000):
Lijst I - Families en groepen van stoffen
Lijst I omvat de afzonderlijke stoffen van de onderstaande families of groepen van stoffen, met uitzondering van de stoffen die, gezien het geringe risico van toxiciteit, persistentie en bioaccumulatie, niet geschikt voor lijst I worden geacht.
Dergelijke stoffen die, gezien de toxiciteit, de persistentie en de bioaccumulatie, geschikt zijn voor lijst II, moeten op die lijst worden opgenomen.
1. | organische halogeenverbindingen en stoffen waaruit in water dergelijke verbindingen kunnen ontstaan
2. | organische fosforverbindingen
3. | organische tinverbindingen
4. | stoffen die in of via het water een kankerverwekkende, mutagene of teratogene werking hebben
5. | kwik en kwikverbindingen
6. | cadmium en cadmiumverbindingen
7. | minerale oliën en koolwaterstoffen
8. | cyaniden
Lijst II - Families en groepen van stoffen
Lijst II omvat afzonderlijke stoffen en categorieën van stoffen van de onderstaande families en groepen van stoffen die een schadelijke werking op het grondwater zouden kunnen hebben.
1) | De volgende metalloïden en metalen, alsook verbindingen ervan: 1. | zink 2. | koper 3. | nikkel 4. | chroom 5. | lood 6. | selenium 7. | arsenicum 8. | antimoon 9 | molybdeen 10. | titaan 11. | tin 12. | barium 13 | beryllium 14. | borium 15. | uranium 16. | vanadium 17. | kobalt 18. | thallium 19. | tellurium 20. | zilver
2. | biociden en derivaten daarvan, die niet in lijst I vermeld zijn
3. | stoffen met een schadelijke werking op de smaak of de geur van het grondwater, alsook verbindingen waaruit dergelijke stoffen in het water kunnen ontstaan, en die het water ongeschikt voor menselijke consumptie kunnen maken.
4. | organische siliciumverbindingen die toxisch of persistent zijn, en stoffen waaruit dergelijke verbindingen in het water kunnen ontstaan, met uitzondering van de stoffen die biologisch onschadelijk zijn of die in het water snel worden omgezet in onschadelijke stoffen
```

### flemish-vlarem-ii-1995 p-2f86736cd593167aa248f475 (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
5. | anorganische fosforverbindingen en elementair fosfor
6. | fluoriden
7. | ammoniak en nitrieten
Bijlage 2C LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN AQUATISCH MILIEU
BIJLAGE 2C.
LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN AQUATISCH MILIEU
(EG-richtlijn 2000/60/EG van 23 oktober 2000)
Lijst I. Families en groepen van stoffen
Lijst I omvat sommige afzonderlijke stoffen die deel uitmaken van de volgende families en groepen van stoffen die in hoofdzaak moeten worden gekozen op basis van hun toxiciteit, persistentie en bioaccumulatie, met uitzondering van de stoffen die biologisch onschadelijk zijn of die snel worden omgezet in biologisch onschadelijke stoffen:
1) | organische halogeenverbindingen en stoffen die in water dergelijke verbindingen kunnen vormen
2) | organische fosforverbindingen
3) | organische tinverbindingen
4) | stoffen en preparaten, of de afbraakproducten daarvan, waarvan is aangetoond dat ze carcinogene of mutagene eigenschappen hebben, of eigenschappen die in of via het aquatische milieu gevolgen kunnen hebben voor steroïdogene functies, schildklierfuncties, de voortplanting of andere hormonale functies
5) | persistente koolwaterstoffen en persistente en bioaccumuleerbare organische toxische stoffen
6) | cyaniden
7) | metalen en metaalverbindingen
8) | arseen en arseenverbindingen
9) | biociden en gewasbeschermingsmiddelen
10) | stoffen die rechtstreeks of onrechtstreeks schadelijk kunnen zijn voor de gezondheid van de mens, van de flora of de fauna
Lijst II. Bij naam genoemde gevaarlijke stoffen
```

### flemish-vlarem-ii-1995 p-89adb266b24b90d8eaf084f0 (cited by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
ART. 4.5.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-344d2acc6424eb3f1c86cf79 (cited by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 1. LA95,1h van het oorspronkelijke omgevingsgeluid is gelijk aan of hoger dan de richtwaarde van bijlage 2.2.1 bij dit besluit. In dat geval moet het specifieke geluid, in open lucht voortgebracht door de nieuwe inrichting of door het geheel, respectievelijk door het onderdeel van een bestaande inrichting dat het voorwerp van een verandering heeft uitgemaakt, beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid verminderd met 5 dB(A) enerzijds alsmede tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden anderzijds.
```

### flemish-vlarem-ii-1995 p-ae2463e9880941c278caabf4 (cited by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 2. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 1°, 4°, 6° of 7° van de bijlage 2.2.1 bij dit besluit. In dat geval moet het specifieke geluid in open lucht voortgebracht door de nieuwe inrichting of door het geheel, respectievelijk door het onderdeel van een bestaande inrichting dat het voorwerp van een verandering heeft uitgemaakt, beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid enerzijds en tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A) anderzijds.
```

### flemish-vlarem-ii-1995 p-36f3df8fa4033bb7f3af6812 (cited by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 3. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 2°, 3°, 5°, 8°, 9° of 10° van de bijlage 2.2.1 bij dit besluit. In dat geval moet het specifieke geluid in open lucht voortgebracht door de nieuwe inrichting of door het geheel, respectievelijk door het onderdeel van een bestaande inrichting dat het voorwerp van een verandering heeft uitgemaakt, beperkt worden tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A).
```

### flemish-vlarem-ii-1995 p-0852d0c945efa0be7ca642f6 (cited by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 4. Onverminderd de bepalingen van § 1, 2 en 3 moeten nieuwe inrichtingen van klasse 1 of 2, alsmede veranderingen van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken voldoen aan volgende bepalingen:
Het specifieke geluid binnenshuis van de inrichting gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn, dient beperkt te worden tot de in bijlage 2.2.2 bij dit besluit bepaalde richtwaarden verminderd met 3 dB(A).
```

### flemish-vlarem-ii-1995 p-dbf8cc3216ae0602702e5d5b (context by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 5. Als het geluid in open lucht van een inrichting een incidenteel, fluctuerend, intermitterend of impulsachtig karakter vertoont, dan worden de in bijlage 4.5.5 bij dit besluit aangegeven richtwaarden toegepast op de toepasselijke waarde. De toepasselijke waarde is de in bijlage 4.5.4 van dit besluit aangegeven richtwaarde voor de verschillende gebieden verminderd met 5 dB(A).
```

### flemish-vlarem-ii-1995 p-4f413e0598b86dc694f12ed4 (context by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
ART. 4.4.5.1. (vanaf 2014-10-04)
Toepassingsge­bied
De bepalingen van deze afdeling zijn van toe­pas­sing op de in de eerste klasse inge­deelde inrichtingen waarvan de totaal door de inrich­ting geloosde emis­sies voor één of meer para­me­ters meer bedragen dan de volgende emis­sie­waarden:
parameter | emissiewaarde in kg/uur
stikstofoxyden (uitgedrukt in NO2) | 40
zwaveldioxyde | 60
zwevende deeltjes (stof) | 15
chloor en zijn gasvormige anorganische verbindingen, uitgedrukt als Cl | 20
fluor en zijn gasvormige anorganische verbindingen, uitgedrukt als F | 1
koolmonoxyde | 1.000
Onder voormelde emissiewaarde wordt ver­staan de gemiddelde waarde per bedrijfsuur van de emissies over één kalenderweek onder de inzake luchtver­ont­reiniging meest ongun­stige be­drijfs­omstandighe­den.
```

### flemish-vlarem-ii-1995 p-b95b1a92e573493492d2bc08 (context by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 2. De bepalingen van paragraaf 1 zijn niet van toepassing op de muziekactiviteiten, vermeld in artikel 6.7.1, op voorwaarde dat het college van burgemeester en schepenen toelating heeft verleend overeenkomstig artikel 6.7.3, § 3. Het college van burgemeester en schepenen van de gemeente waarin de muziekactiviteit plaatsvindt, kan beperkende maatregelen opleggen, bijvoorbeeld voor het maximaal toegelaten geluidsniveau of voor de duur van de muziekactiviteit.
```

### flemish-vlarem-ii-1995 p-65acd787428e85290efed60b (cited by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 3. De metingen worden uitgevoerd overeenkomstig de bepalingen voor binnenshuis, vermeld in artikelen 2 en 3 van bijlage 4.5.1.
BIJLAGE 2.2.1. (vanaf 2014-10-04)
GEBIED | MILIEUKWALITEITSNORMEN IN dB(A) IN OPEN LUCHT
Overdag | ‘s Avonds | ‘s Nachts
1˚ Landelijke gebieden en gebieden voor verblijfsrecreatie | 40 | 35 | 30
2˚ Gebieden of delen van gebieden op minder dan 500 m gelegen van industriegebieden niet vermeld sub 3˚ of van gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen | 50 | 45 | 45
3˚ Gebieden of delen van gebieden op minder dan 500 m gelegen van gebieden voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen, van dienstverleningsgebieden of van ontginningsgebieden, tijdens de ontginning | 50 | 45 | 40
4˚ Woongebieden | 45 | 40 | 35
5˚ Industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 60 | 55 | 55
6˚ Recreatiegebieden, uitgezonderd gebieden voor verblijfsrecreatie | 50 | 45 | 40
7˚ Alle andere gebieden, uitgezonderd: bufferzones, militaire domeinen en deze waarvoor in bijzondere besluiten milieukwaliteitsnormen worden vastgelegd | 45 | 40 | 35
8˚ Bufferzones | 55 | 50 | 50
9˚ Gebieden of delen van gebieden op minder dan 500 m gelegen van voor grindwinning bestemde ontginningsgebieden tijdens de ontginning | 55 | 50 | 45
10° Agrarische gebieden | 45 | 40 | 35
Opmerking: Als een gebied valt onder twee of meer punten van de tabel dan is in dat gebied de hoogste milieukwaliteitsnorm van toepassing.
BIJLAGE 2.3.2. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-80dd5837db061cfd140ad471 (context by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
Art. 1.
```

### flemish-vlarem-ii-1995 p-63760dffdb558c0babdaa1c1 (context by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 1. De Vlaamse Milieumaatschappij verstrekt, via de geëigende kanalen, jaarlijks aan de Europese Commissie :
1° voor elk zwemwater de bij de controles verkregen resultaten;
2° de zwemwaterkwaliteitsbeoordeling overeenkomstig artikel 3 van deel II van bijlage 2.3.3;
3° een beschrijving van de belangrijkste beheersmaatregelen die werden genomen.
Ze verschaft die informatie uiterlijk op 31 december van elk jaar met betrekking tot het voorafgaande badseizoen. Ze begint daarmee nadat de eerste zwemwaterkwaliteitsbeoordeling is uitgevoerd.
```

### flemish-vlarem-ii-1995 p-ff4b6a4e009c3c82c3d3037f (cited by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 2. De Vlaamse Milieumaatschappij stelt, via de geëigende kanalen, de Europese Commissie jaarlijks, voor het begin van het badseizoen, in kennis van alle als zwemwater aangewezen wateren en van de redenen voor een mogelijke wijziging ten opzichte van het voorgaande jaar. Ze doet dit voor het eerst voor de aanvang van het eerste badseizoen na 24 maart 2008.
BIJLAGE 2.2.2. (vanaf )
[Ter beoordeling van het geluid van inrichtingen die een gemene muur en/of vloer hebben met
bewoonde vertrekken gelden de aangegeven waaraan het specifieke geluid van een inrichting wordt getoetst.
| Richtwaarden in dB(A) voor binnenshuis
Gebied | overdag | ‘s avonds | ’s nachts
1° landelijke gebieden en gebieden voor verblijfsrecreatie | 30 | 25 | 25
2° industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 36 | 31 | 31
woongebieden en alle andere gebieden uitgezonderd deze sub 1° en sub 2° | 33 | 28 | 28
(ing. BVR 19 januari 1999, art. 265, I: 1 mei 1999)]
BIJLAGE 4.1.8. (vanaf )
[... (opgeh. BVR 2 april 2004, art. 9, I: 14 juni 2004)]
BIJLAGE 4.4.4. (vanaf )
```

### flemish-vlarem-ii-1995 p-be6e023e597e4fd96d7edcff (context by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 1. Het controlemeetprogramma omvat de procedure zoals weergegeven in het hierna volgende schema:
schema: niet opgenomen
```

### flemish-vlarem-ii-1995 p-599b3be0ed38b2c2bf51e60c (context by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
ART. 5.6.1.3.16. (vanaf 2025-01-01)
Alleen houders waarvan de vulleiding voorzien is van een groene klever of plaat, zoals vermeld in artikel 5.6.1.3.15, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.3.15, mogen nog worden gevuld of bijgevuld tijdens een overgangsperiode van maximum zes maanden. Die gaat in op de eerste van de maand die volgt op de maand, vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.3.15, te vullen of te laten vullen. De exploitant dient alle nodige maatregelen te treffen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle dient onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.3.15, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-79d652f0e63ca83410c6a23e (cited by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
ART. 5.6.1.3.19. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-968c4f301acbc7ed3dced8ac (context by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
§1. Als lekken worden vastgesteld treft de exploitant de nodige maatregelen om explosiegevaar te voorkomen en om verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-7effc43565faaf2df9cda26a (cited by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-c277a5d3b6437fbc31e032ca (cited by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd en gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de minimaal vereiste inhoud nader vaststellen en de vorm van het attest bepalen.
```

### flemish-vlarem-ii-1995 p-12b3b020f55841c39f8fa13a (context by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
ART. 5.16.8.2. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2ee4d8bf7903dc8d94b6c228 (context by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
ART. 5.17.4.3.18. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, zoals vermeld in artikel 5.17.4.3.17, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.3.17, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden. Die gaat in op de eerste van de maand die volgt op de maand, vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.3.17, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle dient onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.3.17, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-46f5e9aff12824bf6d02c9a3 (cited by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
ART. 5.17.4.3.21. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-0d6efa5e2e392e4905e18222 (context by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
§1. Als er lekken worden vastgesteld, treft de exploitant de nodige maatregelen om explosiegevaar te voorkomen en om verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-d4ead5ad16b8014282764032 (context by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit blijkt ondubbelzinnig dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (cited by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (context by lk-22f89633-660f-4684-ac77-139c33896d7d)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-e9d07d7d5fcb08f12e22c0db (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 5. De afdeling, bevoegd voor milieuhandhaving, wordt vooraf schriftelijk op de hoogte gebracht van de datum en de uitvoerder van de emissiemetingen. De resultaten van de emissiemetingen worden ter inzage gehouden van de toezichthoudende overheid.
BIJLAGE 5.28. (vanaf 2019-10-01)
Bijlage 5.28. Opslagplaatsen voor meststoffen
HOOFDSTUK I REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN OPSLAGPLAATSEN VOOR MENGMEST EN VLOEIBARE ANDERE MESTSTOFFEN (MESTKELDER)
```

### flemish-vlarem-ii-1995 p-b67e08f980da06907f2109f7 (cited by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§1. Grondplaat
De grondplaat is een betonplaat, die minstens licht gewapend moet zijn en een dikte heeft van minimum 15 cm.
Zij moet worden ontworpen en uitgevoerd volgens NBN N 15-001, NBN B 15-103 en NBN B 15-104. Voor de berekening mag eveneens gebruik gemaakt worden van ENV 1992 (Eurocode 2). De ontwerper dient rekening te houden met de draagkracht en de zettingsgevoeligheid van de grond en met al de krachten, die zullen aangrijpen op de plaat.
Met betrekking tot de duurzaamheid moet zij o.a. voldoen aan AL de volgende voorwaarden :
een cement met een hoge sulfaatbestendigheid en low alkali moet gebruikt worden;
het beton moet beantwoorden aan de duurzaamheidseisen met betrekking tot blootstellingsklasse 5b (matig agressieve omgeving);
maximum water-cementfaktor van 0,5 en een minimum cementgehalte van 300 kg per m3;
het beton behoort minstens tot sterkteklasse C 25/30;
het beton dient nabehandeld te worden zoals voorgeschreven in hoofdstuk 10.6 van NBN B 15-001.
```

### flemish-vlarem-ii-1995 p-f9cffd465bfceeb4e3e3db94 (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§2. Opstaande muur
De dikte en de constructie zijn zodanig dat zowel aan de druk van de omliggende grond als aan deze van de meststof kan worden weerstaan zonder vorming van scheuren welke infiltratie zouden toelaten.
De opstaande muren bestaan uit hetzij:
metselwerk van betonblokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte);
De betonblokken moeten beantwoorden aan de norm NBN B 21-001, zijn vol, en behoren tot klasse f20 of hoger. Zij zijn geschikt voor buiten- en grondmetselwerk.
Met betrekking tot de hygrometrische krimp en opzwelling behoren zij tot de klasse ε 0,4. Zij dragen het BENOR-merk.
De metselmortel beantwoordt aan NBN B 14-001 en is van categorie M2. Zij is op basis van cement met een hoge sulfaatbestendigheid.
Omwille van de vereiste mestdichtheid moet de mortel tussen de blokken onderling en tussen de blokken en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
metselwerk op basis van holle betonnen stapelblokken, die achteraf met wapening en beton gevuld worden. Deze stenen worden aanzien als een verloren bekisting. Voor de eisen met betrekking tot het beton, zie «opstaande muur uit gewapend beton».
metselwerk op basis van baksteen met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte). De bakstenen moeten beantwoorden aan de norm NBN B 23-003 en behoren tot klasse f20 of hoger. Zij zijn van de soort «zeer vorstbestand» en geschikt voor buiten- en grondmetselwerk. De metselmortel beantwoordt aan NBN B 14-001, is van categorie M2 en op basis van cement met een hoge sulfaatbestendigheid. Omwille van de vereiste mestdichtheid moet de mortel tussen de stenen onderling en tussen de stenen en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
metselwerk van kalkzandsteen, volle of holle blokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte). De stenen moeten beantwoorden aan de norm NBN B 21-003. Met betrekking tot de hygrometrische krimp behoren zij tot de klasse epsilon 0,4. De metselmortel beantwoordt aan de norm NBN B 14-001, is van categorie M3 of van categorie M2 en M1 op voorwaarde dat een cement met een hoge sulfaatbestendigheid wordt gebruikt. Omwille van de vereiste mestdichtheid moet de mortel tussen de blokken onderling en tussen de blokken en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
kalkzandsteen-metselwerk met blokken of elementen, vol of hol, met lijmmortel verwerkt. De dikte bedraagt minimum 14 cm (voor meer dan 80 cm diepte) en minimum 19 cm (voor meer dan 120 cm diepte). De stenen moeten beantwoorden aan de norm NBN B 21-003 en dragen het BENOR-merk. Met betrekking tot de hygrometrische krimp behoren zij tot de klasse epsilon 0,4. De lijmmortel bevat cement als bindmiddel, alsook specifieke vul- en toeslagstoffen. De druksterkte bedraagt minimum 12,5 N/mm2; de hechtsterkte bedraagt minimum 0,4 N/mm2.
gewapend beton:
ontwerp en uitvoering volgens NBN B 15-001, NBN B 15-103 (of EN 1992) en NBN B 15-004. Minimale dikte: 10 cm.
het beton beantwoordt aan de duurzaamheidseisen met betrekking tot blootstellingsklasse 5 b, wanneer de bewaarplaats niet afgesloten is, en 5 c, wanneer ze wel afgesloten is:
5 b (matig agressieve omgeving): W/C < 0,5; min. 300 kg cement/m3
5 c (sterk agressieve omgeving): W/C < 0,45: min. 300 kg cement/m3
het beton met betrekking tot blootstellingsklasse 5 b behoort minstens tot sterkteklasse C 25/30; dit met betrekking tot blootstellingsklasse 5 c minstens tot sterkteklasse C 30/37.
cement met een hoge sulfaatbestendigheid dient aangewend te worden.
in afgesloten bewaarplaatsen dient het beton bedekt te worden met een zuurbestendige coating. Men kan ook opteren voor een verdikking van de betondekking met 1 cm.
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 2. Opslagplaatsen voor mengmest moeten voldoen aan volgende voor­waarden:
a) de opslagplaats moet zijn vervaardigd van kunststof, hout, metaal, beton of een evenwaardig materiaal of uit een combinatie van deze materialen. De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak.
b) de opslagplaats dient volledig te worden afgedekt. De afdekking moet bestaan uit, ofwel:
i) een betonnen, stalen of houten afdekking;
ii) een afdekking met vlakke of gegolfde platen van vezelce­ment of van kunststof;
iii) een drijvende afdekking;
iv) een afdekking uit kunststofzeilen;
De afdekking moet worden uitgevoerd overeenkomstig de bepalingen van bijlage 5.28, hoofdstuk 4, of enige andere code van goede praktijk, mits aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning. Voor de opslagplaatsen bestemd voor opslag van effluenten met een laag gehalte aan ammoniakale stikstof, zoals bepaald in het meststoffendecreet, afkomstig van mestbe- of mestverwerkingsinstallaties kan hiervan worden afgeweken in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
c) de opslagplaats moet zijn voorzien van een ontluchting met een voldoende grote diameter derwijze dat bij het verladen geen drukveranderingen in de opslagplaats kunnen ontstaan;
d) de constructie van een mengmestopslagplaats moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden; daartoe moeten de openingen voor het mengen van de mest en/of mangaten worden afge-dekt met een stevig deksel;
e) de opslagplaats mag niet voorzien zijn van overstorten noch afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een besterfput;
f) ter plaatse van de vul- en zuigleiding moet een mestdichte morsput van tenminste 125 l aanwezig zijn; leidingen en afsluiters die niet op vorstvrije diepte zijn aangelegd moeten tegen bevriezen zijn beschermd; in een vul- of aftapleiding die onder druk staat van de inhoud van de mestopslagplaats moeten tenminste twee afsluiters aanwezig zijn; de buitenste afsluiter moet met een veiligheidsslot kunnen worden afgesloten; in leidingen waarin hevelwerking kan optre-den, moeten afsluiters of ontluchtingsvoorzieningen zijn aangebracht;
g) voor mestopslag die bij een mestverwerkingsinstallatie hoort: De aanvoerdarm voor vloeibare mest vanuit de betreffende vrachtwagen beschikt over een vloeistofdichte snelkoppeling die past op de gesloten voorraadkelder of een gelijkwaardig alternatief. Ter hoogte van de koppelingen wordt ook in lekbakken voorzien die de mest alsnog kunnen opvangen. De vrachtwagen staat tijdens het lossen op een verharde vloer, voldoende dicht is zodat de bodem en het grond- en of oppervlaktewater niet verontreinigd kunnen worden. Alle run-off van deze verharding wordt opgevangen. Voor inrichtingen die voor 1 juli 2014 vergund zijn, gelden deze verplichtingen vanaf 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 3. In afwijking van de bepalingen van § 1 mag voor een periode vanaf de datum van inwerkingtreding van dit besluit en verstrijkend op 1 januari 2000 dierlijke mest worden opgeslagen in een open mestsilo of open foliebassin, mits deze opslagplaatsen voldoen aan de volgende voorwaarden:
1° de opslagplaats mag niet zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
2° de opslagplaats:
a) dient volledig te zijn gelegen in een agrarisch gebied;
3° de opslagplaats, dient daarenboven gelegen te zijn op een afstand van tenminste:
a) 1.000 m van een woongebied en 500 m van een bevaarbare waterloop of een onbevaarbare geklasseerde waterloop en van een groengebied wanneer het een inrichting als bedoeld in subrubriek 28.2.c.1 betreft;
b) 1.500 m van een woongebied en 500 m van een bevaarbare waterloop of een onbevaarbare geklasseerde waterloop en van een groengebied wanneer het een inrichting als bedoeld in subrubriek 28.2.c.2 betreft;
4° de oplagplaats mag niet voorzien zijn van overstorten noch afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een besterfput.
```

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 2. Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden:
1° de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur, zodat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast. Binnen een waterwingebied of beschermingszones type I, II of III mogen alleen opslagruimten met bodem en opstaande muren uit gewapend beton, overeenkomstig de huidige Belgische of Europese normen en voorschriften of mestsilo's, worden geëxploiteerd. Als andere materialen worden gebruikt, wordt de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond. Die studie wordt ter beschikking gehouden van de toezichthouder;
2° de opslagplaats wordt volledig afgedekt. De afdekking is op een van de volgende manieren uitgevoerd:
a) een betonnen, stalen of houten afdekking;
b) een afdekking met vlakke of gegolfde platen van vezelcement of van kunststof;
c) een drijvende afdekking;
d) een afdekking uit kunststofzeilen;
3° de opslagplaats is voorzien van een ontluchting met een voldoende grote diameter zodat bij het verladen geen drukveranderingen in de opslagplaats kunnen ontstaan;
4° de constructie van een opslagplaats voor andere vloeibare meststoffen is zo uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden, waardoor de openingen voor het mengen van de andere meststof of mangaten worden afgedekt met een stevig deksel;
5° de opslagplaats is niet voorzien van overstorten, noch van afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een besterfput;
6° ter hoogte van de vul- en zuigleiding is een mestdichte morsput van ten minste 125 liter aanwezig. De leidingen en afsluiters die niet op vorstvrije diepte zijn aangelegd, zijn beschermd tegen bevriezen. In een vul- of aftapleiding die onder druk staat van de inhoud van de opslagplaats voor andere vloeibare meststoffen zijn ten minste twee afsluiters aanwezig. De buitenste afsluiter kan met een veiligheidsslot worden afgesloten. In de leidingen waarin hevelwerking kan optreden, zijn afsluiters of ontluchtingsvoorzieningen aangebracht;
7° voor de opslag van andere vloeibare meststoffen die bij een mestverwerkingsinstallatie horen, beschikt de aanvoerdarm voor andere vloeibare meststoffen vanuit de betreffende vrachtwagen over een vloeistofdichte snelkoppeling die past op de gesloten voorraadkelder of een gelijkwaardig alternatief. Ter hoogte van de koppelingen wordt in lekbakken voorzien die de andere vloeibare meststoffen alsnog kunnen opvangen. De vrachtwagen staat tijdens het lossen op een verharde vloer, die voldoende dicht is zodat de bodem en het grond- of oppervlaktewater niet verontreinigd kunnen worden. Alle run-off van die verharding wordt opgevangen.
De afdekking, vermeld in het eerste lid, 2°, wordt uitgevoerd conform bijlage 5.28, hoofdstuk 4, of een andere code van goede praktijk, als dat aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. Voor de opslagplaatsen die bestemd zijn voor de opslag van effluenten met een laag gehalte aan ammoniakale stikstof als vermeld in het Meststoffendecreet, afkomstig van mestbewerkings- of mestverwerkingsinstallaties, kan van die verplichting worden afgeweken in een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-23148df0-7bd1-44a4-8920-78446336e1f4)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

