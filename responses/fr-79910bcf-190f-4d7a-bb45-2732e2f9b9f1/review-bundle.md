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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.2,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 }
]
```

## lk-b0457a31-1546-4395-9b54-bfe2aa08497f

- inputSha256: `e49ad510100703c4e1c3e8d011dfdf5911a75f9b9a24ee38d35259e77ba3c10d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e1a937e271eb4082f070f297 (context), flemish-vlarem-ii-1995/p-afccabccf53dbfaff318e710 (cited), flemish-vlarem-ii-1995/p-c9be80d4a82f87227ffcdeb9 (context), flemish-vlarem-ii-1995/p-87c546f5f657a7bfbdd5f52d (context), flemish-vlarem-ii-1995/p-0bf3607738fe4984153fafef (cited), flemish-vlarem-ii-1995/p-22135b35a1b520c65918ddbf (context), flemish-vlarem-ii-1995/p-cf07eeeec4bfe8f8acb5bee5 (context), flemish-vlarem-ii-1995/p-b4dbfe22fa7a2198b2b48bf1 (cited), flemish-vlarem-ii-1995/p-37bd316972335af936c808b0 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-58d80095f69d3ade95b76b0f (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-318b775b2aa503d04fa0bc85 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0457a31-1546-4395-9b54-bfe2aa08497f","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 17.4 (version from 3 November 2026): a store (as defined in art. 1.1.2, 8°) of dangerous liquids and solids in packagings of at most 30 litres or 30 kilograms (excluding rubric 48 stores and GHS01 explosive products) is class 3 when the maximum storage lies between 50 kg or 50 l and 5000 kg or 5000 l; only CLP substances and mixtures with at least one hazard pictogram count, and aerosols with a hazard pictogram are classified only under rubric 17.1.1 and, where applicable, 17.2, not under 17.4","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-afccabccf53dbfaff318e710","versionStart":"2026-11-03","quote":"Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0bf3607738fe4984153fafef","versionStart":"2026-11-03","quote":"Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4dbfe22fa7a2198b2b48bf1","versionStart":"2026-11-03","quote":"17.4. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l | 3"},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt."},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :\na) transportvoertuigen;\nb) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;"},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-ee0fe76b5c0553a5cfea86c9","versionId":"1533300","versionStart":"2026-12-12","quote":"c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;\nd) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;\ne) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-58d80095f69d3ade95b76b0f","versionId":"1533300","versionStart":"2026-12-12","quote":"Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen."},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0bf3607738fe4984153fafef","versionStart":"2026-11-03","quote":"Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2."}],"actor":{"text":"A contractor keeping hazardous liquids or solids with a hazard pictogram in small packagings (for example paints, solvents, sealants, mortars or cleaning products, but not aerosols) in a store as defined in art. 1.1.2, 8°; a store room or site container is one only when it holds more than the daily consumption per 24 hours and is not one of the excluded places.","evidenceIds":["e2","e3","e4","e9"]},"action":{"text":"Classifies the store as class 3 under rubric 17.4 when all products are in packagings of at most 30 l or 30 kg and the maximum storage lies between 50 kg or 50 l and 5000 kg or 5000 l.","evidenceIds":["e3"]},"conditions":[{"text":"Dangerous products are the substances and mixtures referred to in the CLP Regulation; except for rubric 17.2, only those carrying at least one GHS01-GHS09 hazard pictogram on the label or in section 2 of the safety data sheet count.","evidenceIds":["e9","e2"]},{"text":"Packagings hold at most 30 litres or 30 kilograms; maximum storage between 50 kg/l and 5000 kg/l.","evidenceIds":["e3"]},{"text":"The place is a store: a room or place in a building, underground or in the open air where the dangerous products are stored in fixed tanks, movable containers or unpackaged in a quantity exceeding the daily consumption per 24 hours. Art. 1.1.2 gives this definition under its heading on dangerous products and flammable liquids and applies its definitions, unless otherwise provided, to the same terms in other parts of the decree.","evidenceIds":["e4","e7","e8"]}],"exceptions":[{"text":"Stores listed in rubric 48 and products with GHS01 (explosive) are excluded from rubric 17.4.","evidenceIds":["e3"]},{"text":"Aerosols carrying at least one hazard pictogram always fall under rubric 17 but are classified only under rubric 17.1.1 and, where applicable, 17.2, so not under rubric 17.4.","evidenceIds":["e9"]},{"text":"Not a store: transport vehicles; production equipment in which the products are processed, and the pumps and buffer vessels linked to production; shops open to the public selling dangerous products in packagings of at most 30 l or 30 kg (GHS01 products excepted); integrated fuel tanks of stationary engines of at most 2000 l water capacity; fixed tanks of extinguishing or foam agents connected to an extinguishing or sprinkler installation.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"30 l or 30 kg per packaging; 50 and 5000 kg or l in total.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents), passage p-163d5435da6cc55abca26505, lists this block only as 'Rubriek 16 tot 18.7. (03/11/2026 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Larger stores or larger packagings fall under rubric 17.3 by hazard pictogram; rubric 17.3 excludes the stores of rubrics 17.1, 17.4 and 48 (same passage as e2; the 17.3 thresholds were read but are not claimed here). Whether a particular site container is a store depends on the art. 1.1.2, 8° definition (more than the daily consumption per 24 hours, none of the excluded places); no container was assessed, and rules on temporary installations were not researched.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Art. 1.1.2 is quoted from its version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12, Codex article version 1533300); the definition of a store and the excluded places read the same in the copy of the version from 3 November 2026 in flemish-vlarem-ii-1995. The definition sits under a heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3; that it governs the term 'opslagplaatsen' in rubric 17.4 rests on the general sentence of art. 1.1.2 (e7) and no contrary provision was found in the rubric.","LR5 improvement 2026-12-23: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b) and a GPT-6.2 initial review (chatgpt-20261221-context-1016), added the rubric 17 definition of dangerous products (CLP substances and mixtures), the rule that aerosols with a hazard pictogram are classified only under rubric 17.1.1 and, where applicable, 17.2, and the art. 1.1.2, 8° definition of a store with its excluded places; the actor no longer implies that every site container or every packaged product is covered; currency updated from the Codex copy of 13 December 2026.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c

- inputSha256: `7f642235be0018eb58552b1827783a13eacf3e4cc6e23cdf4fe08d094b1cf9fd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-78afe8f1b35fb5ef045aa0f3 (cited), flemish-vlarem-ii-1995/p-40efb4f0aa966d6e8f616849 (cited), flemish-vlarem-ii-1995/p-b40717bc7250153cd987255d (cited), flemish-vlarem-ii-1995/p-4aac447d9d3afb55857db8ca (context), flemish-vlarem-ii-1995/p-02db2e97d81049b9126f7286 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-eabc25d3e1fbb31d3464472f (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-768b93a23df1679a7815870d (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7cecbd5679aef46285dea741 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c","kind":"obligation","title":"Flemish VLAREM II art. 5.6.2.1.5 (fuel dispensing installations for motor vehicles, rubric 6.5): the refuelling stand for group 1 dangerous liquids is always in the open air on the installation's own ground, with a liquid-tight load-bearing floor sloped (with raised edges where needed) so that spilled fuel drains to a collector and is removed as prescribed, and no trenches, crawl spaces or rooms beneath; this does not apply to in-line assembly systems of car plants, where the operator, without prejudice to other rules, takes the required protective measures against fire, explosion and pollution and refuelling takes place above a bund","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40efb4f0aa966d6e8f616849","versionStart":"2015-06-01","quote":"§1. De bevoorradingsstandplaats van de motorvoertuigen voor gevaarlijke vloeistoffen van groep 1 bevindt zich steeds in de open lucht en op het terrein van de inrichting. De vloer van de voormelde standplaats is vloeistofdicht en voldoende draagkrachtig."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40efb4f0aa966d6e8f616849","versionStart":"2015-06-01","quote":"Deze vloer is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gemorste vloeibare brandstoffen afvloeien naar een collector en overeenkomstig de reglementaire bepalingen worden verwijderd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40efb4f0aa966d6e8f616849","versionStart":"2015-06-01","quote":"Onder de voormelde standplaats mogen geen groeven, kruipkelders of lokalen worden ingericht."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40717bc7250153cd987255d","versionStart":"2015-06-01","quote":"§2. Paragraaf 1 is niet van toepassing op het “in lijn'” of “lopende band”-systeem van autoassemblagebedrijven waar de nieuwe geassembleerde auto's voor de eerste maal getankt worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40717bc7250153cd987255d","versionStart":"2015-06-01","quote":"De brandstofbevoorrading van de motorvoertuigen gebeurt boven een inkuiping teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78afe8f1b35fb5ef045aa0f3","versionStart":"2015-06-01","quote":"ART. 5.6.2.1.5. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):\n6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3\n6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B"},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 2”:\na) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en\nb) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;"},{"id":"e10","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-768b93a23df1679a7815870d","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"voertuig\": elk middel van vervoer te land of in de lucht, alsook alle verrijdbaar landbouw- of bedrijfsmaterieel;"},{"id":"e11","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-768b93a23df1679a7815870d","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"motorvoertuig\": elk voertuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40717bc7250153cd987255d","versionStart":"2015-06-01","quote":"Met behoud van de toepassing van de andere wettelijke of reglementaire bepalingen ter zake treft de exploitant de vereiste beschermingsmaatregelen tegen de risico's van brand, ontploffing en verontreiniging."}],"actor":{"text":"The operator of a classified fuel dispensing installation for motor vehicles. § 1 is worded in the passive and names no addressee; a contractor building the refuelling stand carries it out in practice.","evidenceIds":["e6"]},"action":{"text":"Places the refuelling stand in the open air on the installation's ground with a liquid-tight, sloped floor draining to a collector and nothing built beneath.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies to the refuelling stand for group 1 dangerous liquids.","evidenceIds":["e1"]},{"text":"Group 1 dangerous liquids are CLP flammable liquids of hazard category 1, 2 or 3 with a flash point below 55 °C; GHS02-labelled liquid fuels and petroleum products with a flash point of 55 °C or more are group 2. A fuel with a flash point of 55 °C or more is therefore not group 1 under this definition.","evidenceIds":["e8","e9"]},{"text":"Art. 1.1.2 (general definitions): a vehicle is every means of transport on land or in the air and all mobile agricultural or industrial equipment; a motor vehicle is every vehicle that moves under its own power and is driven by an engine, whatever its fuel.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Not applicable to in-line or assembly-line first refuelling of new cars in car assembly plants; there the operator, without prejudice to the other legal or regulatory provisions on the matter, takes the required protective measures against the risks of fire, explosion and pollution, and the refuelling takes place above a bund to prevent fire spread and soil or groundwater pollution.","evidenceIds":["e4","e12","e5"]}],"quantities":[{"text":"Rubric 6.5 (installations filling the fuel tanks of motor vehicles with liquid hydrocarbons for their own engines): at most 2 dispensing hoses class 3; other installations class 2.","evidenceIds":["e7"]}],"limitations":["Research package rq-ebb1530eb4bac7ff75dc223fea48f096 (flemish-vlarem-ii-1995). Assigned passages p-78afe8f1b35fb5ef045aa0f3, p-b40717bc7250153cd987255d; context passage p-40efb4f0aa966d6e8f616849.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.2.1.5 (version from 1 June 2015) as the current version, with no later or announced future version; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents), passage p-0cc046408e5e280ca499efd1, also lists art. 5.6.2.1.5 only in its version from 1 June 2015 ('(01/06/2015 - ...)'). A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.2 applies to installations under rubric 6.5 of the classification list (art. 5.6.2.1.1 § 1, version from 23 February 2017, context passage p-b7bb40509e778f8fc5bc94f2). Phase-2 follow-up: rubric 6.5 (annex 1, version from 3 November 2026, no later or announced version in Codex on 9 December 2026) and the art. 1.1.2 definitions of groups 1 and 2 are now quoted, from the version from 12 December 2026 (unchanged from the version of 3 November 2026 and the one for 11 December 2026). Rubric 6.5 speaks of motor vehicles ('motorvoertuigen'). Art. 1.1.2 (general definitions, version from 12 December 2026, same wording in flemish-vlarem-ii-1995) defines a vehicle as every means of transport on land or in the air and all mobile agricultural or industrial equipment, and a motor vehicle as every vehicle that moves under its own power and is driven by an engine, whatever its fuel (e10, e11); on that wording self-propelled, engine-driven construction machinery is a motor vehicle. Whether a particular depot pump is classified under rubric 6.5 is not concluded here.","For Flie: a contractor building a refuelling stand or forecourt could hold these features as the office's own checklist for that work order; no computed check.","Phase-2 follow-up: the group definitions resolve the earlier open point on diesel only in part. Petrol is the typical group 1 fuel; a diesel with a flash point of 55 °C or more is group 2 if GHS02-labelled, group 3 if it carries only other CLP pictograms, and otherwise outside the three groups. The flash point of a particular fuel (its label, safety data sheet or product standard) was not checked, so these group 1 rules are not shown to apply to a diesel-only pump.","LR5 improvement 2026-12-23: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b), added the § 2 sentence that the operator of an assembly-line system takes the required protective measures against fire, explosion and pollution, the art. 1.1.2 definitions of 'voertuig' and 'motorvoertuig' in place of the open point on construction machinery, and the Codex copy of 13 December 2026 to the force check.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b15f4c20-45c9-40d9-b549-ba80e82ae409

- inputSha256: `cdbdfde8fe59b3cb1d7dce27a7853daeb0914bba04a2b84635c0cc2aad351c97`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b40717bc7250153cd987255d (context), flemish-vlarem-ii-1995/p-4aac447d9d3afb55857db8ca (cited), flemish-vlarem-ii-1995/p-5a4a04e8aeeb96b4082e0b5e (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-eabc25d3e1fbb31d3464472f (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-768b93a23df1679a7815870d (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7cecbd5679aef46285dea741 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b15f4c20-45c9-40d9-b549-ba80e82ae409","kind":"threshold","title":"Flemish VLAREM II art. 5.6.2.1.6 (fuel dispensing installations for motor vehicles, rubric 6.5): every fixed tank of a dispensing installation has its own fill pipe; the fill point for group 1 dangerous liquids is, in horizontal projection, at least 2 m from the edge of the group 1 tank, not in a closed or open building, and at least 3 m from any basement and from third-party parcel boundaries","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"Elke vaste houder die deel uitmaakt van een verdeelinstallatie voor de bevoorrading van motorvoertuigen wordt voorzien van een eigen vulleiding."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"Het vulpunt voor gevaarlijke vloeistoffen van groep 1:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"1° bevindt zich in horizontale projectie op ten minste 2 m afstand van de rand van de houder voor gevaarlijke vloeistoffen van groep 1;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"2° bevindt zich niet in een gesloten of open gebouw;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"3° is gelegen op ten minste 3 m van elke kelderruimte en van de grenzen van de percelen van derden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"ART. 5.6.2.1.6. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):\n6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3\n6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B"},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 2”:\na) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en\nb) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;"},{"id":"e10","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-768b93a23df1679a7815870d","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"voertuig\": elk middel van vervoer te land of in de lucht, alsook alle verrijdbaar landbouw- of bedrijfsmaterieel;"},{"id":"e11","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-768b93a23df1679a7815870d","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"motorvoertuig\": elk voertuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;"}],"actor":{"text":"The operator of a classified fuel dispensing installation for motor vehicles. The article is worded in the passive and names no addressee; the installer carries it out in practice.","evidenceIds":["e6"]},"action":{"text":"Gives each fixed tank its own fill pipe and places the group 1 fill point at the prescribed distances, outside buildings.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"The own-fill-pipe duty applies to every fixed tank that forms part of the dispensing installation, whatever the liquid; only the fill-point location rules (1° to 3°) are limited to group 1 dangerous liquids.","evidenceIds":["e1","e2"]},{"text":"Group 1 dangerous liquids are CLP flammable liquids of hazard category 1, 2 or 3 with a flash point below 55 °C; GHS02-labelled liquid fuels and petroleum products with a flash point of 55 °C or more are group 2. A fuel with a flash point of 55 °C or more is therefore not group 1 under this definition.","evidenceIds":["e8","e9"]},{"text":"Art. 1.1.2 (general definitions): a vehicle is every means of transport on land or in the air and all mobile agricultural or industrial equipment; a motor vehicle is every vehicle that moves under its own power and is driven by an engine, whatever its fuel.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Fill point at least 2 m (horizontal projection) from the group 1 tank edge and at least 3 m from any basement and third-party parcel boundaries.","evidenceIds":["e3","e5"]},{"text":"Rubric 6.5 (installations filling the fuel tanks of motor vehicles with liquid hydrocarbons for their own engines): at most 2 dispensing hoses class 3; other installations class 2.","evidenceIds":["e7"]}],"limitations":["Research package rq-ebb1530eb4bac7ff75dc223fea48f096 (flemish-vlarem-ii-1995). Assigned passage p-4aac447d9d3afb55857db8ca.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.2.1.6 (version from 1 June 2015) as the current version, with no later or announced future version; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents), passage p-0cc046408e5e280ca499efd1, also lists art. 5.6.2.1.6 only in its version from 1 June 2015 ('(01/06/2015 - ...)'). A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.2 applies to installations under rubric 6.5 of the classification list (art. 5.6.2.1.1 § 1, version from 23 February 2017, context passage p-b7bb40509e778f8fc5bc94f2). Phase-2 follow-up: rubric 6.5 (annex 1, version from 3 November 2026, no later or announced version in Codex on 9 December 2026) and the art. 1.1.2 definitions of groups 1 and 2 are now quoted, from the version from 12 December 2026 (unchanged from the version of 3 November 2026 and the one for 11 December 2026). Rubric 6.5 speaks of motor vehicles ('motorvoertuigen'). Art. 1.1.2 (general definitions, version from 12 December 2026, same wording in flemish-vlarem-ii-1995) defines a vehicle as every means of transport on land or in the air and all mobile agricultural or industrial equipment, and a motor vehicle as every vehicle that moves under its own power and is driven by an engine, whatever its fuel (e10, e11); on that wording self-propelled, engine-driven construction machinery is a motor vehicle. Whether a particular depot pump is classified under rubric 6.5 is not concluded here.","For Flie: installer checklist item only; no computed check.","Phase-2 follow-up: the group definitions resolve the earlier open point on diesel only in part. Petrol is the typical group 1 fuel; a diesel with a flash point of 55 °C or more is group 2 if GHS02-labelled, group 3 if it carries only other CLP pictograms, and otherwise outside the three groups. The flash point of a particular fuel (its label, safety data sheet or product standard) was not checked, so these group 1 rules are not shown to apply to a diesel-only pump.","LR5 improvement 2026-12-23: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b), added that the own-fill-pipe duty covers every fixed tank while only the fill-point location rules are limited to group 1, the art. 1.1.2 definitions of 'voertuig' and 'motorvoertuig' in place of the open point on construction machinery, and the Codex copy of 13 December 2026 to the force check.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c07bdb93-a0c3-4957-88c3-73403218bbe9

- inputSha256: `69b2c72857228dcb04df3903138860806f87753912b8e760ecca52f485745e1e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-992ee1b4cda37b5432635bd0 (context), flemish-vlarem-ii-1995/p-2b427a9bf85ba4b754856032 (cited), flemish-vlarem-ii-1995/p-733c102a70f4b1750de11b3f (context), flemish-vlarem-ii-1995/p-b3b0d39011865907aed60ac5 (context), flemish-vlarem-ii-1995/p-1f2955f6e9808199007d67f4 (cited), flemish-vlarem-ii-1995/p-c60aaf3b2fd71ce3a2b100e8 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-b1bbb00b1d1c3d048d63f800 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c07bdb93-a0c3-4957-88c3-73403218bbe9","kind":"obligation","title":"VLAREM II art. 5.63.2.4 (version from 1 April 2019), rubric 63 installations for the storage and dewatering of dredging or clearing spoil: spoil may be accepted only if its origin and provenance are known and its composition is established in accordance with VLAREBO, and it is accepted in accordance with VLAREBO title III, chapter XIII, section IV (no permit reservation in the text)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b427a9bf85ba4b754856032","versionStart":"2019-04-01","quote":"Bagger- of ruimingsspecie mag alleen worden aanvaard als de oorsprong en de herkomst ervan bekend zijn en de samenstelling ervan is vastgelegd conform het VLAREBO-besluit van 14 december 2007."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b427a9bf85ba4b754856032","versionStart":"2019-04-01","quote":"De bagger- of ruimingsspecie wordt aanvaard conform de bepalingen, vermeld in titel III, hoofdstuk XIII, afdeling IV, van het VLAREBO-besluit van 14 december 2007."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1f2955f6e9808199007d67f4","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen die ingedeeld zijn in rubriek 63 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007:"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"| 1° opslag in afwachting van ontwatering | | | | 2 | O,T"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ee0280d08b9e5c6b36bd2608","versionId":"1553172","versionStart":"2026-11-03","quote":"| 2° opslag en ontwatering | | | | 2 | O,T"}],"actor":{"text":"The operator of an installation classified under rubric 63 for the storage and dewatering of dredging or clearing spoil.","evidenceIds":["e1","e3"]},"action":{"text":"Accepts dredging or clearing spoil only when its origin and provenance are known and its composition is established under the VLAREBO decree of 14 December 2007, and accepts it in accordance with title III, chapter XIII, section IV of that decree.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: chapter 5.63 of VLAREM II applies only to installations classified under rubric 63 (art. 5.63.1.1).","evidenceIds":["e3"]},{"text":"Rubric 63 (version from 3 November 2026) covers the storage and dewatering of dredging or clearing spoil that meets the soil-use rules of title III, chapter XIII of the Soil Decree and of VLAREBO; storage awaiting dewatering, and storage and dewatering, are both class 2. The rubric sets no capacity threshold.","evidenceIds":["e4","e6","e7"]}],"exceptions":[{"text":"Not rubric 63 (and so not chapter 5.63): the temporary bank deposit (tijdelijke oeverdeponie) used when dewatering dredging or clearing spoil in accordance with title III, chapter XIII of VLAREBO, which needs no permit and is not classified.","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-7ff1d554-63a9-4102-b638-1c6bc8d601cf after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only art. 5.63.2.4, which contains no reservation for the environmental permit; the register (art. 5.63.2.5) and its availability and hand-over (art. 5.63.5.9, second paragraph) are held in lk-2bc1633e-076e-43fd-8bc3-cd16a06a8d18 and lk-43ede4b0-d89a-460b-9acd-69db5fef5d22.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.63.2.4: passages p-b2a8a65f2226d2a566085377 and p-b9b81c76e070e173541bd65d; art. 5.63.1.1: passages p-34c50171bb7eeeee9d95be7e and p-0b9eb13f33a157f8a7017714) list art. 5.63.2.4 and art. 5.63.1.1 in the version from 1 April 2019 with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Chapter 5.63 was inserted by the decree of 21 September 2018, art. 11, in force 1 April 2019 (table of contents passage p-a3791d8623506bd09fb51611). A search of the 13 December 2026 Codex copy for references to chapter 5.63 found no transitional rule for existing installations. VLAREBO title III, chapter XIII ('Het gebruik en de traceerbaarheid van bodemmaterialen', replaced from 1 April 2019) was not read for this record.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","Relevant to contractors when they deliver ditch-clearing or dredging spoil to, or run, such an installation; the delivering contractor's own documentation duties come from VLAREBO and were not read here.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7ff1d554-63a9-4102-b638-1c6bc8d601cf","evidenceIds":["e1","e2"],"note":"Atomic successor for art. 5.63.2.4 (acceptance)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 57 tot 63, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7

- inputSha256: `6503b17cfc9599781bd8f359ede3f3c49566246f995cfacba90b9720e1f5cb25`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-1995/p-e785d3dbc855878e30175c6f (context), flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (cited), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (context), flemish-vlarem-ii-1995/p-1bbe4a3d0b85997d8d9927e2 (cited), flemish-vlarem-ii-1995/p-599b3be0ed38b2c2bf51e60c (cited), flemish-vlarem-ii-1995/p-79d652f0e63ca83410c6a23e (context), flemish-vlarem-ii-1995/p-f8087dcd65b95b70472648a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7","kind":"prohibition","title":"Flemish VLAREM II arts. 5.6.1.2.10 (underground tanks) and 5.6.1.3.16 (above-ground tanks), versions from 1 January 2025, rubric 6.4 stores of flammable liquids: filling or having filled a tank whose fill pipe has a red sticker or plate, or none, is prohibited; green-labelled tanks may be filled and operated (above-ground: only those); an orange label allows filling for at most six months, once for the same defects, with the exceptional written extension by the expert","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd548b7f4e9e67fabc22086b","versionStart":"2025-01-01","quote":"Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd548b7f4e9e67fabc22086b","versionStart":"2025-01-01","quote":"Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.\nHet verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd548b7f4e9e67fabc22086b","versionStart":"2025-01-01","quote":"Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd548b7f4e9e67fabc22086b","versionStart":"2025-01-01","quote":"Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-599b3be0ed38b2c2bf51e60c","versionStart":"2025-01-01","quote":"Alleen houders waarvan de vulleiding voorzien is van een groene klever of plaat, zoals vermeld in artikel 5.6.1.3.15, mogen worden gevuld, bijgevuld en geëxploiteerd."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-599b3be0ed38b2c2bf51e60c","versionStart":"2025-01-01","quote":"Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.3.15, te vullen of te laten vullen."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-599b3be0ed38b2c2bf51e60c","versionStart":"2025-01-01","quote":"Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.3.15, te vullen of te laten vullen."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-599b3be0ed38b2c2bf51e60c","versionStart":"2025-01-01","quote":"Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.3.15, mogen nog worden gevuld of bijgevuld tijdens een overgangsperiode van maximum zes maanden."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bbe4a3d0b85997d8d9927e2","versionStart":"2025-01-01","quote":"Behalve in het geval van een tankenpark brengen zij op of nabij de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd548b7f4e9e67fabc22086b","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.10. (vanaf 2025-01-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-599b3be0ed38b2c2bf51e60c","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.16. (vanaf 2025-01-01)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-599b3be0ed38b2c2bf51e60c","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd548b7f4e9e67fabc22086b","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd548b7f4e9e67fabc22086b","versionStart":"2025-01-01","quote":"Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-599b3be0ed38b2c2bf51e60c","versionStart":"2025-01-01","quote":"Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever."}],"actor":{"text":"Whoever fills a rubric 6.4 tank or has it filled (the prohibitions are phrased passively, 'te vullen of te laten vullen', and name no addressee; the operator of the store and the supplier filling it are the likely addressees, inferred); the expert or technician only for the exceptional extension of the orange period.","evidenceIds":["e8","e11","e18"]},"action":{"text":"Does not fill, and does not have filled, a tank whose fill pipe has a red sticker or plate or no sticker or plate; fills and operates tanks with a green label (above-ground: only those) and, with an orange label, only within the transitional period of at most six months.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},"conditions":[{"text":"Scope: the section applies to the storage places for flammable liquids as classified in rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e1"]},{"text":"Underground tanks (art. 5.6.1.2.10): tanks whose fill pipe has a green sticker or plate may be filled, topped up and operated ('mogen worden gevuld, bijgevuld en geëxploiteerd').","evidenceIds":["e6"]},{"text":"Above-ground tanks (art. 5.6.1.3.16): only tanks whose fill pipe has a green sticker or plate may be filled, topped up and operated ('Alleen ... mogen worden gevuld, bijgevuld en geëxploiteerd').","evidenceIds":["e10"]},{"text":"Prohibition, underground tanks: it is prohibited to fill, or have filled, a tank whose fill pipe has a red sticker or plate, and equally a tank whose fill pipe has no sticker or plate.","evidenceIds":["e8","e9"]},{"text":"Prohibition, above-ground tanks: it is prohibited to fill, or have filled, a tank whose fill pipe has a red sticker or plate, and equally a tank whose fill pipe has no sticker or plate.","evidenceIds":["e11","e12"]},{"text":"Above-ground tank parks: the sticker or plate is not applied in the case of a tank park (art. 5.6.1.3.15), yet art. 5.6.1.3.16 prohibits filling a tank whose fill pipe has no sticker or plate. The text read does not say how the prohibition applies to tank-park tanks; that is unknown and not treated as an unqualified ban or as an exemption.","evidenceIds":["e14","e12"]},{"text":"The article versions cited are those in force from 1 January 2025.","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"Short-term storage connected with transport by road, rail, inland or sea waters or air, including loading and unloading and transfer between branches of transport in ports, on quays or at railway yards, is not subject to the decree (art. 5.6.1.1.1 § 2); storage places in ports, on quays or at railway yards that are meant to store such liquids regularly and briefly are however subject to it.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Underground tanks, orange label: filling, topping up and operation remain allowed during a transitional period of at most six months starting on the first day of the month following the month shown on the orange sticker or plate; a new check is carried out before the period ends. An orange label is given once for the defects found and is followed by a green or red label.","evidenceIds":["e7","e19"]},{"text":"Above-ground tanks, orange label: filling or topping up remains allowed during a transitional period of at most six months starting on the first day of the month following the month shown on the orange sticker or plate ('mogen nog worden gevuld of bijgevuld'; the text does not repeat 'geëxploiteerd' here); a new check is carried out before the period ends. An orange label is given once for the defects found and is followed by a green or red label.","evidenceIds":["e13","e20"]},{"text":"Both regimes: the expert or technician may exceptionally extend the six-month period for measures that cannot be carried out within six months; measures and periods are laid down in writing; the expert or technician follows up the implementation and decides on more frequent interim checks; if the originally found defects are not remedied when the transitional period ends, tank and installation receive a red sticker or plate.","evidenceIds":["e18","e17"]}],"quantities":[{"text":"Applies to rubric 6.4 stores: 200 l up to 50,000 l class 3 (except the joint storage of less than 5 tonnes of gasolie, diesel, lichte stookolie and similar fuels at the residential function of a property used mainly as a dwelling), more than 50,000 l up to 5,000,000 l class 2, more than 5,000,000 l class 1 (annex 1, version from 3 November 2026).","evidenceIds":["e4","e5"]}],"limitations":["Atomic successor of the compound record lk-6fdadc6a-677f-4814-8051-e6d010cd6126 (split on the initial review of package lp-43a6e7e6b59a85f284373a0a); the underground-tank articles (5.6.1.2.x) and the above-ground-tank articles (5.6.1.3.x) are kept apart because their wording differs.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Codex Vlaanderen's consolidation of 9 December 2026 shows arts. 5.6.1.1.1 (version from 1 June 2015) and 5.6.1.2.9, 5.6.1.2.10, 5.6.1.3.15 and 5.6.1.3.16 (versions from 1 January 2025) as current, with no later or announced future version; annex 1 rubric 6.4 is in its version from 3 November 2026 with none either. A consolidation is not the Official Gazette: the Gazette texts were not read.","Not claimed here: the intervals of the periodic inspections (arts. 5.6.1.2.8 and 5.6.1.3.14) and the checks at placement (arts. 5.6.1.2.7 and 5.6.1.3.4). Rubric 6.4 covers only liquids and fuels without the relevant CLP pictogram and with a flash point above 60 °C (see lk-1c56c10c, not re-verified); GHS02-labelled diesel or heating oil falls under rubric 17.3.2.1.1 and chapter 5.17, whose own label rules were not compared. Private heating-oil tanks under 5,000 kg are governed by chapter 6.5, not claimed here. Whether a particular tank is classified is not concluded.","Wording differences kept apart: art. 5.6.1.2.10 says green-labelled tanks 'mogen' be filled and operated and lets orange tanks be filled or topped up 'en geëxploiteerd'; art. 5.6.1.3.16 says 'Alleen' green-labelled tanks may be filled and operated and lets orange tanks only be filled or topped up. Through the red-label and no-label prohibitions the outcome for filling is the same in practice; whether an orange above-ground tank may still be operated during the transitional period is not stated in art. 5.6.1.3.16 and is left open.","The label itself is applied by the expert or technician (see the certificate and label successor); the expert's fourteen-day report of a red label and the operator's repair duty after a red label are separate successors of the same original record. For Flie: the office could record each tank's label colour and next check month as the company's own data and show a reminder; Flie cannot see the label and must not decide that a tank may be filled.","Research proposition only, not validated, not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6fdadc6a-677f-4814-8051-e6d010cd6126","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e15","e16"],"note":"Atomic successor of the compound record, split by duty and actor; cites its own quotations from the original articles."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 4 tot 7.14, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c3686199-2942-4885-bbcb-7d051ae292b5

- inputSha256: `b45dd8e45eee631133b3420eeb5bfc35f60004e7b012accba4a1cd7d5e11cff3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c80de41d10af3293dd2dcbae (context), flemish-vlarem-ii-1995/p-4aeaca627ce4744b4b4277bc (cited), flemish-vlarem-ii-1995/p-da569a922f88b1773fe8e3f6 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3686199-2942-4885-bbcb-7d051ae292b5","kind":"obligation","title":"Flemish VLAREM II art. 5.6.1.1.13 (storage of flammable liquids, rubric 6.4, version from 1 June 2015): without prejudice to chapter 5.6, tanks are transported, placed and connected according to the applicable Belgian or European standards; the article is worded in the passive and names no addressee","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aeaca627ce4744b4b4277bc","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.13. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aeaca627ce4744b4b4277bc","versionStart":"2015-06-01","quote":"Met behoud van de toepassing van dit hoofdstuk, gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."}],"actor":{"text":"Not named: the article is worded in the passive. Whoever transports, places and connects tanks of a store within section 5.6.1 carries it out in practice; the operator of the store is the addressee of the section.","evidenceIds":["e2","e3"]},"action":{"text":"Tanks are transported, placed and connected according to the applicable Belgian or European standards, without prejudice to chapter 5.6.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.6.1 applies to stores of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e3"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels without GHS02 are classified under rubric 6.4 instead of rubric 17.3, so GHS02-labelled liquid fuels fall under rubric 17.3.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer between modes in ports, on quays or in railway yards, is not subject to the decree (art. 5.6.1.1.1 § 2); stores in ports, along quays or in railway yards meant for regular short-term storage of such liquids remain subject to it.","evidenceIds":["e6","e7"]}],"limitations":["Classification: rubric 6.4 and its classes are stated in lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56 and rubric 17.3.2.1.1 in lk-220d70e6-d147-496a-839b-95f0be4b5c32; the class thresholds are not repeated here. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of brandbare vloeistoffen sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300); the earlier follow-up of 10 December 2026 compared these definitions word for word with the versions to 10 December and for 11 December 2026.","The applicable Belgian or European standards are not named in the text and are not archived. The rubric 17 counterpart is art. 5.17.4.1.20 (lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0).","Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.6.1.1.13 and art. 5.6.1.1.1 in their versions from 1 June 2015 with no end date and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split from the compound record lk-1552a91d-9974-4626-a675-616905e223b6, which two Opus initial reviews (claude-w25-rev-a and -b) found joined separate rules; this record states art. 5.6.1.1.13 only. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1552a91d-9974-4626-a675-616905e223b6","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cad9d7c1-4abe-4433-bcb2-a386c7014171

- inputSha256: `8b590181a0ae2bad58f92117c0917f0bfa5bd69f57115f4115fd5efece18cf8b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-1995/p-e785d3dbc855878e30175c6f (context), flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (cited), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (context), flemish-vlarem-ii-1995/p-1bbe4a3d0b85997d8d9927e2 (context), flemish-vlarem-ii-1995/p-599b3be0ed38b2c2bf51e60c (cited), flemish-vlarem-ii-1995/p-79d652f0e63ca83410c6a23e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cad9d7c1-4abe-4433-bcb2-a386c7014171","kind":"obligation","title":"Flemish VLAREM II arts. 5.6.1.2.10 (underground tanks) and 5.6.1.3.16 (above-ground tanks), versions from 1 January 2025, rubric 6.4 stores of flammable liquids: within fourteen days after a red sticker or plate has been applied the recognised environmental expert, competent expert or heating-oil technician reports it to the supervisor and, for tanks in a water-catchment area or a protection zone of type I, II or III of a public-supply catchment, also to the drinking-water company","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd548b7f4e9e67fabc22086b","versionStart":"2025-01-01","quote":"Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-599b3be0ed38b2c2bf51e60c","versionStart":"2025-01-01","quote":"Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd548b7f4e9e67fabc22086b","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.10. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-599b3be0ed38b2c2bf51e60c","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.16. (vanaf 2025-01-01)"}],"actor":{"text":"The recognised environmental expert ('erkende milieudeskundige'), the competent expert ('bevoegde deskundige') or the heating-oil technician ('stookolietechnicus') who applied the red sticker or plate.","evidenceIds":["e6","e7"]},"action":{"text":"Reports the red sticker or plate to the supervisor ('maakt hiervan melding bij de toezichthouder') and, for tanks in the zones named, also to the drinking-water company concerned.","evidenceIds":["e6","e7"]},"conditions":[{"text":"Scope: the section applies to the storage places for flammable liquids as classified in rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e1"]},{"text":"Trigger, underground tanks (art. 5.6.1.2.10): a red sticker or plate has been applied. Addressees named: the recognised environmental expert, the competent expert or the heating-oil technician ('erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus'). Recipients: the supervisor ('toezichthouder') and, for tanks in a water-catchment area or in a protection zone of type I, II or III of groundwater abstractions intended for public water supply ('in waterwingebied of in een beschermingszone'), also the drinking-water company concerned.","evidenceIds":["e6"]},{"text":"Trigger, above-ground tanks (art. 5.6.1.3.16): the same duty with the same persons and recipients; the text reads 'Binnen de veertien dagen' and 'in waterwingebied of een beschermingszone' (without the second 'in'), which carries no different meaning that could be read from the text.","evidenceIds":["e7"]},{"text":"The article versions cited are those in force from 1 January 2025.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Short-term storage connected with transport by road, rail, inland or sea waters or air, including loading and unloading and transfer between branches of transport in ports, on quays or at railway yards, is not subject to the decree (art. 5.6.1.1.1 § 2); storage places in ports, on quays or at railway yards that are meant to store such liquids regularly and briefly are however subject to it.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Within fourteen days after a red sticker or plate has been applied. The text says 'dagen' without saying calendar or working days; the counting is not concluded here.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Applies to rubric 6.4 stores: 200 l up to 50,000 l class 3 (except the joint storage of less than 5 tonnes of gasolie, diesel, lichte stookolie and similar fuels at the residential function of a property used mainly as a dwelling), more than 50,000 l up to 5,000,000 l class 2, more than 5,000,000 l class 1 (annex 1, version from 3 November 2026).","evidenceIds":["e4","e5"]}],"limitations":["Atomic successor of the compound record lk-6fdadc6a-677f-4814-8051-e6d010cd6126 (split on the initial review of package lp-43a6e7e6b59a85f284373a0a); the underground-tank articles (5.6.1.2.x) and the above-ground-tank articles (5.6.1.3.x) are kept apart because their wording differs.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Codex Vlaanderen's consolidation of 9 December 2026 shows arts. 5.6.1.1.1 (version from 1 June 2015) and 5.6.1.2.9, 5.6.1.2.10, 5.6.1.3.15 and 5.6.1.3.16 (versions from 1 January 2025) as current, with no later or announced future version; annex 1 rubric 6.4 is in its version from 3 November 2026 with none either. A consolidation is not the Official Gazette: the Gazette texts were not read.","Not claimed here: the intervals of the periodic inspections (arts. 5.6.1.2.8 and 5.6.1.3.14) and the checks at placement (arts. 5.6.1.2.7 and 5.6.1.3.4). Rubric 6.4 covers only liquids and fuels without the relevant CLP pictogram and with a flash point above 60 °C (see lk-1c56c10c, not re-verified); GHS02-labelled diesel or heating oil falls under rubric 17.3.2.1.1 and chapter 5.17, whose own label rules were not compared. Private heating-oil tanks under 5,000 kg are governed by chapter 6.5, not claimed here. Whether a particular tank is classified is not concluded.","The text does not say in what form the report is made, nor who the 'toezichthouder' is in a given case; both are left open. The red label itself is applied under arts. 5.6.1.2.9 and 5.6.1.3.15 (see the certificate and label successor). For Flie: the office could record each tank's label colour and next check month as the company's own data and show a reminder; Flie cannot see the label and must not decide that a tank may be filled.","Research proposition only, not validated, not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6fdadc6a-677f-4814-8051-e6d010cd6126","evidenceIds":["e6","e7","e8","e9"],"note":"Atomic successor of the compound record, split by duty and actor; cites its own quotations from the original articles."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 4 tot 7.14, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d344474a-3f44-4fb3-bee6-12a623bd4d94

- inputSha256: `5dc3909b4e6e37f27f82aba9001f030ee70e4a4b1e20b5ca5ce78023c508e5c8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad1405a0bb6209271abc068 (context), flemish-vlarem-ii-1995/p-992ee1b4cda37b5432635bd0 (cited), flemish-vlarem-ii-1995/p-2b427a9bf85ba4b754856032 (context), flemish-vlarem-ii-1995/p-b3b0d39011865907aed60ac5 (context), flemish-vlarem-ii-1995/p-1f2955f6e9808199007d67f4 (cited), flemish-vlarem-ii-1995/p-c60aaf3b2fd71ce3a2b100e8 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-b1bbb00b1d1c3d048d63f800 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d344474a-3f44-4fb3-bee6-12a623bd4d94","kind":"prohibition","title":"VLAREM II art. 5.63.2.3 (version from 1 April 2019), rubric 63 installations for the storage and dewatering of dredging or clearing spoil: unless the environmental permit provides otherwise, the normal supply and removal of dredging or clearing spoil may not take place before 7:00 or after 19:00","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-992ee1b4cda37b5432635bd0","versionStart":"2019-04-01","quote":"Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag de normale aan- en afvoer van bagger- of ruimingsspecie niet vóór 7 uur en na 19 uur plaatsvinden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1f2955f6e9808199007d67f4","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen die ingedeeld zijn in rubriek 63 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007:"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"| 1° opslag in afwachting van ontwatering | | | | 2 | O,T"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ee0280d08b9e5c6b36bd2608","versionId":"1553172","versionStart":"2026-11-03","quote":"| 2° opslag en ontwatering | | | | 2 | O,T"}],"actor":{"text":"The operator of an installation classified under rubric 63 for the storage and dewatering of dredging or clearing spoil; in practice it limits when contractors can deliver or collect spoil there.","evidenceIds":["e1","e2"]},"action":{"text":"Does not let normal supply and removal of dredging or clearing spoil take place before 7:00 or after 19:00.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: chapter 5.63 of VLAREM II applies only to installations classified under rubric 63 (art. 5.63.1.1).","evidenceIds":["e2"]},{"text":"Rubric 63 (version from 3 November 2026) covers the storage and dewatering of dredging or clearing spoil that meets the soil-use rules of title III, chapter XIII of the Soil Decree and of VLAREBO; storage awaiting dewatering, and storage and dewatering, are both class 2. The rubric sets no capacity threshold.","evidenceIds":["e3","e5","e6"]}],"exceptions":[{"text":"The environmental permit for the operation of the classified installation provides otherwise.","evidenceIds":["e1"]},{"text":"Not rubric 63 (and so not chapter 5.63): the temporary bank deposit (tijdelijke oeverdeponie) used when dewatering dredging or clearing spoil in accordance with title III, chapter XIII of VLAREBO, which needs no permit and is not classified.","evidenceIds":["e4"]}],"timing":[{"text":"Window for normal supply and removal: from 7:00 to 19:00; the article sets no weekday or public-holiday restriction.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-4981a3d9-e878-4c39-8b32-bf995af7eaf4 after the blind Opus initial reviews of package lp-65ef1edd8fa7c600a0cb3ef8 (sessions run-lr5-opus-w19-65ef-a and run-lr5-opus-w19-65ef-b); this successor holds only art. 5.63.2.3 with the chapter 5.63 scope and the rubric 63 exception.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.63.2.3: passages p-483f62caab263f6a43c5dcc9 and p-5a3856d1fe64e1fc4994f2a6; art. 5.63.1.1: passages p-34c50171bb7eeeee9d95be7e and p-0b9eb13f33a157f8a7017714) list art. 5.63.2.3 and art. 5.63.1.1 in the version from 1 April 2019 with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Chapter 5.63 was inserted by the decree of 21 September 2018, art. 11, in force 1 April 2019 (table of contents passage p-a3791d8623506bd09fb51611). A search of the 13 December 2026 Codex copy for references to chapter 5.63 found no transitional rule for existing installations. VLAREBO title III, chapter XIII ('Het gebruik en de traceerbaarheid van bodemmaterialen', replaced from 1 April 2019) was not read for this record.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","'Normal' supply and removal is not defined in the article; exceptional movements were not researched.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4981a3d9-e878-4c39-8b32-bf995af7eaf4","evidenceIds":["e1"],"note":"Atomic successor for the art. 5.63.2.3 part (dredging spoil installations) of the compound delivery-hours record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 57 tot 63, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dc960576-2952-47ac-89d6-9a47adefe39e

- inputSha256: `ed8756ebc7b96227be0d0e6bec26c6bcf93a04ecb7b1b8688fdb43908825e6fc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7d83463bfcd1bb8bad820c6d (context), flemish-vlarem-ii-1995/p-eb88769fff4a1e5d194881d9 (cited), flemish-vlarem-ii-1995/p-1d4e18456919c84f890816a4 (context), flemish-vlarem-ii-1995/p-29eaa3b43345d0b0294f3119 (context), flemish-vlarem-ii-1995/p-71a92fa3d8172b7163529041 (cited), flemish-vlarem-ii-1995/p-01d658f061977259ea56b412 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-be1234e9a5ebb748a76f1e2c (context), flemish-vlarem-ii-1995/p-46c429cb0dc53b5e68d82258 (cited), flemish-vlarem-ii-1995/p-2ac7f84ab608666f916e98bb (context), flemish-vlarem-ii-1995/p-783ef937ceb5564dc2b2c54b (context), flemish-vlarem-ii-1995/p-0e6d832e1b3f19f7fdf3c6c4 (cited), flemish-vlarem-ii-1995/p-82289a705bd600c29446d272 (cited), flemish-vlarem-ii-1995/p-77429acdab900d1a1e5f00cd (context), flemish-vlarem-ii-1995/p-e8b14ca58aef362d6002d201 (context), flemish-vlarem-ii-1995/p-ad4420b8574e9971c7577416 (cited), flemish-vlarem-ii-1995/p-424e323952cb179ee04067eb (cited), flemish-vlarem-ii-1995/p-05b6664667a3b6df1bce17d5 (context), flemish-vlarem-ii-1995/p-af6b04fed955c0c8fdac7dae (context), flemish-vlarem-ii-1995/p-2888080a0056a5fe06800d1a (cited), flemish-vlarem-ii-1995/p-4f6f7a5c20fb22dd18b2511f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc960576-2952-47ac-89d6-9a47adefe39e","kind":"obligation","title":"VLAREM II art. 5.2.1.5 § 5 (waste-processing installations, version from 1 October 2019): unless the environmental permit provides otherwise, a green screen at least 5 m wide of native, densely growing low and tall plants is laid out along the edges of the installation; the operator takes the measures needed to obtain an efficient green screen as quickly as possible; for new installations it is planted as soon as the building works allow and the planting season has begun, or, without building works, in the first planting season following the start of operation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eb88769fff4a1e5d194881d9","versionStart":"2019-10-01","quote":"ART. 5.2.1.5. (vanaf 2019-10-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a92fa3d8172b7163529041","versionStart":"2019-10-01","quote":"Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt langsheen de randen van de inrichting een groenscherm van minstens 5m breedte aangelegd. Het groenscherm bestaat uit streekeigen laag- en hoogstammige dichtgroeiende gewassen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a92fa3d8172b7163529041","versionStart":"2019-10-01","quote":"De exploitant neemt de nodige maatregelen om zo snel mogelijk een efficiënt groenscherm te bekomen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a92fa3d8172b7163529041","versionStart":"2019-10-01","quote":"Voor nieuwe inrichtingen wordt het groenscherm aangeplant zodra de bouwwerken dat toelaten en het plantseizoen is aangebroken. Indien geen bouwwerken worden uitgevoerd , wordt het groenscherm aangeplant in het eerste plantseizoen dat bij de aanvang van de uitbating aansluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46c429cb0dc53b5e68d82258","versionStart":"2019-10-01","quote":"§3. In afwijking van de algemene bepalingen voor inrichtingen voor de verwerking van afvalstoffen zijn voor minirecyclageparken de volgende bepalingen niet van toepassing:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46c429cb0dc53b5e68d82258","versionStart":"2019-10-01","quote":"4° Artikel 5.2.1.5, § 5, inzake het groenscherm. Er wordt wel maximaal gestreefd naar de afscherming van het minirecyclagepark."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e6d832e1b3f19f7fdf3c6c4","versionStart":"2009-03-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen, vermeld in de subrubrieken 2.2.3, a), b) en c) van de indelingslijst."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-82289a705bd600c29446d272","versionStart":"2009-03-01","quote":"In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad4420b8574e9971c7577416","versionStart":"2009-03-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in de subrubriek 2.2.3, d) van de indelingslijst."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-424e323952cb179ee04067eb","versionStart":"2009-03-01","quote":"In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2888080a0056a5fe06800d1a","versionStart":"2017-02-23","quote":"Deze subafdeling is van toepassing op de inrichtingen die ingedeeld zijn in subrubriek 2.3.13 van de indelingslijst."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2888080a0056a5fe06800d1a","versionStart":"2017-02-23","quote":"De algemene voorwaarden, vermeld in artikel 5.2.1.2, § 2 en § 3, en artikel 5.2.1.5, zijn niet van toepassing op de inrichtingen die alleen afvalstoffen behandelen die afkomstig zijn van bedrijfseigen activiteiten."}],"actor":{"text":"Operator of an installation for the processing of waste classified under rubric 2 of the classification list (chapter 5.2, general provisions of section 5.2.1).","evidenceIds":["e2","e3","e5"]},"action":{"text":"Lay out along the edges of the installation a green screen at least 5 m wide of native, densely growing low and tall plants, and take the measures needed to obtain an efficient green screen as quickly as possible.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"The environmental permit may provide otherwise.","evidenceIds":["e2"]},{"text":"Section 5.2.1 does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list (art. 5.2.1.1, § 6).","evidenceIds":["e6"]},{"text":"The conditions on fitting-out and infrastructure (inrichting en infrastructuur) do not apply to the storage of waste, with a view to its regular removal, in the installation where the waste is produced (art. 5.2.1.1, § 3).","evidenceIds":["e7"]},{"text":"Art. 5.2.1.5, § 5 does not apply to mini recycling parks, although screening of the park is to be pursued as far as possible (art. 5.2.2.1.4, § 3, 4°).","evidenceIds":["e8","e9"]},{"text":"No green screen is required for class 3 installations of subrubrics 2.2.3, a), b) and c) (art. 5.2.2.3.2, with the scope of art. 5.2.2.3.1) or of subrubric 2.2.3, d) (art. 5.2.2.3bis.2, with the scope of art. 5.2.2.3bis.1).","evidenceIds":["e10","e11","e12","e13"]},{"text":"Art. 5.2.1.5 does not apply to installations of subrubric 2.3.13 (infectious waste) that only treat waste from their own activities (art. 5.2.2.13.1, third subparagraph).","evidenceIds":["e14","e15"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e1"]},{"text":"For a new installation the green screen is planted as soon as the building works allow and the planting season has begun, or, without building works, in the first planting season following the start of operation.","evidenceIds":["e4"]}],"quantities":[{"text":"Green screen at least 5 m wide.","evidenceIds":["e2"]}],"limitations":["Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.2.1.5 in the version from 1 October 2019 with an open end date and no later or future version (table of contents, p-d4a64f7bd392384aa5f16d46), and its text of the article is identical to the archived copy quoted here (SHA-256 1acee144…). A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","Read by the reviewer in the archived classification list (annex 1 of VLAREM II, version of 3 November 2026, source flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03): rubric 2.2.2, h) is the storage and mechanical treatment of waste from one specific construction and demolition site or road work, with at least 50% reused at the place of origin and at most one year of operation, so such a temporary site installation falls outside section 5.2.1 and under subsection 5.2.2.4bis. The heading of rubric 2 also says that provisional storage and sorting of waste at its place of production, with a view to organised regular removal, is not a waste-processing installation, and that for a producer who normally works at external locations the business seat counts as the place of production. A contractor's yard that stores, sorts or crushes waste beyond this (for example rubric 2.2.1 or 2.2.2, a) to g)) is covered; the classification of a given yard was not checked.","That art. 5.2.1.5 belongs to the conditions on 'inrichting en infrastructuur' named in art. 5.2.1.1 § 3 follows from the archive's table of contents, where arts. 5.2.1.4 and 5.2.1.5 stand under that heading; § 3 itself lists no article numbers.","The derogations listed are those found by searching the archived VLAREM II text for references to art. 5.2.1.5 and for the word 'groenscherm'; derogations worded otherwise, and permit-specific conditions, were not searched. Arts. 5.2.2.1.4 (version from 1 October 2019), 5.2.2.3.2 and 5.2.2.3bis.2 (from 1 March 2009) and 5.2.2.13.1 (from 23 February 2017) are listed with an open end in the Codex copy of 13 December 2026 (p-1efe0dbeae2bb6c8776a0f64, p-a6ec25de4c83f0973c03d365, p-e50e2d8cfa42e797880b1c6b, p-32781464100b82bf001d7c40). The existing exception records lk-82289a70-5bd6-40c2-a446-d272a7c49b16 (art. 5.2.2.3.2) and lk-424e3239-52cb-479e-a040-67eba7c49b19 (art. 5.2.2.3bis.2) have no typed link to this record and were not edited here.","LR5 improvement 2026-12-23: split from the compound record lk-9f96830e-4058-4c61-adb4-f1f971ec429d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) found joined three paragraphs of art. 5.2.1.5 that other articles of chapter 5.2 derogate from separately; this record states § 5 (the green screen). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9f96830e-4058-4c61-adb4-f1f971ec429d","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: art. 5.2.1.5, § 5 (green screen)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e1","e2","e3","e4","e8","e9"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.2.1.5, Art. 5.2.2.1.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2da9b6b-f592-4c15-a464-3aa255eb10d4

- inputSha256: `ccbb360eefdd28db11530b552be784b4d4e5be4f15e3511733cd431fa4229131`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fbbbab5b8e4dedd44b2de732 (cited), flemish-vlarem-ii-1995/p-499530a5407015b2aa3b9eca (cited), flemish-vlarem-ii-1995/p-961ecc5829bd9196476e9e27 (context), flemish-vlarem-ii-1995/p-00322fb9d9cd9b886511fcb3 (cited), flemish-vlarem-ii-1995/p-8e2ce237b8bef909c2f4e3fd (context), flemish-vlarem-ii-1995/p-fcdc936b1c8b90385cdd2312 (context), flemish-vlarem-ii-1995/p-4c32d1013634ceb7fe85b07e (context), flemish-vlarem-ii-1995/p-0d2870ef257f134d0818c805 (cited), flemish-vlarem-ii-1995/p-f7180c3fbc6707095fb59794 (context), flemish-vlarem-ii-1995/p-4a636264525e1b3c36a8cb1a (context), flemish-vlarem-ii-1995/p-b3d7e3fd1a3f532671fc4ed9 (cited), flemish-vlarem-ii-1995/p-723bea6c22ab9d5223feeb49 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2da9b6b-f592-4c15-a464-3aa255eb10d4","kind":"obligation","title":"VLAREM II annex 5.28, chapter VI (version from 1 October 2019): monitoring wells near manure stores; headed 'recommendations', but art. 5.9.7.1, § 1, applied by art. 5.28.2.3, § 5, requires the wells to follow annex 5.28 or another equivalent code of good practice","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-499530a5407015b2aa3b9eca","versionStart":"2019-10-01","quote":"Controlepeilputten dienen geboord te worden in de nabijheid (<10 m) van de te controleren mestkelders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-499530a5407015b2aa3b9eca","versionStart":"2019-10-01","quote":"Bovendien moet er per te controleren (reeks van) mestkelder(s) een getuigeput voorzien worden buiten de mogelijke beïnvloedingszone van de betrokken (reeks van) mestkelder(s)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-499530a5407015b2aa3b9eca","versionStart":"2019-10-01","quote":"De peilputten dienen uitgevoerd te worden met spoelboring."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-499530a5407015b2aa3b9eca","versionStart":"2019-10-01","quote":"Ter plaatse van ondoordringbare lagen wordt een cement- of kleistop aangebracht even dik als de doorboorde afdichtende laag met een minimum van 1 m."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-00322fb9d9cd9b886511fcb3","versionStart":"2019-10-01","quote":"Volgende parameters zijn representatief voor de controle van de peilputten naar beïnvloeding door dierlijke mest of vloeibare andere meststoffen en dienen in de routinecontrole opgenomen te worden :"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fbbbab5b8e4dedd44b2de732","versionStart":"2019-10-01","quote":"HOOFDSTUK VI AANBEVELINGEN BETREFFENDE DE CONSTRUCTIE VAN PEILPUTTEN, DE BEMONSTERING EN DE ANALYSES"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0d2870ef257f134d0818c805","versionStart":"2019-10-01","quote":"In de inrichtingen met opslagplaatsen van dierlijke mest zoals bedoeld in subrubriek 28.2 met een opslagcapaciteit van meer dan 1000 m3, of die geheel of gedeeltelijk gelegen zijn binnen de beschermingszones van een grondwa-terwinning, worden op kosten van de exploitant waarnemingsbuizen (peilputten) op oordeelkundige wijze aangebracht."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0d2870ef257f134d0818c805","versionStart":"2019-10-01","quote":"De voorwaarden, gesteld met betrekking tot controle-inrichtingen van art. 5.9.7.1. zijn van toepassing."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b3d7e3fd1a3f532671fc4ed9","versionStart":"2024-10-06","quote":"Ze worden uitgevoerd volgens de regels van goed vakmanschap zoals weergegeven in bijlage 5.28. bij dit besluit of volgens een andere evenwaardige code van goede praktijk."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b3d7e3fd1a3f532671fc4ed9","versionStart":"2024-10-06","quote":"Het aantal en de aard van de inplanting, alsook de uitvoering en de lengte worden bepaald in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie"}],"actor":{"text":"The operator of an animal-manure installation (subrubric 28.2) with more than 1,000 m3 storage capacity or lying wholly or partly in the protection zones of a groundwater abstraction, who must have monitoring wells placed at its cost; the driller carries out the code.","evidenceIds":["e7","e8","e9"]},"action":{"text":"Unless another equivalent code of good practice is used, construct the monitoring wells according to chapter VI: control wells within 10 m of the cellars, plus a reference well outside their zone of influence, drilled by flush drilling, with a cement or clay plug across impermeable layers.","evidenceIds":["e1","e2","e3","e4","e9"]},"conditions":[{"text":"Wells are required in installations with animal-manure stores (subrubric 28.2) of more than 1,000 m3 or lying wholly or partly in the protection zones of a groundwater abstraction; the conditions of art. 5.9.7.1 apply to them.","evidenceIds":["e7","e8"]},{"text":"Chapter VI is headed 'recommendations', but art. 5.9.7.1, § 1 requires the wells to be made according to the rules of good workmanship of annex 5.28 or another equivalent code of good practice.","evidenceIds":["e6","e9"]},{"text":"The number, placing, design and length of the wells are set in consultation with an environmental-impact expert in water (geohydrology).","evidenceIds":["e10"]},{"text":"Chapter VI also lists parameters that 'dienen in de routinecontrole opgenomen te worden'; the articles read (art. 5.9.7.1 and art. 5.28.2.3, §§ 5 to 7) refer to annex 5.28 for the construction of the wells, not to that list.","evidenceIds":["e5"]}],"quantities":[{"text":"Within 10 m of the cellar.","evidenceIds":["e1"]},{"text":"Plug at least 1 m thick, and as thick as the sealing layer drilled through.","evidenceIds":["e4"]}],"limitations":["How chapter VI binds: it is headed 'Aanbevelingen' (recommendations) and has no force of its own. Art. 5.9.7.1, § 1 (version from 6 October 2024), made applicable to manure stores by art. 5.28.2.3, § 5, requires the wells to be made according to annex 5.28 'of volgens een andere evenwaardige code van goede praktijk'. So chapter VI is one accepted code for the construction of the wells, binding unless the operator follows an equivalent code; the parameter list for routine checks is not tied to an article in the texts read (art. 5.28.2.3, §§ 6 and 7 set a three-monthly groundwater check and a three-yearly investigation by a recognised laboratory). Under art. 5.9.7.1, § 2 the wells may be replaced by equivalent control arrangements agreed with the supervising authority. A contractor or driller is bound only through the operator's order.","Scope note, added on review: art. 5.9.7.1, § 1 itself (same passage, read, not separately proposed) requires such wells in installations with slurry where more than 2,500 pigs, more than 1,500 other large mammals or more than 40,000 poultry can be kept, or that lie wholly or partly in the protection zones of a groundwater abstraction. Animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 fall outside section 5.28.2 (art. 5.28.2.1, § 1), so for them the duty comes from art. 5.9.7.1 directly and not from art. 5.28.2.3, § 5.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists annex 5.28 and arts. 5.9.7.1 and 5.28.2.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.9.7.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f68e7c65-897a-44e8-bf24-25ed338deaf6

- inputSha256: `a9813286f12fb276b5ef54c0dc3cd83899d3cd63237675a9da03cfd128cb465d`
- dependencyDigests: `{"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650": "664d526fa2270b980497f90751b3265486961c8ac03aa9b14901b0a4aa3f3e9d"}`
- passages: flemish-vlarem-ii-1995/p-798f11a8784aabc0e5ac34fc (context), flemish-vlarem-ii-1995/p-c4bee0f9e7e53cc4cea14e48 (cited), flemish-vlarem-ii-1995/p-37b7a3974f7eb33e52dd0c1d (context), flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (cited), flemish-vlarem-ii-1995/p-32a956e5f9a96d92793b5555 (cited), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f68e7c65-897a-44e8-bf24-25ed338deaf6","kind":"definition","title":"VLAREM II annex 1, classification list, column 7 'VLAREBO' (version from 3 November 2026): O marks an installation for which the Soil Decree and VLAREBO require an exploratory soil investigation on transfer, closure and bankruptcy; A also every twenty years; B also every ten years; for storage marked A* or B*, the regime depends on whether storage is only above ground (A*: on transfer, closure and bankruptcy; B*: also every twenty years) or underground or combined (A*: also every twenty years; B*: also every ten years); S marks an installation for which, under art. 33bis of the Soil Decree (transposition of the Industrial Emissions Directive), the operator has an exploratory soil investigation made and sent to OVAM at the moment set for its case","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4bee0f9e7e53cc4cea14e48","versionStart":"2026-11-03","quote":"Art. Toelichting (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9d2ac2e18bdd79802a42e4","versionStart":"2026-11-03","quote":"De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9d2ac2e18bdd79802a42e4","versionStart":"2026-11-03","quote":"O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement\nA = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar\nB = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9d2ac2e18bdd79802a42e4","versionStart":"2026-11-03","quote":"A*= inrichting of activiteit waarvoor:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en failissement;\nb) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar.\nB*= inrichting of activiteit waarvoor:\na) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar;\nb) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9d2ac2e18bdd79802a42e4","versionStart":"2026-11-03","quote":"S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De lijst van risico-inrichtingen wordt vastgesteld als volgt:\n1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;\n2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;\n3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015."},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"6° de zinsnede “Kolom 8 “VLAREBO”” wordt vervangen door de zinsnede “Kolom 7 “VLAREBO””."}],"actor":{"text":"The operator of a classified installation that carries a letter in the VLAREBO column of the classification list and whose operation began after 31 May 2015 (for a contractor, for example a fuel store or waste-storage area at its yard).","evidenceIds":["e2","e3","e7"]},"action":{"text":"As the legend describes the duty under the Soil Decree and VLAREBO, an exploratory soil investigation (oriënterend bodemonderzoek) is required at the moments shown by the letter: O on transfer, closure and bankruptcy; A also every twenty years; B also every ten years.","evidenceIds":["e3"]},"conditions":[{"text":"Reference date: under VLAREBO art. 21 (version from 12 February 2024) the VLAREBO column of the classification list (column 8 in VLAREBO's wording, renumbered column 7 'VLAREBO' from 3 November 2026) designates the risk installations only for installations whose operation began after 31 May 2015; for risk installations whose operation began before 1 June 2015 the list is VLAREBO annex I (column 'Categorie'); fire-fighting exercises with PFAS-containing foam are risk installations as well.","evidenceIds":["e7","e10"]},{"text":"For A* and B*: with storage only above ground, A* means an investigation on transfer, closure and bankruptcy and B* also every twenty years; with underground or combined storage, A* adds every twenty years and B* every ten years.","evidenceIds":["e4","e5"]},{"text":"S applies to installations for which, under Soil Decree art. 33bis, the operator has an exploratory soil investigation carried out under the direction of a soil remediation expert and sends the report to OVAM at the moment set for its case; under VLAREBO art. 21, last paragraph, the column also shows for which of them the one-time investigation of art. 33bis, § 2 had to be carried out before 7 January 2014 or before 7 July 2015.","evidenceIds":["e6","e9"]}],"exceptions":[{"text":"Under VLAREBO art. 21 the following are not risk installations for the Soil Decree and VLAREBO, whatever letter the classification list gives: installations closed before 11 February 1946; temporary installations and activities (DABM art. 5.1.1, 11°); mobile or movable installations or activities (DABM art. 5.1.1, 10°); the use of waste for a functional paving on existing soil where the waste is clearly distinguishable from the soil; and installations within soil remediation works for which the conformity certificate of the remediation project serves as notification or permit. Temporary and mobile site installations of a construction company are therefore not risk installations.","evidenceIds":["e8"]}],"timing":[{"text":"Periodic investigations every twenty years (A, B* above ground, A* underground) or ten years (B, B* underground), besides transfer, closure and bankruptcy.","evidenceIds":["e3","e5"]},{"text":"The explanatory part of the classification list is shown in its version from 3 November 2026.","evidenceIds":["e1"]}],"limitations":["Force (checked 2026-12-16): the Codex copy of 13 December 2026 lists the explanatory part ('Toelichting') of the classification list in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505; legend in passages p-fd4ca2af4ac1970ea2f18046 and p-db6d0e8851735a3e420a925f) with the same legend text. VLAREBO art. 21 is quoted from the archived VLAREBO (article version 1494946, from 12 February 2024, no later or future version in the archive). The authentic Belgian Official Gazette text was not checked.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","The duty itself and its triggers (transfer, closure, bankruptcy, periodic investigation) are set by the Soil Decree of 27 October 2006 and VLAREBO, which this record does not restate; the legend letters decide the regime only within VLAREBO art. 21 (reference date 31 May 2015 and the exclusions). The extraction spells 'failissement' in the A*/B* rows and 'faillissement' in the O/A/B rows. For letter S only the opening sentence is quoted; the three timing cases that follow it (before the permit application; before 7 January 2014 or, for listed rubrics, 7 July 2015; before the installation is taken into use) were read but are not claimed.","Column number: the decree of 1 October 2026 (art. 40, 6°, in force 3 November 2026) renamed 'Kolom 8 \"VLAREBO\"' as 'Kolom 7 \"VLAREBO\"' (e10) after removing the annual-report column, but VLAREBO art. 21 (e7, e9) still refers to 'kolom 8 van de indelingslijst'. This record reads that reference as the renumbered VLAREBO column; that reading is an interpretation, not stated in either text.","LR5 improvement 2026-12-16 (blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc, sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b): added VLAREBO art. 21 as evidence (e7-e9): the reference date (operation started after 31 May 2015; earlier installations follow VLAREBO annex I), the art. 21 exclusions (temporary, mobile or movable installations and others) and the column's role for art. 33bis; added the kolom 8/7 mismatch (e10); narrowed actor and action; updated the force limitation. Letter S is kept in this legend record (reviewer b's minor suggestion to move it to its own record was not acted on in this round). Negative scenario: a mobile crusher or a temporary site installation is not a risk installation even if its rubric carries a letter.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","evidenceIds":["e7"],"note":"VLAREBO art. 21 (lk-5ad870ce) decides for which installations the classification-list column designates risk installations."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e6","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.59.1.2, Art. 40, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f8ccf5d7-9d58-472e-8940-dbd7f30e531e

- inputSha256: `97bdaf2d8bdbdfd29fab4c71faf47e271832de15d6333d4a32bf76f9760c3be6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), flemish-vlarem-ii-1995/p-32a956e5f9a96d92793b5555 (cited), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (cited), flemish-vlarem-ii-1995/p-be700103fc8829b8136b1ea3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8ccf5d7-9d58-472e-8940-dbd7f30e531e","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 2.1.3 (version from 3 November 2026): an intermediate storage site for excavated soil that does not meet the rules for use of soil materials under the Soil Decree and VLAREBO, including limited mechanical activities such as sorting or screening, is class 2 up to 10,000 m³ (VLAREBO O) and class 1 above 10,000 m³ (VLAREBO A), without an environmental coordinator (N)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"2.1.3. | tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Bijbehorende beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek.\n1° | met een capaciteit van maximaal 10.000 m³ | 2 | O | N | | O\n2° | met een capaciteit van meer dan 10.000 m³ | 1 | O | N | | A"}],"actor":{"text":"A contractor or soil bank that temporarily stores excavated soil which does not meet the soil-use rules before treatment or removal.","evidenceIds":["e2"]},"action":{"text":"Classifies the intermediate storage site, including limited sorting or screening of the soil, as class 2 up to 10,000 m³ and class 1 above 10,000 m³.","evidenceIds":["e2"]},"conditions":[{"text":"The excavated soil does not meet the provisions on the use of soil materials of the Soil Decree of 27 October 2006 and VLAREBO.","evidenceIds":["e2"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Capacity threshold of 10,000 m³.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Storage of excavated soil that does meet the soil-use rules (for example at a tussentijdse opslagplaats or grondbank under rubric 61) is outside this rubric; see lk-720dbea7-… and lk-21ff0c6f-… on rubric 61. The soil-movement procedures (technical report, soil management) are in VLAREBO and were not read.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.59.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fd6e9078-6892-493a-b203-699c6da3542e

- inputSha256: `720ab05686435a4960c37495afdfd861af1b772718e023c76ce4081be066e983`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-1995/p-e785d3dbc855878e30175c6f (context), flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (cited), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (context), flemish-vlarem-ii-1995/p-1bbe4a3d0b85997d8d9927e2 (context), flemish-vlarem-ii-1995/p-599b3be0ed38b2c2bf51e60c (cited), flemish-vlarem-ii-1995/p-79d652f0e63ca83410c6a23e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd6e9078-6892-493a-b203-699c6da3542e","kind":"obligation","title":"Flemish VLAREM II arts. 5.6.1.2.10 (underground tanks) and 5.6.1.3.16 (above-ground tanks), versions from 1 January 2025, rubric 6.4 stores of flammable liquids: the operator takes all necessary measures, in line with the certificate of the expert or technician, to bring the storage installation back into good condition, after which it is checked again","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd548b7f4e9e67fabc22086b","versionStart":"2025-01-01","quote":"De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-599b3be0ed38b2c2bf51e60c","versionStart":"2025-01-01","quote":"De exploitant dient alle nodige maatregelen te treffen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle dient onderworpen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd548b7f4e9e67fabc22086b","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.10. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-599b3be0ed38b2c2bf51e60c","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.16. (vanaf 2025-01-01)"}],"actor":{"text":"The operator ('exploitant') of the rubric 6.4 storage installation.","evidenceIds":["e6","e7"]},"action":{"text":"Takes all necessary measures in line with the certificate of the expert or technician to bring the storage installation back into good condition, after which the installation is subjected to a new check.","evidenceIds":["e6","e7"]},"conditions":[{"text":"Scope: the section applies to the storage places for flammable liquids as classified in rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e1"]},{"text":"Trigger: the fill pipe of the tank carries a red sticker or plate (the sentence follows the prohibition on filling such a tank in both articles). Underground tanks, art. 5.6.1.2.10: 'De exploitant treft alle nodige maatregelen ... om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen.'","evidenceIds":["e6"]},{"text":"Above-ground tanks, art. 5.6.1.3.16: the same duty, worded 'De exploitant dient alle nodige maatregelen te treffen ... waarna de opslaginstallatie terug aan een controle dient onderworpen' (the verb of the second clause is incomplete in the archived text; read as 'must be subjected to a new check').","evidenceIds":["e7"]},{"text":"The measures are those that conform to the certificate of the recognised environmental expert, competent expert or heating-oil technician.","evidenceIds":["e6","e7"]},{"text":"The article versions cited are those in force from 1 January 2025.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Short-term storage connected with transport by road, rail, inland or sea waters or air, including loading and unloading and transfer between branches of transport in ports, on quays or at railway yards, is not subject to the decree (art. 5.6.1.1.1 § 2); storage places in ports, on quays or at railway yards that are meant to store such liquids regularly and briefly are however subject to it.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Applies to rubric 6.4 stores: 200 l up to 50,000 l class 3 (except the joint storage of less than 5 tonnes of gasolie, diesel, lichte stookolie and similar fuels at the residential function of a property used mainly as a dwelling), more than 50,000 l up to 5,000,000 l class 2, more than 5,000,000 l class 1 (annex 1, version from 3 November 2026).","evidenceIds":["e4","e5"]}],"limitations":["Atomic successor of the compound record lk-6fdadc6a-677f-4814-8051-e6d010cd6126 (split on the initial review of package lp-43a6e7e6b59a85f284373a0a); the underground-tank articles (5.6.1.2.x) and the above-ground-tank articles (5.6.1.3.x) are kept apart because their wording differs.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Codex Vlaanderen's consolidation of 9 December 2026 shows arts. 5.6.1.1.1 (version from 1 June 2015) and 5.6.1.2.9, 5.6.1.2.10, 5.6.1.3.15 and 5.6.1.3.16 (versions from 1 January 2025) as current, with no later or announced future version; annex 1 rubric 6.4 is in its version from 3 November 2026 with none either. A consolidation is not the Official Gazette: the Gazette texts were not read.","Not claimed here: the intervals of the periodic inspections (arts. 5.6.1.2.8 and 5.6.1.3.14) and the checks at placement (arts. 5.6.1.2.7 and 5.6.1.3.4). Rubric 6.4 covers only liquids and fuels without the relevant CLP pictogram and with a flash point above 60 °C (see lk-1c56c10c, not re-verified); GHS02-labelled diesel or heating oil falls under rubric 17.3.2.1.1 and chapter 5.17, whose own label rules were not compared. Private heating-oil tanks under 5,000 kg are governed by chapter 6.5, not claimed here. Whether a particular tank is classified is not concluded.","The text sets no period for the measures and does not say who carries out the new check or what happens when it fails; these are left open. The sentence stands next to the filling prohibition for a red-labelled tank, but the repair duty is stated as a separate sentence and is not conditioned on filling. For Flie: the office could record each tank's label colour and next check month as the company's own data and show a reminder; Flie cannot see the label and must not decide that a tank may be filled.","Research proposition only, not validated, not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6fdadc6a-677f-4814-8051-e6d010cd6126","evidenceIds":["e6","e7","e8","e9"],"note":"Atomic successor of the compound record, split by duty and actor; cites its own quotations from the original articles."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 4 tot 7.14, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d

- inputSha256: `f0ff84f58d1d3c5f12cda0f0a16c3c6cb9358bc5b765214ac69b818309f5e0a7`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-4904b2337effea02cafe27ec (context), flemish-vlarebo-2007/p-db81d485ae02e4900589b970 (cited), flemish-vlarebo-2007/p-a8969f1c5ffec58f557c8391 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d","kind":"obligation","title":"VLAREBO: evaluation of best available remediation techniques","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"Bij de evaluatie van de beste beschikbare technieken die geen overmatige kosten met zich meebrengen, moet rekening worden gehouden met al de volgende elementen :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"1° de verschillende lokaal-milieuhygiënische criteria van de beschouwde technieken, zoals :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"a) de mate waarin de decretale doelstellingen behaald worden;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"b) de totale vuilvrachtvermindering;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"c) de rechtstreekse emissie naar andere milieucompartimenten;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"d) de tijd die nodig is om de bodem te saneren, rekening houdend met eventueel geldende beleidsdoelstellingen;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"2° de verschillende regionaal/globaal-milieuhygiënische criteria van de beschouwde technieken, zoals :"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"a) het verbruik van grondstoffen en gerecycleerde materialen;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"b) de productie van niet-herbruikbaar afval tijdens de sanering;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"3° de verschillende technische en maatschappelijke criteria van de beschouwde technieken, zoals :"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"a) de mogelijke hinder voor de omgeving tijdens de sanering;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"b) de eventuele beperkingen op het gebruik van de grond na de bodemsanering;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"c) de mate waarin bij de uitvoering onbedoelde schade kan worden vermeden;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"d) de noodzakelijke maatregelen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"4° de kosten van de uitvoering van de bodemsanering en de eventuele bijkomende kosten die gekoppeld zijn aan de restverontreiniging."}],"actor":{"text":"Person evaluating best available techniques without excessive cost","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},"action":{"text":"Take into account all the specified local and regional/global environmental criteria and other criteria listed in article 48.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},"limitations":["Unreviewed research from archived Codex version 1356476. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","No automatic BAT ranking or remediation design; the full criteria require specialist evaluation."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","evidenceIds":["e1"],"note":"The start of this wording is not proven by an archived text. The archived Codex Vlaanderen version of art. 48 shows 1 April 2018, but that date is not relied on because it appears to be a publisher error. Read in the Codex Vlaanderen open data on 24 December 2026, not archived and therefore unverified: art. 48 was replaced by art. 16 of the Flemish government decree of 21 September 2018 (Gazette 17 December 2018), so this wording cannot have started before that decree, and the Codex gives 1 April 2019 as the start of that replacement. The wording is the current one in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-e1a937e271eb4082f070f297 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
13.3. | opslagplaatsen voor farmaceutische stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | 2 | T
14. | Fotografische producten (lichtgevoelige films, platen papier enzovoort) inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | B
15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg.
15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:
1° | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 3
2° | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 2
15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | 3 | | | | A
15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:
1° | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
2° | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | 2 | | | | A
15.4. | niet-huishoudelijke inrichtingen voor het wassen van motorvoertuigen en hun aanhangwagens:
1° | volledig gelegen in een industriegebied | 3
2° | volledig of gedeeltelijk gelegen in een ander gebied dan het industriegebied, vermeld in 1°, waarin:
a) | minder dan 10 motorvoertuigen en hun aanhangwagens per dag worden gewassen | 3
```

### flemish-vlarem-ii-1995 p-afccabccf53dbfaff318e710 (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
b) | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | 2
15.5. | ...
15.6. | Het al dan niet overdekt stallen van geaccidenteerde voertuigen of van voertuigwrakken waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d), van:
1° | maximaal 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 3 | | | | A
2° | meer dan 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 2 | | | | B
| Opmerking: Indien meer dan 15 ton voertuigwrakken gestald worden, wordt dit ingedeeld onder rubriek 2.2.2, d).
Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
1° gasraffinaderijen | 1 | M,X | A | M1 | O,S
2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
3
2
1 | | B | M2
1 | M,X | A | M1 | O,S
3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
3
2
1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | 1 | | A | P
```

### flemish-vlarem-ii-1995 p-c9be80d4a82f87227ffcdeb9 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | 3
2° andere gassen dan vermeld in punt 1° en punt 3° | 2
3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | 1
2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
| a) 5 kW tot en met 200 kW | 3
| b) meer dan 200 kW | 2 | T
3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | 1 | | B | M2
2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | 2
Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
1° | 25 tot en met 500 l | 2 | | N
2° | meer dan 500 l | 1 | | N
16.7. | […]
16.8. | […]
```

### flemish-vlarem-ii-1995 p-87c546f5f657a7bfbdd5f52d (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
16.9. | aardgas:
a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
1° | tot en met 1000 m³ | 3
2° | van meer dan 1000 m³ tot en met 10.000 m³ | 2
3° | van meer dan 10.000 m³ | 1 | | A | M2
b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | 1 | E,N | A | M2
c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | 3
d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | 2
e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
1° | tot en met 1000 m3 | 3
2° | van meer dan 1000 m3 tot en met 10.000 m3 | 2
3° | van meer dan 10.000 m3 | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
1° koolstofdioxidestromen afvangen | 1 | N | A | M2
2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | 1 | M,N,X | A | M1
3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | 1 | N,Yk | A | M1
```

### flemish-vlarem-ii-1995 p-0bf3607738fe4984153fafef (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | 3
2° | meer dan 3000 liter tot en met 30.000 liter | 2 | T
3° | meer dan 30.000 liter | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
1° | 300 liter tot en met 1000 liter | 3
2° | meer dan 1000 liter tot en met 10.000 liter | 2 | T
3° | meer dan 10.000 liter | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
1° | tot en met 3000 liter | 3
2° | van meer dan 3000 liter tot en met 10.000 liter | 2 | T
3° | van meer dan 10.000 liter | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-22135b35a1b520c65918ddbf (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
1° | meer dan1 kg tot en met 100 kg | 3
2° | meer dan 100 kg tot en met 1 ton | 2 | | | | A
3° | meer dan 1 ton | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
1° | a) | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
| b) | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | 3
2° | meer dan 20 ton tot en met 500 ton | 2 | | | | A*
3° | meer dan 500 ton | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
1° | 100 kg tot en met 10 ton | 3
2° | meer dan 10 ton tot en met 200 ton | 2 | | | | A
3° | meer dan 200 ton | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
1° | | 50 kg tot en met 2 ton | 3
2° | a) | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | 2 | | | | A
| b) | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | 2 | | | | A*
| c) | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | 2 | | | | A*
3° | a) | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | 1 | | B | M2 | B
```

### flemish-vlarem-ii-1995 p-cf07eeeec4bfe8f8acb5bee5 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | 3
| b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | 2 | | | | A
| b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
| 3° | meer dan 5 ton | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
1° | a) | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | 3
b) | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | 2 | | | | A
| b) | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | meer dan 100 ton | 1 | | B | M2 | B
17.3.7. | vloeistoffen en vaste stoffen die op lange termijn gevaarlijk zijn voor de gezondheid opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS08 ( ), met een gezamenlijke opslagcapaciteit van:
1° | a) | 100 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | 3
| b) | 100 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | 2 | | | | A
| b) | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | meer dan 50 ton | 1 | G | B | M2 | B
17.3.8. | vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS09 ( ), met een gezamenlijke opslagcapaciteit van:
1° | 100 kg tot en met 2 ton | 3
```

### flemish-vlarem-ii-1995 p-b4dbfe22fa7a2198b2b48bf1 (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
2° | meer dan 2 ton tot en met 200 ton | 2 | | | | A
3° | meer dan 200 ton | 1 | | B | M2 | B
17.4. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l | 3
18. | Ontginningen
18.1. | groeven en graverijen, uitgravingen van de industriële winning van steen, zand, grind, klei en dergelijke met een totale, voor winning bestemde oppervlakte:
1° | kleiner dan 1 ha | 2 | N,O,W
2° | van 1 ha en meer | 1 | N,M,O,W | B | M2
18.2. | turfwinning met een terreinoppervlakte van:
1° | kleiner dan 1 ha | 2 | N,O,W
2° | van 1 ha en meer | 1 | N,M,O,W | B | M2
18.3. | winning van mineralen door afbaggering van de zee- of rivierbodem:
| 1° | met een volume van 100.000 m³ per jaar of meer | 1 | N,M,O,W | N
2° | die een aanzienlijke invloed kan hebben op een bijzonder beschermd gebied | 1 | N,M,O,W | N
18.4. | oppervlakte-installaties van bedrijven voor de winning van ertsen, van bitumineuze schisten en van koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | N,M,O,W | B | M2
| (Er kan overlapping zijn met rubriek 1.3, 1.5, 16.9, e), en 16.9, f).)
18.5. | dagbouw in de minerale industrie en steenwinning bij een effectief productieareaal van 25 ha of meer | 1 | N,M,O,W | A | M1
18.6. | ondergrondse winning van vaste koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond, ondergrondse mijnbouw en aanverwante activiteiten | 1 | N,M,O,W | A | M1
18.7. | afgraving van steenkoolterrils | 2 | N,O,W
18.8 | Winning, waaronder behandeling ter plaatse, zoals vergruizen, zeven, verrijking en veredeling, van de volgende ertsen op industriële schaal:
1° bauxiet, chroom, kobalt, koper, goud, ijzer, lood, lithium, mangaan, nikkel, palladium, platina, tin, wolfraam en zink | 1 | N,M,X | A | M1 | O,S
```

### flemish-vlarem-ii-1995 p-37bd316972335af936c808b0 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
2° overige ertsen | 1 | N | A | M2 | O
Art. Rubriek 19 tot 20.5. (vanaf 2026-11-03)
19. | hout (hout, houtschors, riet, vlas (houtachtig gedeelte), stro of soortgelijke producten): Uitzondering: Het verwerken van hout, houtschors, riet, vlas, stro of soortgelijke producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld.
19.1. | andere fineer-, triplex-, houtvezel- en spaanderplaatfabrieken, van hout en dergelijke, dan de fabrieken, vermeld in rubriek 19.2, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
19.2. | vervaardiging van houtvezelplaten en andere platen, hoofdzakelijk samengesteld uit hout en dergelijke, gefabriceerd volgens een nat procedé met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
19.3. | inrichtingen voor het mechanisch behandelen en het vervaardigen van artikelen van hout en dergelijke, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f, lk-c3686199-2942-4885-bbcb-7d051ae292b5)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f, lk-c3686199-2942-4885-bbcb-7d051ae292b5)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f, lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409, lk-c3686199-2942-4885-bbcb-7d051ae292b5)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7fe55cd0474f3b2d6fe48c65 (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f, lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
a) de erin geplaatste houder(s) zich beneden het peil van de belendende grond bevindt(en) zodanig dat het bovenste gedeelte van de houder(s) op ten minste 50 cm onder vermeld peil is gelegen;
b) geen grondwater in de groeve kan terechtkomen;
c) geen hemelwater in de groeve kan terechtkomen of indien de groeve niet is afgedekt, deze is uitgerust met een systeem dat toelaat het water te verwijderen, nadat is vastgesteld dat hierin geen van de opgeslagen producten aanwezig is;
- "permanent lekdetectiesysteem": een bestendig aanwezig systeem dat toelaat op een gemakkelijke manier lekken vast te stellen;
- "tankenpark": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;
- "erkend technicus": milieudeskundige, erkend in de discipline verwarmingsinstallaties die gevoed zijn met vloeibare brandstof, in het bezit van een geldig en erkend attest inzake de controle en het onderhoud van stookolietanks als bedoeld in artikel 6.5.6.3;
- "bevoegd deskundige": een aan een inrichting verbonden deskundige waarvan de bevoegdheid voor de bouw, beveili-ging, onderhoud en controle van houders, leidingen en toebehoren overeenkomstig bijlage 5.17.8. bij dit besluit door de afdeling, bevoegd voor erkenningen is aanvaard;
- "benzine": een aardoliederivaat, met of zonder additieven, met een volgens de Reidmethode bepaalde dampdruk van 27,6 kilopascal of meer, dat voor gebruik als brandstof voor motorvoertuigen is bestemd, met uitzondering van vloeibaar petroleumgas (LPG);
- "mobiele tank": een over de weg, per spoor of over het water vervoerde houder met uitzondering van zeeschepen die wordt gebruikt voor de overbrenging van gevaarlijke vloeistoffen;
- « schip » : een binnenschip als gedefinieerd in artikel 1.01 van bijlage II van het koninklijk besluit van 19 maart 2009 betreffende de technische voorschriften voor binnenschepen;
- "verdeelinstallatie": een installatie waar gevaarlijke vloeistoffen overgeladen worden van een vaste houder naar een mobiele tank of naar verplaatsbare recipinten;
- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;
- “gevaarlijke vloeistoffen van groep 2”:
a) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en
b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;
- “gevaarlijke vloeistoffen van groep 3”: vloeistoffen gekenmerkt door minstens één gevarenpictogram volgens de CLP-verordening, andere dan gevaarlijke vloeistoffen van groep 1 en groep 2;
- “erkende stookolietechnicus”: erkende stookolietechnicus, zoals vermeld in artikel 6, 2°, d) van het VLAREL
Beheersing van de uitstoot van vluchtige organische stoffen (VOS) (afdeling 5.17.4)
-"damp, benzinedamp" : een gasvormige, uit benzine vervluchtigende verbinding;
- "opslaginstallatie": één of meerdere vaste houders die op een terminal voor de opslag van benzine wordt gebruikt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-58d80095f69d3ade95b76b0f (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-318b775b2aa503d04fa0bc85 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995 p-78afe8f1b35fb5ef045aa0f3 (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

```text
ART. 5.6.2.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-40efb4f0aa966d6e8f616849 (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

```text
§1. De bevoorradingsstandplaats van de motorvoertuigen voor gevaarlijke vloeistoffen van groep 1 bevindt zich steeds in de open lucht en op het terrein van de inrichting. De vloer van de voormelde standplaats is vloeistofdicht en voldoende draagkrachtig. Deze vloer is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gemorste vloeibare brandstoffen afvloeien naar een collector en overeenkomstig de reglementaire bepalingen worden verwijderd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Onder de voormelde standplaats mogen geen groeven, kruipkelders of lokalen worden ingericht.
```

### flemish-vlarem-ii-1995 p-b40717bc7250153cd987255d (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
§2. Paragraaf 1 is niet van toepassing op het “in lijn'” of “lopende band”-systeem van autoassemblagebedrijven waar de nieuwe geassembleerde auto's voor de eerste maal getankt worden. Met behoud van de toepassing van de andere wettelijke of reglementaire bepalingen ter zake treft de exploitant de vereiste beschermingsmaatregelen tegen de risico's van brand, ontploffing en verontreiniging. De brandstofbevoorrading van de motorvoertuigen gebeurt boven een inkuiping teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-4aac447d9d3afb55857db8ca (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
ART. 5.6.2.1.6. (vanaf 2015-06-01)
Elke vaste houder die deel uitmaakt van een verdeelinstallatie voor de bevoorrading van motorvoertuigen wordt voorzien van een eigen vulleiding.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Het vulpunt voor gevaarlijke vloeistoffen van groep 1:
1° bevindt zich in horizontale projectie op ten minste 2 m afstand van de rand van de houder voor gevaarlijke vloeistoffen van groep 1;
2° bevindt zich niet in een gesloten of open gebouw;
3° is gelegen op ten minste 3 m van elke kelderruimte en van de grenzen van de percelen van derden.
```

### flemish-vlarem-ii-1995 p-02db2e97d81049b9126f7286 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

```text
ART. 5.6.2.1.4. (vanaf 2015-06-01)
Het bevoorraden van eender welk voertuig gebeurt slechts na het stilleggen van de motoren van dit voertuig.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409, lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7, lk-cad9d7c1-4abe-4433-bcb2-a386c7014171, lk-fd6e9078-6892-493a-b203-699c6da3542e)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409, lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7, lk-cad9d7c1-4abe-4433-bcb2-a386c7014171, lk-fd6e9078-6892-493a-b203-699c6da3542e)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409, lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7, lk-cad9d7c1-4abe-4433-bcb2-a386c7014171, lk-fd6e9078-6892-493a-b203-699c6da3542e)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
-"overslaginstallatie": het geheel van leidingen, pompen, laadarmen, tellers en injectiesystemen op een terminal of in een verdeelinstallatie - met uitzondering van de ermee verbonden opslaginstallatie(s) - waardoor benzine in mobiele tanks kan worden geladen en overgeslagen; overslaginstallaties voor tankwagens omvatten één of meer laadportalen;
- "laadportaal": een constructie op een terminal waarmee te allen tijde benzine in een tankwagen kan worden geladen;
- "terminal": een geheel van voorzieningen omvattende opslaginstallaties, overslaginstallaties en alle toebehoren, die voor de opslag en het laden of overslaan van benzine in tankwagens, tankwagons of schepen wordt gebruikt;
- "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie waarvan de exploitatie op 1 augustus 1995 is vergund of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op deze datum in behandeling was;
- "nieuwe opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie die niet beantwoordt aan de criteria van een "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie";
- "doorzet": de in de vermelde referentiejaren gemeten grootste totale jaarlijkse hoeveelheid benzine die vanuit of via de opslag- of overslaginstallatie van een terminal of van een verdeelinstallatie wordt overgeslagen in mobiele tanks;
- "dampterugwinningseenheid": een installatie voor de terugwinning van benzine uit damp, met inbegrip van eventuele buffertanksystemen van een terminal;
- "streefreferentiewaarde": het richtsnoer dat is vastgesteld voor de algemene beoordeling van de overeenstemming met de technische voorschriften in de bijlagen en dat niet bedoeld is als een grenswaarde waaraan de prestaties van afzonderlijke installaties, terminals en verdeelinstallaties voor benzine zullen worden afgemeten;
- "voorlopige dampopslag": de voorlopige dampopslag in een houder met vast dak op een terminal voor latere overbrenging naar en terugwinning op een andere terminal; de overbrenging van damp van de ene naar de andere opslaginstallatie op een terminal wordt niet beschouwd als voorlopige dampopslag zoals in dit besluit gedefinieerd;
-"fase II-benzinedampterugwinningssysteem" : apparatuur die bestemd is om benzinedamp die uit de brandstoftank van een motorvoertuig ontsnapt tijdens het tanken in een benzinestation, terug te winnen, en waarmee die benzinedamp naar een opslagtank bij het benzinestation wordt gevoerd of weer naar de benzinepomp om te worden verkocht;
- onafhankelijk opslagdepot : inrichting waar enkel opslagtanks gebruikt worden voor de tijdelijke opslag van gevaarlijke producten in opdracht van derden, die noch het product, noch de grondstof zijn van of voor een procesinstallatie van dezelfde exploitant;
- "benzinestation" : een installatie waar brandstoftanks van motorvoertuigen met benzine uit vaste opslagtanks worden gevuld;
- "bestaand benzinestation" : een benzinestation waarvoor de eerste omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend vóór 1 januari 2012;
- "nieuw benzinestation" : een benzinestation waarvoor de eerst omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend op of na 1 januari 2012;
- "uitgebreid gerenoveerd benzinestation" : een benzinestation waarvan de infrastructuur, namelijk de tanks en de leidingen, sterk wordt gewijzigd of vernieuwd;
- "benzinedampafvangrendement" : de hoeveelheid benzinedamp die door het fase II-benzinedampterugwinningssysteem is afgevangen, vergeleken met de hoeveelheid benzinedamp die in de atmosfeer zou zijn uitgestoten zonder een dergelijk systeem, uitgedrukt als percentage;
- "damp-benzineverhouding" : de verhouding tussen het volume bij atmosferische druk van benzinedamp die door een fase II-benzinedampterugwinningssysteem loopt en het volume van de geleverde benzine;
- "automatisch bewakingssysteem" : een bewakingssysteem dat storingen in het juiste functioneren van het fase II-benzinedampterugwinningssysteem en in het automatische bewakingssysteem zelf automatisch opspoort, dat storingen aan de benzinestationhouder meldt en dat de benzinetoevoer naar de defecte pomp automatisch stopt als de storing niet binnen de zeven kalenderdagen is verholpen;
- "debiet" : de totale jaarlijkse hoeveelheid benzine die uit mobiele tanks aan een benzinestation wordt geleverd;
DEFINITIES LICHTHINDER (Hoofdstukken 4.6. en 6.3.)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-eabc25d3e1fbb31d3464472f (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
1) wonen;
2) bedrijvigheid;
3) recreatie;
4) landbouw;
5) bos;
6) reservaat en natuur;
7) overig groen;
8) lijninfrastructuur;
9) gemeenschapsvoorzieningen en nutsvoorzieningen;
10) ontginning en waterwinning;
d) een gebied in behoorlijk vergunde, niet-vervallen verkavelingsvergunningen;
e) als er geen categorie van gebiedsaanduiding is aangegeven door de stedenbouwkundige voorschriften van een ruimtelijk uitvoeringsplan, definitief vastgesteld in uitvoering van de Vlaamse Codex Ruimtelijke Ordening, een gebied, bepaald in het gewestelijk, provinciaal of gemeentelijk ruimtelijk uitvoeringsplan, met een met de bestemmingsvoorschriften, vermeld in het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en de gewestplannen, vergelijkbare hoofdbestemming.
Voor de toepassing van dit besluit worden de categorieën van gebiedsaanduiding, vermeld in punt sub b), c) en d), gelijkgesteld met de overeenkomstige gebieden, vermeld in punt a);
- "bijzonder beschermd gebied" : een gebied dat behoort tot een of meer van de volgende gebieden :
a) de speciale beschermingszones, de definitief vastgestelde gebieden die in aanmerking komen als speciale beschermingszone, en de waterrijke gebieden van internationale betekenis overeenkomstig het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
b) een beschermd duingebied of voor het duingebied belangrijk landbouwgebied ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
c) groengebieden, natuurgebieden, natuurgebieden met wetenschappelijke waarde en de ermee vergelijkbare gebieden, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening;
d) bosgebieden, valleigebieden, brongebieden, overstromingsgebieden, agrarische gebieden met ecologisch belang of ecologische waarde en de ermee vergelijkbare gebieden, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening;
e) een definitief beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, monument of archeologische zone;
f) de waterwingebieden en de bijbehorende beschermingszones type I en II, vastgesteld ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-768b93a23df1679a7815870d (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
g) het Vlaams Ecologisch Netwerk overeenkomstig het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
h) een volgens een plan van aanleg of ruimtelijk uitvoeringsplan vastgesteld erfgoedlandschap;
- "emissiegrenswaarde" : de massa, gerelateerd aan bepaalde specifieke parameters, de concentratie en/of het niveau van een emissie die gedurende een of meer vastgestelde perioden niet mogen worden overschreden. De emissiegrenswaarden voor de emissies van stoffen gelden op het punt waar de emissies de installatie verlaten en worden bepaald zonder rekening te houden met een eventuele verdunning;
- "milieukwaliteitsnorm" : alle eisen waaraan op een gegeven ogenblik in een bepaald milieucompartiment of een bepaald gedeelte daarvan moet worden voldaan conform deel 2 van dit besluit;
- "stof" : een chemisch element en de verbindingen daarvan, met uitzondering van radioactieve stoffen en genetisch gemodificeerde organismen en micro-organismen;
- "toezichthouder" : de persoon die krachtens titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid als toezichthouder is aangesteld;
- "voertuig": elk middel van vervoer te land of in de lucht, alsook alle verrijdbaar landbouw- of bedrijfsmaterieel;
- "motorvoertuig": elk voertuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- "aanhangwagen": elk niet-zelfaangedreven voertuig op wielen dat is ontworpen en gebouwd om door een motorvoertuig te worden getrokken;
- "vaartuig": elk middel van vervoer te water;
- "motorvaartuig": elk vaartuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- "geïnstalleerde totale drijfkracht": het gezamenlijk vermogen van de (vast opgestelde) motoren, rechtstreeks gerelateerd aan de activiteit in de rubriek;
- "kunststof granulaat": een overkoepelende term voor granulaat, korrels, pellets, nurdles, vlokken, flakes, fluff en poeder, die uit kunststof vervaardigd zijn;
- "CMR": kankerverwekkend, mutageen en voor de voortplanting giftig, zoals gedefinieerd in de CLP-verordening;
- "CMR 1A": CMR-stof of CMR-mengsel van categorie 1A, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- "CMR 1B": CMR-stof of CMR-mengsel van categorie 1B, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- "CMR 2": CMR-stof of CMR-mengsel van categorie 2, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H341, H351 en H361;
- betrokken publiek: het publiek, vermeld in artikel 2, 1°, van het decreet van 25 april 2014;
- REACH-verordening van 18 december 2006: verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie.
DEFINITIES AQUACULTUUR (Hoofdstuk 5.62)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7cecbd5679aef46285dea741 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
1° aquacultuur : de kweek of teelt van aquatische organismen, waarbij technieken worden gebruikt om de aangroei van de betrokken organismen te verhogen tot boven de natuurlijke capaciteiten van het milieu. De organismen blijven in de hele fase van de kweek of de teelt, tot en met de oogst, eigendom van een natuurlijke persoon of rechtspersoon;
2° gesloten aquacultuurvoorziening : een op het land gelegen voorziening waar :
a) aquacultuur wordt bedreven in een aquatisch systeem met waterrecirculatie;
b) de lozingen pas na zeving en filtering of percolatie en behandeling in contact komen met open water om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en dat gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen;
c) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van factoren zoals roofdieren en overstroming worden voorkomen; zo moet de voorziening zich overeenkomstig een adequate beoordeling door de bevoegde autoriteiten op een veilige afstand van open water bevinden;
d) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van diefstal en vandalisme binnen de grenzen van de redelijkheid worden voorkomen;
e) de adequate verwijdering van dode organismen wordt gegarandeerd;
3° open aquacultuurvoorziening : een voorziening waar aquacultuur wordt bedreven in een aquatisch systeem dat niet van het natuurlijke watermilieu is gescheiden door barrières die de ontsnapping voorkomen van gekweekte exemplaren die kans maken op overleving en reproductie of van biologisch materiaal dat kans maakt op overleving en reproductie;
4° verordening aquacultuur : verordening nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur.
DEFINITIES BEDRIJFSINTERNE MILIEUZORG
(afdeling 4.1.9 van hoofdstuk 4.1.)
- "milieuprogramma": een beschrijving van de specifieke doelstellingen en activiteiten van een bedrijf met het oog op de verbetering van de milieubescherming op een bepaalde locatie, met inbegrip van een beschrijving van de maatregelen die zijn genomen of die worden overwogen om die doelstellingen te verwezenlijken en in voorkomend geval de voor de uitvoering van die maatregelen vastgestelde streefdata te bereiken;
- "locatie": elk terrein waarop industriële activiteiten onder controle van een bedrijf op een gegeven plaats worden uitgevoerd met inbegrip van de daarmee gepaard gaande of daarbij behorende opslag van grondstoffen, van bij-, tussen- en eindproducten en van afval en met inbegrip van de al dan niet vaste infrastructuur en uitrusting die met deze activiteiten gemoeid zijn;
- "bevoegde instantie": het Departement Omgeving;
- “EMAS-verordening van 25 november 2009”: verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van de Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie;
DEFINITIES BESTE BESCHIKBARE TECHNIEKEN
1° BBT-conclusies: een document dat bestaat uit de delen van een BREF met de conclusies over BBT en technieken in opkomst, de beschrijving ervan, gegevens ter beoordeling van de toepasselijkheid ervan, de emissieniveaus en milieuprestatieniveaus die met die technieken geassocieerd worden, de inhoud van een milieubeheersysteem met inbegrip van benchmarks, de daarmee verbonden monitoring, de daarmee verbonden verbruiksniveaus en, in voorkomend geval, de toepasselijke terreinsaneringsmaatregelen;
2° BBT-referentiedocument, afgekort BREF : een document dat het resultaat is van de overeenkomstig artikel 13 van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) georganiseerde uitwisseling van informatie, dat opgesteld is voor welomschreven activiteiten en dat met name een beschrijving geeft van toegepaste technieken, huidige emissies en consumptieniveaus, technieken die in overweging worden genomen voor de bepaling van BBT, alsook BBT-conclusies en eventuele technieken in opkomst, met bijzondere aandacht voor de criteria, vermeld in bijlage 3.3 bij dit besluit;
3° beste beschikbare technieken, afgekort BBT : het meest doeltreffende en geavanceerde ontwikkelingsstadium van de activiteiten en exploitatiemethoden, waarbij de praktische bruikbaarheid van speciale technieken om in beginsel het uitgangspunt voor de emissiegrenswaarden en andere vergunningsvoorwaarden te vormen, is aangetoond, met het doel emissies en effecten op het milieu in zijn geheel te voorkomen, of als dat niet mogelijk blijkt, algemeen te beperken;
a) technieken : zowel de toegepaste technieken als de wijze waarop de installatie wordt ontworpen, gebouwd, onderhouden, geëxploiteerd en ontmanteld;
```

### flemish-vlarem-ii-1995 p-5a4a04e8aeeb96b4082e0b5e (context by lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
ART. 5.6.2.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-992ee1b4cda37b5432635bd0 (cited by lk-c07bdb93-a0c3-4957-88c3-73403218bbe9, lk-d344474a-3f44-4fb3-bee6-12a623bd4d94)

```text
ART 5.63.2.3. (vanaf 2019-04-01)
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag de normale aan- en afvoer van bagger- of ruimingsspecie niet vóór 7 uur en na 19 uur plaatsvinden.
```

### flemish-vlarem-ii-1995 p-2b427a9bf85ba4b754856032 (cited by lk-c07bdb93-a0c3-4957-88c3-73403218bbe9, lk-d344474a-3f44-4fb3-bee6-12a623bd4d94)

```text
ART 5.63.2.4. (vanaf 2019-04-01)
Bagger- of ruimingsspecie mag alleen worden aanvaard als de oorsprong en de herkomst ervan bekend zijn en de samenstelling ervan is vastgelegd conform het VLAREBO-besluit van 14 december 2007.
De bagger- of ruimingsspecie wordt aanvaard conform de bepalingen, vermeld in titel III, hoofdstuk XIII, afdeling IV, van het VLAREBO-besluit van 14 december 2007.
```

### flemish-vlarem-ii-1995 p-733c102a70f4b1750de11b3f (context by lk-c07bdb93-a0c3-4957-88c3-73403218bbe9)

```text
ART 5.63.2.5. (vanaf 2019-04-01)
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens worden genoteerd :
1° over de aanvoer van bagger- of ruimingsspecie :
a) de datum van de aanvoer;
b) de herkomst en oorsprong;
c) de aanvoerwijze en, als dat van toepassing is, de vervoerder;
d) de aangevoerde hoeveelheid;
e) opmerkingen over de aanvoer, met inbegrip van de vermelding van de geweigerde vrachten, als dat van toepassing is;
2° over de opslag : de plaats waar de partij opgeslagen ligt;
3° over de afvoer van bagger- of ruimingsspecie :
a) de bestemming;
b) de afvoerwijze en, als dat van toepassing is, de vervoerder;
c) de afgevoerde hoeveelheid.
```

### flemish-vlarem-ii-1995 p-b3b0d39011865907aed60ac5 (context by lk-c07bdb93-a0c3-4957-88c3-73403218bbe9, lk-d344474a-3f44-4fb3-bee6-12a623bd4d94)

```text
ART. 5.61.4. (vanaf 2019-04-01)
Het mengen van partijen uitgegraven bodem met het oog op verdunnen van verontreiniging is verboden.
```

### flemish-vlarem-ii-1995 p-1f2955f6e9808199007d67f4 (cited by lk-c07bdb93-a0c3-4957-88c3-73403218bbe9, lk-d344474a-3f44-4fb3-bee6-12a623bd4d94)

```text
ART 5.63.1.1. (vanaf 2019-04-01)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen die ingedeeld zijn in rubriek 63 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c60aaf3b2fd71ce3a2b100e8 (context by lk-c07bdb93-a0c3-4957-88c3-73403218bbe9, lk-d344474a-3f44-4fb3-bee6-12a623bd4d94)

```text
ART 5.63.2.1. (vanaf 2019-04-01)
De aanvoer, de aanvaarding, de opslag, de verwerking en de afvoer van bagger- of ruimingsspecie zijn alleen toegelaten met toezicht van de exploitant of zijn bevoegde afgevaardigde. De exploitant deelt de naam van de bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-c07bdb93-a0c3-4957-88c3-73403218bbe9, lk-d344474a-3f44-4fb3-bee6-12a623bd4d94)

```text
59.9. | impregneren van houten oppervlakken elke activiteit waarbij een houtverduurzamingsmiddel in het hout wordt gebracht
59.9. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.10. | coating van leder Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.10. | 1° | | | met een jaarlijks oplosmiddelverbruik van 10 ton tot en met 25 ton | 2 | | | | B
59.10. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.11. | fabricage van schoeisel elke activiteit met betrekking tot de fabricage van volledig schoeisel of delen daarvan
59.11. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.12. | lamineren van hout en kunststof elke activiteit met het oog op het aaneenhechten van hout of kunststof voor de vervaardiging van laminaten
59.12. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.13. | aanbrengen van lijmlagen activiteiten waarbij een kleefstof op een oppervlak wordt aangebracht, met uitzondering van het aanbrengen van lijmlagen en lamineren samenhangend met drukprocessen
59.13. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.13. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.14. | vervaardiging van coatingmengsels, lak, inkt en kleefstoffen de vervaardiging van de bovenvermelde eindproducten en, als dat in dezelfde inrichting gebeurt, van halffabrikaten door het mengen van pigmenten, hars en kleefstoffen met organische oplosmiddelen of andere draagstoffen, waaronder dispergeren en predispergeren, aanpassen van de viscositeit en de kleur en bewerkingen om de verpakking te vullen met het eindproduct
59.14. | 1° | | | met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton | 2 | | | | B
59.14. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton | 1 | | A | M2 | B
59.15. | bewerking van natuurlijke of synthetische rubber elke activiteit met betrekking tot het mengen, malen, vermengen, kalanderen, extruderen en vulkaniseren van natuurlijke of synthetische rubber en alle nevenbewerkingen om natuurlijke of synthetische rubber te bewerken tot eindproduct
59.15. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.16. | extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën alle activiteiten waarbij plantaardige olie uit zaden en ander plantaardig materiaal wordt geëxtraheerd, droge residuen tot diervoeder worden verwerkt, of vetten en plantaardige olie uit zaden, plantaardig materiaal of dierlijk materiaal worden geraffineerd
59.16. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | A
59.17. | vervaardiging van geneesmiddelen de chemische synthese, fermentatie, extractie, formulering en afwerking van geneesmiddelen en de vervaardiging van halffabrikaten, voor zover die op dezelfde plaats gebeuren
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ed608898a619ca194c9ecd1c (cited by lk-c07bdb93-a0c3-4957-88c3-73403218bbe9, lk-d344474a-3f44-4fb3-bee6-12a623bd4d94)

```text
59.17. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 50 ton | 1 | | A | M2 | B
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2 | N,O,W
60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1 | N,O,W | N | | O
61. | Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd. Beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
61.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
61.1. | 1° intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 500 ton | | | | 2 | M
61.1. | 2° intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 500 ton of meer | | | | 1 | M | B | M1
61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007
61.2 | 1° | | | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3
61.2 | 2° | | | met een capaciteit van meer dan 10.000 m³ | 2 | N,O | N | | O
62. | aquacultuur
62.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
62.1. | 1° | | intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 1000 ton | | 2 | M
62.1. | 2° | | intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 1000 ton of meer | | 1 | M | N
62.2. | Gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur als vermeld in de verordening aquacultuur Uitzondering: vallen niet onder deze indelingsrubriek: • het houden van (niet kweken of telen) sierwaterdieren of -planten: • in dierenwinkels, tuincentra, afgesloten tuinvijvers of aquaria die voldoen aan artikel 6 van beschikking 2006/656/EG van de Commissie van 20 september 2006; • in voorzieningen die zijn uitgerust met effluentbehandelingssystemen die aan de doelstellingen van artikel 1 van de verordening aquacultuur voldoen; • translocaties van plaatselijk niet-voorkomende soorten binnen een lidstaat, tenzij wetenschappelijk advies duidt op mogelijke gevaren voor het milieu als gevolg van de translocatie. (Er kan overlapping zijn met rubriek 62.1.)
62.2. | 1° | | in gesloten aquacultuurvoorziening | | 2 | M
62.2. | 2° | | in open aquacultuurvoorziening | | 1 | | N
63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007: Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bagger- of ruimingsspecie zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
| 1° opslag in afwachting van ontwatering | | | | 2 | O,T
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ee0280d08b9e5c6b36bd2608 (cited by lk-c07bdb93-a0c3-4957-88c3-73403218bbe9, lk-d344474a-3f44-4fb3-bee6-12a623bd4d94)

```text
| 2° opslag en ontwatering | | | | 2 | O,T
64 | irrigatie voor landbouwdoeleinden Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
64 | een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | | | | 1 | W | N
65 | droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
65 | 1° een droogleggingsproject via regelbare constructie van 50 ha of meer | | | | 1 | | N
65 | 2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | | | | 1 | | N
noot: A. Maximale grenswaarden voor het VOS-gehalte van verven en vernissen
| productsubcategorie | type | fase I (VOS g/l gebruiksklaar product) vanaf 1 januari 2007 | fase II (VOS g/l gebruiksklaar product) vanaf 1 januari 2010
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | WG | 75 | 30
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | SG | 400 | 30
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | WG | 150 | 100
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | SG | 400 | 100
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
c) | buitenmuren met minerale ondergrond | SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | SG | 700 | 700
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-b1bbb00b1d1c3d048d63f800 (context by lk-c07bdb93-a0c3-4957-88c3-73403218bbe9, lk-d344474a-3f44-4fb3-bee6-12a623bd4d94)

```text
g) | primers | WG | 50 | 30
g) | primers | SG | 450 | 350
h) | hechtprimers | WG | 50 | 30
h) | hechtprimers | SG | 750 | 750
i) | performante eencomponentscoatings | WG | 140 | 140
i) | performante eencomponentscoatings | SG | 600 | 500
j) | performante tweecomponentencoatings voor specifiek eindgebruik zoals vloeren | WG | 140 | 140
j) | performante tweecomponentencoatings voor specifiek eindgebruik zoals vloeren | SG | 550 | 500
k) | meerkleurige coatings | WG | 150 | 100
k) | meerkleurige coatings | SG | 400 | 100
l) | coatings met decoratief effect | WG | 300 | 200
l) | coatings met decoratief effect | SG | 500 | 200
noot: WG = watergedragen coating, SG = solventgedragen coating
B. Maximale grenswaarden voor het VOS-gehalte van producten voor het overspuiten van voertuigen
| productsubcategorie | coatings | VOS g/l gebruiksklaar product (*) vanaf 1 januari 2007
a) | voorbehandeling en reiniging | voorbehandeling | 850
a) | voorbehandeling en reiniging | oppervlaktereinigers | 200
b) | vulmiddelen en plamuur/stopmiddelen | alle types | 250
c) | primers | surfacer/vulmiddel en algemene (metaal)primers | 540
c) | primers | washprimers | 780
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7, lk-c3686199-2942-4885-bbcb-7d051ae292b5, lk-cad9d7c1-4abe-4433-bcb2-a386c7014171, lk-fd6e9078-6892-493a-b203-699c6da3542e)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7, lk-c3686199-2942-4885-bbcb-7d051ae292b5, lk-cad9d7c1-4abe-4433-bcb2-a386c7014171, lk-fd6e9078-6892-493a-b203-699c6da3542e)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7, lk-c3686199-2942-4885-bbcb-7d051ae292b5, lk-cad9d7c1-4abe-4433-bcb2-a386c7014171, lk-fd6e9078-6892-493a-b203-699c6da3542e)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7, lk-c3686199-2942-4885-bbcb-7d051ae292b5, lk-cad9d7c1-4abe-4433-bcb2-a386c7014171, lk-fd6e9078-6892-493a-b203-699c6da3542e)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7, lk-cad9d7c1-4abe-4433-bcb2-a386c7014171, lk-fd6e9078-6892-493a-b203-699c6da3542e)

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

### flemish-vlarem-ii-1995 p-e785d3dbc855878e30175c6f (context by lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7, lk-cad9d7c1-4abe-4433-bcb2-a386c7014171, lk-fd6e9078-6892-493a-b203-699c6da3542e)

```text
ART. 5.6.1.2.9. (vanaf 2025-01-01)
Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.6.1.2.7, of de periodieke onderzoeken, vermeld in artikel 5.6.1.2.8, stelt de deskundige of de erkende stookolietechnicus een attest op waaruit ondubbelzinnig blijkt of de houder en de installatie al dan niet voldoen aan de voorschriften van dit besluit. Het voormelde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkende stookolietechnicus, die het onderzoek heeft uitgevoerd. De deskundige of erkende technicus ondertekent het voormelde attest.
Zij brengen op de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing, hetzij de laatst uitgevoerde controle en van de volgende uit te voeren controle vermeld zijn.
De klever of plaat heeft de volgende kleur:
1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;
2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;
3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (cited by lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7, lk-cad9d7c1-4abe-4433-bcb2-a386c7014171, lk-fd6e9078-6892-493a-b203-699c6da3542e)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (context by lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7, lk-cad9d7c1-4abe-4433-bcb2-a386c7014171, lk-fd6e9078-6892-493a-b203-699c6da3542e)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1bbe4a3d0b85997d8d9927e2 (cited by lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7, lk-cad9d7c1-4abe-4433-bcb2-a386c7014171, lk-fd6e9078-6892-493a-b203-699c6da3542e)

```text
ART. 5.6.1.3.15. (vanaf 2025-01-01)
Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.6.1.3.4, of de periodieke onderzoeken, vermeld in artikel 5.6.1.3.14, stelt de deskundige of de erkende stookolietechnicus, een attest op waaruit ondubbelzinnig blijkt of de houder en de installatie al dan niet voldoen aan de voorschriften van dit besluit. Het voormelde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkende stookolietechnicus, die het onderzoek heeft uitgevoerd. De deskundige of erkende technicus ondertekent het voormelde attest.
Behalve in het geval van een tankenpark brengen zij op of nabij de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing, hetzij de laatst uitgevoerde controle, en van de volgende uit te voeren controle vermeld zijn.
De klever of plaat heeft de volgende kleur:
1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;
2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;
3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-599b3be0ed38b2c2bf51e60c (cited by lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7, lk-cad9d7c1-4abe-4433-bcb2-a386c7014171, lk-fd6e9078-6892-493a-b203-699c6da3542e)

```text
ART. 5.6.1.3.16. (vanaf 2025-01-01)
Alleen houders waarvan de vulleiding voorzien is van een groene klever of plaat, zoals vermeld in artikel 5.6.1.3.15, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.3.15, mogen nog worden gevuld of bijgevuld tijdens een overgangsperiode van maximum zes maanden. Die gaat in op de eerste van de maand die volgt op de maand, vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.3.15, te vullen of te laten vullen. De exploitant dient alle nodige maatregelen te treffen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle dient onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.3.15, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-79d652f0e63ca83410c6a23e (context by lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7, lk-cad9d7c1-4abe-4433-bcb2-a386c7014171, lk-fd6e9078-6892-493a-b203-699c6da3542e)

```text
ART. 5.6.1.3.19. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f8087dcd65b95b70472648a5 (context by lk-c1945771-37fa-429d-8ce0-c2918f5b4cb7)

```text
§4. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteit en de levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
```

### flemish-vlarem-ii-1995 p-c80de41d10af3293dd2dcbae (context by lk-c3686199-2942-4885-bbcb-7d051ae292b5)

```text
ART. 5.6.1.1.12. (vanaf 2015-06-01)
De exploitant beschikt aangaande de bouwbewijzen, keuringen en beproevingen die door deze afdeling zijn voorgeschreven, over attesten waarin de gebruikte codes van goede praktijk, de uitgevoerde controles en de relevante vaststellingen duidelijk vermeld zijn. Hij houdt de vermelde attesten steeds ter beschikking van de toezichthouder.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-4aeaca627ce4744b4b4277bc (cited by lk-c3686199-2942-4885-bbcb-7d051ae292b5)

```text
ART. 5.6.1.1.13. (vanaf 2015-06-01)
Met behoud van de toepassing van dit hoofdstuk, gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen.
```

### flemish-vlarem-ii-1995 p-da569a922f88b1773fe8e3f6 (context by lk-c3686199-2942-4885-bbcb-7d051ae292b5)

```text
ART. 5.6.1.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-c3686199-2942-4885-bbcb-7d051ae292b5)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-c3686199-2942-4885-bbcb-7d051ae292b5)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (context by lk-c3686199-2942-4885-bbcb-7d051ae292b5)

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

### flemish-vlarem-ii-1995 p-5ad1405a0bb6209271abc068 (context by lk-d344474a-3f44-4fb3-bee6-12a623bd4d94)

```text
ART 5.63.2.2. (vanaf 2019-04-01)
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de installatie en het gebruik van een geijkte weegbrug met automatische registratie verplicht. De ijking wordt uitgevoerd overeenkomstig de ijkwet. De toegang van de aanvoerende vrachtwagens is slechts toegelaten over de in werking zijnde geijkte weegbrug.
```

### flemish-vlarem-ii-1995 p-7d83463bfcd1bb8bad820c6d (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 4.7.0.3. (vanaf 2019-10-01)
Voor de emissies in de lucht en de afvalwaterlozingen gelden inzonderheid respectievelijk de bepalingen:
1° afvalwaterlozingen die asbest bevatten zijn verboden. Het afvalwater mag geen meetbare asbestvezels bevatten, zoals bepaald conform bijlage 4.4.5, A;
2° artikel 4, § 4, van bijlage 4.2.5.2, en bijlage 4.4.5, A, voor de meetmethoden voor de lozing van afvalwater;
3° van artikel 4.4.3.1 en de bijlage 4.4.2 voor wat de grenswaarden voor de emissies in de lucht betreft;
4° van artikel 4.4.4.1 en de bijlagen 4.4.3 en 4.4.4 en 4.4.5.B voor wat de meetverplichtingen en de meetmethode voor de emissies in de lucht betreft. (ing. B.V.R. 24 maart 1998, art. 8, I: 30 april 1998) ]
```

### flemish-vlarem-ii-1995 p-eb88769fff4a1e5d194881d9 (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.1.5. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-1d4e18456919c84f890816a4 (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§ 1. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en behalve in het geval dat in de inrichting uitsluitend afvalstoffen afkomstig van de eigen bedrijfsactiviteiten worden verwerkt, wordt bij de ingang van de inrichting een uithangbord van minstens 1 m² grootte aangebracht waarop duidelijk leesbaar volgende vermeldingen voorkomen:
1° de aard van de inrichting;
2° de naam, het adres en het telefoonnummer van de exploitant;
3° de vervaldatum van de vergunning: "vergund tot ...";
4° de normale openingsuren;
5° het adres en het telefoonnummer van de toezichthoudende overheid;
6° bij brand of onheil: telefoonnummer brandweer.
```

### flemish-vlarem-ii-1995 p-29eaa3b43345d0b0294f3119 (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§ 4. De breedte, de stabiliteit en het onderhoud van de wegenis is zodanig dat een veilig verkeer wordt gewaarborgd bij alle weersomstandigheden.
```

### flemish-vlarem-ii-1995 p-71a92fa3d8172b7163529041 (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§ 5. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt langsheen de randen van de inrichting een groenscherm van minstens 5m breedte aangelegd. Het groenscherm bestaat uit streekeigen laag- en hoogstammige dichtgroeiende gewassen. De exploitant neemt de nodige maatregelen om zo snel mogelijk een efficiënt groenscherm te bekomen. -Voor nieuwe inrichtingen wordt het groenscherm aangeplant zodra de bouwwerken dat toelaten en het plantseizoen is aangebroken. Indien geen bouwwerken worden uitgevoerd , wordt het groenscherm aangeplant in het eerste plantseizoen dat bij de aanvang van de uitbating aansluit.
```

### flemish-vlarem-ii-1995 p-01d658f061977259ea56b412 (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.1.6. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-2f3a8665f4e0fdefa9d18311 (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net).
```

### flemish-vlarem-ii-1995 p-be1234e9a5ebb748a76f1e2c (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§2. Inzameling van asbesthoudend materiaal is niet toegestaan op het minirecyclagepark.
```

### flemish-vlarem-ii-1995 p-46c429cb0dc53b5e68d82258 (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§3. In afwijking van de algemene bepalingen voor inrichtingen voor de verwerking van afvalstoffen zijn voor minirecyclageparken de volgende bepalingen niet van toepassing:
1° Artikel 5.2.1.2, § 5, vierde lid, inzake de controle van de aangevoerde afvalstoffen;
2° Artikel 5.2.1.5, § 2, inzake de toegankelijkheid en verkeersveiligheid van de inrichting;
3° Artikel 5.2.1.5, § 3, inzake de aanleg van parkeerruimte;
4° Artikel 5.2.1.5, § 5, inzake het groenscherm. Er wordt wel maximaal gestreefd naar de afscherming van het minirecyclagepark.
```

### flemish-vlarem-ii-1995 p-2ac7f84ab608666f916e98bb (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§4. Buiten de openingsuren wordt het minirecyclagepark afgesloten voor onbevoegden. Binnen de openingsuren is er een gelimiteerde en gecontroleerde toegankelijkheid door middel van een bewakingssysteem.
```

### flemish-vlarem-ii-1995 p-783ef937ceb5564dc2b2c54b (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```

### flemish-vlarem-ii-1995 p-0e6d832e1b3f19f7fdf3c6c4 (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3.1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen, vermeld in de subrubrieken 2.2.3, a), b) en c) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-82289a705bd600c29446d272 (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3.2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-vlarem-ii-1995 p-77429acdab900d1a1e5f00cd (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3.4. (vanaf 2009-03-01)
De exploitant houdt een compostdagboek bij met vermelding van gegevens inzake temperatuurmetingen, data van het omzetten en afoogsten.
```

### flemish-vlarem-ii-1995 p-e8b14ca58aef362d6002d201 (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3.6. (vanaf 2009-03-01)
In de inrichtingen vermeld in de subrubriek 2.2.3, a) mogen uitsluitend composteerbare afvalstoffen afkomstig van het onderhoud van tuinen en plantsoenen worden aanvaard.
```

### flemish-vlarem-ii-1995 p-ad4420b8574e9971c7577416 (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3bis. 1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in de subrubriek 2.2.3, d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-424e323952cb179ee04067eb (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3bis. 2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-vlarem-ii-1995 p-05b6664667a3b6df1bce17d5 (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.3bis. 3. (vanaf 2009-03-01)
In de inrichting mag uitsluitend maaisel afkomstig van het beheer van bermen en natuurgebieden worden aanvaard.
```

### flemish-vlarem-ii-1995 p-af6b04fed955c0c8fdac7dae (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
§ 3. ...
```

### flemish-vlarem-ii-1995 p-2888080a0056a5fe06800d1a (cited by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.2.13.1. (vanaf 2017-02-23)
Deze subafdeling is van toepassing op de inrichtingen die ingedeeld zijn in subrubriek 2.3.13 van de indelingslijst.
In de inrichtingen, vermeld in het eerste lid, mogen uitsluitend de volgende afvalstoffen worden verwerkt :
1° infectieuze afvalstoffen die in aanmerking komen voor decontaminatie als vermeld in artikel 1.2.1, § 2, 74° /1, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
2° infectieuze afvalstoffen afkomstig van GGO's en pathogene organismen van inrichtingen die ingedeeld zijn onder de rubriek 51 van de indelingslijst, behalve wanneer ze behoren tot inperkingsniveau 3 of 4. Decontaminatie sluit de mogelijkheden waarin voorzien is voor ingeperkt gebruik niet uit.
De algemene voorwaarden, vermeld in artikel 5.2.1.2, § 2 en § 3, en artikel 5.2.1.5, zijn niet van toepassing op de inrichtingen die alleen afvalstoffen behandelen die afkomstig zijn van bedrijfseigen activiteiten.
```

### flemish-vlarem-ii-1995 p-4f6f7a5c20fb22dd18b2511f (context by lk-dc960576-2952-47ac-89d6-9a47adefe39e)

```text
ART. 5.2.3bis.1.6. (vanaf 2017-02-23)
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen afwijkingen van artikel 5.2.3bis.1.4 en artikel 5.2.3bis.1.5 worden toegestaan voor industriële installaties en ondernemingen die uitsluitend de door henzelf geproduceerde afvalstoffen verbranden of meeverbranden op de plaats waar ze werden geproduceerd, op voorwaarde dat wordt voldaan aan de voorschriften van deze afdeling.
```

### flemish-vlarem-ii-1995 p-fbbbab5b8e4dedd44b2de732 (cited by lk-f2da9b6b-f592-4c15-a464-3aa255eb10d4)

```text
§3. Silo's mogen niet gevuld worden in de volgende gevallen:
er bevinden zich gaten (lekken) in de silo zelf, de vulpijp of de ontluchtingingspijp;
de stofzak is open;
de stofzak is te klein, te vol of toegeplakt;
de vulleiding of de silokoppeling sluiten slecht;
bij slechtsluitende onderklep of - toegangsluiken;
als de vulpijp of de ontluchtingspijp los, gebroken of gebarsten zijn;
een gebroken of scheefgezakte funderingsplaat;
een losse of onveilige bevestiging van zijn onderstel op de funderingsplaat;
een wankel of doorroest onderstel;
een losse of onveilige bevestiging op zijn onderstel;
een losse blaas- of ontluchtingspijp;
een onveilige of niet sluitende losklep of aftapinrichting;
Aan de voormelde tekortkomingen kan verholpen worden door een regelmatige controle en een goed onderhoud.
HOOFDSTUK VI AANBEVELINGEN BETREFFENDE DE CONSTRUCTIE VAN PEILPUTTEN, DE BEMONSTERING EN DE ANALYSES
```

### flemish-vlarem-ii-1995 p-499530a5407015b2aa3b9eca (cited by lk-f2da9b6b-f592-4c15-a464-3aa255eb10d4)

```text
§1. Peilputtenconstructie
Controlepeilputten dienen geboord te worden in de nabijheid (<10 m) van de te controleren mestkelders. Hun aantal hangt af van de omvang en het aantal van de mestkelders. Bovendien moet er per te controleren (reeks van) mestkelder(s) een getuigeput voorzien worden buiten de mogelijke beïnvloedingszone van de betrokken (reeks van) mestkelder(s).
De peilputten dienen goed bereikbaar te zijn voor de controles. Het filtrerend gedeelte dient in de verzadigde zone geplaatst te worden met een reserve van ca 1,5 m t.o.v. de gemiddelde waterstand. In geen geval mag het filtrerend gedeelte zich in een laag bevinden die hydraulisch is afgesloten van de laag die in contact is met de mestkelder.
De peilputten dienen uitgevoerd te worden met spoelboring. Na uitvoering dienen zij te worden schoon gepompt totdat het water helder is bij oppompen. Minimum tweemaal de hoeveelheid water die tijdens het boren in de grond is verdwenen, dient opgepompt. In ieder geval dienen de putten zandvrij te zijn, ook na verloop van verschillende jaren.
De diameter van het boorgat dient 150 mm te bedragen. De peilput wordt uitgerust met PVC buizen en filter met een inwendige doormeter van 50 mm. De omstorting dient aangepast te zijn aan de granulometrie van de bodem en de filter aan de granulometrie van de omstorting. De lengte van de filter dient 1 m te bedragen. Onder de filter dient 1 m gewone buis geplaatst te worden als zandvang, onderaan afgesloten met een stop. De gebruikte PVC-materialen dienen te voldoen aan NBN T42-111 en inzonderheid vrij te zijn van lood en cadmium.
De omstorting dient te reiken tot 1 m boven de bovenzijde van het filtrerend gedeelte. Ter plaatse van ondoordringbare lagen wordt een cement- of kleistop aangebracht even dik als de doorboorde afdichtende laag met een minimum van 1 m. Boven de omstorting wordt eveneens een cementstop voorzien.
De bovenzijde van de peilputten is te voorzien van een schroefstop. Het geheel dient afgewerkt te worden met een aangepaste gemetste of prefab-constructie voorzien van een deksel.
```

### flemish-vlarem-ii-1995 p-961ecc5829bd9196476e9e27 (context by lk-f2da9b6b-f592-4c15-a464-3aa255eb10d4)

```text
§2. Bemonstering van peilputten
De bemonstering van de peilputten wordt uitgevoerd conform de methode WAC/I/A/005, beschreven in het compendium voor de monsterneming, meting en analyse van water (WAC) als vermeld in artikel 45 van het VLAREL.
```

### flemish-vlarem-ii-1995 p-00322fb9d9cd9b886511fcb3 (cited by lk-f2da9b6b-f592-4c15-a464-3aa255eb10d4)

```text
§3. Te analyseren parameters in controlepeilputten
Volgende parameters zijn representatief voor de controle van de peilputten naar beïnvloeding door dierlijke mest of vloeibare andere meststoffen en dienen in de routinecontrole opgenomen te worden :
ammonium
nitraten
chloriden
Totaal Organisch Koolstof (TOC)
pH
geleidbaarheid
Kjeldahl-stikstof
koper in geval van varkensmestbedrijf
Deze parameters dienen bepaald te worden op het water dat bemonsterd wordt in de betrokken peilputten. De analyses dienen vergeleken te worden met deze uitgevoerd op watermonsters van peilputten die zeker niet beïnvloed zijn door dierlijke mest of vloeibare andere meststoffen en die representatief zijn voor het betrokken aquifer.
De bemonstering van de peilputten dient representatief te gebeuren (zie § 2).
In geval van vastgestelde verontreiniging dient zonodig ter correlatie met de verdachte bron verder onderzoek verricht naar specifieke parameters zoals voederadditieven (o.a. antibiotica).
HOOFDSTUK VII. RICHTLIJNEN VOOR DE OPSLAGCAPACITEIT VOOR DIERLIJKE MEST
```

### flemish-vlarem-ii-1995 p-8e2ce237b8bef909c2f4e3fd (context by lk-f2da9b6b-f592-4c15-a464-3aa255eb10d4)

```text
§1. Mengmest
De opslagcapaciteit dient te beantwoorden aan het volume voor de opslag gedurende 6 maanden of 9 maanden voor zover dit vereist is volgens de bepalingen van VLAREM II.
Hierbij wordt er van uitgegaan dat slechts in extreme gevallen de volledige periode zal dienen benut te worden. Het vooropgezette volume beantwoordt dan ook aan het volume dat voor de mengmestkelder(s) of -silo’s kan geëist worden. In de bedoelde extreme gevallen kan dan bij mengmestkelders worden toegelaten dat de mest tot tegen de roosters komt, voor zover het stalconcept dit toelaat. Wanneer bijvoorbeeld de stalventilatie gebeurt door afzuiging onder de roosters dient rekening gehouden te worden met de afzuighoogte en het overeenkomend extra-volume. Hierna worden de waarden vermeld die overeenstemmen met een opslagperiode van zes maanden.
Voor de opslagperiode van 9 maanden dient de waarde met de helft vergroot.
1) | Varkens
a) | Vleesvarkens (afmesten vanaf de leeftijd van 10 weken tot een eindgewicht van ca. 100 kg)
— | bij gebruik van drinkwaterbesparende systemen (lage debietnippel in of over de trog of andere gelijkwaardige systemen voor zover de waterbesparing effectief werd bewezen (*) : 0,6 m3/dierplaats
— | andere gevallen : 0,8 m3/dierplaats
b) | Kweekvarkens
— | kraamhokken : 2,3 m3/kraamhok
— | drachtige en lege zeugen, beren : 2,0 m3/dierplaats
— | jonge zeugen : 1 m3/dierplaats
— | biggen- en varkensopfok :
- | tot 10 weken : 0,2 m3/dierplaats
- | 11 tot 15 weken : 0,4 m3/dierplaats
2) | Kippen
| a) | Legkipppen (natte mest) : 30 m3 per 1000 dierplaatsen
| b) | Vleeskippen : niet van toepassing
| c) | Opfokkippen (natte mest) : 10 m3 per 1000 dierplaatsen
3) | Rundvee
```

### flemish-vlarem-ii-1995 p-fcdc936b1c8b90385cdd2312 (context by lk-f2da9b6b-f592-4c15-a464-3aa255eb10d4)

```text
§2. Vereisten ter voorkoming van stofhinder
De silo's zijn stofdicht afgesloten, zodat geen lucht ongefilterd kan ontsnappen.
De silo's zijn voorzien bij vulling van een doeltreffend luchtdoorlatend stofsysteem, zoals een niet te fijne, maar gelijkmatig geweven stofzak.
Deze stofzak is voldoende groot, zodat er tijdens het lossen boven de stofinhoud steeds minstens één meter hoogte tot op de zak vrij blijft als luchtdoorlaat.
Tijdens de hele vuloperatie van de silo moet de operator, die de pomp of de vijs bedient, bestendig de stofzak en de aansluiting van de vulleiding met de silo in het oog houden, zodat hij het vullen onmiddellijk kan stoppen als er iets misloopt (bv. stofontwikkeling).
```

### flemish-vlarem-ii-1995 p-4c32d1013634ceb7fe85b07e (context by lk-f2da9b6b-f592-4c15-a464-3aa255eb10d4)

```text
§ 4. Exploitatie opslagplaatsen.
1° De exploitant zorgt voor de goede staat van onderhoud van de mestopslagplaatsen door een regelmatig onderhoud en controle.
2° ...
3° Bij definitieve buitengebruikstelling van een mestopslagplaats moet deze volledig worden leeggemaakt.
Hierbij moeten de nodige maatregelen worden getroffen inzake explosiebeveiliging en voorkoming van bodem-, oppervlakte- en grondwaterverontreiniging.
```

### flemish-vlarem-ii-1995 p-0d2870ef257f134d0818c805 (cited by lk-f2da9b6b-f592-4c15-a464-3aa255eb10d4)

```text
§ 5. In de inrichtingen met opslagplaatsen van dierlijke mest zoals bedoeld in subrubriek 28.2 met een opslagcapaciteit van meer dan 1000 m3, of die geheel of gedeeltelijk gelegen zijn binnen de beschermingszones van een grondwa-terwinning, worden op kosten van de exploitant waarnemingsbuizen (peilputten) op oordeelkundige wijze aangebracht. De voorwaarden, gesteld met betrekking tot controle-inrichtingen van art. 5.9.7.1. zijn van toepassing.
```

### flemish-vlarem-ii-1995 p-f7180c3fbc6707095fb59794 (context by lk-f2da9b6b-f592-4c15-a464-3aa255eb10d4)

```text
§ 6. De exploitant van een inrichting zoals bedoeld in § 5, controleert ten minste om de 3 maanden het grondwater op aanwezigheid van mengmest afkomstig van lekken.
```

### flemish-vlarem-ii-1995 p-4a636264525e1b3c36a8cb1a (context by lk-f2da9b6b-f592-4c15-a464-3aa255eb10d4)

```text
ART. 5.9.7.1. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-b3d7e3fd1a3f532671fc4ed9 (cited by lk-f2da9b6b-f592-4c15-a464-3aa255eb10d4)

```text
§ 1. In de inrichtingen met mengmest waarin ofwel meer dan 2.500 varkens, ofwel meer dan 1.500 grote zoogdieren andere dan varkens, ofwel meer dan 40.000 stuks pluimvee kunnen worden gehouden, of in de inrichtingen die geheel of gedeeltelijk gelegen zijn binnen de beschermingszones van een grondwaterwinning, worden op kosten van de exploitant waarnemingsbuizen (peilputten) op oordeelkundige wijze aangebracht.
De waarnemingsbuizen bestaan uit een materiaal dat door de opgeslagen vloeistoffen niet kan worden aangetast. Ze worden uitgevoerd volgens de regels van goed vakmanschap zoals weergegeven in bijlage 5.28. bij dit besluit of volgens een andere evenwaardige code van goede praktijk.
Het aantal en de aard van de inplanting, alsook de uitvoering en de lengte worden bepaald in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie, als vermeld in artikel 6, 1°, d), 4), van het VLAREL van 19 november 2010, en, in voorkomend geval, met de exploitant van de te beschermen waterwinning.
```

### flemish-vlarem-ii-1995 p-723bea6c22ab9d5223feeb49 (context by lk-f2da9b6b-f592-4c15-a464-3aa255eb10d4)

```text
§ 2. In overleg met de toezichthoudende overheid en, in voorkomend geval, met de exploitant van de te beschermen waterwinning mogen de onder § 1 bedoelde waarnemingsbuizen echter vervangen worden door gelijkwaardige controlevoorzieningen die rekening houden met de hydrogeologische gegevens van de bodem.
```

### flemish-vlarem-ii-1995 p-798f11a8784aabc0e5ac34fc (context by lk-f68e7c65-897a-44e8-bf24-25ed338deaf6)

```text
§2. ...
```

### flemish-vlarem-ii-1995 p-c4bee0f9e7e53cc4cea14e48 (cited by lk-f68e7c65-897a-44e8-bf24-25ed338deaf6)

```text
§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging ondergaat, de voorwaarden voor nieuwe installaties.
Art. Toelichting (vanaf 2026-11-03)
BIJLAGE 1.
INDELINGSLIJST
Lijst, vastgesteld overeenkomstig artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die bestaat uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten waarvan de exploitatie ernstige risico’s of hinder voor de mens en het milieu kunnen inhouden.
De inrichtingen en activiteiten die opgenomen zijn in deze lijst, worden als hinderlijk ingedeeld in drie klassen, aangegeven in de derde kolom van de onderstaande tabel. De inrichtingen of activiteiten van de eerste klasse brengen de grootste risico’s of hinder mee. De inrichtingen of activiteiten van de derde klasse brengen de minste risico’s of hinder mee.
De drempelwaarden, vermeld in de indelingslijst, hebben in het algemeen betrekking op de productiecapaciteit of op het vermogen. Als een exploitant in dezelfde ingedeelde inrichting of activiteit op een bepaalde locatie verscheidene inrichtingen of activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de inrichtingen of activiteiten bij elkaar opgeteld.
Onderzoeksactiviteiten, ontwikkelingsactiviteiten of het testen van nieuwe producten en processen worden geacht niet ingedeeld te zijn:
1° onder een rubriek met de vermelding X of Y;
2° onder de rubriek 59.
Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 7:
Kolom 4 "opmerkingen"
E =inrichtingof activiteit waarvoor het Vlaams Energie- en Klimaatagentschap advies verstrekt
G = inrichting of activiteit waarvoor het Departement Zorg, advies verstrekt
M = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering over het afvalwater of voor advisering over lucht, advies verstrekt
O = inrichting of activiteit waarvoor de Openbare Vlaamse Afvalstoffenmaatschappij advies verstrekt
T = inrichting of activiteit waarvoor een tijdelijke vergunning kan worden verkregen
W = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering grondwater, advies verstrekt
N = inrichting of activiteit waarvoor de afdeling, bevoegd voor natuurlijke rijkdommen, advies verstrekt
X = GPBV-installatie als vermeld in artikel 5.1.1, 6°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
```

### flemish-vlarem-ii-1995 p-37b7a3974f7eb33e52dd0c1d (context by lk-f68e7c65-897a-44e8-bf24-25ed338deaf6)

```text
Y = een BKG-installatie als vermeld in artikel 49, tweede lid, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Als blijkt dat een Y-rubriek van toepassing is, behoren alle eenheden waarin brandstoffen worden verbrand, met uitzondering van eenheden voor de verbranding van gevaarlijke afvalstoffen of stedelijk afval, tot de BKG-installatie. Onder verbranden wordt het oxideren van brandstoffen, ongeacht de wijze waarop de warmte, de elektrische of de mechanische energie die tijdens dat proces vrijkomt wordt gebruikt, en andere rechtstreeks daarmee verband houdende activiteiten, met inbegrip van rookgasreiniging, verstaan.
De subindexen hebben betrekking op het soort broeikasgas waarvoor de verplichtingen, vermeld in titel II van het VLAREM, gelden:
a) Yk heeft betrekking op de emissies van koolstofdioxide (CO2);
b) Ym heeft betrekking op de emissies van methaan (CH4);
c) Yd heeft betrekking op de emissies van distikstofoxide (N2O);
d) Yf heeft betrekking op de emissies van fluorkoolwaterstoffen (HFK’s);
e) Yp heeft betrekking op de emissies van perfluorkoolstoffen (PFK’s);
f) Yz heeft betrekking op de emissies van zwavelhexafluoride (SF6).
Installaties waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad , worden geacht niet ingedeeld te zijn met de vermelding Y. Het voldoen aan deze criteria wordt aangetoond door een bewijs van duurzaamheid als vermeld in artikel 4.10.1.5, §2bis, eerste lid, of voor biomassa die wordt gebruikt van 1 januari 2026 tot en met 31 december 2026 als vermeld in artikel 4.10.1.5, §2bis, tweede lid.
Rubrieken, aangeduid met de letter Y, kunnen overlappen met andere rubrieken.
Als het totale nominaal thermisch ingangsvermogen van een installatie wordt berekend met betrekking tot een rubriek die aangeduid is met de vermelding Y, wordt het nominaal thermisch ingangsvermogen van alle technische eenheden die deel uitmaken van de installatie en waarin brandstoffen worden verbrand, bij elkaar opgeteld. Die eenheden kunnen onder andere alle soorten stook- of verwarmingsketels, branders, turbines, verwarmingstoestellen, (smelt)ovens, verbrandingsovens, gloeiovens, draai- of keramiekovens, droog- en bakovens, drogers, motoren, brandstofcellen, chemische looping-verbrandingseenheden, fakkels en thermische of katalytische naverbranders omvatten. Eenheden met een nominaal thermisch ingangsvermogen van minder dan 3 MW en eenheden waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, worden bij de berekening buiten beschouwing gelaten.
Biomassa wordt onder deze hoofding steeds geïnterpreteerd als biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad.
Kolom 5 "coördinator"
A = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het eerste niveau moet worden aangesteld
B = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het tweede niveau moet worden aangesteld
N = inrichting of activiteit waarvoor overeenkomstig dit besluit vrijstelling is verleend van de verplichting tot aanstelling van een milieucoördinator
Kolom 6 "milieubeheersystemen"
M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor
M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen
Kolom 7 “VLAREBO”
```

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (cited by lk-f68e7c65-897a-44e8-bf24-25ed338deaf6, lk-f8ccf5d7-9d58-472e-8940-dbd7f30e531e)

```text
De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar
B = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar
S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:
a) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g)19.4.4°;
h) 20.1.3.b);
i) 5.5 voor activiteiten betreffende productie door biologische omzetting;
j) 7.11 voor activiteiten betreffende productie door biologische omzetting;
k) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt.
A*= inrichting of activiteit waarvoor:
```

### flemish-vlarem-ii-1995 p-32a956e5f9a96d92793b5555 (cited by lk-f68e7c65-897a-44e8-bf24-25ed338deaf6, lk-f8ccf5d7-9d58-472e-8940-dbd7f30e531e)

```text
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en failissement;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar.
B*= inrichting of activiteit waarvoor:
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de tien jaar.
Definitie van het begrip gebied in de hieronder vermelde indelingsrubrieken
De gebieden, vermeld in indelingsrubriek 4.3, rubriek 6.1, rubriek 6.2, rubriek 8, rubriek 9, rubriek 10, rubriek 11, rubriek 12.1, rubriek 12.4, rubriek 13.2, rubriek 14, rubriek 15, rubriek 16.3, rubriek 17, rubriek 19, rubriek 20.3.1, rubriek 20.3.3, rubriek 20.3.5, rubriek 21, rubriek 22, rubriek 23.2, rubriek 23.3, rubriek 25, rubriek 26, rubriek 28.2, rubriek 28.4, rubriek 29, rubriek 30, rubriek 31.1, rubriek 33, rubriek 34, rubriek 36, rubriek 40, rubriek 41, rubriek 42, 43.1, rubriek 44, rubriek 45 en rubriek 46 en rubriek 53.2 zijn de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning of omgevingsvergunning voor het verkavelen van gronden.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "industriegebied" de categorie van gebiedsaanduiding "bedrijvigheid" verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen :
- specifiek regionaal bedrijventerrein voor kantoren;
- specifiek regionaal bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "woongebied met landelijk karakter" de subcategorie van gebiedsaanduiding "gebied voor wonen en landbouw" verstaan
Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO
1. | Aardolie of aardolieproducten
1.1. | Niet in rubriek 20.1.2 begrepen inrichtingen voor de verwerking van aardolie of aardolieproducten (voor het raffineren van aardolie: zie rubriek 20.1.2) | 1 | M | A | M2 | B
1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A
1.3. | commerciële winning van aardolie als de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt | 1 | E,N | A | M2 | B
1.4. | ...
1.5. | winning van andere vloeibare koolwaterstoffen dan de vloeibare koolwaterstoffen, vermeld in 1.3, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2 | B
```

### flemish-vlarem-ii-1995 p-313e72fbca6825a3a6c88a65 (cited by lk-f68e7c65-897a-44e8-bf24-25ed338deaf6, lk-f8ccf5d7-9d58-472e-8940-dbd7f30e531e; excerpt; retrieve the complete passage with source.passages)

```text
[... 7557 characters before]
ten nog verder gesorteerd worden voor ze definitief verwerkt kunnen worden), mengsels van afvalstoffen (een lading afvalstoffen die bestaat uit duidelijk verschillende, identificeerbare afvalstoffen die in strijd met de geldende sorteerregels zijn samengevoegd of ingezameld) en gevaarlijke afvalstoffen | 1 | O,T | B | M2 | A
2.1.2. | opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van (overslag van afvalstoffen is het bijeenvoegen van gelijksoortige afvalstoffen in grotere recipiënten of transportmiddelen met het oog op een rendabeler transport ervan):
a) | maximaal 1 ton afvalstoffen, vermeld in d) | 2 | O,T
b) | maximaal 1 ton afvalstoffen, vermeld in e) | 2 | O,T
c) | maximaal 1 ton afvalstoffen, vermeld in f) | 2 | OT
d) | meer dan 1 ton andere afvalstoffen dan de afvalstoffen, vermeld in e) en f)
1° tot maximaal 100 ton | 2 | O,T | B | | A
2° meer dan 100 ton | 1 | O,T | B | M2 | A
e) | meer dan 1 ton asbesthoudend afval (afval waarvan het totaalgehalte aan asbestvezels groter is dan het bepaalde in artikel 2.3.2.1, § 1, 5°, van het VLAREMA), bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | B | M2 | A
f) | meer dan 1 ton afvalstoffen, bestaande uit al dan niet een combinatie van gemengde afvalstoffen, zoals bepaald in rubriek 2.1.1.b), mengsels van afvalstoffen, zoals bepaald in rubriek 2.1.1.b), en gevaarlijke afvalstoffen | 1 | O,T | B | M2 | A
2.1.3. | tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Bijbehorende beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek.
1° | met een capaciteit van maximaal 10.000 m³ | 2 | O | N | | O
2° | met een capaciteit van meer dan 10.000 m³ | 1 | O | N | | A
2.2. | opslag en nuttige toepassing van afvalstoffen Alle inrichtingen onder 2.2 zijn inrichtingen waarin handelingen gebeuren waardoor nuttige toepassing van het merendeel van de afvalstoffen mogelijk wordt. Het verbranden en meeverbranden van afvalstoffen, alsook het reinigen van recipiënten door uitbranden, zijn ingedeeld onder rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-f68e7c65-897a-44e8-bf24-25ed338deaf6)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-f68e7c65-897a-44e8-bf24-25ed338deaf6)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-f68e7c65-897a-44e8-bf24-25ed338deaf6)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-975b3200927ca5b8a27bb143 (context by lk-f68e7c65-897a-44e8-bf24-25ed338deaf6)

```text
Artikel 5.59.1.2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 april 2001 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt vervangen door wat volgt:
“§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging on-dergaat, de voorwaarden voor nieuwe installaties.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-11e6d3ad90ad7e477984f0f7 (cited by lk-f68e7c65-897a-44e8-bf24-25ed338deaf6)

```text
ART 40. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, worden in de inleidende tekst in “Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 8” de volgende wijzigingen aangebracht:
1° in de hoofding wordt de zinsnede “in kolom 4 tot en met 8” vervangen door de zinsnede “in kolom 4 tot en met 7”;
2° de zinsnede “Kolom 6 “audit”” wordt vervangen door de zinsnede “Kolom 6 “milieubeheersystemen””;
3° de zinsnede “E = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een eenmalige milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor”;
4° de zinsnede “P = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een periodieke milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen”;
5° de zinsnedes “Kolom 7 “jaarverslag” en “R = inrichting of activiteit waarvoor de exploitant op grond van de verordening nr. 166/2006 van het Europees Parlement en de Raad van 18 januari 2006 jaarlijks moet rapporteren op basis van metingen, berekeningen of ramingen voor de stoffen, vermeld in de verordening, overeenkomstig de drempelwaarden, vermeld in de verordening” worden opgeheven;
6° de zinsnede “Kolom 8 “VLAREBO”” wordt vervangen door de zinsnede “Kolom 7 “VLAREBO””.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-817670bd7e2c3b9626974007 (context by lk-f68e7c65-897a-44e8-bf24-25ed338deaf6)

```text
ART 41. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 september 2026, worden in de indelingslijst de volgende wijzigingen aangebracht:
1° in kolom 6 wordt het woord “audit” vervangen door de letters “MBS”;
2° kolom 7 wordt opgeheven;
3° in rubriek 1.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
4° in rubriek 1.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
5° rubriek 1.4 wordt opgeheven;
6° in rubriek 1.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
7° in rubriek 2.1.1, a), 2°, en b), wordt aan kolom 6 de code “M2” toegevoegd;
8° in rubriek 2.1.2, d) 2°, e) en f), wordt aan kolom 6 de code “M2” toegevoegd;
9° in rubriek 2.2.1, c), 2°, en d), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
10° in rubriek 2.2.1, e), 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
11° in rubriek 2.2.2, a), 2°, b), 2°, c), 4°, d), 3°, e), f), 2°, en g), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
12° in rubriek 2.2.3, a), 3°, b), 3°, c), 3°, e), 2°, en f), 2°, wordt de letter “E” vervangen door de code “M2”;
13° in rubriek 2.2.3, e), 1° en f), 1°, wordt in kolom 6 de letter “E” opgeheven;
14° in rubriek 2.2.3, g) en 2.2.4, 2°, b) en c), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
15° in rubriek 2.2.5, a), 3°, en e), 3°, wordt aan kolom 6 de code “M2” toegevoegd;
16° in rubriek 2.2.5, b), 2°, c), 2°, d), 2° en f), 2°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
17° in rubriek 2.2.6, c) en d), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
18° in rubriek 2.2.9 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-1995 p-be700103fc8829b8136b1ea3 (context by lk-f8ccf5d7-9d58-472e-8940-dbd7f30e531e)

```text
2.2.1. | opslag en sortering van: Sorteren is de afvalstoffen manueel of met lichte gereedschappen soort bij soort voegen. Als het sorteren deel is van andere ingedeelde handelingen op afvalstoffen, valt 2.2.1 weg.
a) | inerte afvalstoffen | 2 | O,T | | | A
b) | selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (recyclagepark) Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen. | 2 | O,T | | | A
c) | niet-gevaarlijke afvalstoffen, bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw- en sloopafval, met een opslagcapaciteit van (het betreft inrichtingen waar twee of meer afvalstromen van elkaar worden gescheiden)
| | 1° | maximaal 100 ton | 2 | O,T | | | A
2° | meer dan 100 ton | 1 | O,T | B | M2 | B
d) | andere niet-gevaarlijke afvalstoffen, met een opslagcapaciteit van (het betreft inrichtingen die gericht zijn op het sorteren van één specifieke afvalstroom):
1° | maximaal 100 ton | 2 | O,T | | | A
2° | meer dan 100 ton | 1 | O,T | B | M2 | A
e) | gevaarlijke afvalstoffen, uitgezonderd de inrichtingen, vermeld in subrubriek 2.2.1, b), met een opslagcapaciteit van:
1° | maximaal 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 2 | O,T
2° | maximaal 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 2 | O,T
3° | meer dan 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | A | M2 | B
4° | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | N | | B
2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven. Het persen van papier, karton, textiel, kunststoffen, rubber en metaal in een perscontainer op de plaats van inzameling (containerpark) van die afvalstoffen wordt in deze context niet beschouwd als een behandeling van afvalstoffen.
a) | inerte afvalstoffen, met een opslagcapaciteit van:
1° | maximaal 1000 m3 | 2 | O,T | | | A
2° | meer dan 1000 m3 | 1 | O,T | B | M2 | A
b) | niet-gevaarlijke afvalstoffen uit 2.2.1.c, met een opslagcapaciteit van:
1° | maximaal 100 ton | 2 | O,T | | | A
```

### flemish-vlarebo-2007 p-4904b2337effea02cafe27ec (context by lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
De minister bepaalt welke kennisgevingen, meldingen, verzendingen en procedures in het kader van het Bodemdecreet en dit besluit digitaal kunnen worden gedaan of verlopen conform de regels die hij vaststelt.
```

### flemish-vlarebo-2007 p-db81d485ae02e4900589b970 (cited by lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
Bij de evaluatie van de beste beschikbare technieken die geen overmatige kosten met zich meebrengen, moet rekening worden gehouden met al de volgende elementen :
1° de verschillende lokaal-milieuhygiënische criteria van de beschouwde technieken, zoals :
a) de mate waarin de decretale doelstellingen behaald worden;
b) de totale vuilvrachtvermindering;
c) de rechtstreekse emissie naar andere milieucompartimenten;
d) de tijd die nodig is om de bodem te saneren, rekening houdend met eventueel geldende beleidsdoelstellingen;
2° de verschillende regionaal/globaal-milieuhygiënische criteria van de beschouwde technieken, zoals :
a) het verbruik van grondstoffen en gerecycleerde materialen;
b) de productie van niet-herbruikbaar afval tijdens de sanering;
3° de verschillende technische en maatschappelijke criteria van de beschouwde technieken, zoals :
a) de mogelijke hinder voor de omgeving tijdens de sanering;
b) de eventuele beperkingen op het gebruik van de grond na de bodemsanering;
c) de mate waarin bij de uitvoering onbedoelde schade kan worden vermeden;
d) de noodzakelijke maatregelen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;
4° de kosten van de uitvoering van de bodemsanering en de eventuele bijkomende kosten die gekoppeld zijn aan de restverontreiniging.
```

### flemish-vlarebo-2007 p-a8969f1c5ffec58f557c8391 (context by lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
Bij de beoordeling van het feit of de eigenaar al dan niet op de hoogte was of op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving, vermeld in artikel 12, § 2, 3°, en artikel 23, § 2, 3°, van het Bodemdecreet, wordt in het bijzonder rekening gehouden met de volgende elementen :
1° het tijdstip van de verwerving;
2° vermeldingen of aanwijzingen in de aankoopakte;
3° de hoedanigheid van de eigenaar;
4° de ervaring of beroepskennis van de eigenaar;
5° de aard, de zintuiglijke waarneembaarheid of de algemene bekendheid van de bodemverontreiniging;
6° de aard van de inrichting die aanleiding heeft gegeven tot de bodemverontreiniging;
7° de toestand van en de voorkennis over de verontreinigde grond;
8° beschikbare documenten met betrekking tot de verontreinigde grond;
9° de verwerving van de verontreinigde risicogrond zonder oriënterend bodemonderzoek op grond van artikel 102, § 1, derde lid, van het Bodemdecreet.
```

