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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 }
]
```

## lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a

- inputSha256: `e148023e0bba196aba750f97f6c1fc9f6bd345572118cc80f76e4d00c4598388`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e2c17a683d18253824b0bf2e (context), flemish-vlarem-ii-1995/p-e0e10f44d8d991926264bdb4 (cited), flemish-vlarem-ii-1995/p-b9ec46674464ef73449fedb3 (cited), flemish-vlarem-ii-1995/p-2d5ecdb1b1193f4e9643fb90 (cited), flemish-vlarem-ii-1995/p-1a4c4b4a236960aa177e98a8 (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a","kind":"prohibition","title":"VLAREM II art. 4.2.1.3 §§ 1-3: for classified installations, discharging industrial wastewater into artificial rainwater drains or the rainwater part of a separated sewer is prohibited unless expressly permitted under special permit conditions; discharging class 1 or 2 cooling water into public sewers is prohibited except into the rainwater part of a separated sewer; and discharging domestic wastewater into ordinary surface water or a rainwater drain is prohibited where the public road has a public sewer, unless the permit expressly says otherwise and the outlying-area discharge conditions are met","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0e10f44d8d991926264bdb4","versionStart":"2019-10-01","quote":"§ 1. De lozing van bedrijfsafvalwater in de kunstmatige afvoerwegen voor hemelwater of in het gedeelte van een gescheiden riolering voor de afvoer van hemelwater is verboden, behalve - mits uitdrukkelijke vergunning - indien het bedrijfsafvalwater betreft dat voldoet aan de bijzondere voorwaarden zoals bepaald in de vergunning."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9ec46674464ef73449fedb3","versionStart":"2019-10-01","quote":"§ 2. De lozing van koelwater, ingedeeld in klasse 1 of 2, is verboden in openbare riolering en collectoren, behalve in het gedeelte van een gescheiden riolering, bestemd voor de afvoer van hemelwater."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d5ecdb1b1193f4e9643fb90","versionStart":"2019-10-01","quote":"§ 3. De lozing van huishoudelijk afvalwater in de gewone oppervlaktewateren of in een kunstmatige afvoerweg voor hemelwater is verboden, wanneer de openbare weg van openbare riolering is voorzien, tenzij dat uitdrukkelijk anders is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en op voorwaarde dat de lozingsvoorwaarden voor lozingen in het individueel te optimaliseren buitengebied, vermeld in subafdeling 4.2.8.1, worden nageleefd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."}],"actor":{"text":"Operator of a classified installation or activity that discharges wastewater.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Do not discharge industrial wastewater into rainwater drains or the rainwater part of a separated sewer, class 1 or 2 cooling water into public sewers, or domestic wastewater into surface water or a rainwater drain where the road has a public sewer.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chapter 4.2 applies to the discharge of industrial wastewater, dewatering water and cooling water of rubrics 3.4, 3.5, 3.7 and 3.8, of wastewater from the treatment plants of rubric 3.6 and of domestic wastewater of rubric 3.2.","evidenceIds":["e4"]}],"exceptions":[{"text":"Industrial wastewater meeting special conditions set in an express permit.","evidenceIds":["e1"]},{"text":"Cooling water into the rainwater part of a separated sewer.","evidenceIds":["e2"]},{"text":"Domestic wastewater where the environmental permit expressly provides otherwise and the conditions for discharges in individually optimised outlying areas (subsection 4.2.8.1) are met.","evidenceIds":["e3"]}],"limitations":["Part 4 of VLAREM II applies to classified installations; part 6 contains separate rules for non-classified buildings (already proposed as lk-7016b71a-2f4a-42a2-af92-000000000034 and lk-7016b71a-2f4a-42a2-af92-000000000035), and under art. 4.2.1.1 part 6 also holds the conditions for domestic wastewater from dwellings and for other domestic wastewater up to 600 m3 per year. Art. 4.2.1.1 (version from 8 April 2025) names dewatering water (bemalingswater) next to industrial wastewater as a separate kind of discharge, and § 1 of art. 4.2.1.3 names only industrial wastewater; the passages read do not say that § 1 also covers site dewatering water. See the existing proposition on art. 6.2.1.2 for uncontaminated dewatering water.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The quoted article versions are marked as applying from the date in their heading with no recorded end in the archived table of contents, but force on 9 December 2026, later amendments (several VLAREM II provisions change from 11 December 2026) and the authentic Belgian Official Gazette text were not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice.","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split into lk-08ae4a2a-71f4-408e-ab23-19e8bc70fd9c (§ 1), lk-5c6717c2-2d8b-43bd-b718-02fd799f6f03 (§ 2) and lk-5810ea80-dd8b-4706-9f5c-aefabad0bcca (§ 3). The successors also correct the part 6 note: lk-7016b71a-2f4a-42a2-af92-000000000034 and -000000000035 state historical, repealed wording of art. 6.2.1.2."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the three separate prohibitions of art. 4.2.1.3 §§ 1, 2 and 3, each with its own object, receiving water and exception; two Opus initial reviews (claude-w25-rev-a and -b) found them independently amendable. Original meaning and history are kept unchanged.","successorIds":["lk-08ae4a2a-71f4-408e-ab23-19e8bc70fd9c","lk-5c6717c2-2d8b-43bd-b718-02fd799f6f03","lk-5810ea80-dd8b-4706-9f5c-aefabad0bcca"]}}
```

## lk-1552a91d-9974-4626-a675-616905e223b6

- inputSha256: `31117d841fafe084316e46340f44e4e61651365346ab5e93eba4b730d8c7d8ce`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0757740560e4a7619726e12c (context), flemish-vlarem-ii-1995/p-c80de41d10af3293dd2dcbae (cited), flemish-vlarem-ii-1995/p-4aeaca627ce4744b4b4277bc (cited), flemish-vlarem-ii-1995/p-da569a922f88b1773fe8e3f6 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1552a91d-9974-4626-a675-616905e223b6","kind":"obligation","title":"Flemish VLAREM II arts. 5.6.1.1.12-5.6.1.1.13 (storage of flammable liquids, rubric 6.4): the operator holds certificates for the construction proofs, inspections and tests prescribed by the section, stating the codes of good practice used, the checks made and the relevant findings, and keeps them available to the supervisor; tanks are transported, placed and connected according to the applicable Belgian or European standards","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c80de41d10af3293dd2dcbae","versionStart":"2015-06-01","quote":"De exploitant beschikt aangaande de bouwbewijzen, keuringen en beproevingen die door deze afdeling zijn voorgeschreven, over attesten waarin de gebruikte codes van goede praktijk, de uitgevoerde controles en de relevante vaststellingen duidelijk vermeld zijn."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c80de41d10af3293dd2dcbae","versionStart":"2015-06-01","quote":"Hij houdt de vermelde attesten steeds ter beschikking van de toezichthouder."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aeaca627ce4744b4b4277bc","versionStart":"2015-06-01","quote":"Met behoud van de toepassing van dit hoofdstuk, gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c80de41d10af3293dd2dcbae","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.12. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"}],"actor":{"text":"The operator of a classified storage of flammable liquids. Art. 5.6.1.1.13 is worded in the passive and names no addressee; whoever transports, places and connects the tanks carries it out in practice.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Holds and keeps available certificates of construction, inspections and tests, and has tanks transported, placed and connected according to the applicable standards.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The certificates concern the construction proofs, inspections and tests that the section prescribes.","evidenceIds":["e1"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels labelled GHS02 are classified under rubric 17.3 instead (diesel, gas oil, light heating oil and similar liquids with a flash point of 55 °C or more under rubric 17.3.2.1.1).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"The certificates are kept available to the supervisor at all times.","evidenceIds":["e2"]}],"quantities":[{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1. For comparison, rubric 17.3.2.1.1: 100 kg up to 20 tonnes class 3 (5 to 20 tonnes when serving a dwelling), more than 20 up to 500 tonnes class 2, more than 500 tonnes class 1.","evidenceIds":["e5","e6","e9","e10"]}],"limitations":["Research package rq-3bbb36bcb5d1053d4266ad364c46e1cb (flemish-vlarem-ii-1995). Assigned passages p-c80de41d10af3293dd2dcbae, p-4aeaca627ce4744b4b4277bc.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.12 (version from 1 June 2015) and art. 5.6.1.1.13 (version from 1 June 2015) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, context passage p-3635f90ffdd36990cb507b64). Classification (phase-2 follow-up): annex 1 (classification list, version from 3 November 2026, Codex article versions 1553163 for rubrics 4-7.14 and 1553166 for rubrics 16-18.7, archived as readable per-rubric copies) is now quoted for rubrics 6.4 and 17.3.2.1.1; Codex shows no later or announced version of these parts on 9 December 2026. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point as stated on its label or safety data sheet, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of 'brandbare vloeistoffen' sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. The art. 1.1.2 versions of 11 and 12 December 2026 leave these definitions unchanged (compared word for word with the saved copies on 10 December 2026); the version from 12 December 2026 is quoted. A GHS02-labelled diesel, gas oil or heating oil stored in the same depot falls under rubric 17.3.2.1.1, for which chapter 5.17 has its own rules (for example lk-a8c8df04 on bund capacity).","Phase-2 follow-up: the 2025 versions of arts. 5.6.1.2.6 and 5.6.1.3.3 (report of the construction check, or a declaration of conformity per series-built tank, under annex 5.17.2) and 5.6.1.2.7 and 5.6.1.3.4 (checks before placement and before first use under a recognised expert) were read; Codex shows them as current on 9 December 2026. The inspection certificates and the green/orange/red filling label are proposed in lk-6fdadc6a-677f-4814-8051-e6d010cd6126. The periodic inspections and their intervals (arts. 5.6.1.2.8 and 5.6.1.3.14) were not claimed. The applicable Belgian or European standards are not named.","For Flie: an installer that places or connects a tank could attach the certificates and test reports to the work order so the client receives them at handover; Flie does not judge whether they are complete.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same.","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split into lk-8ce55791-65c4-4ce2-883a-cf9347aef064 (art. 5.6.1.1.12) and lk-c3686199-2942-4885-bbcb-7d051ae292b5 (art. 5.6.1.1.13); the successors add the art. 5.6.1.1.1 § 2 transport exclusion and refer to the classification records instead of copying rubric thresholds."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining arts. 5.6.1.1.12 (certificates held by the operator) and 5.6.1.1.13 (transport, placement and connection of tanks, passive, no addressee), separate articles with different actors and consequences; two Opus initial reviews (claude-w25-rev-a and -b) found them independently amendable. Original meaning and history are kept unchanged.","successorIds":["lk-8ce55791-65c4-4ce2-883a-cf9347aef064","lk-c3686199-2942-4885-bbcb-7d051ae292b5"]}}
```

## lk-1897df65-3477-4f58-8505-ffa5150911d7

- inputSha256: `a27160d687d0bb44d055b0ce0efc4c91f9b886d63fdca462ed2ced672773286d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-201430e6108c892b7088d560 (context), flemish-vlarem-ii-1995/p-d6eb4f121fc17f4de327100e (cited), flemish-vlarem-ii-1995/p-49485fc9ef475d381f7fc595 (cited), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (cited), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (context), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-db3c3675f6f960b55a3167a5 (cited), flemish-vlarem-ii-1995/p-11da2751c659d1575dd4e89d (cited), flemish-vlarem-ii-1995/p-8687630e38d85738c443e568 (cited), flemish-vlarem-ii-1995/p-c4875976d2ba53a0357235c5 (context), flemish-vlarem-ii-1995/p-8ec21e11a4ba8fa5d05b60e3 (context), flemish-vlarem-ii-1995/p-725efafd3b85f63f3e659451 (cited), flemish-vlarem-ii-1995/p-734d9dc076b33c99e85c211a (cited), flemish-vlarem-ii-1995/p-da3757e6f797170f40884a2f (cited), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (context), flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (context), flemish-vlarem-ii-1995/p-a636efc2cbda2bce2197cbb0 (cited), flemish-vlarem-ii-1995/p-1ce30c8210fef96fa74e0b67 (cited), flemish-vlarem-ii-1995/p-50f8fa1db5cb2a9814d9ebf9 (cited), flemish-vlarem-ii-1995/p-ffcd7dc2ffd53049c7630b34 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-0b93a1b4e6a5e09a58472443 (context), flemish-vlarem-ii-1995/p-d3fd8573a377fb5130632281 (cited), flemish-vlarem-ii-1995/p-0a95d3cce81cec2c4b4dc4a5 (context), flemish-vlarem-ii-1995/p-223087ae37642202a3e71fc6 (context), flemish-vlarem-ii-1995/p-88e819f3bbeb143290e03574 (cited), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1897df65-3477-4f58-8505-ffa5150911d7","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.4 § 2, 5.6.1.2.5 § 2, 5.17.4.2.4 § 2 and 5.17.4.2.5 § 2 (underground tanks buried directly or placed in a pit, versions from 1 January 2025): every tank has a permanent leak-detection system meeting annex 5.17.3, except reinforced thermosetting plastic or stainless steel tanks built before 1 January 2025, outside a water-catchment area or protection zone, with an individual capacity below 10,000 l (flammable liquids and group 2 dangerous liquids) or below 5,000 l (other dangerous liquids)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6eb4f121fc17f4de327100e","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71137739682a5404e5cde1e2","versionStart":"2025-01-01","quote":"§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db3c3675f6f960b55a3167a5","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.5. (vanaf 2025-01-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8687630e38d85738c443e568","versionStart":"2025-01-01","quote":"§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-725efafd3b85f63f3e659451","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.4. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da3757e6f797170f40884a2f","versionStart":"2025-01-01","quote":"§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da3757e6f797170f40884a2f","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a636efc2cbda2bce2197cbb0","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.5. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-50f8fa1db5cb2a9814d9ebf9","versionStart":"2025-01-01","quote":"§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-49485fc9ef475d381f7fc595","versionStart":"2025-01-01","quote":"Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-11da2751c659d1575dd4e89d","versionStart":"2025-01-01","quote":"Houders die in een groeve worden geplaatst"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-734d9dc076b33c99e85c211a","versionStart":"2025-01-01","quote":"Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ce30c8210fef96fa74e0b67","versionStart":"2025-01-01","quote":"Houders die in een groeve worden geplaatst"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3fd8573a377fb5130632281","quote":"Subafdeling 5.6.1.2. Opslag van brandbare vloeistoffen in ondergrondse houders"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-88e819f3bbeb143290e03574","quote":"Subafdeling 5.17.4.2. Opslag van gevaarlijke vloeistoffen in ondergrondse houders"}],"actor":{"text":"Operator of a classified underground tank for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4), buried directly in the ground or placed in a pit.","evidenceIds":["e2","e4","e6","e9","e10","e11","e12","e13","e14","e15","e16","e17"]},"action":{"text":"Equips every such tank with a permanent leak-detection system; art. 5.17.4.2.4 § 2 (dangerous liquids, buried directly) adds that the system meets the corresponding provisions of annex 5.17.3.","evidenceIds":["e2","e4","e6","e7","e9"]},"exceptions":[{"text":"Flammable liquids: no obligation for reinforced thermosetting plastic or stainless steel tanks built before 1 January 2025, located outside a water-catchment area or protection zone, with an individual capacity below 10,000 l.","evidenceIds":["e2","e4"]},{"text":"Dangerous liquids: the same exemption applies below 5,000 l, or below 10,000 l for tanks storing group 2 dangerous liquids.","evidenceIds":["e6","e9"]}],"timing":[{"text":"Article versions from 1 January 2025; the exemption concerns tanks built before that date.","evidenceIds":["e1","e3","e5","e8","e2","e6"]}],"quantities":[{"text":"Exemption thresholds: individual water capacity below 10,000 l (flammable liquids, group 2 dangerous liquids) or below 5,000 l (other dangerous liquids).","evidenceIds":["e2","e6","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.4, 5.6.1.2.5, 5.17.4.2.4 and 5.17.4.2.5 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","Tanks that count as existing tanks or that became classified on 1 June 2015 have their own leak-detection exemptions (see the proposition on arts. 5.6.1.2.11 § 5, 5.6.1.2.12 § 3, 5.17.4.2.11 § 6 and 5.17.4.2.12 § 3). What a permanent leak-detection system is (acoustic and visual signal) is set in annex 5.17.3.","Of the four paragraphs only art. 5.17.4.2.4 § 2 itself names annex 5.17.3. For the other three the link to that annex follows from arts. 5.6.1.1.14 (p-c6a3338c6e1a5a4193a5d705, read as context) and 5.17.4.1.21 (lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4), under which leak-detection systems are made and checked according to annex 5.17.3.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split into lk-e8b5c100-683b-446a-96e5-0cafce1af367 (chapter 5.6) and lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca (section 5.17.4). The reference to lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4 for art. 5.17.4.1.21 now points to its successor lk-6d258f4b-b7e6-4925-95f5-657e17456385."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the chapter 5.6 (flammable liquids, rubric 6.4) and section 5.17.4 (dangerous liquids, rubric 17) leak-detection rules for underground tanks, with different scopes and exemption thresholds; two Opus initial reviews (claude-w25-rev-a and -b) found them independently amendable. Original meaning and history are kept unchanged.","successorIds":["lk-e8b5c100-683b-446a-96e5-0cafce1af367","lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca"]}}
```

## lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4

- inputSha256: `da1d7c2916fb67133b560e9c61db7051d70e0ac0577d31944458c8da4a74fc08`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-77878aa4724510438b539c7d (context), flemish-vlarem-ii-1995/p-5ef71edd6efdaf71a703d209 (cited), flemish-vlarem-ii-1995/p-2ff500f71fd29374388142db (cited), flemish-vlarem-ii-1995/p-34c43b57ae46c4c0caa471a7 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4","kind":"obligation","title":"VLAREM II arts. 5.17.4.1.17 and 5.17.4.1.21 (stores of dangerous liquids, versions from 1 January 2025): overfill-prevention systems and leak-detection systems are made under a code of good practice of annexes 5.17.7 and 5.17.3 respectively; their construction control follows those annexes, the operator holds the construction-control report (individually built system) or a declaration of conformity per system (series-built, one prototype inspection per model), and each system carries an identification plate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"ART. 5.17.4.1.17. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie vervaardigde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"ART 5.17.4.1.21. (vanaf 2025-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde lekdetectiesystemen kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd lekdetectiesysteem over een verklaring van conformiteit conform bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"Op elk lekdetectiesysteem wordt een kenplaat aangebracht conform bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."}],"actor":{"text":"Operator of a classified store of dangerous liquids with an overfill-prevention system or leak-detection system.","evidenceIds":["e3","e8","e11"]},"action":{"text":"Uses systems made under a code of good practice of annex 5.17.7 (overfill) or annex 5.17.3 (leak detection) and holds the construction-control report or declaration of conformity; each system carries an identification plate.","evidenceIds":["e2","e3","e4","e5","e7","e8","e9","e10"]},"conditions":[{"text":"Series-built systems may be checked by one prototype inspection per model; the operator then holds a declaration of conformity for each system.","evidenceIds":["e4","e9"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.17.4.1.17 and 5.17.4.1.21 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Section 5.17.4 applies to stores of dangerous liquids classified under rubric 17 (scope in art. 5.17.4.1.1, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); subsection 5.17.4.2 covers underground tanks and 5.17.4.3 above-ground tanks. Groups 1, 2 and 3 of dangerous liquids are defined in art. 1.1.2, which was not re-read; whether a given tank is classified, and in which class, was not verified.","The annexes apply to systems built from 1 January 2025; older systems follow the earlier annexes, with the alarm-whistle and single-signal transitions described in the annex 5.17.3 and 5.17.7 propositions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split into lk-c4a94960-1176-44ee-8fc1-00c074c3418c (art. 5.17.4.1.17) and lk-6d258f4b-b7e6-4925-95f5-657e17456385 (art. 5.17.4.1.21); the successors add the art. 5.17.4.1.2 § 2 transport exclusion and the 13 December 2026 currency check."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining arts. 5.17.4.1.17 (overfill-prevention system, annex 5.17.7) and 5.17.4.1.21 (leak-detection system, annex 5.17.3), separate articles on different devices; two Opus initial reviews (claude-w25-rev-a and -b) found them independently amendable. Original meaning and history are kept unchanged.","successorIds":["lk-c4a94960-1176-44ee-8fc1-00c074c3418c","lk-6d258f4b-b7e6-4925-95f5-657e17456385"]}}
```

## lk-1e9b9015-0166-45d9-adf1-691ab5e839e0

- inputSha256: `f0c79528c47b919c3d31da3c0207e412531bf61214763c10891f1e56a67819f2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-89adb266b24b90d8eaf084f0 (cited), flemish-vlarem-ii-1995/p-344d2acc6424eb3f1c86cf79 (cited), flemish-vlarem-ii-1995/p-ae2463e9880941c278caabf4 (cited), flemish-vlarem-ii-1995/p-36f3df8fa4033bb7f3af6812 (cited), flemish-vlarem-ii-1995/p-0852d0c945efa0be7ca642f6 (cited), flemish-vlarem-ii-1995/p-dbf8cc3216ae0602702e5d5b (context), flemish-vlarem-ii-1995/p-4f413e0598b86dc694f12ed4 (context), flemish-vlarem-ii-1995/p-b95b1a92e573493492d2bc08 (context), flemish-vlarem-ii-1995/p-65acd787428e85290efed60b (cited), flemish-vlarem-ii-1995/p-80dd5837db061cfd140ad471 (context), flemish-vlarem-ii-1995/p-63760dffdb558c0babdaa1c1 (context), flemish-vlarem-ii-1995/p-ff4b6a4e009c3c82c3d3037f (cited), flemish-vlarem-ii-1995/p-be6e023e597e4fd96d7edcff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e9b9015-0166-45d9-adf1-691ab5e839e0","kind":"threshold","title":"Flemish VLAREM II art. 4.5.3.1 (noise of new class 1 and 2 installations and of changes to existing ones): the specific outdoor noise is limited, depending on the original ambient LA95,1h, to that ambient level minus 5 dB(A) and the annex 4.5.4 guide values (when ambient is at or above the annex 2.2.1 guide value), to the ambient level and the annex 4.5.4 guide values minus 5 dB(A) (when lower, in areas 1°, 4°, 6° or 7° of annex 2.2.1), or to the annex 4.5.4 guide values minus 5 dB(A) (when lower, in areas 2°, 3°, 5°, 8°, 9° or 10°); installations sharing a wall or floor with inhabited rooms keep indoor noise, windows and doors closed, to the annex 2.2.2 guide values minus 3 dB(A)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-344d2acc6424eb3f1c86cf79","versionStart":"2014-10-04","quote":"§ 1. LA95,1h van het oorspronkelijke omgevingsgeluid is gelijk aan of hoger dan de richtwaarde van bijlage 2.2.1 bij dit besluit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-344d2acc6424eb3f1c86cf79","versionStart":"2014-10-04","quote":"In dat geval moet het specifieke geluid, in open lucht voortgebracht door de nieuwe inrichting of door het geheel, respectievelijk door het onderdeel van een bestaande inrichting dat het voorwerp van een verandering heeft uitgemaakt, beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid verminderd met 5 dB(A) enerzijds alsmede tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden anderzijds."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae2463e9880941c278caabf4","versionStart":"2014-10-04","quote":"§ 2. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 1°, 4°, 6° of 7° van de bijlage 2.2.1 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae2463e9880941c278caabf4","versionStart":"2014-10-04","quote":"beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid enerzijds en tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A) anderzijds."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36f3df8fa4033bb7f3af6812","versionStart":"2014-10-04","quote":"§ 3. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 2°, 3°, 5°, 8°, 9° of 10° van de bijlage 2.2.1 bij dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36f3df8fa4033bb7f3af6812","versionStart":"2014-10-04","quote":"beperkt worden tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A)."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0852d0c945efa0be7ca642f6","versionStart":"2014-10-04","quote":"§ 4. Onverminderd de bepalingen van § 1, 2 en 3 moeten nieuwe inrichtingen van klasse 1 of 2, alsmede veranderingen van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken voldoen aan volgende bepalingen:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0852d0c945efa0be7ca642f6","versionStart":"2014-10-04","quote":"Het specifieke geluid binnenshuis van de inrichting gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn, dient beperkt te worden tot de in bijlage 2.2.2 bij dit besluit bepaalde richtwaarden verminderd met 3 dB(A)."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89adb266b24b90d8eaf084f0","versionStart":"2014-10-04","quote":"ART. 4.5.3.1. (vanaf 2014-10-04)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"GEBIED | MILIEUKWALITEITSNORMEN IN dB(A) IN OPEN LUCHT\nOverdag | ‘s Avonds | ‘s Nachts"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"1˚ Landelijke gebieden en gebieden voor verblijfsrecreatie | 40 | 35 | 30"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"4˚ Woongebieden | 45 | 40 | 35"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"5˚ Industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 60 | 55 | 55"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"10° Agrarische gebieden | 45 | 40 | 35"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"Opmerking: Als een gebied valt onder twee of meer punten van de tabel dan is in dat gebied de hoogste milieukwaliteitsnorm van toepassing."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff4b6a4e009c3c82c3d3037f","quote":"| Richtwaarden in dB(A) voor binnenshuis\nGebied | overdag | ‘s avonds | ’s nachts\n1° landelijke gebieden en gebieden voor verblijfsrecreatie | 30 | 25 | 25\n2° industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 36 | 31 | 31\nwoongebieden en alle andere gebieden uitgezonderd deze sub 1° en sub 2° | 33 | 28 | 28"}],"actor":{"text":"The operator of a new class 1 or 2 installation, or of a changed part of an existing class 1 or 2 installation.","evidenceIds":["e2","e7","e9"]},"action":{"text":"Limits the specific noise produced outdoors, and indoors in adjoining inhabited rooms, to the levels derived from the ambient noise and the annex guide values.","evidenceIds":["e2","e4","e6","e8"]},"conditions":[{"text":"The outdoor limit depends on whether the original ambient LA95,1h is at or above the annex 2.2.1 guide value or lower, and on the area type of annex 2.2.1.","evidenceIds":["e1","e3","e5"]},{"text":"The indoor limit applies where the installation shares a wall or floor with inhabited rooms, measured with windows and doors closed.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Ambient LA95,1h minus 5 dB(A); annex 4.5.4 guide values minus 5 dB(A); annex 2.2.2 indoor guide values minus 3 dB(A).","evidenceIds":["e2","e4","e6","e8"]},{"text":"Annex 2.2.1 outdoor values in dB(A) (day / evening / night), for example: rural areas and holiday-residence areas 40/35/30; residential areas 45/40/35; agricultural areas 45/40/35; industrial, service, public-facility areas and extraction areas during extraction 60/55/55; where an area falls under several rows the highest value applies.","evidenceIds":["e10","e11","e12","e13","e14","e15"]},{"text":"Annex 2.2.2 indoor guide values in dB(A) (day / evening / night): rural and holiday-residence areas 30/25/25; industrial, service and public-facility areas 36/31/31; residential and all other areas 33/28/28.","evidenceIds":["e16"]}],"limitations":["Research package rq-8826e021a271aa861ead8cd6de6369e7 (§§ 1-2) and rq-8d3da36a5c2f0b91ce9b70406ea19634 (§§ 3-4) (flemish-vlarem-ii-1995). Assigned passages p-89adb266b24b90d8eaf084f0, p-344d2acc6424eb3f1c86cf79, p-ae2463e9880941c278caabf4, p-36f3df8fa4033bb7f3af6812, p-0852d0c945efa0be7ca642f6.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 4.5.3.1 (version from 4 October 2014) as the current version, with no later or announced future version. Annex 2.2.1 is cited in its version from 4 October 2014 and annex 2.2.2 in its version without a start date (inserted by the decree of 19 January 1999 from 1 May 1999), both current on that date. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Section 4.5.3 is headed 'Voorwaarden voor nieuwe inrichtingen van klasse 1 en 2 en voor veranderingen van bestaande inrichtingen van klasse 1 en 2'. Phase-2 follow-up: annexes 2.2.1 and 2.2.2 are now quoted; only some rows of annex 2.2.1 are repeated here, the others (areas 2°, 3°, 6°-9°) are in the same passage. Wording difference, recorded with both readings: art. 4.5.3.1 calls the annex 2.2.1 values 'richtwaarde(n)' (guide values), while annex 2.2.1 heads its table 'MILIEUKWALITEITSNORMEN IN dB(A) IN OPEN LUCHT' (environmental quality standards); the numbers are the same table either way, so no value differs. The annex 4.5.4 values and day, evening and night periods were not re-read here. Exceptions in other articles of chapter 4.5 (for example for temporary activities or construction works) were not examined.","The annex 4.5.4 guide values and the rules for existing installations are proposed in concurrent batches (lk-30dbf77f-69c0-43b4-919b-6fca63a13f1d, lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d); they were not re-read here.","Construction works on a site are not, as such, classified installations; this article concerns installations such as a company depot, workshop or classified crushing plant. Municipal noise and working-hour rules (REG-bc1cc87f) are separate.","For Flie: no noise measurement or computation belongs in Flie. At most the office records a depot's permit conditions as the company's own data (ADR 0036 site permits).","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split into lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02 (outdoor limit, §§ 1-3 with § 5) and lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36 (indoor limit, § 4); both successors add the art. 4.5.1.1 § 2 scope rule (not during actual building, demolition or road works; other provisions for certain categories prevail)."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the outdoor limit of art. 4.5.3.1 §§ 1-3 and the cumulative indoor limit of § 4, which has its own trigger, place of measurement and limit; an Opus initial review (claude-w25-rev-b) found them independently amendable, and both Opus initial reviews found the chapter scope of art. 4.5.1.1 § 2 and § 5 missing. Original meaning and history are kept unchanged.","successorIds":["lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02","lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36"]}}
```

## lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f

- inputSha256: `dafbfc5cde3b9923bda8432dc9702a43fa03f5d0de2c77f319c3b7f0880ddcc9`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2a25f128679f322b5e3df4a2 (context), flemish-vlarel-2010/p-efaba3f47c17a52d8a6294cc (cited), flemish-vlarel-2010/p-fdac1d6257da55cc3161f15a (cited), flemish-vlarel-2010/p-04860d613f02cc62d8c15e96 (cited), flemish-vlarel-2010/p-24139afa5fda34afe0bffdc9 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f","kind":"obligation","title":"VLAREL art. 41, §§ 1-2 (recognised environmental coordinator, wording from 5 September 2016 to 31 December 2026): a recognised environmental coordinator (art. 6, 3°, a)) keeps up with environmental science, including environmental technology and law, and with the tasks under the decree on environmental policy, through courses, seminars, study days and the like, at least thirty hours per calendar year; seminars and study days count only if their content concerns environmental issues in general; the hours of the supplementary course of annex 2 followed that year are credited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-efaba3f47c17a52d8a6294cc","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"ART. 41. (vanaf 2016-09-05 tot 2026-12-31)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-fdac1d6257da55cc3161f15a","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De erkende milieucoördinator, vermeld in artikel 6, 3°, a), schoolt zich permanent bij inzake milieuwetenschappen, inclusief milieutechnologie en recht, alsook inzake de taken, vermeld in het decreet Milieubeleid door cursussen, seminaries, studiedagen, en dergelijke te volgen. Seminaries, studiedagen en dergelijke komen alleen in aanmerking als de inhoud van de bijscholing betrekking heeft op de leefmilieuproblematiek in het algemeen."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-fdac1d6257da55cc3161f15a","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-04860d613f02cc62d8c15e96","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De milieucoördinator is evenwel vrijgesteld van het volgen van de bijscholing in een bepaald kalenderjaar voor het aantal uren dat hij in datzelfde kalenderjaar de aanvullende vorming volgt, als vermeld in bijlage 2, die bij dit besluit is gevoegd."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;"}],"actor":{"text":"An environmental coordinator recognised under VLAREL art. 6, 3°, a).","evidenceIds":["e2","e10"]},"action":{"text":"Follows continuing training in environmental science, including environmental technology and law, and in the tasks under the decree on environmental policy, through courses, seminars, study days and the like, at least thirty hours per calendar year.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Seminars, study days and the like count only if the content of the training concerns environmental issues in general.","evidenceIds":["e2"]}],"exceptions":[{"text":"The coordinator is exempt from the training in a calendar year for the number of hours it follows the supplementary course of annex 2 in that same year.","evidenceIds":["e4"]}],"timing":[{"text":"Art. 41 in this wording applies from 5 September 2016 until 31 December 2026; from 1 January 2027 the consolidated text shows art. 41 without content.","evidenceIds":["e1"]}],"quantities":[{"text":"At least thirty hours per calendar year.","evidenceIds":["e3"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Art. 6, 3°, a) is quoted from the version from 11 to 31 December 2026 (passage p-9b5e68cee2f72f0f9e49c5c4), which has the same wording as the version from 1 January to 10 December 2026; from 1 January 2027 the consolidated text shows art. 41 (passage p-55aeb75fec277ebf43872f2b) and art. 6, 3° (passage p-90dca65d0595dbe20a64e255) without content. From 3 November 2026 VLAREM II itself requires thirty hours of yearly training of every environmental coordinator (lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a, lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a, lk-54e86423-4b08-4c9b-a9a5-90af63d196be); after 31 December 2026 those rules, not VLAREL, govern. Annex 2 (content of the supplementary course) was not read for this proposition.","The conflict-of-interest bar of art. 41, § 3 is in the separate proposition lk-c25a0221-8219-47d1-a83f-4a8a194fa779.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","LR5 improvement 2026-12-23: split from lk-d504a903-dbd9-4052-98d0-78575e0a1e94, which two blind Opus reviews (claude-w25-rev-a and -b) found joined the training duty of § 1-2 and the prohibition of § 3; the condition on seminars and study days is added and art. 6, 3°, a) is cited from its version from 11 December 2026.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a person holds a valid recognition or complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d504a903-dbd9-4052-98d0-78575e0a1e94","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor (art. 41, §§ 1-2, training duty) of the compound original, from the same archived text."}]}
```

## lk-c25a0221-8219-47d1-a83f-4a8a194fa779

- inputSha256: `593b77de258b5124f1d6877c6788959728ffd495839ad7a9284f36f9739d65de`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2a25f128679f322b5e3df4a2 (context), flemish-vlarel-2010/p-efaba3f47c17a52d8a6294cc (cited), flemish-vlarel-2010/p-fdac1d6257da55cc3161f15a (cited), flemish-vlarel-2010/p-04860d613f02cc62d8c15e96 (context), flemish-vlarel-2010/p-24139afa5fda34afe0bffdc9 (cited), flemish-vlarel-2010/p-b0742bf4b13ffe39e5225459 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c25a0221-8219-47d1-a83f-4a8a194fa779","kind":"prohibition","title":"VLAREL art. 41, § 3 (recognised environmental coordinator, wording from 5 September 2016 to 31 December 2026): a recognised environmental coordinator (art. 6, 3°, a)) may not use its recognition where it holds, in law or in fact, a management mandate or function at the client; the client, itself or through an intermediary, holds one at the recognised person; it is related by blood or marriage to the client up to the third degree in the direct line or the fourth degree collaterally; there are financial ties between it and the client; or it is directly or indirectly, wholly or partly, controlled or managed by the client","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-efaba3f47c17a52d8a6294cc","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"ART. 41. (vanaf 2016-09-05 tot 2026-12-31)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-fdac1d6257da55cc3161f15a","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De erkende milieucoördinator, vermeld in artikel 6, 3°, a), schoolt zich permanent bij inzake milieuwetenschappen, inclusief milieutechnologie en recht"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-24139afa5fda34afe0bffdc9","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De erkende milieucoördinator mag zijn erkenning niet gebruiken als :\n1° hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;\n2° de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;\n3° hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;\n4° er financiële banden zijn tussen hem en de opdrachtgever;\n5° hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;"}],"actor":{"text":"An environmental coordinator recognised under VLAREL art. 6, 3°, a).","evidenceIds":["e2","e5","e10"]},"action":{"text":"May not use its recognition for a client with which one of the five listed links exists.","evidenceIds":["e5"]},"conditions":[{"text":"The links are: (1) the coordinator holds, in law or in fact, management mandates or functions at the client; (2) the client, itself or through an intermediary, holds, in law or in fact, management mandates or functions at the recognised person; (3) the coordinator is related by blood or marriage to the client up to the third degree in the direct line and up to the fourth degree collaterally; (4) there are financial ties between the coordinator and the client; (5) the coordinator is directly or indirectly, wholly or partly, controlled or managed by the client.","evidenceIds":["e5"]}],"timing":[{"text":"Art. 41 in this wording applies from 5 September 2016 until 31 December 2026; from 1 January 2027 the consolidated text shows art. 41 without content.","evidenceIds":["e1"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Art. 6, 3°, a) is quoted from the version from 11 to 31 December 2026 (passage p-9b5e68cee2f72f0f9e49c5c4), which has the same wording as the version from 1 January to 10 December 2026; from 1 January 2027 the consolidated text shows art. 41 (passage p-55aeb75fec277ebf43872f2b) and art. 6, 3° (passage p-90dca65d0595dbe20a64e255) without content. Whether VLAREM II sets comparable independence rules for environmental coordinators after 31 December 2026 was not researched for this proposition.","For a construction company with a classified installation that uses an external recognised coordinator, the conflict list applies only until 31 December 2026. The terms used (management mandate, financial ties, control) are not defined in art. 41; their meaning for a given relationship is a question for a human.","The training duty of art. 41, §§ 1-2 is in the separate proposition lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","LR5 improvement 2026-12-23: split from lk-d504a903-dbd9-4052-98d0-78575e0a1e94, which two blind Opus reviews (claude-w25-rev-a and -b) found joined the training duty of §§ 1-2 and the prohibition of § 3; art. 6, 3°, a) is cited from its version from 11 December 2026.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a person holds a valid recognition, that a link exists or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d504a903-dbd9-4052-98d0-78575e0a1e94","evidenceIds":["e1","e5"],"note":"Atomic successor (art. 41, § 3, prohibition) of the compound original, from the same archived text."}]}
```

## lk-c682cd62-f8fe-4524-95ba-9af63526139f

- inputSha256: `950b376245221a3390a4f7b0bdc6155b2a63ed74c43d13e567bcdb0bda7b43da`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-83e08858f98daa37d500e100 (context), flemish-vlarem-ii-1995/p-375bf48a47d8423da93e5437 (cited), flemish-vlarem-ii-1995/p-1ca963a84c7bc9fb9dbc9d02 (cited), flemish-vlarem-ii-1995/p-ff1b6d6de8f38aedbeed046c (context), flemish-vlarem-ii-1995/p-f325ab9a0420e92926d68045 (cited), flemish-vlarem-ii-1995/p-dda17933196615c0874f8859 (context), flemish-vlarem-ii-1995/p-3bb42b0e213471dd661c5486 (context), flemish-vlarem-ii-1995/p-7c7852cc8c59ebee2e49227c (cited), flemish-vlarem-ii-1995/p-a0ab3a78ce993e442259a040 (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c682cd62-f8fe-4524-95ba-9af63526139f","kind":"obligation","title":"VLAREM II art. 5.32.8.2.1.2 (version from 1 October 2019, classified swimming pools, therapy baths and natural swimming pools, rubric 32.8): § 3, 1°: the water depth is marked at regular distances and every sudden change of depth is made conspicuously visible (for therapy baths first permitted before 1 October 2019, from 1 October 2022)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-375bf48a47d8423da93e5437","versionStart":"2019-10-01","quote":"ART 5.32.8.2.1.2. (vanaf 2019-10-01)\nHet bad"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f325ab9a0420e92926d68045","quote":"[Onderafdeling 5.32.8.2.1. Zwembaden, therapiebaden en natuurlijke zwembaden (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c7852cc8c59ebee2e49227c","versionStart":"2019-10-01","quote":"§ 3. De diepte van het bad voldoet aan de volgende voorwaarden:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c7852cc8c59ebee2e49227c","versionStart":"2019-10-01","quote":"1° de diepte van het water wordt op regelmatige afstanden aangeduid. Elke plotse verandering van diepte wordt op een opvallende wijze zichtbaar gemaakt."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c7852cc8c59ebee2e49227c","versionStart":"2019-10-01","quote":"Bij therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt deze bepaling vanaf 1 oktober 2022;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ca963a84c7bc9fb9dbc9d02","versionStart":"2019-10-01","quote":"Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën."}],"actor":{"text":"Operator of a classified swimming pool, therapy bath or natural swimming pool (rubric 32.8); the article is worded in the passive and names no addressee.","evidenceIds":["e11","e7"]},"action":{"text":"Marks the water depth at regular distances and makes every sudden change of depth conspicuously visible.","evidenceIds":["e10","e2"]},"conditions":[{"text":"Subsection 5.32.8.2.1 covers swimming pools, therapy baths and natural swimming pools; section 5.32.8 applies to installations in rubric 32.8, except baths of hotels or apartment buildings not open to the public (art. 5.32.8.1.1, version from 9 March 2024), which must still meet the section's provisions on the water treatment system, the water quality requirements and the storage of chemicals.","evidenceIds":["e12","e7","e8"]}],"timing":[{"text":"For indoor swimming pools and therapy baths first permitted before 1 October 2019 the article applies from 1 October 2022; that date has passed.","evidenceIds":["e13"]},{"text":"For therapy baths first permitted before 1 October 2019, § 3, 1° applies from 1 October 2022; that date has passed.","evidenceIds":["e9"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","Read in the Codex copy of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.32.8.2.1.2 in its version from 1 October 2019 and art. 5.32.8.1.1 in its version from 9 March 2024. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-7eb144a37f7e7545035c20ee and p-b09df2fa23cdb08b9185d02c) lists them only as '(01/10/2019 - ...)' and '(09/03/2024 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text, the classification rubric and any permit-specific conditions were not checked.","Register entry: the environmental permit conditions of a classified installation (REG-21d350fa). The rules bind the operator; a contractor who builds or renovates such a pool is bound only through the operator's order.","LR5 improvement 2026-12-23: split from the compound record lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states § 3, 1° (depth marking). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d","evidenceIds":["e10","e2"],"note":"Atomic successor: art. 5.32.8.2.1.2, § 3, 1° (depth marking)."}]}
```

## lk-d504a903-dbd9-4052-98d0-78575e0a1e94

- inputSha256: `f7071469027f4c2973993a7e26d11bb6d952bdb23945c323da15ae7b7d934ad3`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2a25f128679f322b5e3df4a2 (context), flemish-vlarel-2010/p-efaba3f47c17a52d8a6294cc (cited), flemish-vlarel-2010/p-fdac1d6257da55cc3161f15a (cited), flemish-vlarel-2010/p-04860d613f02cc62d8c15e96 (cited), flemish-vlarel-2010/p-24139afa5fda34afe0bffdc9 (cited), flemish-vlarel-2010/p-b0742bf4b13ffe39e5225459 (context), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (context), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (cited), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d504a903-dbd9-4052-98d0-78575e0a1e94","kind":"prohibition","title":"VLAREL art. 41 (recognised environmental coordinator, wording from 5 September 2016 to 31 December 2026): a recognised environmental coordinator (art. 6, 3°, a)) keeps up with environmental science, technology and law through at least thirty hours of continuing training per calendar year, less the hours of the supplementary coordinator course followed that year, and may not use the recognition where it holds a management mandate or function at the client, the client holds one at the coordinator, they are related up to the third degree in the direct line or the fourth degree collaterally, there are financial ties, or the coordinator is controlled or managed by the client","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-efaba3f47c17a52d8a6294cc","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"ART. 41. (vanaf 2016-09-05 tot 2026-12-31)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-fdac1d6257da55cc3161f15a","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De erkende milieucoördinator, vermeld in artikel 6, 3°, a), schoolt zich permanent bij inzake milieuwetenschappen, inclusief milieutechnologie en recht"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-fdac1d6257da55cc3161f15a","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-04860d613f02cc62d8c15e96","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De milieucoördinator is evenwel vrijgesteld van het volgen van de bijscholing in een bepaald kalenderjaar voor het aantal uren dat hij in datzelfde kalenderjaar de aanvullende vorming volgt"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-24139afa5fda34afe0bffdc9","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De erkende milieucoördinator mag zijn erkenning niet gebruiken als :\n1° hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;\n2° de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;\n3° hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;\n4° er financiële banden zijn tussen hem en de opdrachtgever;\n5° hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-249bc6a48b44d16b96006a10","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;"}],"actor":{"text":"An environmental coordinator recognised under VLAREL art. 6, 3°, a).","evidenceIds":["e2","e10"]},"action":{"text":"Follows at least thirty hours of continuing training per calendar year and may not use the recognition for a client with which it has the listed management, family, financial or control links.","evidenceIds":["e2","e3","e5"]},"exceptions":[{"text":"Hours spent in the same calendar year on the supplementary coordinator course count against the training duty.","evidenceIds":["e4"]}],"timing":[{"text":"Art. 41 applies until 31 December 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"At least thirty hours per calendar year.","evidenceIds":["e3"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","This confirms in the VLAREL text itself the removal of the coordinator category from 1 January 2027 studied in lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde. From 3 November 2026 VLAREM II itself requires thirty hours of yearly training of every environmental coordinator and sets appointment rules (lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a, lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a, lk-54e86423-4b08-4c9b-a9a5-90af63d196be); after 31 December 2026 those VLAREM II rules, not VLAREL, govern.","For a construction company with a classified installation (for example a crushing and screening installation marked A or B) that uses an external recognised coordinator, the conflict list applies only until 31 December 2026. Art. 18 (conditions: master or bachelor degree and the first- or second-level course certificate), art. 32, § 2, 15° (recognition by law) and transitional arts. 94, 96 and 97 (all ending 31 December 2026) were read but not restated.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 6, 3°, a), keeps the same wording in the art. 6 version from 11 to 31 December 2026 (passage p-9b5e68cee2f72f0f9e49c5c4); from 1 January 2027 the consolidated text shows art. 41 (passage p-55aeb75fec277ebf43872f2b), art. 18 (passage p-a3e801ce585fea113235c833) and art. 6, 3° (passage p-90dca65d0595dbe20a64e255, '3°...;') without content. No successor proposition is needed because the rule ends on 31 December 2026.","LR5 improvement 2026-12-23: split into lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f (art. 41, §§ 1-2, training duty, with the condition on seminars and study days) and lk-c25a0221-8219-47d1-a83f-4a8a194fa779 (art. 41, § 3, prohibition) after two blind Opus reviews (claude-w25-rev-a and -b) found the record compound. The original text is kept for history; the earlier formal review no longer binds it.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining VLAREL art. 41, §§ 1-2 (continuing-training duty) and § 3 (conflict-of-interest prohibition); two blind Opus reviews (claude-w25-rev-a and -b, package lp-9997e2b4af810e2582d09fb6). Original meaning and history are kept.","successorIds":["lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f","lk-c25a0221-8219-47d1-a83f-4a8a194fa779"]}}
```

## lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04

- inputSha256: `36ec2920cc3b8d685e87ac1876ac77c8e1b2e1d519268aa275ef1fc88110afd3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.2, 3.2.1 and 3.4 (hydrocarbon separators at tank installations, version from 1 January 2025): without prejudice to art. 4.2.3bis and to points 52 or 53 of annex 5.3.2, a hydrocarbon (KWS) separator is required to prevent the discharge of hydrocarbon-polluted rainwater, with a coalescence filter or equivalent system when it discharges to surface water; it meets the applicable European standards, including on nominal size and inspections, only CE-marked separators are allowed, and a correct calculation of its nominal size and class is available before installation; separators comply by 1 January 2028","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage."}],"actor":{"text":"Operator of a tank installation whose liquid-tight areas drain through a hydrocarbon separator; this point is worded in the passive and names no addressee.","evidenceIds":["e3"]},"action":{"text":"Uses a CE-marked hydrocarbon separator meeting the applicable European standards, with a coalescence filter or equivalent for discharge to surface water, and has a correct calculation of its nominal size and class available before installation.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"A hydrocarbon separator is required to prevent the discharge of rainwater polluted with hydrocarbons.","evidenceIds":["e3"]},{"text":"When discharging to surface water the separator also has a coalescence filter or equivalent system.","evidenceIds":["e3"]},{"text":"The separator meets the applicable European standards, among others on nominal size and inspections; only separators with CE marking are allowed.","evidenceIds":["e4"]},{"text":"A correct calculation of the nominal size and class of the separator is available before its installation.","evidenceIds":["e5"]}],"exceptions":[{"text":"Without prejudice to art. 4.2.3bis of the decree on the operation and maintenance of a hydrocarbon separator and to points 52 or 53 of annex 5.3.2.","evidenceIds":["e2"]}],"timing":[{"text":"Point 3.4: hydrocarbon separators comply with the provisions of the annex by 1 January 2028 at the latest.","evidenceIds":["e11"]},{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-a146d5cd91d2821e02763952) lists annex 5.17.7 only as '5.17.7. (01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Art. 4.2.3bis (general separator rules) and annex 5.3.2 points 52-53 were not re-read.","LR5 improvement 2026-12-23: split from the compound record lk-bb590064-21a2-48c1-a13f-4500e422c68e, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states the requirement for and design of the separator (points 3.2 and 3.2.1) with the point 3.4 deadline. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb590064-21a2-48c1-a13f-4500e422c68e","evidenceIds":["e3","e4","e5"],"note":"Atomic successor: separator requirement, standards, CE marking and sizing (points 3.2 and 3.2.1)."}]}
```

## lk-f0438fd5-fba3-4197-8509-d1fc5170b8d5

- inputSha256: `fc3a9818c15996ee0e0405295765e69d613ae5628bc194e872bd5667e7dcab1b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f0438fd5-fba3-4197-8509-d1fc5170b8d5","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.1 and 3.3 (sewer connections at loading areas, version from 1 January 2025): during loading, direct connections to the public rainwater sewer or to surface water are closed; where the pad is directly connected to them, the connection is closed before filling starts with a shut-off valve, either automatically or manually with the instructions needed to ensure that leaked liquids are collected, and after filling the valve is reopened only manually after checking for pollution, never automatically","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Tijdens de verlading worden rechtstreekse verbindingen met de openbare riolering voor afvoer van hemelwater of met oppervlaktewater afgesloten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Tijdens de verlaadoperatie is er geen rechtstreekse verbinding met de openbare riolering voor de afvoer van hemelwater of met oppervlaktewateren."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Als de piste rechtstreeks in verbinding staat met de openbare riolering voor afvoer van hemelwater of met oppervlaktewateren, wordt die verbinding afgesloten vooraleer wordt gestart met de vuloperatie, zodat lekvloeistoffen niet in de riolering kunnen terechtkomen. Via een sluitkraan wordt de afvoer naar de riolering afgesloten ofwel automatisch, ofwel manueel met de nodige instructies om te verzekeren dat de lekvloeistoffen opgevangen worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Na het voltooien van de vuloperatie mag de afsluitkraan niet automatisch opnieuw geopend worden, maar alleen manueel, na controle op de aanwezigheid van vervuiling."}],"actor":{"text":"Operator of a tank installation with loading operations (filling tanks or tank vehicles, refuelling at dispensers); the annex is worded in the passive and names no addressee.","evidenceIds":["e2","e4"]},"action":{"text":"Closes direct connections of the loading area to the public rainwater sewer or to surface water before and during loading, and reopens the shut-off valve only manually after checking for pollution.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Where the pad is directly connected to the public rainwater sewer or to surface water, the connection is closed before the filling starts, with a shut-off valve operated automatically or manually with the instructions needed to ensure that leaked liquids are collected.","evidenceIds":["e4"]},{"text":"After the filling is completed the valve may not reopen automatically, only manually, after a check for pollution.","evidenceIds":["e5"]}],"timing":[{"text":"Closed during the loading operation, from before the filling starts; reopened only after the filling is completed and the pollution check is made.","evidenceIds":["e2","e4","e5"]},{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-a146d5cd91d2821e02763952) lists annex 5.17.7 only as '5.17.7. (01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","LR5 improvement 2026-12-23: split from the compound record lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states the closing of sewer and surface-water connections during loading and the manual reopening (points 3.1 and 3.3). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b","evidenceIds":["e2","e4"],"note":"Atomic successor: closing the sewer or surface-water connection during loading (points 3.1 and 3.3)."}]}
```

## lk-fd96c781-7bc4-477f-a652-a438652404d0

- inputSha256: `f65ce237665c0a0752b63f66826dd035b288d7baf4f30e571201924ac3d0cac0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-04a9d01737665d6610f8ed43 (context), flemish-vlarem-ii-1995/p-e2c17a683d18253824b0bf2e (cited), flemish-vlarem-ii-1995/p-e0e10f44d8d991926264bdb4 (context), flemish-vlarem-ii-1995/p-1a4c4b4a236960aa177e98a8 (context), flemish-vlarem-ii-1995/p-bac9655d73b7a06f5f25f927 (cited), flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd96c781-7bc4-477f-a652-a438652404d0","kind":"obligation","title":"VLAREM II art. 4.2.1.3 § 5 (version from 1 October 2019): for discharges covered by chapter 4.2, without prejudice to other legal provisions, special environmental conditions in the environmental permit or environmental permit conditions, preference is given for the disposal of rainwater, in decreasing priority, to collection for reuse, infiltration on own land, buffering with delayed discharge into surface water or an artificial rainwater drain, and discharge into the street's rainwater pipe (RWA); only if best available techniques allow none of these may rainwater be discharged into the public sewer in accordance with the legal provisions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2c17a683d18253824b0bf2e","versionStart":"2019-10-01","quote":"ART. 4.2.1.3. (vanaf 2019-10-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bac9655d73b7a06f5f25f927","versionStart":"2019-10-01","quote":"§ 5. Onverminderd andere wettelijke bepalingen, bijzondere milieuvoorwaarden in de omgevingsvergunning uit dit reglement of milieuvergunningsvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :\n1° opvang voor hergebruik;\n2° infiltratie op eigen terrein;\n3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;\n4° lozing in de regenwaterafvoerleiding (RWA) in de straat.\nSlechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"ART. 4.2.1.1. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.\nZijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."}],"actor":{"text":"Operator of a classified installation or activity whose discharges fall under chapter 4.2 (relevant to contractors who build or adapt drainage for such installations or operate a classified yard).","evidenceIds":["e3","e4"]},"action":{"text":"Gives rainwater disposal preference in the order reuse, infiltration on own land, buffering with delayed discharge, street rainwater pipe; the public sewer only as last resort.","evidenceIds":["e3"]},"conditions":[{"text":"Chapter 4.2 applies to the discharge of industrial wastewater, drainage water and cooling water under rubrics 3.4, 3.5, 3.7 and 3.8, of wastewater from treatment installations under rubric 3.6 and of domestic wastewater under rubric 3.2 (art. 4.2.1.1, version from 8 April 2025); the conditions for discharging domestic wastewater from dwellings, and other domestic wastewater of at most 600 m³ a year, are in part 6.","evidenceIds":["e5","e4"]},{"text":"The public sewer may receive rainwater only when best available techniques allow none of the four preferred disposal methods, and then in accordance with the legal provisions.","evidenceIds":["e3"]}],"exceptions":[{"text":"The hierarchy applies without prejudice to other legal provisions and special permit conditions.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e6"]}],"limitations":["The regional rainwater regulation (now the 2023 rainwater decree sources in the archive) and municipal rules may impose further requirements; this proposition does not reconcile them.","Archived VLAREM II consolidation (Codex Vlaanderen open data); art. 4.2.1.3 in its version from 1 October 2019 and art. 4.2.1.1 in its version from 8 April 2025. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-6d79123327d32749b345864b and p-7609570718e9591b381b374f) lists them only as '(01/10/2019 - ...)' and '(08/04/2025 - ...)', with no later or future version, so the amendments applying from 11 December 2026 do not reach them in that copy. Force rests on the Codex consolidation; the authentic Belgian Official Gazette text was not read.","The separation duty of § 4 is stated in lk-61c469c7-4add-43a6-9ff7-74614e32ea17.","LR5 improvement 2026-12-23: split from the compound record lk-bd62db85-b202-47f2-be85-d3ba2b67c161, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states § 5 (rainwater disposal priority and its last-resort condition). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bd62db85-b202-47f2-be85-d3ba2b67c161","evidenceIds":["e3"],"note":"Atomic successor: art. 4.2.1.3 § 5 (rainwater disposal priority)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-e2c17a683d18253824b0bf2e (cited by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a, lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
ART. 4.2.1.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-e0e10f44d8d991926264bdb4 (cited by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a, lk-fd96c781-7bc4-477f-a652-a438652404d0)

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

### flemish-vlarem-ii-1995 p-1a4c4b4a236960aa177e98a8 (context by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a, lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
§ 4. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in het uitvoeringsplan.
Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd.
Onder bestaande gebouwen wordt verstaan: de gebouwen die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet het voorwerp van die verordening uitmaken.
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a, lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a, lk-fd96c781-7bc4-477f-a652-a438652404d0)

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

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a, lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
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

### flemish-vlarel-2010 p-2a25f128679f322b5e3df4a2 (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
d) de nominale inhoud van de brandbeveiligingsapparatuur, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
2° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
3° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
4° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
5° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-efaba3f47c17a52d8a6294cc (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
ART. 41. (vanaf 2016-09-05 tot 2026-12-31)
```

### flemish-vlarel-2010 p-fdac1d6257da55cc3161f15a (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
§ 1. De erkende milieucoördinator, vermeld in artikel 6, 3°, a), schoolt zich permanent bij inzake milieuwetenschappen, inclusief milieutechnologie en recht, alsook inzake de taken, vermeld in het decreet Milieubeleid door cursussen, seminaries, studiedagen, en dergelijke te volgen. Seminaries, studiedagen en dergelijke komen alleen in aanmerking als de inhoud van de bijscholing betrekking heeft op de leefmilieuproblematiek in het algemeen.
De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar.
```

### flemish-vlarel-2010 p-04860d613f02cc62d8c15e96 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
§ 2. De milieucoördinator is evenwel vrijgesteld van het volgen van de bijscholing in een bepaald kalenderjaar voor het aantal uren dat hij in datzelfde kalenderjaar de aanvullende vorming volgt, als vermeld in bijlage 2, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-24139afa5fda34afe0bffdc9 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
§ 3. De erkende milieucoördinator mag zijn erkenning niet gebruiken als :
1° hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
2° de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
3° hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
4° er financiële banden zijn tussen hem en de opdrachtgever;
5° hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.
```

### flemish-vlarel-2010 p-2c1c256e6620333a0ccd02fe (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
ART. 6. (vanaf 2026-12-11 tot 2026-12-31)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-9b5e68cee2f72f0f9e49c5c4 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-b0742bf4b13ffe39e5225459 (context by lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
ART. 50. (vanaf 2016-09-05)
```

### flemish-vlarem-ii-1995 p-83e08858f98daa37d500e100 (context by lk-c682cd62-f8fe-4524-95ba-9af63526139f)

```text
§ 6. Alle lokaalvloeren hebben een helling van 1 tot en met 2%.
Een alternatief voor de hellingsgraad, vermeld in het eerste lid, is aanvaardbaar in inrichtingen die voor 1 juli 2014 vergund of geakteerd zijn, als een hygiëneplan, goedgekeurd door de afdeling, bevoegd voor het toezicht op de volksgezondheid, in de inrichting aanwezig is.
```

### flemish-vlarem-ii-1995 p-375bf48a47d8423da93e5437 (cited by lk-c682cd62-f8fe-4524-95ba-9af63526139f)

```text
ART 5.32.8.2.1.2. (vanaf 2019-10-01)
Het bad
```

### flemish-vlarem-ii-1995 p-1ca963a84c7bc9fb9dbc9d02 (cited by lk-c682cd62-f8fe-4524-95ba-9af63526139f)

```text
§ 1. De wanden zijn vanaf 1,35 meter diep voorzien van een grijprand of touw. Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-ff1b6d6de8f38aedbeed046c (context by lk-c682cd62-f8fe-4524-95ba-9af63526139f)

```text
5.32..8.1.5.
5.32..8.1.5. (01/10/2019 - ...)
5.32.8.1.6.
5.32.8.1.6. (01/10/2019 - ...)
5.32.8.1.7.
5.32.8.1.7. (01/10/2019 - ...)
5.32.8.1.8.
5.32.8.1.8. (01/10/2019 - ...)
5.32.8.1.9.
5.32.8.1.9. (01/10/2019 - ...)
5.32.8.1.10.
5.32.8.1.10. (01/10/2019 - ...)
5.32.8.1.11.
5.32.8.1.11. (01/10/2019 - ...)
5.32.8.1.12.
5.32.8.1.12. (01/10/2019 - ...)
Subafdeling 5.32.8.2. [Circulatiebaden (verv. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]
5.32.8.2.1.
5.32.8.2.1. (01/10/2019 - ...)
5.32.8.2.2.
```

### flemish-vlarem-ii-1995 p-f325ab9a0420e92926d68045 (cited by lk-c682cd62-f8fe-4524-95ba-9af63526139f)

```text
5.32.8.2.2. (01/10/2019 - ...)
5.32.8.2.3.
5.32.8.2.3. (01/10/2019 - ...)
5.32.8.2.4.
5.32.8.2.4. (01/10/2019 - ...)
5.32.8.2.5.
5.32.8.2.5. (01/10/2019 - ...)
5.32.8.2.6.
5.32.8.2.6. (01/10/2019 - ...)
5.32.8.2.7.
5.32.8.2.7. (01/10/2019 - ...)
5.32.8.2.8.
5.32.8.2.8. (01/10/2019 - ...)
[Onderafdeling 5.32.8.2.1. Zwembaden, therapiebaden en natuurlijke zwembaden (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]
[Architectonische normen (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]
5.32.8.2.1.1.
5.32.8.2.1.1. (01/10/2019 - ...)
5.32.8.2.1.2.
5.32.8.2.1.2. (01/10/2019 - ...)
5.32.8.2.1.3.
```

### flemish-vlarem-ii-1995 p-dda17933196615c0874f8859 (context by lk-c682cd62-f8fe-4524-95ba-9af63526139f)

```text
5.32.8.2.1.3. (01/10/2019 - ...)
5.32.8.2.1.4.
5.32.8.2.1.4. (01/10/2019 - ...)
5.32.8.2.1.5.
5.32.8.2.1.5. (01/10/2019 - ...)
5.32.8.2.1.6.
5.32.8.2.1.6. (01/10/2019 - ...)
[Exploitatie (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]
5.32.8.2.1.7.
5.32.8.2.1.7. (01/10/2019 - ...)
5.32.8.2.1.8.
5.32.8.2.1.8. (01/10/2019 - ...)
5.32.8.2.1.9.
5.32.8.2.1.9. (01/10/2019 - ...)
5.32.8.2.1.10.
5.32.8.2.1.10. (01/10/2019 - ...)
5.32.8.2.1.11.
5.32.8.2.1.11. (01/10/2019 - ...)
[Onderafdeling 5.32.8.2.2. Hot whirlpools (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]
[Architectonische normen (ing. BVR 3 mei 2019, art. 166, I: 1 oktober 2019)]
```

### flemish-vlarem-ii-1995 p-3bb42b0e213471dd661c5486 (context by lk-c682cd62-f8fe-4524-95ba-9af63526139f)

```text
§ 2. De bodem van het bad is in zijn ondiepe gedeelte ten minste tot op een diepte van 1,35 meter slipwerend.
```

### flemish-vlarem-ii-1995 p-7c7852cc8c59ebee2e49227c (cited by lk-c682cd62-f8fe-4524-95ba-9af63526139f)

```text
§ 3. De diepte van het bad voldoet aan de volgende voorwaarden:
1° de diepte van het water wordt op regelmatige afstanden aangeduid. Elke plotse verandering van diepte wordt op een opvallende wijze zichtbaar gemaakt. Bij therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt deze bepaling vanaf 1 oktober 2022;
2° de diepte in het therapiebad is maximaal 1,5 meter.
```

### flemish-vlarem-ii-1995 p-a0ab3a78ce993e442259a040 (context by lk-c682cd62-f8fe-4524-95ba-9af63526139f)

```text
§ 4. De aan- en afvoer van het water zijn zodanig uitgevoerd dat in het bad geen dode hoeken met stagnerend water aanwezig zijn.
Het badwater wordt voor ten minste 30% gerecycleerd via de bovenafvoer.
Het diepste punt van de badbodem is voorzien van een afvoer om het bad volledig te ledigen. In baden van inrichtingen die voor 1 juli 2014 vergund of geakteerd zijn, mag het restwater ook verwijderd worden met een pomp of een alternatief systeem.
```

### flemish-vlarem-ii-1995 p-b1247c6feb969ab80e2f4e4b (context by lk-c682cd62-f8fe-4524-95ba-9af63526139f)

```text
§3. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, van toepassing op de inrichtingen, vermeld in paragraaf 1.
De exploitant treft de nodige maatregelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken en vermeldt die in een register of, in voorkomend geval, in een project-MER. Ook de controle en de wijze van de controle op de maatregelen worden in het register, in voorkomend geval in het project-MER, vermeld. Naargelang van de omstandigheden en de technologisch verantwoorde mogelijkheden volgens de huidige stand van de techniek wordt daarbij gebruikgemaakt van de oordeelkundige schikking van de geluidsbronnen, geluidsarme installaties, geluidsisolatie of -absorptie of -afscherming.
In afwijking van het eerste lid, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, niet van toepassing op de inrichtingen bedoeld in punt 1° van subrubriek 32.9 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-324cd789d45b6f698ef64d1a (cited by lk-c682cd62-f8fe-4524-95ba-9af63526139f)

```text
ART. 5.32.8.1.1. (vanaf 2024-03-09)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld. De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën.
Specifiek voor open zwemgelegenheden en zones voor waterrecreatie zijn, wat deze subafdeling betreft, alleen artikel 5.32.8.1.1 en artikel 5.32.8.1.10, §1 en §4, van toepassing.
Specifiek voor vrije zwemzones is, wat deze subafdeling betreft, alleen dit artikel van toepassing.
```

### flemish-vlarem-ii-1995 p-a524a4fb5ada49b4727ecf03 (context by lk-c682cd62-f8fe-4524-95ba-9af63526139f)

```text
ART 5.32.8.4.1.5. (vanaf 2024-03-09)
Als er stortbaden aanwezig zijn, zijn die voorzien van water met aangepaste temperatuur, dat afkomstig is van een warmwaterinstallatie met water van ten minste 60°C. Het mengventiel is in de onmiddellijke nabijheid van het stortbad geplaatst.
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (context by lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
ART. 6. (vanaf 2026-01-01 tot 2026-12-10)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-249bc6a48b44d16b96006a10 (cited by lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (context by lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarem-ii-1995 p-e3c10cc98e4a645217a341a4 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-f0438fd5-fba3-4197-8509-d1fc5170b8d5)

```text
De plaats van de peilputten alsook de kenmerken ervan (diepte, aard van de bodem enzovoort) worden vermeld op een plan dat ter beschikking blijft in de inrichting. Het lekdetectietoestel met kwantitatieve registratie moet in principe het verschil tussen het toevallige morsen van het opgeslagen product (afnemende concentratie na een piek) en een lek in de houder (stijgende concentratie) kunnen aanduiden. Om de herkomst van een lek zo goed mogelijk te kunnen lokaliseren, moeten de peilputten oordeelkundig rond elke houder worden aangebracht.
5.2. Lekdetectie in het grondwater
Als de grondwaterstand ongeveer gelijk is aan of hoger is dan de bodem van de uitgraving, zullen eventuele lekken van het opgeslagen product opgespoord kunnen worden aan de oppervlakte van de grondwatertafel.
Het grondwaterlekdetectiesysteem bestaat uit een peilbuis en een lekdetectiesysteem. De diameter van de peilbuis varieert van 50 tot 100 millimeter en de diepte in de laagste grondwatertafel bedraagt enkele tientallen centimeters.
Het zeefgedeelte van de peilbuis reikt van de bodem tot enkele tientallen centimeters boven de grondwatertafel.
Eventuele lekken van het product dat in de houder aanwezig is, zullen zich op de grondwatertafel verzamelen en afdrijven naar de peilbuis. Een lek dat in de peilbuis aanwezig is, kan automatisch of manueel worden gedetecteerd. Alleen een automatische detectie voldoet.
Het ontwerp, de constructie en het plaatsen van een grondwaterlekdetectiesysteem kan herleid worden tot de volgende zes stappen:
1° het bodemonderzoek van de opslagplaats;
2° de keuze van het monitorsysteem;
3° het ontwerp van het monitornetwerk;
4° de bouw en het plaatsen van de peilbuis;
5° de werking en het onderhoud van het monitorsysteem;
6° de interpretatie van de monitorgegevens.
Bij het verloop van die stappen moet rekening worden gehouden met de volgende opmerkingen:
1° het grondwaterlekdetectiesysteem is aangewezen als de grondwatertafel minstens de uitgraving evenaart. De peilbuis wordt geplaatst in de aanvulzone van de uitgraving. Het systeem is minder geschikt bij een te diepe grondwatertafel wegens het risico op een te grote lekverspreiding en een te lange detectietijd. Een te hoge stand van de grondwatertafel kan anderzijds het indringen in de peilbuis verhinderen. Het indringen van verontreinigingen in de peilbuis kan verhinderd worden door het afsluiten met een schroefdeksel. De hydraulische geleidbaarheid van het opvulmateriaal tussen de houder en de peilbuis moet groter zijn dan 0,01 centimeter/seconde (EPA) zodat een eventueel lek zo snel mogelijk de peilbuis bereikt. Peilbuizen worden bij voorkeur aangebracht in de richting van de grondwaterstroming. Als de stromingsrichting niet bekend is, worden peilbuizen aangebracht aan de vier zijden van de opslaghouder;
2° keuze van de sensor: de sensor wordt aangepast aan het opgeslagen product. De volgende principes (EPA) kunnen toegepast worden in het meetsysteem:
a) meetsystemen die steunen op het verschil in dichtheid tussen het grondwater en de lekvloeistof;
b) meetsystemen met een element waarvan de eigenschappen (bijvoorbeeld weerstand) veranderen door het lek;
c) systemen die het verschil meten in thermische geleidbaarheid;
3° omvang van het netwerk: het aantal peilputten wordt bepaald op basis van de hydrogeologische gegevens van de opslagplaats en van het aantal houders. Er moet rekening worden gehouden met vreemde bronnen en met bestaande ingegraven leidingen die een gemakkelijke weg kunnen vormen voor lekken;
```

### flemish-vlarem-ii-1995 p-54ff44ac08f26944db24fb6e (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-f0438fd5-fba3-4197-8509-d1fc5170b8d5)

```text
4° constructie en plaatsing: de meest geschikte materialen voor een peilbuis zijn roestvast staal of PVC (EPA). De binnendiameter varieert tussen 50 en 100 millimeter.
De afmetingen van de filteropeningen moeten gekozen worden op basis van het opvulmateriaal (0,2 - 3,0 millimeter). De lengte van de filter wordt bepaald op basis van de hoogste en de laagste stand van de grondwatertafel. De filterbuis wordt omringd door aangepast proper poreus materiaal;
5° boven de filter wordt een dichte ringvormige stop aangebracht tussen de wand van de boorholte en de peilbuis. Voor die stop komen bentoniet of cement in aanmerking. De ruimte boven de ringvormige stop wordt verder tot aan de grondoppervlakte aangevuld met bentoniet. Bovenaan kan nog een beschermd deksel uit staal of pvc aangebracht worden om mechanische beschadiging te voorkomen;
6° werking en onderhoud: een regelmatig onderhoud van het monitorsysteem is noodzakelijk om vals alarm of gebrekkige werking te voorkomen. De ijking moet verricht worden door de constructeur in aanwezigheid van de erkende milieudeskundige;
7° interpretatie van de meetresultaten: vals alarm kan veroorzaakt worden door defecten in het netwerk, door verontreiniging die afkomstig is van het morsen bij overslag, door vroegere lekken of door lekken die afkomstig zijn van andere opslagplaatsen.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op lekdetectiesystemen die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen lekdetectiesystemen die vóór 1 januari 2025 gebouwd zijn, met uitzondering van de bepalingen rond het akoestische of visuele signaal, aan de bepalingen van bijlage 5.17.3, zoals van toepassing vóór 1 januari 2025.
Lekdetectiesystemen die gebouwd zijn vóór 1 januari 2025, die alleen een akoestisch of alleen een visueel signaal geven, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch en een visueel signaal, conform deze bijlage.
In afwijking van het vorige lid mogen lekdetectiesystemen bij particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die alleen een akoestisch of alleen een visueel signaal geven verder ingezet worden tot en met 31 december 2035. Uiterlijk 1 januari 2036 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch én een visueel signaal, conform deze bijlage.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
BIJLAGE 5.17.7. (vanaf 2025-01-01)
Bijlage 5.17.7. Bouw en controle van een systeem om overvulling te voorkomen; KWS-afscheiders en andere opvangsystemen
1. Algemeen
Veel verontreinigingen door gevaarlijke vloeistoffen of brandbare vloeistoffen worden veroorzaakt door morsen bij het vullen van houders. Om dat te voorkomen, bevat de reglementering algemene voorzorgsmaatregelen, zoals de verplichting dat de vuloperatie moet gebeuren onder het toezicht van de exploitant of zijn aangestelde.
Bij het vullen van houders kan verontreiniging ontstaan ten gevolge van onder andere:
1° een foutieve of onzorgvuldige aansluiting van de bevoorradende leiding, met morsen van gevaarlijke vloeistoffen of brandbare vloeistoffen als gevolg;
2° de overvulling van de houder;
3° het lekken van pompen of aansluitingen;
4° het falen van pompen of leidingen.
```

### flemish-vlarem-ii-1995 p-4f8b3198ac9d0c083b26ed41 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-f0438fd5-fba3-4197-8509-d1fc5170b8d5)

```text
Door een geschikt systeem tegen overvulling aan te brengen op een houder, zal de vuloperatie tijdig gestopt kunnen worden, zodat het overvullen uitgesloten wordt. Er wordt benadrukt dat het systeem tegen overvulling een noodsysteem is dat menselijke fouten beperkt. Het systeem tegen overvulling mag geen systeem zijn om maximale vulling van de houder te verkrijgen. Bijgevolg zal bij een correcte vuloperatie het systeem tegen overvulling niet geactiveerd worden.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw van alle systemen tegen overvulling voor de opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, moet voor deze bijlage gebruikgemaakt worden van bijlage 5.17.2 en de volgorde die daarin vermeld wordt.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
De bovenvermelde systemen moeten zodanig ontworpen en afgestemd worden dat een controle van de goede werking van de installatie mogelijk is vóór het starten van de vuloperatie.
Gezien het brand- en ontploffingsgevaar moet het systeem tegen overvulling voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
De maximale vullingsgraad (dat is de nuttige inhoud) van de houder wordt bepaald door de constructiecode die van toepassing is of die opgegeven is in de verklaring van conformiteit van de in serie gebouwde houder of in het verslag van de deskundige van het onderzoek van de afzonderlijk gebouwde houder.
Om overvulling te voorkomen, voorziet de reglementering in de plaatsing van een systeem tegen overvulling dat ingesteld moet worden op maximaal 95% van het nominale waterinhoudsvermogen als het gaat om een waarschuwingssysteem dat een akoestisch signaal geeft, of op maximaal 98% van het nominale waterinhoudsvermogen als het gaat om een beveiligingssysteem dat automatisch de vloeistoftoevoer zal afsluiten, als de houder de maximale vullingsgraad bereikt heeft.
Het nominale waterinhoudsvermogen van een houder is de berekende theoretische totale inhoud. Als het gaat om een houder met een conisch of bol dak, mag de inhoud van het dak niet meegerekend worden voor de bepaling van het nominale waterinhoudsvermogen tegenover dewelke de nuttige inhoud berekend moet worden.
Daarnaast moet rekening gehouden worden met het feit dat de nuttige inhoud of het nominale waterinhoudsvermogen om constructieredenen of normvereisten gelimiteerd kan zijn, onder andere om de volgende redenen:
1° de hoogte van de lekdetectieruimte bij dubbelwandige houders: in sommige gevallen is de hoogte van de buitenwand lager dan de hoogte van de binnenwand en is de houder dus niet volledig dubbelwandig;
2° de houder is voorzien van een overloop;
3° de norm laat maar een maximale vullingsgraad van 95% toe;
4° de sterkteberekening laat maar een lagere vulling toe.
Er moet ook rekening gehouden worden met de maximaal vergunde hoeveelheden en het nominale waterinhoudsvermogen, zoals opgenomen en toegestaan in de omgevingsvergunning.
Voor het vullen mag beginnen, moet de maximaal toegelaten toe te voegen hoeveelheid vloeistof van een houder voorafgaandelijk bepaald worden aan de hand van een geschikt niveaumetingssysteem en de eventueel bijbehorende peiltabel. Bijgevolg moet het vloeistofniveau in de houder beschikbaar zijn ter hoogte van de vulzone.
Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen.
De goede werking van het systeem tegen overvulling wordt jaarlijks getest door de exploitant of zijn aangestelde.
De controle van de goede werking van het systeem tegen overvulling maakt deel uit van het periodieke onderzoek door de erkende milieudeskundige, de bevoegde deskundige of de erkende technicus.
```

### flemish-vlarem-ii-1995 p-9f032c885f5f4c0eaf3a4c3f (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-f0438fd5-fba3-4197-8509-d1fc5170b8d5)

```text
originele einddatum prototypekeuring:
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging: van … tot …
geldigheidsgebied verlenging:
datum uitbreiding: van … tot …
geldigheidsgebied uitbreiding:
datum wijziging: van … tot …
geldigheidsgebied wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat het systeem tegen overvulling, gebouwd en onderzocht in de werkplaats in … (adres), conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- hoofdstuk 5.17;
- hoofdstuk 6.5;
- bijlage 5.17.7.
( *Schrap wat niet van toepassing is.)
De constructeur (met titel ondergetekende) De deskundige (handtekening)
Bijlagen: gebruikshandleiding met inbouw-, gebruiks- en onderhoudsaanwijzingen.
2.6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025.
Houders die gebouwd zijn vóór 1 januari 2025, met alleen een alarmfluit als systeem tegen overvulling, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 is de alarmfluit vervangen door een systeem tegen overvulling conform deze bijlage.
```

### flemish-vlarem-ii-1995 p-9ed01e47fe7b27bb9dc23111 (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-f0438fd5-fba3-4197-8509-d1fc5170b8d5)

```text
In afwijking van het vorige lid mogen particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die gebouwd zijn vóór 1 januari 2025 verder gebruikmaken van louter een alarmfluit tot en met 31 december 2035.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
3. KWS-afscheiders en andere opvangsystemen
3.1. Algemeen
Omdat zelfs met al die voorzorgsmaatregelen lekincidenten niet uit te sluiten zijn, voorziet de reglementering in specifieke maatregelen om eventuele lekken zo goed mogelijk op te vangen en te verzamelen. Het meest geschikte middel daarvoor is al de verlaadoperaties (vullen van de houders, vullen van de tankwagens en bevoorrading bij de verdeelpompen) alleen te laten plaatsvinden op een vloeistofdichte standplaats. De vloeistofdichtheid kan verkregen worden door een kunststoffolie, een kleilaag of een evenwaardige afdichting onder de rijvloer aan te brengen. Een evenwaardige afdichting kan ook verwezenlijkt worden door de voegen tussen de tegels van de rijvloer vloeistofdicht te maken of door gebruik te maken van vloeistofdichte beton, vloeistofdichte asfalt of vloeistofdichte resistente coating. In beide gevallen moet in de nodige hellingen of greppels worden voorzien, zodat alle gemorste vloeistoffen afvloeien naar een opvangsysteem.
De opgevangen vloeistoffen worden verwijderd overeenkomstig de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen.
Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd. Tijdens de verlading worden rechtstreekse verbindingen met de openbare riolering voor afvoer van hemelwater of met oppervlaktewater afgesloten. Een koolwaterstofafscheider kan daarbij ook beschouwd worden als een ‘opvangsysteem’, met doorgaans voldoende capaciteit bij zones met beperkt risico. Bij grotere risico’s (bijvoorbeeld vullen van de tankwagen) is een uitgebreider opvangsysteem aangewezen, zoals een calamiteitenopvang. Een koolwaterstofafscheider is ook niet geschikt in combinatie met schuimblussing. Daarvoor is een calamiteitenopvang aangewezen.
Een calamiteitenopvang kan de volledige tankinhoud van de tankwagen of -wagon (tijdelijk) opvangen, hetzij in een afgelegen opvangvoorziening die zich niet in de vul- en loszone bevindt, hetzij door de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening.
De afgelegen opvangvoorziening is zo gedimensioneerd dat er geen overloop van vloeistof mogelijk is bij eventuele aankomst in de voorziening. De aanleg en de helling van de grond rondom de tankwagen of -wagon is zo dat lekkages van gevaarlijke of brandbare vloeistoffen alleen in de richting van de afgelegen opvangvoorziening geleid worden. Het traject van de accidentele stroom tussen de tankwagen of -wagon en de afgelegen opvangvoorziening kruist niet met een zone met open vuur en onderbreekt de toegangswegen tot de tanks niet.
Een andere manier om vloeistoffen op te vangen bij calamiteiten zoals een fatale tankbreuk is de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening. Dat kan door rond de los- of laadplaats in de nodige hellingen te voorzien of door een put aan te brengen onder de verlaadplaats van de tankwagen. Dat systeem bespaart plaats en kan om die reden interessanter zijn dan de afgelegen opvangvoorziening. Daarbij moet er wel bijzondere aandacht zijn voor het brandrisico en het risico op ongewenste chemische reacties.
In beide gevallen van calamiteitenopvang moeten het ruimtebeslag en de kostprijs afgewogen worden tegen het risico dat de volledige inhoud van de tankwagen vrijkomt. Het risico kan worden beperkt door onder andere preventieve maatregelen. In bepaalde gevallen waarbij zeer frequent grote hoeveelheden verladen worden (bijvoorbeeld installaties voor het vullen van tankwagens of - wagons bij op- en overslagbedrijven), en afhankelijk van de gevaareigenschappen van het product, kan het nodig zijn in een calamiteitenopvang voor de volledige inhoud van de tankwagen of -wagon te voorzien.
Bij overdekte vul- en loszones, waar geen hemelwater op de vloeistofdichte pistes kan komen, kan de capaciteit van het opvangsysteem beperkt worden.
3.2. KWS-afscheiders
Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders.
Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten.
3.2.1 Nominale afmeting van een KWS-afscheider
Om de goede werking van de KWS-afscheider te kunnen garanderen, wordt die aangepast aan de situatie waarin de KWS-afscheider gebruikt wordt. Als die te klein wordt gebouwd, zal er een risico op vervuiling van oppervlaktewateren of de riolering bestaan. Om die reden wordt rekening gehouden met een aantal parameters bij de berekening van de noodzakelijke nominale afmeting, zoals de hoeveelheid regen, het debiet van het effluent, de densiteit van de koolwaterstoffen en de aanwezigheid van substanties die de afscheiding kunnen vertragen (bijvoorbeeld detergent van een carwash).
Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar.
3.2.2. Installatie van een KWS-afscheider
```

### flemish-vlarem-ii-1995 p-4be669dc62386a80440ae33e (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-f0438fd5-fba3-4197-8509-d1fc5170b8d5)

```text
Naast een correcte nominale afmeting is ook een correcte installatie van het grootste belang. De installatievoorschriften van de producent worden gerespecteerd.
Bij de installatie wordt ook rekening gehouden met het volgende:
1° het ondergrondse leidingwerk waardoor water loopt dat potentieel vervuild is met gevaarlijke vloeistoffen, voldoet aan de eisen van dit besluit;
2° aangezien KWS-afscheiders veelal enkelwandig zijn, worden ze conform de geldende normering binnen de daarin vastgelegde termijnen inwendig onderzocht op lekdichtheid en goede werking van de onderdelen. De installatie is zo geconstrueerd dat die onderzoeken uitgevoerd kunnen worden;
3° er wordt in een afname-/controlepunt voorzien waar op elk moment een monster van het effluent genomen kan worden;
4° KWS-afscheiders zijn uitgerust met een alarmsysteem.
3.2.3. Inspectie van een KWS-afscheider
De inspectie van de KWS-afscheider gebeurt overeenkomstig artikel 4.2.3.bis.4. en volgens de termijnen voor periodieke controles van dit besluit.
De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek.
De exploitant registreert alle onderhoud en tussentijdse controles op de goede werking van de onderdelen (coalescentiefilter, afsluiter en dergelijke). Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt.
De resultaten van die controles worden opgenomen in de verslagen van periodieke keuring.
De exploitant houdt de berekening van de nominale afmeting en de CE- prestatieverklaring ter beschikking van de deskundige die de indienststellingskeuring van de installatie uitvoert.
3.3. Andere opvangsystemen
KWS-afscheiders kunnen niet gebruikt worden voor hemelwater dat met andere stoffen dan koolwaterstoffen verontreinigd is, noch voor goed in water oplosbare koolwaterstoffen of voor koolwaterstoffen waarvan de dichtheid die van water benadert. In die gevallen wordt in alternatieven voor opvang voorzien.
Tijdens de verlaadoperatie is er geen rechtstreekse verbinding met de openbare riolering voor de afvoer van hemelwater of met oppervlaktewateren. De vloeistofdichte piste is voorzien van greppels, hellingen of opstaande randen voor opvang of afvoer van lekvloeistoffen. Alternatieven voor opvang op de piste zelf kunnen zijn: een piste die verbonden is met een calamiteitenopvang of de interne waterzuivering. Als de piste rechtstreeks in verbinding staat met de openbare riolering voor afvoer van hemelwater of met oppervlaktewateren, wordt die verbinding afgesloten vooraleer wordt gestart met de vuloperatie, zodat lekvloeistoffen niet in de riolering kunnen terechtkomen. Via een sluitkraan wordt de afvoer naar de riolering afgesloten ofwel automatisch, ofwel manueel met de nodige instructies om te verzekeren dat de lekvloeistoffen opgevangen worden.
Na het voltooien van de vuloperatie mag de afsluitkraan niet automatisch opnieuw geopend worden, maar alleen manueel, na controle op de aanwezigheid van vervuiling.
3.4 Overgangsbepaling
Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage.
```

### flemish-vlarem-ii-1995 p-e4620d838f664fc18710ea44 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-f0438fd5-fba3-4197-8509-d1fc5170b8d5)

```text
ART 5.2.2.5bis.4. (vanaf 2025-06-02)
Afgedankte batterijen worden opgeslagen en verwerkt conform artikel 70, lid 1 tot en met lid 3, artikel 71, lid 1 tot en met lid 3, en bijlage XII van verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG.
Voor de opslag en verwerking van afgedankte lithiumbatterijen neemt de exploitant gepaste voorzorgs- en veiligheidsmaatregelen om de afgedankte batterijen te beschermen tegen blootstelling aan overmatige hitte, water, breken of andere fysieke schade, en om de risico’s op verhitting en brand te beheersen. De voorzorgs- en veiligheidsmaatregelen voldoen aan al de volgende voorwaarden:
1° ze zijn afgestemd op de activiteit;
2° ze zijn opgesteld in overleg met de hulpverleningszone of een onafhankelijke expert;
3° ze zijn minstens in overeenstemming met de voorschriften voor opslag en verwerking, vermeld in bijlage XII, deel A, van de voormelde verordening.
De voorzorgs- en veiligheidsmaatregelen, vermeld in het tweede lid, en de contactgegevens van de hulpverleningszone of de onafhankelijke expert, vermeld in het tweede lid, 2°, worden als document gevoegd bij het werkplan, vermeld in artikel 5.2.1.3 van dit besluit. Het document ligt ter inzage van de toezichthouder, en wordt geactualiseerd in geval van wijzigingen.
```

### flemish-vlarem-ii-1995 p-04a9d01737665d6610f8ed43 (context by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
§ 3. De milieucoördinator stelt ten behoeve van de bedrijfsleiding en, in voorkomend geval, ten behoeve van de ondernemingsraad en het comité voor preventie en bescherming op het werk, of bij ontstentenis van deze organen, van de vakbondsafvaardiging jaarlijks een verslag op over de wijze waarop hij zijn opdracht heeft vervuld. Dit verslag bevat onder meer een overzicht van de door hem uitgebrachte adviezen en het gevolg dat eraan werd gegeven.
Hij bezorgt het verslag vóór 1 april van het jaar volgend op het kalenderjaar waarop dit betrekking heeft, aan de bedrijfsleiding, de ondernemingsraad en het comité voor veiligheid, gezondheid en verfraaiing der werkplaatsen, of bij ontstentenis van deze organen, van de vakbondsafvaardiging. Voor inrichtingen die in bedrijf worden genomen, wordt het eerste verslag bezorgd voor 1 april van het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid.
Het verslag wordt ten minste gedurende vijf kalenderjaren volgend op het kalenderjaar waarop de gegevens betrekking hebben ter inzage gehouden van de afdeling Milieu, bevoegd voor de omgevingsvergunning alsook van de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-bac9655d73b7a06f5f25f927 (cited by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
§ 5. Onverminderd andere wettelijke bepalingen, bijzondere milieuvoorwaarden in de omgevingsvergunning uit dit reglement of milieuvergunningsvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-9f7cbb6acb8603031a222b6b (context by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied.
```

