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
  "seconds": 13.0,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6

- inputSha256: `910ebc00893c39f899b0cbc4d8b432e01e82342556ac43f9e8d501c42086a45b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-828b6d89193f148c522bcffa (context), flemish-vlarem-ii-1995/p-38e747cdd88a032a0754061f (cited), flemish-vlarem-ii-1995/p-3b4ff4bb309230fb60244dbf (cited), flemish-vlarem-ii-1995/p-ec755265b95d8210434dc9a2 (cited), flemish-vlarem-ii-1995/p-ffe9be45f2f62c8b7147f165 (cited), flemish-vlarem-ii-1995/p-a334472ec31e9aea66d0eefe (cited), flemish-vlarem-ii-1995/p-b85f20988d718c1914a86c9c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6","kind":"obligation","title":"Spills, leaking containers and rainwater in bunds at stores of dangerous liquids (VLAREM II art. 5.17.4.3.10 and 5.17.4.3.11): rooms where dangerous products are handled are built so that spills and leaks are collected, for category 1-2 flammable liquids into a collection system with gutters and pits that has no direct or indirect connection to public sewers, surface water, a ditch or groundwater; the contents of a leaking container are pumped or transferred into another suitable container without delay; spills are immobilised without delay and put into a dedicated drum; absorbent and neutralising material, oversized drums and protective equipment are kept ready; collection systems are emptied regularly and after each incident and the waste is removed appropriately; rainwater in the bund is removed regularly after the operator checks that it contains no stored product, and if it does, the operator prevents pollution of soil, groundwater or surface water","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38e747cdd88a032a0754061f","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.10. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b4ff4bb309230fb60244dbf","versionStart":"2015-06-01","quote":"§1. De constructie van alle ruimten voor de behandeling van gevaarlijke producten is zodanig uitgevoerd dat accidenteel gemorste stoffen of lekvloeistoffen kunnen opgevangen worden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b4ff4bb309230fb60244dbf","versionStart":"2015-06-01","quote":"De vermelde opvanginrichting mag op geen enkele manier, noch onrechtstreeks noch rechtstreeks, in verbinding staan met een openbare riolering, een oppervlaktewater, een verzamelbekken voor oppervlaktewater, een gracht of een grondwaterlaag."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ec755265b95d8210434dc9a2","versionStart":"2015-06-01","quote":"§2. De inhoud van een lekkende houder wordt onverwijld in een andere geschikte houder overgepompt of overgeladen. Gemorste vloeistoffen worden onverwijld geïmmobiliseerd en in een speciaal daartoe bestemd vat gebracht."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ec755265b95d8210434dc9a2","versionStart":"2015-06-01","quote":"In de inrichting zijn de nodige interventiemiddelen, zoals absorptie- en neutralisatiemateriaal, overmaatse vaten, beschermingsmiddelen, en dergelijke, aanwezig"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffe9be45f2f62c8b7147f165","versionStart":"2015-06-01","quote":"§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a334472ec31e9aea66d0eefe","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.11. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a334472ec31e9aea66d0eefe","versionStart":"2015-06-01","quote":"Alle nodige maatregelen worden getroffen om het hemelwater dat zich eventueel in de inkuiping bevindt regelmatig te verwijderen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a334472ec31e9aea66d0eefe","versionStart":"2015-06-01","quote":"Alvorens het hemelwater te verwijderen, verzekert de exploitant zich van de afwezigheid van het opgeslagen product in het water. Ingeval het water opgeslagen producten bevat, treft hij alle maatregelen om verontreiniging van bodem, grond- of oppervlaktewater te voorkomen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b4ff4bb309230fb60244dbf","versionStart":"2015-06-01","quote":"Om brandverspreiding te voorkomen wordt de constructie van alle ruimten voor de behandeling van ontvlambare vloeistoffen van gevarencategorie 1 of 2 zodanig uitgevoerd dat accidenteel gemorste stoffen en lekvloeistoffen in een opvanginrichting terechtkomen en vervolgens via opvanggoten naar één of meerdere opvangputten geleid worden."}],"actor":{"text":"The operator of a store of dangerous liquids under section 5.17.4 (subsection 5.17.4.3, which covers stores in fixed tanks and in portable containers).","evidenceIds":["e1","e7"]},"action":{"text":"Collects spills and leaks, deals with leaking containers and spills without delay, keeps spill-response materials ready, empties collection systems and removes rainwater from the bund after checking it for product.","evidenceIds":["e2","e4","e5","e6","e8","e9"]},"conditions":[{"text":"The collection system has no direct or indirect connection to a public sewer, surface water, a surface-water basin, a ditch or an aquifer.","evidenceIds":["e3"]},{"text":"Before removing rainwater from the bund the operator checks that it contains no stored product; if it does, the operator prevents pollution of soil, groundwater or surface water.","evidenceIds":["e9"]},{"text":"For flammable liquids of hazard category 1 or 2, rooms are built so that spills and leaks run into a collection system and then through collection gutters to one or more collection pits.","evidenceIds":["e10"]}],"timing":[{"text":"Leaking containers and spills are dealt with without delay; collection systems are emptied regularly and at least after each incident; rainwater is removed regularly.","evidenceIds":["e4","e6","e8"]},{"text":"Article versions recorded as in force from 1 June 2015.","evidenceIds":["e1","e7"]}],"limitations":["Research package rq-2f4089cb9566889f0dbfceefef2bf2b3 (flemish-vlarem-ii-1995). Assigned passages p-38e747cdd88a032a0754061f, p-a334472ec31e9aea66d0eefe; context passages p-3b4ff4bb309230fb60244dbf, p-ec755265b95d8210434dc9a2, p-ffe9be45f2f62c8b7147f165.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.17.4.3.10 and 5.17.4.3.11 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Parallel rule for rubric 6.4 liquid fuels: P1-077 proposition on art. 5.6.1.3.9-5.6.1.3.10 (lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd); not a duplicate, as the scope differs.","Art. 5.17.4.3.10 §§ 1-3 are context passages (p-3b4ff4bb309230fb60244dbf, p-ec755265b95d8210434dc9a2, p-ffe9be45f2f62c8b7147f165); only the heading of art. 5.17.4.3.10 is assigned. The rule for category 1-2 flammable liquids (collection pits via gutters) is in § 1 second subparagraph and is summarised in the title.","How the waste stream is 'removed appropriately' is governed by waste law (VLAREMA), not read here.","For Flie: spill-response materials and the rainwater check fit an office-defined checklist for a depot store, and a spill could be logged as an incident with photos; Flie does not report to authorities and does not claim compliance.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-8f85051e-b249-49f1-9076-95981c65d304

- inputSha256: `05c63fa36a958d91ac3b144312e44490df8bf44310ed56f79c36c70abab1a51c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-81827862c9182e212fe3c5c9 (context), flemish-vlarem-ii-1995/p-1cd6af8dc25f36d5b355607b (cited), flemish-vlarem-ii-1995/p-dac1acae218525d6006261cf (cited), flemish-vlarem-ii-1995/p-368492b1da41bc471281ff82 (cited), flemish-vlarem-ii-1995/p-efd7df57296b779da289922d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f85051e-b249-49f1-9076-95981c65d304","kind":"obligation","title":"Flemish VLAREM II art. 5.2.4.1.3 (acceptance of waste at landfills, basic characterisation): every type of waste needs a basic characterisation, the first step of the acceptance procedure, with its source and origin, the producing process, treatment applied or why none is needed, composition and leaching behaviour, appearance, the European waste list code, hazardous properties for mirror entries, proof it is not excluded, the landfill category, extra precautions and whether recycling or recovery is possible; the producer of the waste or the person responsible for its management is responsible for the correctness of the characterisation information and the landfill operator keeps it for 10 years; waste not produced regularly in the same process needs a characterisation of each batch; tests are not needed for listed waste, when all information is known and justified to OVAM's satisfaction, or when testing is impracticable and this is justified and documented","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"Basiskarakterisering is de eerste stap in de aanvaardingsprocedure en houdt een volledige karakterisering van de afvalstoffen in door het verzamelen van alle benodigde informatie voor het veilig verwijderen van de afvalstoffen op lange termijn. Voor elk type afvalstof is basiskarakterisering vereist."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"De producent van de afvalstoffen, of de persoon die verantwoordelijk is voor het beheer ervan, is er tevens verantwoordelijk voor dat de informatie aangaande de karakterisering correct is."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"De exploitant bewaart de vereiste informatie gedurende een periode van 10 jaar."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"a) bron en oorsprong van de afvalstoffen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"f) code volgens de Europese lijst van afvalstoffen"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dac1acae218525d6006261cf","versionStart":"2014-10-04","quote":"i) de stortplaatscategorie waarin de afvalstoffen kunnen worden aanvaard;\nj) zo nodig, aanvullende voorzorgsmaatregelen op de stortplaats;\nk) nagaan of recycling of nuttige toepassing van de afvalstoffen mogelijk is."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-368492b1da41bc471281ff82","versionStart":"2014-10-04","quote":"Voor elke partij van dergelijk afval is karakterisering vereist."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-368492b1da41bc471281ff82","versionStart":"2014-10-04","quote":"4° In de volgende gevallen zijn tests voor de basiskarakterisering niet nodig :"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-368492b1da41bc471281ff82","versionStart":"2014-10-04","quote":"a) de afvalstoffen staan op een lijst van stoffen waarvoor geen tests vereist zijn, zoals bepaald in punt B;\nb) alle benodigde informatie voor de basiskarakterisering is bekend en naar behoren gemotiveerd ten genoegen van de OVAM;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-368492b1da41bc471281ff82","versionStart":"2014-10-04","quote":"c) bepaalde typen afval waarvoor het testen niet uitvoerbaar is of passende testprocedures en aanvaardingscriteria ontbreken. Dit dient te worden gemotiveerd en gedocumenteerd"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cd6af8dc25f36d5b355607b","versionStart":"2014-10-04","quote":"ART. 5.2.4.1.3. (vanaf 2014-10-04)"}],"actor":{"text":"The producer of waste, or the person responsible for its management, delivering waste to a landfill; and the landfill operator.","evidenceIds":["e2","e3","e11"]},"action":{"text":"Provides a correct basic characterisation for each type of waste before landfilling; the operator keeps the information.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Waste not produced regularly in the same process and not part of a characterised stream needs a characterisation of each batch.","evidenceIds":["e7"]},{"text":"The essential requirements of the characterisation include, among others, the source and origin of the waste, its European waste list code, the landfill category in which it can be accepted, any extra precautions at the landfill and whether recycling or recovery is possible.","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"Characterisation tests are not needed for waste on the list of point B, when all information is known and justified to OVAM's satisfaction, or when testing is impracticable and this is justified and documented.","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Basic characterisation is the first step of the acceptance procedure; the operator keeps the information for 10 years.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"Retention by the landfill operator: 10 years.","evidenceIds":["e3"]}],"limitations":["Research package rq-bc72a9e987d4fe9d535e777261c6080a (flemish-vlarem-ii-1995). Assigned passages p-1cd6af8dc25f36d5b355607b, p-dac1acae218525d6006261cf, p-368492b1da41bc471281ff82.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.2.4.1.3 (version from 4 October 2014) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Subsection 5.2.4.1 governs acceptance of waste at landfills; control tests (art. 5.2.4.1.4, at least yearly, results kept 10 years) and on-site verification are duties of the landfill operator and are not claimed. Point B (acceptance criteria and the list of waste needing no tests) was not read. The references to Directive 91/689/EEC and to VLAREMA annex 2.1 may be outdated.","For Flie: construction and demolition waste that goes to a landfill (for example asbestos-containing waste) needs characterisation information from its producer, which is often the contractor. Flie could keep the characterisation document and waste code per site with the disposal receipts; it must not classify waste or claim acceptance.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-910f502f-5d67-4930-a03c-85dcdc6a481b

- inputSha256: `75f2552dae987a4f77f6289d5a1f2bff1c903bd249df87ca30fe039f8b2f90f5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c5f4b7eabea63239b772b123 (context), flemish-vlarem-ii-1995/p-2b6f00368beb26670be05275 (cited), flemish-vlarem-ii-1995/p-de8440efc0ed7a8a85333b39 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (cited), flemish-vlarem-ii-1995/p-898beabcb97888fa6bf65810 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (context), flemish-water-catchment-activities-decree-1985/p-cffc124eaa6637b16eef6c5a (cited), flemish-water-catchment-activities-decree-1985/p-91403191b54437be8b997a28 (cited), flemish-water-catchment-activities-decree-1985/p-d55bf7c4a66ae024c0ecbe42 (context), flemish-water-catchment-activities-decree-1985/p-d00e896e3ab464ce1ecc982d (cited), flemish-water-catchment-activities-decree-1985/p-a9209bfe4a3b843a56a674a7 (context), flemish-water-catchment-activities-decree-1985/p-5c83d20e92824fc138baf3ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-910f502f-5d67-4930-a03c-85dcdc6a481b","kind":"obligation","title":"Flemish VLAREM II art. 6.5.2.1 (private heating-oil tanks under 5,000 kg, above-ground): without prejudice to the rules for water-catchment and protection zones, fuel may be stored above ground only in tanks of metal, reinforced thermosetting plastic or stainless steel, in prefabricated concrete cylinders containing a metal tank, in other plastic tanks that passed a pressure test of at least one hour at 30 kPa over- or underpressure after placement and before use, or in storage systems offering the same guarantees against soil and groundwater pollution as accepted by an environmental expert recognised for tanks, whose signed certificate is kept for the supervisor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b6f00368beb26670be05275","versionStart":"2013-09-20","quote":"Onverminderd de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in bovengronds geplaatste houders toegelaten in :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b6f00368beb26670be05275","versionStart":"2013-09-20","quote":"1° houders uit metaal;\n2° houders uit gewapend thermohardende kunststoffen;\n3° houders uit roestvrij staal;\n4° prefabconstructies bestaande uit een prefab betonnen cilindrische houder waarin een metalen houder is geplaatst;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b6f00368beb26670be05275","versionStart":"2013-09-20","quote":"5° houders uit kunststoffen andere dan gewapende thermohardende kunststoffen, op voorwaarde dat zij na de plaatsing en voor het in gebruik nemen ervan een drukproef hebben doorstaan gedurende ten minste één uur bij een overdruk of een onderdruk van 30 kPa."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b6f00368beb26670be05275","versionStart":"2013-09-20","quote":"6° opslagsystemen die naar voorkoming van bodem- en/of grondwaterverontreiniging toe dezelfde waarborgen bieden als voormelde houders; deze opslagsystemen moeten worden aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e11","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-cffc124eaa6637b16eef6c5a","versionId":"1035713","quote":"2° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:"},{"id":"e12","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-cffc124eaa6637b16eef6c5a","versionId":"1035713","quote":"- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;"},{"id":"e13","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-d00e896e3ab464ce1ecc982d","versionId":"1213119","versionStart":"2015-01-01","quote":"7. Minerale oliën en koolwaterstoffen."},{"id":"e14","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-91403191b54437be8b997a28","versionId":"1035714","quote":"3° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:"}],"actor":{"text":"The owner or user of a private heating-oil storage installation under 5,000 kg serving a building mainly used as a dwelling, and the installer placing the tank.","evidenceIds":["e5","e6"]},"action":{"text":"Stores heating fuel above ground only in one of the permitted tank types.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Chapter 6.5 covers private storage installations whose heating-oil tank holds less than 5,000 kg and that heat a building mainly used as a dwelling.","evidenceIds":["e5","e6"]},{"text":"Other plastic tanks need a pressure test after placement and before use; alternative systems need acceptance and a signed certificate by a recognised environmental expert, kept for the supervisor.","evidenceIds":["e3","e4"]},{"text":"The installations are built, transported, placed and connected under annex 5.17.2 (version from 1 January 2025), which requires for private heating-oil tanks under 5,000 kg that all openings and connections sit above the maximum fuel level, except above-ground tanks serving heaters without suction, such as stoves.","evidenceIds":["e7","e8"]},{"text":"Classification list (annex 1, version from 3 November 2026): joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling is excepted from rubric 6.4 class 3, and rubric 17.3.2.1.1 starts its class 3 for such storage at 5 tonnes.","evidenceIds":["e9","e10"]},{"text":"The water-catchment rule this article reserves: in protection zones type II (and in the same words type III), storing list I or II substances on or in the soil is banned; mineral oils and hydrocarbons are on list I; storage of hydrocarbons is excepted where the tank meets VLAREM II title II (activities decree of 27 March 1985, art. 3, 2°, and art. 4, 3°).","evidenceIds":["e11","e12","e13","e14"]}],"timing":[{"text":"The pressure test for other plastic tanks is done after placement and before first use.","evidenceIds":["e3"]}],"quantities":[{"text":"Pressure test of at least one hour at 30 kPa over- or underpressure.","evidenceIds":["e3"]}],"limitations":["Research package rq-a56d1e1a1d9539d84ec20ed2585c767e (flemish-vlarem-ii-1995). Assigned passage p-2b6f00368beb26670be05275 (the passage also carries the start of annex 5.51.5, not relevant); context passage p-0f774482b41e248fe316019b (art. 6.5.1.1, version from 1 January 2025).","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 6.5.1.1 (version from 1 January 2025) and art. 6.5.2.1 (version from 20 September 2013) as the current versions, with no later or announced future version. Annex 5.17.2 is cited in its version from 1 January 2025, also current on that date. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Art. 6.5.2.2 (version from 1 January 2025, context passage p-4c038979db98f02370a19dbc) requires above-ground tanks to stand in or above a bund unless double-walled or prefabricated with permanent leak detection; art. 6.5.1.3 (overfill system, vent, level gauge) and section 6.5.4 (checks on construction and placement) were not claimed. Codex shows art. 6.5.2.1 unchanged since 20 September 2013 (see the force check above).","Phase-2 follow-up: the two 1985 water-catchment decrees are now archived (flemish-water-catchment-activities-decree-1985, arts. 3-4 with no start date in Codex; flemish-water-catchment-delineation-decree-1985). Codex shows no future version on 9 December 2026. Whether a dwelling lies in a protection zone depends on separate delineation decisions and maps that are not archived. The broader zone bans are proposed in lk-95a32afc-74fa-4947-bb5d-29ad08132e4c.","For Flie: heating installers (field service) place such tanks. The work order could carry the tank type, the pressure-test report or the expert's certificate as documents for handover to the client; Flie must not decide whether a tank is permitted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-93589747-222b-4e1c-96c3-a6e0718c930f

- inputSha256: `a45151d19d35cb767fa34e6ec7e4e7a925dbe4b88ccdcb309a0b0fe364379664`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-38712ff1d1888cf6e9c0c7f4 (context), flemish-vlarem-ii-1995/p-5727c4816cc103089e9f2a2c (cited), flemish-vlarem-ii-1995/p-c1820457c7641312c85cab86 (cited), flemish-vlarem-ii-1995/p-085f82ec373050ef6fec98f5 (cited), flemish-vlarem-ii-1995/p-06ff185623b00c193c398d18 (context), flemish-vlarem-ii-1995/p-f8087dcd65b95b70472648a5 (cited), flemish-vlarem-ii-1995/p-1bbe4a3d0b85997d8d9927e2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-93589747-222b-4e1c-96c3-a6e0718c930f","kind":"deadline","title":"VLAREM II art. 5.6.1.3.14 §§ 1, 2 and 4 (above-ground storage of flammable liquids, version from 1 January 2025): installations undergo a limited inspection at least every three years and never more than 40 months apart, and a general inspection with internal cleaning at least every twenty years (for tanks built from 1 January 2025 every twenty years or 75% of the calculated or expected service life, whichever is shorter); tanks up to 20,000 l with flash point up to 100 °C, up to 50,000 l above 100 °C and class 2 stores of liquids solid at ambient temperature need only the limited inspection; equivalent inspections without cleaning need a shorter, risk-based interval; outside water-catchment areas and protection zones a recognised control method may justify other intervals","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5727c4816cc103089e9f2a2c","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.14. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1820457c7641312c85cab86","versionStart":"2025-01-01","quote":"§1. Ten minste om de drie jaar, zonder dat de periode tussen twee opeenvolgende onderzoeken 40 maanden mag overschrijden, worden de installaties aan een beperkt onderzoek onderworpen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1820457c7641312c85cab86","versionStart":"2025-01-01","quote":"2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling en het lekdetectiesysteem;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1820457c7641312c85cab86","versionStart":"2025-01-01","quote":"g) het onderzoek van de inkuiping voor wat betreft inhoud, dichtheid, verontreiniging, peilputten;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-085f82ec373050ef6fec98f5","versionStart":"2025-01-01","quote":"§2. Ten minste om de twintig jaar worden de installaties aan een algemeen onderzoek onderworpen. Voorafgaand aan dit onderzoek wordt de houder inwendig gereinigd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-085f82ec373050ef6fec98f5","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid geldt voor houders die vanaf 1 januari 2025 zijn gebouwd, dat de installatie wordt onderworpen aan een algemeen onderzoek ten minste om de twintig jaar of ten minste om de periode die 75% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, afhankelijk van welke periode de kortste is."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-085f82ec373050ef6fec98f5","versionStart":"2025-01-01","quote":"Voor houders, bestemd voor de opslag van brandbare vloeistoffen met een vlampunt tot 100 °C, met een individueel inhoudsvermogen tot en met 20.000 liter en voor houders, bestemd voor de opslag van brandbare vloeistoffen met een vlampunt van meer dan 100 °C, met een individueel inhoudsvermogen tot en met 50.000 liter alsook voor in klasse 2 ingedeelde opslag van brandbare vloeistoffen die bij omgevingstemperatuur vast zijn, wordt enkel het beperkt onderzoek, vermeld in paragraaf 1, uitgevoerd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-085f82ec373050ef6fec98f5","versionStart":"2025-01-01","quote":"Evenwaardige onderzoeken kunnen worden uitgevoerd zonder de houder inwendig te reinigen. De periodieke herhaling dient in dit geval korter te zijn dan 20 jaar en deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8087dcd65b95b70472648a5","versionStart":"2025-01-01","quote":"§4. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteit en de levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."}],"actor":{"text":"Operator of a classified above-ground store of flammable liquids.","evidenceIds":["e2"]},"action":{"text":"Has the installations undergo a limited inspection and, where required, a general inspection preceded by internal cleaning of the tank.","evidenceIds":["e2","e5"]},"conditions":[{"text":"The limited inspection covers among other things the overfill and leak-detection systems and the bund (content, tightness, contamination, observation wells).","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Only the limited inspection is needed for tanks with flash point up to 100 °C and individual capacity up to 20,000 l, tanks with flash point above 100 °C up to 50,000 l, and class 2 stores of flammable liquids that are solid at ambient temperature.","evidenceIds":["e7"]},{"text":"Equivalent inspections without internal cleaning are allowed at a shorter interval than 20 years fixed by a risk analysis of an environmental expert for gas or dangerous-substance tanks.","evidenceIds":["e8"]},{"text":"Outside water-catchment areas and protection zones the periods may be deviated from with a control method recognised by the environmental-permit division that estimates the tank's quality and service life.","evidenceIds":["e9"]}],"timing":[{"text":"Limited inspection at least every three years, never more than 40 months between two inspections.","evidenceIds":["e2"]},{"text":"General inspection at least every twenty years; for tanks built from 1 January 2025 every twenty years or 75% of the calculated or expected service life under annex 5.17.2, whichever is shorter.","evidenceIds":["e5","e6"]},{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"20,000 l (flash point up to 100 °C) and 50,000 l (flash point above 100 °C) thresholds for the limited-inspection-only regime.","evidenceIds":["e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.6.1.3.14 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 applies to classified storage of flammable liquids (rubric 6.4 of the classification list, which is annex 1 to VLAREM II and is in this source in the version from 3 November 2026, and in flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03; its thresholds are not restated here); subsection 5.6.1.2 covers underground tanks and 5.6.1.3 above-ground tanks. Whether a company's depot tank falls under rubric 6.4 or, as a dangerous liquid, under rubric 17 and section 5.17.4 (depending on its CLP/GHS02 labelling, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4), and in which class, was not verified; the environmental permit may set other or additional conditions.","Art. 5.6.1.3.14 § 3 (inspections by an environmental expert, a competent expert or, for heating storage, a recognised fuel-oil technician; p-06ff185623b00c193c398d18) was read as context. The certificate and green/orange/red label follow arts. 5.6.1.3.15-5.6.1.3.16 (lk-6fdadc6a-677f-4814-8051-e6d010cd6126); the parallel rule for dangerous liquids is lk-9ade937a-2bd6-4335-a24d-b09763fd62d7.","Typical depot diesel tanks of a few thousand litres fall in the limited-inspection-only regime if they are classified under rubric 6.4; that classification was not verified.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-93946c7d-d159-46d1-a9a9-631850f6efca

- inputSha256: `892301bd70d971c1988f00bce4318bea5cdf255a783c10908ea52644c520cfd6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-201430e6108c892b7088d560 (context), flemish-vlarem-ii-1995/p-d6eb4f121fc17f4de327100e (cited), flemish-vlarem-ii-1995/p-49485fc9ef475d381f7fc595 (context), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (context), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (cited), flemish-vlarem-ii-1995/p-8502942c46fd4781339d9502 (cited), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-8ec21e11a4ba8fa5d05b60e3 (context), flemish-vlarem-ii-1995/p-725efafd3b85f63f3e659451 (cited), flemish-vlarem-ii-1995/p-734d9dc076b33c99e85c211a (context), flemish-vlarem-ii-1995/p-da3757e6f797170f40884a2f (context), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (cited), flemish-vlarem-ii-1995/p-3b54b1d97a35ba5f336799e0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-93946c7d-d159-46d1-a9a9-631850f6efca","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.4 §§ 3-4 and 5.17.4.2.4 § 3 (underground metal tanks buried directly, versions from 1 January 2025): before a metal tank of 10,000 l or more (dangerous liquids: 5,000 l or more, group 2 from 10,000 l) and its pipes is placed in a water-catchment area or protection zone type I or II or near electrical conductors with significant stray currents, an environmental expert in soil corrosion determines and categorises the corrosivity of the soil and backfill (not in extreme drought or frost), unless done in the last five years or cathodic protection is fitted anyway; 'corrosive' results require cathodic protection to at least -850 mV (anaerobic soil -950 mV) against Cu/CuSO4","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6eb4f121fc17f4de327100e","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 10.000 l, en de leidingen die erbij horen:\n1° binnen een waterwingebied of een beschermingszone type I of II, of\n2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als \"weinig corrosief\", \"matig corrosief\", \"corrosief\" of \"sterk corrosief\".\nDe bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8502942c46fd4781339d9502","versionStart":"2025-01-01","quote":"§4. Kathodische bescherming:\n1° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"corrosief\" of \"sterk corrosief\" is, wordt kathodische bescherming aangebracht;\n2° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"matig corrosief\" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval dient een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd te worden; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;\n3° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"weinig corrosief\" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8502942c46fd4781339d9502","versionStart":"2025-01-01","quote":"De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-725efafd3b85f63f3e659451","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.4. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-423e269bbe29bc276653c710","versionStart":"2025-01-01","quote":"§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:\n1° binnen een waterwingebied of een beschermingszone type I of II, of\n2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-423e269bbe29bc276653c710","versionStart":"2025-01-01","quote":"Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie."}],"actor":{"text":"Operator placing a metal tank for flammable or dangerous liquids directly in the ground, with an environmental expert in the discipline of soil corrosion.","evidenceIds":["e2","e9"]},"action":{"text":"Has the corrosivity of the soil and backfill at the deepest point of the tank location determined and categorised as low, moderate, corrosive or highly corrosive before placement, and applies cathodic protection according to the result.","evidenceIds":["e2","e3","e6","e9"]},"conditions":[{"text":"Flammable liquids: metal tank with an individual water capacity of 10,000 l or more, with its pipes; dangerous liquids: from 5,000 l, or from 10,000 l for group 2.","evidenceIds":["e2","e9"]},{"text":"The tank is placed inside a water-catchment area or protection zone type I or II, or near electrical conductors where significant stray currents may be present.","evidenceIds":["e2","e9"]},{"text":"Result 'corrosive' or 'highly corrosive': cathodic protection is fitted; 'moderately corrosive': cathodic protection may initially be omitted if corrosion is monitored by permanent or periodic potential measurement, and is fitted when a reading is more positive than -500 mV; 'low corrosive' with adequate coating: no cathodic protection needed.","evidenceIds":["e6"]},{"text":"The determination is not made in extreme drought or frost.","evidenceIds":["e3"]}],"exceptions":[{"text":"The study may be skipped if the corrosivity of the soil and backfill was determined in the last five years, or if cathodic protection is fitted without prior study; fitting it is then supervised by a soil-corrosion expert.","evidenceIds":["e4","e5","e10"]}],"timing":[{"text":"Before placement of the tank; article versions from 1 January 2025.","evidenceIds":["e1","e8","e2","e9"]}],"quantities":[{"text":"Cathodic protection brings the whole tank surface, including metal pipes if needed, to -850 mV or more negative against a Cu/CuSO4 reference electrode, at least -950 mV in anaerobic soil.","evidenceIds":["e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.4 and 5.17.4.2.4 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","For dangerous liquids, art. 5.17.4.2.4 § 4 (the same cathodic-protection rules, p-3b54b1d97a35ba5f336799e0) is outside this batch and was read as context only; the methods of annex 5.17.5 were not read.","For an excavation contractor the study is ordered by the operator; Flie could at most record that a study or cathodic-protection report exists, never assess corrosivity.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-95220654-65ed-435f-b1b4-10bc24898c5b

- inputSha256: `9a5b7ea5c6928fc71bb4d715dd5280ce7821dedf93a9468386034cb0fbe45741`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (cited), flemish-vlarem-ii-1995/p-573066ce750d2ea496e6145b (cited), flemish-vlarem-ii-1995/p-8a613ed7a2e04360c2a3b4c6 (cited), flemish-vlarem-ii-1995/p-7c85f0e9aabdb92f84780e21 (context), flemish-vlarem-ii-1995/p-03cd36195be82a15be08adba (context), flemish-vlarem-ii-1995/p-b9ff6bea8141a2cec9e1897e (cited), flemish-vlarem-ii-1995/p-25899327a8da70b915a15994 (cited), flemish-vlarem-ii-1995/p-0ac84703a9f7f2fadcf00d22 (context), flemish-vlarem-ii-1995/p-e8b54299f3a1384df8e298e0 (cited), flemish-vlarem-ii-1995/p-3a4f36a89da3dc27650bd2b3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-95220654-65ed-435f-b1b4-10bc24898c5b","kind":"obligation","title":"Storage of dangerous gases, designated store and incompatible gases (VLAREM II art. 5.17.3.1.1 §§ 2-4, for stores of rubric 17.1.2; same rule in art. 5.16.1.1 § 3 for gas-handling installations of rubric 16): gases may not be stored outside the store intended for them; precautions are taken so that gases do not come into contact with each other or with other substances where dangerous reactions, harmful gases or explosions or fires could result; only fixed tanks at the place named in the notification or permit application, and portable containers in non-household filling installations of rubric 16.4, may be filled with liquefied gases of groups 1-3 from a portable container or tanker; gases are grouped by pictogram (group 1 GHS02, group 2 GHS06, group 3 GHS03, group 4 other)","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-24498dd82d79576fcd226467","versionStart":"2015-06-01","quote":"§2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen, gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3, vermeld in paragraaf 4:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-24498dd82d79576fcd226467","versionStart":"2015-06-01","quote":"1° de vaste reservoirs op de plaats, aangeduid in de melding of vergunningsaanvraag;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-24498dd82d79576fcd226467","versionStart":"2015-06-01","quote":"2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-573066ce750d2ea496e6145b","versionStart":"2015-06-01","quote":"1° de gassen mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-573066ce750d2ea496e6145b","versionStart":"2015-06-01","quote":"2° de nodige voorzorgsmaatregelen worden getroffen om te vermijden dat gassen met elkaar of met andere stoffen in contact komen waarbij ofwel:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-573066ce750d2ea496e6145b","versionStart":"2015-06-01","quote":"c) gassen samen ontploffingen of branden kunnen veroorzaken."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a613ed7a2e04360c2a3b4c6","versionStart":"2015-06-01","quote":"1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a613ed7a2e04360c2a3b4c6","versionStart":"2015-06-01","quote":"4° Groep 4: de andere gassen, die niet vermeld zijn in groep 1 tot en met groep 3."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9ff6bea8141a2cec9e1897e","versionStart":"2015-06-01","quote":"ART. 5.16.1.1. (vanaf 2015-06-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b54299f3a1384df8e298e0","versionStart":"2015-06-01","quote":"1° de gassen mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-573066ce750d2ea496e6145b","versionStart":"2015-06-01","quote":"a) gevaarlijke chemische reacties kunnen plaatsvinden;\nb) gassen met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-25899327a8da70b915a15994","versionStart":"2015-06-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst."}],"actor":{"text":"The operator of a store of dangerous gases classified under rubric 17.1.2 (and, under art. 5.16.1.1, the operator of a gas-handling installation of rubric 16).","evidenceIds":["e2","e11","e14"]},"action":{"text":"Stores gases only in the store intended for them and takes precautions against contact between gases or with other substances that could cause dangerous chemical reactions, harmful or dangerous gases and vapours, explosions or fires.","evidenceIds":["e6","e7","e8","e12","e13"]},"conditions":[{"text":"Only fixed tanks at the place named in the notification or permit application, and portable containers in non-household filling installations of rubric 16.4, may be filled with liquefied gases of groups 1, 2 or 3 from a portable container or a tanker.","evidenceIds":["e3","e4","e5"]},{"text":"Gases are ranked in four groups with priority GHS02 over GHS06 over GHS03 over other pictograms: group 1 GHS02, group 2 GHS06, group 3 GHS03, group 4 other gases.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Article versions recorded as in force from 1 June 2015.","evidenceIds":["e1","e11"]}],"limitations":["Research packages rq-79be8929fe8c0dcc36e3318e1e4949e9, rq-524b49bd205ec486db0d371458ea444f (flemish-vlarem-ii-1995). Assigned passages p-45e2fe72ece4511d2dad4896, p-573066ce750d2ea496e6145b, p-b9ff6bea8141a2cec9e1897e, p-e8b54299f3a1384df8e298e0; context passages p-24498dd82d79576fcd226467, p-8a613ed7a2e04360c2a3b4c6, p-b460ef8515fb95841eac9c23.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.16.1.1 and 5.17.3.1.1 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Art. 5.16.1.1 § 2 (filling restriction for rubric 16) was read but not cited; it repeats art. 5.17.3.1.1 § 2. The thresholds of rubric 17.1.2 are now cited from the annex 1 part for rubrics 16 to 18 in lk-8dbdc1a0-bb51-4252-8787-9b54b655f040 (portable containers: class 3 from 300 l to 1,000 l water capacity) and lk-2a2ca13d-80ad-407d-9928-14c72c57f101 (fixed tanks: class 3 up to 3,000 l). The gas groups of art. 5.17.3.1.1 § 4 are not touched by the later versions of art. 1.1.2 (phase-1 comparison).","The filling restriction means, in plain terms, that a gas cylinder or small tank may not be refilled on site from another container; this reading is an interpretation and should be checked against the original.","For Flie: a company's depot or site storage is the operator's installation; Flie can at most record, per depot, the classification (rubric 17.1.2 class 3, 2 or 1 as the office types it), the permit or notification reference and the expert certificates with their next due date, and show these conditions as advice. Flie must not decide that a store complies.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c

- inputSha256: `891c6d6b0988ce23cbd4ddfb82c90a7e871c8aa27383bb020345f72d54b52778`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f9a8256f1287253ae89bd351 (context), flemish-vlarem-ii-1995/p-31a9b1f7cc90ed2b6bcf7077 (cited), flemish-vlarem-ii-1995/p-290828fc9f7061f4ff54a415 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c","kind":"threshold","title":"Environmental quality standards for dust deposition (VLAREM II annex 2.5.2, wording from 1 January 2024): deposited non-hazardous dust has a guide value of 350 and a limit value of 650 mg/m2/day as a monthly average; lead 175 and 2,100 µg/m2/day and cadmium 18 µg/m2/day as annual averages; measured with the NILU jar method of NBN T94-101:1976 (dust) or EN 15841:2009 (lead and cadmium), or an equivalent method","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"Bijlage 2.5.2 Milieukwaliteitsnormen voor stofneerslag\nparameter | eenheid | richtwaarde | grenswaarde\nneergeslagen niet-gevaarlijk stof | mg/m2/dag | 350 | 650\nals maandgemiddelde\nlood | μg Pb/m2/dag | 175 | 2100\nals jaargemiddelde\ncadmium | μg Cd/m2/dag | 18 | -\nals jaargemiddelde\nthallium | μg Tl/m2/dag | 10 | -"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"Als staalname en analysemethode voor de bepaling van de neergeslagen niet gevaarlijke stof geldt de methode beschreven in de norm NBN T94-101:1976 (Nilu- kruik)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"Elke andere meetmethode volgens een code van goede praktijk die evenwaardig is, is evenwel toegelaten. De vermelde richt- en grenswaarden worden in voorkomend geval omgerekend voor de toepassing van de aangewende meet- en analysemethode."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"Als staalname en analysemethode voor de bepaling van lood en cadmium geldt de methode beschreven in de norm EN15841:2009."}],"actor":{"text":"The text sets environmental quality standards; it names no addressee (the standards are used by authorities and in permit conditions).","evidenceIds":["e1"]},"action":{"text":"Assess deposited dust against the guide and limit values, using NBN T94-101:1976 (NILU jar) for non-hazardous dust and EN 15841:2009 for lead and cadmium, or another equivalent method under a code of good practice with converted values.","evidenceIds":["e1","e2","e3","e4"]},"quantities":[{"text":"Deposited non-hazardous dust: guide value 350, limit value 650 mg/m2/day (monthly average). Lead: guide 175, limit 2,100 µg Pb/m2/day (annual average). Cadmium: guide 18 µg Cd/m2/day (annual average). Thallium: guide 10 µg Tl/m2/day (annual average).","evidenceIds":["e1"]}],"limitations":["These are ambient quality standards, not emission limits for a construction site; whether and how they are applied to dust from building, demolition or crushing activities (for example through permit conditions or measuring networks under annex 2.5.2.a) was not verified.","The table is flattened in the extracted text (the averaging period line follows each row and the thallium averaging line falls outside the quote). Read the official annex before using any value.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-9687da64-ae9e-4823-94de-00db19164500

- inputSha256: `433b3c2f0cf24e208697b43b0e27f205a303ea6c833a168215d731f3578bd16e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-39f6e29b94064e38ba433c82 (context), flemish-vlarem-ii-1995/p-f2d1d8c775ca62b624c7325b (cited), flemish-vlarem-ii-1995/p-8706b666de4ce7238ac660b9 (context), flemish-vlarem-ii-1995/p-f50a3374425bce14aea75a4d (context), flemish-vlarem-ii-1995/p-21a789b4f2f0ea78fa7f8745 (cited), flemish-vlarem-ii-1995/p-6a3bd49f96fdb3952fc362ab (cited), flemish-vlarem-ii-1995/p-2b117a3c631a218be58e4879 (cited), flemish-vlarem-ii-1995/p-ca42a605987291f637c72337 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9687da64-ae9e-4823-94de-00db19164500","kind":"obligation","title":"VLAREM II arts. 5.16.4.4.4 § 10 and 5.16.4.4.7 §§ 3-5 (non-publicly accessible LPG refuelling stations, such as a company's own fuelling point): the supply line needs a normally closed controlled valve but no control cabin; the operator must be a competent person and the operator or appointee is present during operating hours and fills or supervises, except that supervision is not required when employees have had suitable training; vehicles cannot be refuelled in their absence; only the operator or appointee puts the dispenser into service, it can be stopped at any moment by closing the controlled valve, and petrol or diesel pumps within three metres can be stopped from a safe distance","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f2d1d8c775ca62b624c7325b","versionStart":"2019-10-01","quote":"1° een gestuurde afsluiter is stroomopwaarts van de handkraan van de aanvoerleiding van de zuil geplaatst. Die gestuurde afsluiter is van het normaal gesloten type. De afsluiter kan in alle omstandigheden gesloten worden of in gesloten toestand gehouden worden vanuit de controlecabine. Niet-publiek toegankelijke bevoorradingsstations voldoen ook aan die voorwaarden, maar de aanwezigheid van een controlecabine is dan niet verplicht;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a789b4f2f0ea78fa7f8745","versionStart":"2019-10-01","quote":"De exploitant van het bevoorradingsstation moet een bevoegd persoon zijn, volledig op de hoogte van de exploitatie van het bevoorradingsstation en van de maatregelen die te nemen zijn, in geval er zich een incident voordoet. De exploitant moet zich ervan verzekeren dat zijn aangestelde eveneens aan deze eisen beantwoordt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a789b4f2f0ea78fa7f8745","versionStart":"2019-10-01","quote":"Bij een niet publiek toegankelijk bevoorradingsstation moet de exploitant of zijn aangestelde tijdens de bedrijfsuren van het bevoorradingsstation aanwezig zijn in de ingedeelde inrichting of activiteit en zelf de vuloperaties verrichten of toezicht hierop houden, maar de aanwezigheid van een controlecabine is niet verplicht. Toezicht tijdens de vuloperaties is niet vereist als werknemers een gepaste opleiding hebben genoten."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6a3bd49f96fdb3952fc362ab","versionStart":"2019-10-01","quote":"De nodige maatregelen worden getroffen opdat de motorvoertuigen niet kunnen bevoorraad worden bij afwezigheid van de exploitant van het bevoorradingsstation of zijn aangestelde."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b117a3c631a218be58e4879","versionStart":"2019-10-01","quote":"Bij niet publiek toegankelijke bevoorradingsstations mag de verdeelzuil alleen in dienst gesteld worden door de exploitant of zijn aangestelde."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b117a3c631a218be58e4879","versionStart":"2019-10-01","quote":"Bij niet publiek toegankelijke bevoorradingsstations moet de verdeelzuil op elk ogenblik onderbroken kunnen worden door de gestuurde afsluiter te sluiten, vermeld in artikel 5.16.4.4.4, § 10, 1°."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b117a3c631a218be58e4879","versionStart":"2019-10-01","quote":"Voor niet publiek toegankelijke bevoorradingsstations moet de werking van benzine- of dieselpompen die zich op minder dan drie meter van de lpg-verdeelzuil bevinden, vanop een veilige afstand onderbroken kunnen worden."}],"actor":{"text":"Operator of a non-publicly accessible LPG refuelling station, and the operator's appointee.","evidenceIds":["e1","e3"]},"action":{"text":"Install a normally closed controlled valve upstream of the manual valve of the dispenser supply line; be a competent person who knows the operation and incident measures (and ensure the appointee is too); be present in the classified installation during operating hours and carry out or supervise the filling; prevent refuelling in the absence of the operator or appointee; let only the operator or appointee put the dispenser into service.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The dispenser can be interrupted at any moment by closing the controlled valve of art. 5.16.4.4.4 § 10, 1°.","evidenceIds":["e6"]},{"text":"Petrol or diesel pumps located less than three metres from the LPG dispenser can be stopped from a safe distance.","evidenceIds":["e7"]}],"exceptions":[{"text":"A control cabin is not mandatory for non-publicly accessible stations.","evidenceIds":["e1","e3"]},{"text":"Supervision during filling is not required when employees have had suitable training.","evidenceIds":["e3"]}],"quantities":[{"text":"Three metres between the LPG dispenser and petrol or diesel pumps triggers the remote stop requirement.","evidenceIds":["e7"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)' but the archive records no effective dates and holds several historical versions. Force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","The archive holds this article twice with identical wording (a version headed '(vanaf 2019-10-01)' and one headed '(vanaf )'); this proposition cites the dated version and the undated copy was read but not cited.","The extract does not define 'niet publiek toegankelijk bevoorradingsstation' or 'gepaste opleiding'; what training is suitable, and whether art. 5.16.4.4.4 § 10 and the risk-distance rules of art. 5.16.4.4.11 apply to a given company station, were not determined. A permit may impose different conditions for vehicles that stay within the company (art. 5.16.4.4.10 § 2, read as context).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21

- inputSha256: `4ec4397eeb0627af0a69451f6ee1027944c1fd7a813d98443a7edb47cc65c003`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (cited), flemish-vlarem-ii-1995/p-a611b130a66a7e094d9c46a2 (context), flemish-vlarem-ii-1995/p-4104a89df2d3248d5a143b8f (cited), flemish-vlarem-ii-1995/p-841cbaf349996066f6f0d3a1 (context), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (cited), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (cited), flemish-vlarem-ii-1995/p-58f77494570b7ecff5f758a6 (context), flemish-vlarem-ii-1995/p-b060f0419df5983a00f32827 (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (cited), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (context), flemish-vlarem-ii-1995/p-2cf67269a1f3f87ae385c2d6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21","kind":"exception","title":"VLAREM II arts. 5.6.1.2.12 §§ 1-2 and 6 and 5.17.4.2.12 §§ 1-2 and 6 (underground tanks that became classified on 1 June 2015, versions from 1 January 2025): for tanks not classified before 1 June 2015 and classified from that date in rubric 6.4 (flammable liquids) or rubric 17.2 or 17.3 (dangerous substances), the distance, prohibition and separation-distance rules and the construction and installation rules for tanks, pipes, filling point and filling place do not apply; the first general inspection and, for certain buried metal tanks, a corrosivity study were due by 1 June 2016 in water-catchment areas and protection zones and 1 June 2018 elsewhere, and the tanks had to be equipped with overfill protection, leak detection (small tanks exempt under § 3) and cathodic protection by the same dates; the same transition applies to stricter conditions for tanks permitted before 1 June 2015","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"Het algemeen onderzoek als vermeld in artikel 5.6.1.2.8, §2 wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.\nIn afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4104a89df2d3248d5a143b8f","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6672cf9ac46a2a5c0f41392","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.12. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.\nIn afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.\nVoor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:\n1° enkelwandige houders;\n2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;\n3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c1a2b01b90144ea99275acf","versionStart":"2025-01-01","quote":"§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c1a2b01b90144ea99275acf","versionStart":"2025-01-01","quote":"1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;\n2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;\n3° de kathodische bescherming die voldoet aan dit hoofdstuk."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-90ed657e14799e3bee4d4026","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:\n1° enkelwandige houders;\n2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;\n3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9634dd5049db60a734833dd","versionStart":"2025-01-01","quote":"§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:\n1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;\n2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;\n3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2."}],"actor":{"text":"Operator of an underground tank that was not classified before 1 June 2015 and became classified from that date in rubric 6.4 or in rubric 17.2 or 17.3.","evidenceIds":["e2","e6"]},"action":{"text":"Is exempt from the distance, prohibition and separation-distance rules and the construction and installation rules for the tank, pipes, filling point and filling place, but had to have a first general inspection (and corrosivity study for certain buried metal tanks) and to have overfill protection, leak detection and cathodic protection fitted by the transition dates.","evidenceIds":["e2","e3","e6","e7","e8","e9","e11","e12"]},"conditions":[{"text":"The corrosivity study covers buried metal tanks with an individual water capacity of 10,000 l or more (dangerous liquids: 5,000 l or more, group 2 from 10,000 l) and their pipes that are single-walled, or double-walled inside a water-catchment area or protection zone type I and II or near electrical conductors where significant stray currents may be present.","evidenceIds":["e7","e11"]}],"exceptions":[{"text":"For tanks already permitted on 1 June 2015 (or with an application or notice of small change filed before that date) under former rubric 17.2 or 17.3 that became subject to stricter conditions from that date, the same transition applies to the stricter conditions, without prejudice to special permit conditions.","evidenceIds":["e4","e10"]}],"timing":[{"text":"By 1 June 2016 for tanks in water-catchment areas or protection zones and 1 June 2018 elsewhere; the tanks could stay in use pending the first general inspection.","evidenceIds":["e3","e7","e8","e12"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.12 and 5.17.4.2.12 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Context read but not quoted: § 3 of both articles (no leak-detection system required for small tanks, covered by lk-da869569-47a9-4349-a4ba-d0e85838fd20) and §§ 4-5 of both articles (replacement tanks meet all rules except distance, prohibition and separation-distance rules; these tanks count as existing tanks at permit renewal). All transition dates are in the past.","1 June 2015 is the date of a reform of the VLAREM classification of fuel and dangerous-substance storage; the old and new rubric texts were not read here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-99725d9a-a75f-4ef8-b593-52e9f5f94850

- inputSha256: `2e2a8b0c6582ea3921c8e7768da7571a7527e87cd8f414e992d2d9e0cbbec08a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (cited), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (context), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (context), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (cited), flemish-vlarem-ii-1995/p-3b4c56c273ebedf1806dface (context), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (cited), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (context), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (context), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (cited), flemish-vlarem-ii-1995/p-d015b3353cb10402ca09004f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-99725d9a-a75f-4ef8-b593-52e9f5f94850","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.8 § 3 and 5.17.4.2.8 § 3 (underground tanks, versions from 1 January 2025): outside water-catchment areas and protection zones the inspection intervals may be deviated from when a control method recognised by the environmental-permit division estimates the tank's condition and remaining minimum service life; tanks are permanently taken out of service under arts. 5.6.1.2.13 or 5.17.4.2.13 on the earlier of the end of the calculated or expected service life under annex 5.17.2 and the end of the remaining minimum service life, unless the expert extends the service life with an accepted control method and issues a certificate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:\n1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;\n2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:\n1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;\n2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13."}],"actor":{"text":"Operator of a classified underground tank for flammable or dangerous liquids; the expert performing the inspection.","evidenceIds":["e3","e4","e7"]},"action":{"text":"Takes the tank permanently out of service on the first of the dates on which its calculated or expected service life or its remaining minimum service life expires.","evidenceIds":["e3","e7"]},"conditions":[{"text":"The remaining minimum service life is determined with the control method of § 2, third subparagraph, 6°.","evidenceIds":["e3","e7"]}],"exceptions":[{"text":"Outside water-catchment areas and protection zones the periods of §§ 1 and 2 may be deviated from when a control method estimating the tank's quality state and remaining minimum service life is used, recognised by the environmental-permit division with criteria for the maximum re-inspection term, and shown to serve as basis for preventing environmental damage.","evidenceIds":["e2","e6"]},{"text":"The service life may be extended after it has been reached if an accepted control method is used; the expert draws up a certificate of extension, and the tank is taken out of service when the extended life ends.","evidenceIds":["e4","e8"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.8 and 5.17.4.2.8 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The service life comes from the annex 5.17.2 construction documents, which apply to tanks built from 1 January 2025; how this paragraph applies to older tanks without a stated service life was not established.","Decommissioning itself (emptying, cleaning and removal within 36 months) is covered by the proposition on arts. 5.6.1.2.13 and 5.17.4.2.13.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-828b6d89193f148c522bcffa (context by lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6)

```text
ART. 5.17.4.3.9. (vanaf 2015-06-01)
Met behoud van de toepassing van andere bepalingen van dit besluit voldoen opslagplaatsen voor gevaarlijke vloeistoffen van groep 1 in verplaatsbare recipiënten aan de volgende voorwaarden:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de opslag wordt tegen de nadelige gevolgen van de inwerking van zonnestraling of de uitstraling van gelijk welke warmtebron beschermd;
2° opslag van gevaarlijke vloeistoffen van groep 1 samen met andere vloeistoffen is toegelaten mits deze laatste vloeistoffen het risico op of bij ongeval niet verhogen;
3° opslagplaatsen in een gebouw worden gebouwd zoals voorgeschreven in artikel 52 van het Algemeen Reglement voor de arbeidsbescherming;
4° opslagplaatsen buiten gebouwen die speciaal worden gebouwd voor de opslag van deze vloeistoffen en die niet beantwoorden aan artikel 52 van het Algemeen Reglement voor de arbeidsbescherming moeten zich op ten minste 10 m afstand bevinden van elk naburig gebouw;
5° de deuren van gesloten opslagplaatsen gaan open in de vluchtzin en zijn zelfsluitend; bij dubbele deuren blijft één deur continu vergrendeld; de andere deur moet zelfsluitend zijn; de deuren mogen tijdelijk geopend blijven als dit om bedrijfstechnische redenen vereist is. In geval van brand moeten ze evenwel automatisch sluiten. Het gebruik van schuifwanden is toegelaten op voorwaarde dat deze wanden, of het opslaglokaal, een of meer deuren tellen die aan bovenstaande voorschriften beantwoorden;
6° alle opslagplaatsen worden op afdoende wijze, hetzij natuurlijk, hetzij kunstmatig geventileerd.
```

### flemish-vlarem-ii-1995 p-38e747cdd88a032a0754061f (cited by lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6)

```text
ART. 5.17.4.3.10. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3b4ff4bb309230fb60244dbf (cited by lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6)

```text
§1. De constructie van alle ruimten voor de behandeling van gevaarlijke producten is zodanig uitgevoerd dat accidenteel gemorste stoffen of lekvloeistoffen kunnen opgevangen worden.
Om brandverspreiding te voorkomen wordt de constructie van alle ruimten voor de behandeling van ontvlambare vloeistoffen van gevarencategorie 1 of 2 zodanig uitgevoerd dat accidenteel gemorste stoffen en lekvloeistoffen in een opvanginrichting terechtkomen en vervolgens via opvanggoten naar één of meerdere opvangputten geleid worden.
De vermelde opvanginrichting mag op geen enkele manier, noch onrechtstreeks noch rechtstreeks, in verbinding staan met een openbare riolering, een oppervlaktewater, een verzamelbekken voor oppervlaktewater, een gracht of een grondwaterlaag.
```

### flemish-vlarem-ii-1995 p-ec755265b95d8210434dc9a2 (cited by lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6)

```text
§2. De inhoud van een lekkende houder wordt onverwijld in een andere geschikte houder overgepompt of overgeladen. Gemorste vloeistoffen worden onverwijld geïmmobiliseerd en in een speciaal daartoe bestemd vat gebracht. In de inrichting zijn de nodige interventiemiddelen, zoals absorptie- en neutralisatiemateriaal, overmaatse vaten, beschermingsmiddelen, en dergelijke, aanwezig om in geval van lekkages, ondeugdelijke verpakking, morsen, en andere incidenten dadelijk te kunnen ingrijpen om de mogelijke schadelijke gevolgen maximaal te beperken.
```

### flemish-vlarem-ii-1995 p-ffe9be45f2f62c8b7147f165 (cited by lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6)

```text
§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-a334472ec31e9aea66d0eefe (cited by lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6)

```text
ART. 5.17.4.3.11. (vanaf 2015-06-01)
Alle nodige maatregelen worden getroffen om het hemelwater dat zich eventueel in de inkuiping bevindt regelmatig te verwijderen.
Alvorens het hemelwater te verwijderen, verzekert de exploitant zich van de afwezigheid van het opgeslagen product in het water. Ingeval het water opgeslagen producten bevat, treft hij alle maatregelen om verontreiniging van bodem, grond- of oppervlaktewater te voorkomen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-b85f20988d718c1914a86c9c (context by lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6)

```text
ART. 5.17.4.3.13. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-81827862c9182e212fe3c5c9 (context by lk-8f85051e-b249-49f1-9076-95981c65d304)

```text
§ 2. De bevoegde overheid controleert of alle automatische bewakings-apparatuur naar behoren is genstalleerd en functioneert.
```

### flemish-vlarem-ii-1995 p-1cd6af8dc25f36d5b355607b (cited by lk-8f85051e-b249-49f1-9076-95981c65d304)

```text
ART. 5.2.4.1.3. (vanaf 2014-10-04)
Basiskarakterisering
Basiskarakterisering is de eerste stap in de aanvaardingsprocedure en houdt een volledige karakterisering van de afvalstoffen in door het verzamelen van alle benodigde informatie voor het veilig verwijderen van de afvalstoffen op lange termijn. Voor elk type afvalstof is basiskarakterisering vereist.
Voor deze basiskarakterisering geldt het volgende :
1° Basiskarakterisering heeft de volgende functies :
a) basisinformatie over de afvalstoffen (type en herkomst, samenstelling, consistentie, uitloogbaarheid en - zo nodig en beschikbaar - andere karakteristieke eigenschappen);
b) basisinformatie voor het verwerven van inzicht in het gedrag van afvalstoffen op stortplaatsen en opties voor behandeling als vastgesteld in de afdeling 5.2.4 van dit besluit;
c) beoordeling van afvalstoffen aan de hand van grenswaarden;
d) vaststelling van de belangrijkste variabelen (kritische parameters) voor het uitvoeren van de controletest en opties voor de vereenvoudiging van deze test (wat moet leiden tot een aanzienlijke vermindering van het aantal te meten bestanddelen, maar uitsluitend na overlegging van de relevante informatie); karakterisering kan verhoudingen tussen basiskarakterisering en resultaten van vereenvoudigde testprocedures opleveren alsmede frequentie van controletests.
Als de basiskarakterisering van een afvalstof laat zien dat de stof voldoet aan de in punt B van deze subafdeling vervatte criteria voor een stortplaatscategorie, wordt de stof geacht aanvaardbaar te zijn voor deze stortplaatscategorie. Indien de afvalstof niet aan de criteria voldoet, is deze niet aanvaardbaar voor deze stortplaatscategorie.
De producent van de afvalstoffen, of de persoon die verantwoordelijk is voor het beheer ervan, is er tevens verantwoordelijk voor dat de informatie aangaande de karakterisering correct is.
De exploitant bewaart de vereiste informatie gedurende een periode van 10 jaar.
2° De essentiële eisen voor basiskarakterisering van de afvalstoffen zijn de volgende :
a) bron en oorsprong van de afvalstoffen;
b) informatie over het proces waarbij de afvalstoffen zijn geproduceerd (beschrijving en kenmerken van grondstoffen en producten);
c) beschrijving van de afvalbehandeling die is toegepast krachtens afdeling 5.2.4 van dit besluit of een verklaring van redenen waarom zulk een behandeling niet noodzakelijk wordt geacht;
d) gegevens over de samenstelling van de afvalstoffen en het uitlooggedrag indien van toepassing;
e) uiterlijk van de afvalstoffen (geur, kleur, fysische vorm);
f) code volgens de Europese lijst van afvalstoffen zoals opgenomen in bijlage 2.1 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
g) voor gevaarlijke afvalstoffen ingeval van spiegelcategorieën : de desbetreffende gevaarlijke eigenschappen overeenkomstig bijlage III van Richtlijn 91/689/EG van de Raad van 12 december 1991 betreffende gevaarlijke afvalstoffen, als vermeld in afdeling 4.1 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
```

### flemish-vlarem-ii-1995 p-dac1acae218525d6006261cf (cited by lk-8f85051e-b249-49f1-9076-95981c65d304)

```text
h) informatie waaruit blijkt dat de afvalstoffen niet onder de uitsluitingen van artikel 5.2.4.1.2 vallen;
i) de stortplaatscategorie waarin de afvalstoffen kunnen worden aanvaard;
j) zo nodig, aanvullende voorzorgsmaatregelen op de stortplaats;
k) nagaan of recycling of nuttige toepassing van de afvalstoffen mogelijk is.
3° In de regel dient een afvalstof te worden getest om informatie, vermeld in 2°, te verkrijgen. Behalve het uitlooggedrag dient de samenstelling van het afval bekend te zijn of door uitvoering van tests te worden vastgesteld. De voor de basiskarakterisering gebruikte tests dienen ook die voor het uitvoeren van de controle te omvatten.
De inhoud van de karakterisering, de mate waarin laboratoriumproeven nodig zijn en de relatie tussen basiskarakterisering en controletest hangen af van het type afval. Er valt een onderscheid te maken tussen :
a) Afval dat regelmatig tijdens hetzelfde proces ontstaat.
Hierbij gaat het om één afvalstof met een constante samenstelling die regelmatig tijdens hetzelfde proces ontstaat, waarbij :
1) de installatie en het proces die de afvalstoffen doen ontstaan, genoegzaam bekend zijn en het uitgangsmateriaal voor het proces en het proces zelf nauwkeurig zijn omschreven;
2) de exploitant van de installatie alle benodigde informatie verstrekt en de exploitant van de stortplaats informeert over veranderingen in het proces (met name veranderingen in het uitgangsmateriaal).
Het proces zal veelal in dezelfde installatie plaatsvinden. De afvalstoffen kunnen ook van verschillende installaties afkomstig zijn, als kan worden vastgesteld dat het één enkele afvalstroom met gemeenschappelijke kenmerken binnen bekende grenzen betreft (bijvoorbeeld bodemas afkomstig van de verbranding van huishoudelijk afval).
Voor deze afvalstoffen zal de basiskarakterisering bestaan uit de essentiële eisen, bedoeld in 2° en met name uit het volgende :
1) spreiding in de samenstelling van de afzonderlijke afvalstoffen;
2) spreiding en variabiliteit van karakteristieke eigenschappen;
3) indien nodig, de uitloogbaarheid van de afvalstoffen zoals bepaald door middel van een schudproef en/of een kolomproef en/of een pH-afhankelijkheidsproef;
4) belangrijkste variabelen die regelmatig moeten worden getest.
Als de afvalproductie tijdens hetzelfde proces in verschillende installaties plaatsheeft, dient informatie te worden verstrekt over de omvang van de evaluatie. Het aantal metingen moet derhalve groot genoeg zijn om de spreiding en variabiliteit van de karakteristieke eigenschappen in beeld te brengen. Het afval kan dan als gekarakteriseerd worden aangemerkt en wordt daarna slechts ter controle getest, tenzij er zich in de ontstaansprocessen belangrijke veranderingen voordoen.
Voor afvalstoffen, afkomstig van hetzelfde proces in dezelfde installatie, mogen de resultaten van de metingen slechts geringe variaties in de eigenschappen van de afvalstoffen vertonen in vergelijking met de toepasselijke grenswaarden. Het afval kan dan als gekarakteriseerd worden aangemerkt en wordt daarna slechts ter controle getest, tenzij er zich in de ontstaansprocessen belangrijke veranderingen voordoen.
De eigenschappen van afval, afkomstig van installaties voor het opbulken of mengen van afval, afvaloverslagstations of gemengde afvalstromen afkomstig van afvalinzamelingspunten kunnen aanzienlijke variaties vertonen. Bij de basiskarakterisering dient hiermee rekening te worden gehouden. Dit afval kan onder geval b) vallen.
b) Afval dat niet regelmatig ontstaat.
```

### flemish-vlarem-ii-1995 p-368492b1da41bc471281ff82 (cited by lk-8f85051e-b249-49f1-9076-95981c65d304)

```text
Het betreft hier afvalstoffen die niet regelmatig tijdens hetzelfde proces in dezelfde installatie ontstaan en die geen deel uitmaken van een gekarakteriseerde afvalstroom. Voor elke partij van dergelijk afval is karakterisering vereist. De basiskarakterisering dient de essentiële eisen voor deze karakterisering te omvatten. Aangezien elke partij afval moet worden gekarakteriseerd, is uitvoering van controletests niet noodzakelijk.
De onder a) en b) genoemde karakteriseringen zullen informatie verschaffen die rechtstreeks kan worden vergeleken met aanvaardingscriteria voor de desbetreffende stortplaatscategorie en bovendien kan beschrijvende informatie worden verstrekt (bijvoorbeeld de gevolgen van het storten van dit afval samen met huishoudelijk afval).
4° In de volgende gevallen zijn tests voor de basiskarakterisering niet nodig :
a) de afvalstoffen staan op een lijst van stoffen waarvoor geen tests vereist zijn, zoals bepaald in punt B;
b) alle benodigde informatie voor de basiskarakterisering is bekend en naar behoren gemotiveerd ten genoegen van de OVAM;
c) bepaalde typen afval waarvoor het testen niet uitvoerbaar is of passende testprocedures en aanvaardingscriteria ontbreken. Dit dient te worden gemotiveerd en gedocumenteerd, met omschrijving van de redenen waarom het afval aanvaardbaar wordt geacht voor deze stortplaatscategorie.
```

### flemish-vlarem-ii-1995 p-efd7df57296b779da289922d (context by lk-8f85051e-b249-49f1-9076-95981c65d304)

```text
ART. 5.2.4.1.4. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-c5f4b7eabea63239b772b123 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
§ 2. Het werkplan dient de goedkeuring van de toezichthoudende overheid te dragen. Het goedgekeurde werkplan wordt opgevolgd door de toezichthouder.
```

### flemish-vlarem-ii-1995 p-2b6f00368beb26670be05275 (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
ART. 6.5.2.1. (vanaf 2013-09-20)
Onverminderd de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in bovengronds geplaatste houders toegelaten in :
1° houders uit metaal;
2° houders uit gewapend thermohardende kunststoffen;
3° houders uit roestvrij staal;
4° prefabconstructies bestaande uit een prefab betonnen cilindrische houder waarin een metalen houder is geplaatst;
5° houders uit kunststoffen andere dan gewapende thermohardende kunststoffen, op voorwaarde dat zij na de plaatsing en voor het in gebruik nemen ervan een drukproef hebben doorstaan gedurende ten minste één uur bij een overdruk of een onderdruk van 30 kPa.
6° opslagsystemen die naar voorkoming van bodem- en/of grondwaterverontreiniging toe dezelfde waarborgen bieden als voormelde houders; deze opslagsystemen moeten worden aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder.
BIJLAGE 5.51.5. (vanaf 2013-09-20)
[Deel 1
Vereiste informatie om de minister bevoegd voor de civiele bescherming, toe te laten rampenplannen op te stellen voor buiten de inrichting:
1° de bronnen van gevaar en de omstandigheden waarin ongevallen zich zouden kunnen voordoen;
2° de toegepaste voorzorgsmaatregelen, bijvoorbeeld de veiligheidsuitrustingen, de alarmsystemen, de methoden en procedures van inperking en de beschikbare middelen;
3° de naam en functie van de personen, bevoegd voor het opstarten van de urgente maatregelen, en van de personen die de toelating hebben om de maatregelen die genomen zijn voor buiten de inrichting te leiden en te coördineren;
4° de getroffen schikkingen om snel op de hoogte gebracht te worden van eventuele incidenten en van de alarmprocedures en oproepen van de hulpdiensten;
5° de getroffen schikkingen voor specifieke informatie aan het publiek aangaande het ongeval en de te volgen handelswijze.
Deel 2
Informatie die bij een ongeval verstrekt moet worden aan de bevoegde overheid, de toezichthouder en aan de technisch deskundige.
A Informatie die bij een ongeval onmiddellijk verstrekt moet worden
1 Algemene gegevens
```

### flemish-vlarem-ii-1995 p-de8440efc0ed7a8a85333b39 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
1° datum en uur van het ongeval
2° adres van de inrichting waar het ongeval plaatsvond
3° referentie van het gebouw of de gebouwen en lokalen die getroffen zijn door het ongeval (een plan toevoegen);
4° naam, adres, telefoon van de gebruiker
5° voornaamste activiteit van de inrichting
6° biologische risicoklasse van het (de) micro-organisme(n) of organisme(n), betrokken bij het ongeval, overeenkomstig bijlage 5.51.3.
2 Aard van het ongeval
1° brand
2° ontploffing
3° defecte uitrusting (menselijke/mechanische oorzaak: breuk, lek, enz.)
4° andere (te specificeren).
3 Micro-organismen of organismen die verspreid werden bij het ongeval
1° identiteit van de micro-organismen of organismen die verspreid werden bij het ongeval
2° hoeveelheid micro-organismen of organismen die verspreid werden bij het ongeval
3° vorm(en) en/of concentratie(s) van de micro-organismen of organismen die verspreid werden bij het ongeval
4 Beschrijving van de omstandigheden van het ongeval
5 Was er een rampenplan opgesteld?
Ja neen
Indien ja, door wie?
6 reeds genomen noodmaatregelen
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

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

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
10° de regels, uitgegeven door de constructeurs, aanvaard door een deskundige;
11° de regels, uitgegeven door een deskundige.
In geval van onderlinge tegenstrijdigheden is de voormelde volgorde bepalend.
Van de voormelde volgorde kan alleen afgeweken worden na een gedetailleerde schriftelijke motivering van de deskundige die de controle op de bouw of prototypekeuring uitvoert. De afwijking resulteert in een systeem dat op het vlak van bodem- en grondwaterverontreiniging gelijkwaardige bescherming als de toepassing van de bovenstaande volgorde. Het attest van de motivering wordt op verzoek van de toezichthouder voorgelegd door de deskundige of de exploitant. Het attest van de motivering wordt toegevoegd aan het verslag van de controle op de bouw of aan de prototypekeuring. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
Als in een geldende constructiecode een kruisreferentie wordt gemaakt naar intussen geschrapte of gewijzigde normen, worden de vervangende normen of de meest recente normen toegepast.
Supplementaire eisen:
1° ongeacht de eisen in de constructiecode wordt de houder uitgerust met ten minste één mangat per compartiment en twee mangaten zodra de mantellengte van het compartiment meer dan 10 meter bedraagt;
2° voor een horizontale houder is geen enkel punt meer dan 5 meter verwijderd van een mangat;
3° voor verticale houders met een nominale hoogte van meer dan 10 meter wordt in een mangat onderaan in de cilindrische wand voorzien (bij dubbelwandige houders is dat dubbelwandig uitgevoerd);
4° mangaten hebben een diameter van minimaal 600 millimeter, tenzij de uitvoering van de constructie dat niet toelaat;
5° voor houders met een inhoud < 3,5 m³ mag het mangat vervangen worden door een inspectieopening met een diameter tussen 120 en 300 millimeter;
6° de supplementaire eisen zijn van toepassing op houders gebouwd vanaf 1 januari 2025.
Verder wordt in een voldoende aantal buisstukken van voldoende grote diameter voorzien voor onder meer het leegpompen, de vulling, de ontluchting, het peilen, de overvulbeveiliging, de zuig- en terugvoerleiding.
Een dubbelwandige houder is een houder die voldoet aan de toepasselijke code van goede praktijk voor de bouw van houders met dubbele wand en die beschikt over een permanent lekdetectiesysteem conform bijlage 5.17.3.
Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd.
Bij aansluitingen via het dak moet hevelwerking voorkomen worden.
Aanzuigleidingen zijn bij voorkeur de enige doorvoer onder het vloeistofniveau. Het aantal bewaakte doorvoeren onder het vloeistofniveau wordt maximaal beperkt.
Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
Enkele voorbeelden:
1° mangat in de zijwand
```

### flemish-vlarem-ii-1995 p-898beabcb97888fa6bf65810 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
[image]
2° doorvoer onder vloeistofniveau
[image]
Als verplaatsbare recipiënten worden ingezet als vaste houder (de houder wordt bijgevuld op de plaats van gebruik en in een hoeveelheid die het dagverbruik overschrijdt), worden ze beschouwd als vaste houder en voldoen ze aan de eisen van deze bijlage.
2. De controle van een afzonderlijk gebouwde houder
2.1. Voorafgaand onderzoek van het uitvoeringsdossier van een afzonderlijk gebouwde houder
Het uitvoeringsdossier bevat ten minste:
1° de naam en het adres van de constructielocatie;
2° de gegevens van de houder (totale afmetingen, alle belastingen die van toepassing zijn);
3° de voorgestelde constructiecode en de bijbehorende berekeningen;
4° de veiligheidsinformatiebladen en de technische fiches van de producten die opgeslagen moeten worden, of hun generieke inherente chemische eigenschappen, waarvoor de houder initieel ontworpen en berekend wordt;
5° de berekende of verwachte economische levensduur;
6° de vormgevingstechnieken;
7° het gedetailleerde constructieplan met alle las- of laminaatdetails;
8° het beschrijvende document met de vermelding van de lasmethodes, lasserkwalificaties, lasseroperatoren en lamineerderscertificaten die van toepassing zijn;
9° het beschrijvende document met alle gebruikte materialen, inclusief toevoegmaterialen, dichtingen en isolatie (als dat van toepassing is), waarbij de overeenkomstige materiaalcertificaten gevoegd moeten worden (norm, nuance en graad);
10° de resistentie van de gebruikte materialen, toevoegmaterialen, dichtingen en isolatie ten opzichte van het product dat opgeslagen moet worden;
11° het certificaat van UV-bestendigheid (als dat van toepassing is);
12° een beschrijvende lijst van ten minste de werkdrukken van de voorziene veiligheidsuitrustingen, zoals lekdetectie, overvulbeveiliging, gaswasser, over- en onderdrukventielen, vlamoverslag, peilmeting;
13° voor houders met een bekleding (in- of uitwendig) het beschrijvende document met vermelding van:
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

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

### flemish-water-catchment-activities-decree-1985 p-cffc124eaa6637b16eef6c5a (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
[In de beschermingszones type II zijn de volgende handelingen verboden:
1° het direct lozen van stoffen van lijst I of II;
2° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:
- bedoelde stoffen slechts in zulk een geringe hoeveelheid en concentratie de stoffen van lijst I of II bevatten, dat elk gevaar voor een verontreiniging van het ontvangende grondwater nu of in de toekomst is uitgesloten. De Vlaamse regering kan voor elke stof van lijst I of II deze hoeveelheid en concentratie vaststellen;
- bedoelde stoffen nodig zijn voor de produktie van drinkwater;
- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;
- bedoelde stoffen nodig zijn voor een normale bemesting van landbouwgronden, voor zover de bemesting gebeurt overeenstemming de bepalingen van het decreet van 23 januari 1991 inzake de bescherming van het leefmilieu tegen de verontreiniging door meststoffen en zijn uitvoeringsbesluiten;
3° het besproeien en bevloeien met afvalwaters;
4° het inrichten van stortplaatsen;
5° het oprichten van begraafplaatsen;
6° het installeren van rioolwaterzuiveringsinstallaties of installaties voor verwerking van afval;
7° boringen, ontgrondingen, graafwerken van meer dan 2,50 m onder het maaiveld, uitgezonderd peilputten;
8° de opslag van drijfmest in ondergrondse of bovengrondse opslagruimten;
9° het gebruik van sleuf- en grondsilo's;
10° het aanleggen van mestvaalten;
11° het aanleggen van leidingen met een minimumlengte van 100 m voor het transport van stoffen van de lijst I of II. (verv. B.V.R. 1 juni 1995, art. 7.1.2.1, I: 31 juli 1995) ]
```

### flemish-water-catchment-activities-decree-1985 p-91403191b54437be8b997a28 (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
[In de beschermingszones type III zijn de volgende handelingen verboden:
1° het inrichten van stortplaatsen;
2° het direct lozen van stoffen van lijst I of II;
3° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:
- bedoelde stoffen slechts in zulk een geringe hoeveelheid en concentratie de stoffen van lijst I of II bevatten, dat elk gevaar voor een verontreiniging van het ontvangende grondwater nu of in de toekomst is uitgesloten. De Vlaamse regering kan voor elk stof van lijst I of II deze hoeveelheid en concentratie vaststellen;
- bedoelde stoffen nodig zijn voor de produktie van drinkwater;
- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;
- bedoelde stoffen nodig zijn voor een normale bemesting van landbouwgronden, voor zover de bemesting gebeurt overeenstemming de bepalingen van het decreet van 23 januari 1991 inzake de bescherming van het leefmilieu tegen de verontreiniging door meststoffen en zijn uitvoeringsbesluiten. (verv. B.V.R. 1 juni 1995, art. 7.1.2.1, I: 31 juli 1995) ]
```

### flemish-water-catchment-activities-decree-1985 p-d55bf7c4a66ae024c0ecbe42 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
§ 5. De gegevens van het pesticidengebruik, vermeld in paragraaf 3, eerste lid, 1° en 2°, worden tot vijf jaar na gebruik bijgehouden door de gebruiker. DoorhetVlaamse Gewest, de Vlaamse Gemeenschap en alle diensten en agentschappen die er van afhangen, de provinciale overheden, de gemeenten, de autonome gemeentebedrijven en de polders en wateringen wordt gerapporteerd op de wijze, vermeld in artikel 8, § 1, van het besluit.
Met het oog op de opmaak van de indicatoren, vermeld in artikel 9, eerste lid, van het decreet, kunnen de door de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, gemachtigde personeelsleden van de afdeling, bevoegd voor grondwater, de volgende gegevens opvragen :
1° de plaats van het gebruik;
2° de productnaam;
3° het erkenningsnummer of het toelatingsnummer;
4° de hoeveelheid die gebruikt is in dat jaar.
```

### flemish-water-catchment-activities-decree-1985 p-d00e896e3ab464ce1ecc982d (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
LIJST 1. - FAMILIES EN GROEPEN VAN STOFFEN
Lijst I omvat de afzonderlijke stoffen van onderstaande families of groepen van stoffen.
1. Organische halogeenverbindingen en stoffen waaruit in water dergelijke verbindingen kunnen ontstaan.
2. Organische fosforverbindingen met uitzondering van pesticiden.
3. Organische tinverbindingen met uitzondering van pesticiden.
4. Stoffen die in of via het water een kankerverwekkende, mutagene of teratogene werking hebben.
5. Kwik en kwikverbindingen.
6. Cadmium en cadmiumverbindingen.
7. Minerale oliën en koolwaterstoffen.
8. Cyaniden.
LIJST II. - FAMILIES EN GROEPEN VAN STOFFEN
Lijst II omvat de afzonderlijke stoffen en kategoriëen van stoffen van de onderstaande families die schadelijk zijn voor het grondwater.
1. De volgende metalloïden en metalen alsmede verbindingen daarvan:
1. zink
11. tin
2. koper
12. borium
3. nikkel
13. beryllium
4. chroom
```

### flemish-water-catchment-activities-decree-1985 p-a9209bfe4a3b843a56a674a7 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
14. barium
5. lood
15. uranium
6. selenium
16. vanadium
7. arsenicum
17. kobalt
8. antimoon
18. thallium
9. molybdeen
19. tellurium
10. titaan
20. zilver
2. ...
3. Stoffen met een schadelijke werking op de smaak en/of geur van het grondwater alsmede verbindingen waaruit dergelijke stoffen in het water kunnen ontstaan en die het water ongeschikt voor menselijke consumptie kunnen maken.
4. Organische siliciumverbindingen die toxisch of persistent zijn en stoffen waaruit dergelijke verbindingen kunnen ontstaan, met uitzondering van die welke biologisch onschadelijk zijn of die in water snel worden omgezet in onschadelijke stoffen.
5. Anorganische fosforverbindingen en elementair fosfor.
6. Fluoriden, chloriden.
7. Ammoniak, nitrieten en nitraten.
```

### flemish-water-catchment-activities-decree-1985 p-5c83d20e92824fc138baf3ee (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
(ing. B.V.R. 20 december 1995, art. 1) ] [In bijlage II, gevoegd bij dit besluit worden de beschermingszones type III opgenoemd waar ontheffing gegeven wordt van de maximale hoeveelheid meststoffen die wordt toegelaten per ha en per jaar, bepaald in artikel 15, § 7 van het decreet tot het niveau bepaald in artikel 13bis en artikel 14 van het decreet. (verv. B.V.R. 31 maart 2000, art. 9, I: 1 januari 2000) ]
```

### flemish-vlarem-ii-1995 p-38712ff1d1888cf6e9c0c7f4 (context by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§2. Regelmatig controleert de exploitant in de peilputten het grondwater op de aanwezigheid van verontreiniging.
Voor tankenparken wordt, ten minste om de twee jaar, een grondwateronderzoek uitgevoerd conform de methode vermeld in artikel 4 van bijlage 4.2.5.2, die bij dit besluit is gevoegd, hetzij door de exploitant, met apparatuur en volgens een methode die goedgekeurd is door een erkend laboratorium in de discipline water, deeldomein grondwater als vermeld in artikel 6, 5°, a), van het VLAREL, hetzij door het voormelde laboratorium zelf. De goedkeuring is geldig voor maximaal drie jaar en wordt uitgevoerd conform een code van goede praktijk.
De exploitant meldt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, de monsternames, metingen of analyses die hij zelf uitvoert en het laboratorium dat de goedkeuring van de methode, vermeld in het tweede lid, verleend heeft. De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat voor de toezichthouder altijd ter inzage ligt.
```

### flemish-vlarem-ii-1995 p-5727c4816cc103089e9f2a2c (cited by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
ART. 5.6.1.3.14. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-c1820457c7641312c85cab86 (cited by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§1. Ten minste om de drie jaar, zonder dat de periode tussen twee opeenvolgende onderzoeken 40 maanden mag overschrijden, worden de installaties aan een beperkt onderzoek onderworpen.
Dit onderzoek omvat indien relevant:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling en het lekdetectiesysteem;
3° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder volgens bijlage 5.17.4;
4° het onderzoek van de algemene staat van de installatie, omvattende
a) het opsporen van lekken en lekaanwijzingen;
b) het onderzoek van de staat van de platen, de verbindingen en de stompen van de houder;
c) het onderzoek van de staat van de toebehoren als: afsluiters, temperatuur-, druk-, niveaumeting en aarding;
d) het onderzoek van de drukbeveiligings- en alarmtoestellen;
e) het onderzoek van de staat van de buitenbekleding, hetzij de schildering of de isolatie;
f) het onderzoek van de funderingen of steunblokken met het oog op de stabiliteit en de afwatering;
g) het onderzoek van de inkuiping voor wat betreft inhoud, dichtheid, verontreiniging, peilputten;
h) het onderzoek van de staat van de leidingen en de toebehoren binnen de inkuiping.
Bovendien wordt voor verticale houders:
a) waar nodig, een niet-destructief onderzoek uitgevoerd op de mantel en de dakplaten van de houders om de plaatdikte en eventuele corrosie, zowel in- als uitwendig te bepalen;
b) op vraag van de milieudeskundige of de bevoegde deskundige de zetting bepaald, door de hoogte te meten van een aantal gelijkmatig over de omtrek van de bodemrand verdeelde punten.
i) het onderzoek van de staat van de eventueel aanwezige emissiebeperkende maatregelen, met uitzondering van intern vlottende daken.
j) een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-085f82ec373050ef6fec98f5 (cited by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§2. Ten minste om de twintig jaar worden de installaties aan een algemeen onderzoek onderworpen. Voorafgaand aan dit onderzoek wordt de houder inwendig gereinigd.
In afwijking van het eerste lid geldt voor houders die vanaf 1 januari 2025 zijn gebouwd, dat de installatie wordt onderworpen aan een algemeen onderzoek ten minste om de twintig jaar of ten minste om de periode die 75% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, afhankelijk van welke periode de kortste is.
Het algemene onderzoek omvat:
1° het beperkt onderzoek, vermeld in paragraaf 1;
2° het onderzoek op de staat van de binnenwand;
3° voor verticale houders omvat het onderzoek bovendien:
a) het onderzoek van de staat van het vakwerk en de inwendige toebehoren zoals afsluiters, verwarmingsspiralen, dak- en bodemwateraflaten en afdichtingen van de vlottende daken;
b) het onderzoek van de bodemplaten voor het opsporen van in- en uitwendige corrosie;
c) het onderzoek van bodemvervorming en eventueel het opmeten van het profiel;
4° een drukproef op de eventuele verwarmingspijpen.
Voor houders, bestemd voor de opslag van brandbare vloeistoffen met een vlampunt tot 100 °C, met een individueel inhoudsvermogen tot en met 20.000 liter en voor houders, bestemd voor de opslag van brandbare vloeistoffen met een vlampunt van meer dan 100 °C, met een individueel inhoudsvermogen tot en met 50.000 liter alsook voor in klasse 2 ingedeelde opslag van brandbare vloeistoffen die bij omgevingstemperatuur vast zijn, wordt enkel het beperkt onderzoek, vermeld in paragraaf 1, uitgevoerd.
Evenwaardige onderzoeken kunnen worden uitgevoerd zonder de houder inwendig te reinigen. De periodieke herhaling dient in dit geval korter te zijn dan 20 jaar en deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Elk deelonderzoek wordt uitgevoerd volgens een code van goede praktijk aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-06ff185623b00c193c398d18 (context by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§3. De periodieke onderzoeken worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus.
```

### flemish-vlarem-ii-1995 p-f8087dcd65b95b70472648a5 (cited by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§4. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteit en de levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
```

### flemish-vlarem-ii-1995 p-1bbe4a3d0b85997d8d9927e2 (context by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
ART. 5.6.1.3.15. (vanaf 2025-01-01)
Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.6.1.3.4, of de periodieke onderzoeken, vermeld in artikel 5.6.1.3.14, stelt de deskundige of de erkende stookolietechnicus, een attest op waaruit ondubbelzinnig blijkt of de houder en de installatie al dan niet voldoen aan de voorschriften van dit besluit. Het voormelde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkende stookolietechnicus, die het onderzoek heeft uitgevoerd. De deskundige of erkende technicus ondertekent het voormelde attest.
Behalve in het geval van een tankenpark brengen zij op of nabij de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing, hetzij de laatst uitgevoerde controle, en van de volgende uit te voeren controle vermeld zijn.
De klever of plaat heeft de volgende kleur:
1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;
2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;
3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-201430e6108c892b7088d560 (context by lk-93946c7d-d159-46d1-a9a9-631850f6efca)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen duidelijk en leesbaar aangebracht:
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen brandbare vloeistof;
3° het waterinhoudsvermogen van de houder.
Deze paragraaf is niet van toepassing op opslagplaatsen voor brandbare vloeistoffen die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-d6eb4f121fc17f4de327100e (cited by lk-93946c7d-d159-46d1-a9a9-631850f6efca)

```text
ART. 5.6.1.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-49485fc9ef475d381f7fc595 (context by lk-93946c7d-d159-46d1-a9a9-631850f6efca)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-71137739682a5404e5cde1e2 (context by lk-93946c7d-d159-46d1-a9a9-631850f6efca)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c8eb7cb63a5b359c049016fc (cited by lk-93946c7d-d159-46d1-a9a9-631850f6efca)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-8502942c46fd4781339d9502 (cited by lk-93946c7d-d159-46d1-a9a9-631850f6efca)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval dient een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd te worden; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-3f8e12cc0872ee0ce846c621 (context by lk-93946c7d-d159-46d1-a9a9-631850f6efca)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-8ec21e11a4ba8fa5d05b60e3 (context by lk-93946c7d-d159-46d1-a9a9-631850f6efca)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen vloeistof;
3° de gevarenpictogrammen;
4° het waterinhoudsvermogen van de houder.
De aanduidingen moeten duidelijk leesbaar zijn.
Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-725efafd3b85f63f3e659451 (cited by lk-93946c7d-d159-46d1-a9a9-631850f6efca)

```text
ART. 5.17.4.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-734d9dc076b33c99e85c211a (context by lk-93946c7d-d159-46d1-a9a9-631850f6efca)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-da3757e6f797170f40884a2f (context by lk-93946c7d-d159-46d1-a9a9-631850f6efca)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3.
```

### flemish-vlarem-ii-1995 p-423e269bbe29bc276653c710 (cited by lk-93946c7d-d159-46d1-a9a9-631850f6efca)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-3b54b1d97a35ba5f336799e0 (context by lk-93946c7d-d159-46d1-a9a9-631850f6efca)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-7c3bfd28b6e85501752bd4d3 (context by lk-95220654-65ed-435f-b1b4-10bc24898c5b)

```text
ART. 5.17.2.12. (vanaf 2015-06-01)
...
```

### flemish-vlarem-ii-1995 p-45e2fe72ece4511d2dad4896 (cited by lk-95220654-65ed-435f-b1b4-10bc24898c5b)

```text
ART. 5.17.3.1.1 (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b460ef8515fb95841eac9c23 (cited by lk-95220654-65ed-435f-b1b4-10bc24898c5b)

```text
§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-24498dd82d79576fcd226467 (cited by lk-95220654-65ed-435f-b1b4-10bc24898c5b)

```text
§2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen, gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3, vermeld in paragraaf 4:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de vaste reservoirs op de plaats, aangeduid in de melding of vergunningsaanvraag;
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-573066ce750d2ea496e6145b (cited by lk-95220654-65ed-435f-b1b4-10bc24898c5b)

```text
§3. De volgende voorschriften worden met betrekking tot de opslag van gassen in acht genomen:
1° de gassen mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen;
2° de nodige voorzorgsmaatregelen worden getroffen om te vermijden dat gassen met elkaar of met andere stoffen in contact komen waarbij ofwel:
a) gevaarlijke chemische reacties kunnen plaatsvinden;
b) gassen met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
c) gassen samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-8a613ed7a2e04360c2a3b4c6 (cited by lk-95220654-65ed-435f-b1b4-10bc24898c5b)

```text
§4. Voor de toepassing van deze afdeling worden de gevaarlijke gassen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere gassen, die niet vermeld zijn in groep 1 tot en met groep 3.
```

### flemish-vlarem-ii-1995 p-7c85f0e9aabdb92f84780e21 (context by lk-95220654-65ed-435f-b1b4-10bc24898c5b)

```text
ART. 5.17.3.1.3. (vanaf 2015-06-01)
De voorschriften, vermeld in deze afdeling, inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming blijven de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd.
```

### flemish-vlarem-ii-1995 p-03cd36195be82a15be08adba (context by lk-95220654-65ed-435f-b1b4-10bc24898c5b)

```text
ART. 5.15.0.11. (vanaf 2014-10-04)
Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen, vermeld in artikel 5.15.0.9 en 5.15.0.10, vanaf 1 januari 2017.
```

### flemish-vlarem-ii-1995 p-b9ff6bea8141a2cec9e1897e (cited by lk-95220654-65ed-435f-b1b4-10bc24898c5b)

```text
ART. 5.16.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-25899327a8da70b915a15994 (cited by lk-95220654-65ed-435f-b1b4-10bc24898c5b)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-0ac84703a9f7f2fadcf00d22 (context by lk-95220654-65ed-435f-b1b4-10bc24898c5b)

```text
§ 2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3 als vermeld in paragraaf 4:
1° de vaste reservoirs op de in de melding of vergunningsaanvraag aangeduide plaats.
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-e8b54299f3a1384df8e298e0 (cited by lk-95220654-65ed-435f-b1b4-10bc24898c5b)

```text
§ 3. De volgende voorschriften moeten met betrekking tot de opslag van gassen in acht genomen worden :
1° de gassen mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen;
2° de nodige voorzorgsmaatregelen worden getroffen om te vermijden dat gassen met elkaar of met andere stoffen in contact komen waarbij ofwel:
a) gevaarlijke chemische reacties kunnen plaatsvinden;
b) gassen met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
c) gassen samen ontploffingen of branden kunnen veroorzaken .
```

### flemish-vlarem-ii-1995 p-3a4f36a89da3dc27650bd2b3 (context by lk-95220654-65ed-435f-b1b4-10bc24898c5b)

```text
§4. Voor de toepassing van dit hoofdstuk worden de gevaarlijke gassen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere niet in groep 1 tot en met groep 3 bedoelde gassen.
```

### flemish-vlarem-ii-1995 p-f9a8256f1287253ae89bd351 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
afmetingen zwevende stoffen mm | 10,0
zwevende stoffen | 300,0
petroleumether extraheerbare stoffen | 500,0
totaal koper | 0,15 met een gemiddelde van 0,075 (**)
totaal nikkel | 0,09 met een gemiddelde van 0,060 (**)
totaal lood | 0,1 met een gemiddelde van 0,075 (**)
totaal zink | 1,4 met een gemiddelde van 0,8 (**)
barium | 0,210 met een gemiddelde van 0,105 (**)
boor | 3,5 met een gemiddelde van 2,1 (**)
fenantreen | 0,002 met een gemiddelde van 0,0008 (**)
fluoranteen | 0,002 met een gemiddelde van 0,0008 (**)
benzo(a)antraceen | 0,0006 met een gemiddelde van 0,0003 (**)
som benzo(b+k)fluoranteen | 0,0024 met een gemiddelde van 0,0004 (**)
benzo(a)pyreen | 0,0005 met een gemiddelde van 0,00025 (**)
som benzo(ghi)peryleen + ideno (1,2,3-c,d)pyreen | 0,0024 met een gemiddelde van 0,0003 (**)
acenafteen | 0,0006 met een gemiddelde van 0,0003 (**)
antraceen | 0,0005 met een gemiddelde van 0,0002 (**)
pyreen | 0,002 met een gemiddelde van 0,0006 (**)
(*) Op de datum van de inwerkingtreding van deze voorwaarden hebben de voorwaarden voorrang op de bijzondere voorwaarden die dezelfde problematiek regelen. In afwijking daarvan blijven de strengere bijzondere milieuvoorwaarden uit de op die datum lopende vergunning verder gelden. Dat is conform artikel 5.4.7 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
(**) Het gemiddelde betreft het voortschrijdende rekenkundige jaargemiddelde per lozingspunt van minimaal een maandelijkse debietsproportionele 24 uurmonstername en analyse, uitgevoerd conform subafdeling 4.2.5.3 (twaalf keer per jaar volgens programma: 1° lozingsdag van de maand).
```

### flemish-vlarem-ii-1995 p-31a9b1f7cc90ed2b6bcf7077 (cited by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
BIJLAGE 2.5.2. (vanaf 2024-01-01)
Bijlage 2.5.2 Milieukwaliteitsnormen voor stofneerslag
parameter | eenheid | richtwaarde | grenswaarde
neergeslagen niet-gevaarlijk stof | mg/m2/dag | 350 | 650
als maandgemiddelde
lood | μg Pb/m2/dag | 175 | 2100
als jaargemiddelde
cadmium | μg Cd/m2/dag | 18 | -
als jaargemiddelde
thallium | μg Tl/m2/dag | 10 | -
als jaargemiddelde
Als staalname en analysemethode voor de bepaling van de neergeslagen niet gevaarlijke stof geldt de methode beschreven in de norm NBN T94-101:1976 (Nilu- kruik).
Als staalname en analysemethode voor de bepaling van lood en cadmium geldt de methode beschreven in de norm EN15841:2009.
Voor thallium zijn er geen specifieke Europese of Vlaamse normen die de staalname en analysemethode beschrijven.
In bijlage 2.5.2.a. is een standaardmethode bepaald voor de uitbouw van een immissiemeetraster inzake stofuitval.
Elke andere meetmethode volgens een code van goede praktijk die evenwaardig is, is evenwel toegelaten. De vermelde richt- en grenswaarden worden in voorkomend geval omgerekend voor de toepassing van de aangewende meet- en analysemethode.
BIJLAGE 2.5.2.a) (vanaf 2024-01-01)
Bijlage 2.5.2.a. bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.2.a. Uitbouw van een meetnet ter bepaling van stofuitval
```

### flemish-vlarem-ii-1995 p-290828fc9f7061f4ff54a415 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
Art. 1. Oriënterend onderzoek
Er worden vier kruiken geplaatst in de richting die onder invloed is van de meest voorkomende windrichtingen en in de richting van de mogelijke risicozones.
De kruiken worden geplaatst op een afstand van respectievelijk 100 m, 250 m, 500 m en 1.000 m van de grens van het bedrijf.
Als plaatselijke omstandigheden het vereisen, wordt de minimumafstand eventueel aangepast.
Voor bedrijven met een oppervlakte < 0,04 km2 (4 ha) kan geopteerd worden voor 2 kruiken, geplaatst op 250 m en 500 m van de grens van de inrichting.
De bemonsteringsduur bedraagt minimaal 1 week en maximaal 1 maand.
```

### flemish-vlarem-ii-1995 p-39f6e29b94064e38ba433c82 (context by lk-9687da64-ae9e-4823-94de-00db19164500)

```text
§ 9. Als de verdeelzuil zich op minder dan drie meter van een verdeelzuil voor benzine of gasolie bevindt, moet de elektrische installatie van de benzine- en gasoliepompen en -zuilen voldoen aan de voorwaarden, vermeld in artikel 5.16.4.4.5.
```

### flemish-vlarem-ii-1995 p-f2d1d8c775ca62b624c7325b (cited by lk-9687da64-ae9e-4823-94de-00db19164500)

```text
§10. De bevoorradingsstations beantwoorden bovendien aan al de volgende eisen:
1° een gestuurde afsluiter is stroomopwaarts van de handkraan van de aanvoerleiding van de zuil geplaatst. Die gestuurde afsluiter is van het normaal gesloten type. De afsluiter kan in alle omstandigheden gesloten worden of in gesloten toestand gehouden worden vanuit de controlecabine. Niet-publiek toegankelijke bevoorradingsstations voldoen ook aan die voorwaarden, maar de aanwezigheid van een controlecabine is dan niet verplicht;
2° de verdeelzuil wordt in werking gesteld door middel van een drukknop of om het even welk ander vergelijkbaar systeem, waarop de gebruiker doorlopend druk moet uitoefenen met zijn hand om de pomp in werking te stellen en de gestuurde afsluiter te openen. Zodra er geen druk meer wordt uitgeoefend, valt de pomp stil en gaat de gestuurde afsluiter dicht;
3° de eindkraan van het vulpistool is uitgerust met een automatische inrichting die de doorstroom belet als het pistool niet op de vulmond is aangesloten of ervan losraakt.
```

### flemish-vlarem-ii-1995 p-8706b666de4ce7238ac660b9 (context by lk-9687da64-ae9e-4823-94de-00db19164500)

```text
§11. De nummers tussen haakjes in dit artikel verwijzen naar figuur 1 en 2 van bijlage 5.16.6.2.
```

### flemish-vlarem-ii-1995 p-f50a3374425bce14aea75a4d (context by lk-9687da64-ae9e-4823-94de-00db19164500)

```text
§ 2. Uitsluitend LPG-recipiënten welke zich aan boord van motorvoertuigen bevinden en dienstig zijn als brandstoftank mogen worden gevuld.
LPG-recipiënten met een inhoudsvermogen kleiner dan of gelijk aan 120 liter mogen evenwel worden gevuld mits naleving van de volgende voorwaarden:
1° de tanks zijn voorzien van voetsteunen, een vulaansluiting met dubbele terugslagklep, een gasfase-afname, een vloeistofstandaanwijzer, een veiligheidsklep en een proefkraan ter controle van de maximale vulling;
2° de tanks mogen niet worden gevuld door zelfbediening; ze mogen slechts worden gevuld door de exploitant of door een behoorlijk op de hoogte gebrachte aangestelde nadat deze er zich heeft van vergewist dat bedoelde tanks zijn voorzien van hogervermelde uitrustingen, dat de tanks de beproevingsdatum en ijkstempel voorgeschreven in artikel 5.16.4.2.1. dragen , dat de termijn van herbeproeving niet overschreden is en dat het niet gaat om tanks, die duidelijk een dichtheidsdefect of een andere abnormaliteit die een aanduiding vormt voor een risicoverhoging vertonen.
```

### flemish-vlarem-ii-1995 p-21a789b4f2f0ea78fa7f8745 (cited by lk-9687da64-ae9e-4823-94de-00db19164500)

```text
§ 3. De exploitant van het bevoorradingsstation moet een bevoegd persoon zijn, volledig op de hoogte van de exploitatie van het bevoorradingsstation en van de maatregelen die te nemen zijn, in geval er zich een incident voordoet. De exploitant moet zich ervan verzekeren dat zijn aangestelde eveneens aan deze eisen beantwoordt.
Bij een lpg-station moet de exploitant of zijn aangestelde tijdens de bedrijfsuren in het bevoorradingsstation bestendig aanwezig zijn en zelf de vuloperaties verrichten of toezicht houden vanuit de controlecabine.
Bij een niet publiek toegankelijk bevoorradingsstation moet de exploitant of zijn aangestelde tijdens de bedrijfsuren van het bevoorradingsstation aanwezig zijn in de ingedeelde inrichting of activiteit en zelf de vuloperaties verrichten of toezicht hierop houden, maar de aanwezigheid van een controlecabine is niet verplicht. Toezicht tijdens de vuloperaties is niet vereist als werknemers een gepaste opleiding hebben genoten.
```

### flemish-vlarem-ii-1995 p-6a3bd49f96fdb3952fc362ab (cited by lk-9687da64-ae9e-4823-94de-00db19164500)

```text
§ 4. De nodige maatregelen worden getroffen opdat de motorvoertuigen niet kunnen bevoorraad worden bij afwezigheid van de exploitant van het bevoorradingsstation of zijn aangestelde.
Wanneer het bevoorradingsstation niet in dienst is, moet de schakelaar waarvan sprake onder artikel 5.16.4.4.5., 3° zich in de stand "open" bevinden.
```

### flemish-vlarem-ii-1995 p-2b117a3c631a218be58e4879 (cited by lk-9687da64-ae9e-4823-94de-00db19164500)

```text
§5. Bij lpg-stations met selfservice mag de verdeelzuil alleen vanuit de controlecabine in dienst gesteld worden. Bij niet publiek toegankelijke bevoorradingsstations mag de verdeelzuil alleen in dienst gesteld worden door de exploitant of zijn aangestelde.
Het gebruik van de verdeelzuil in een lpg-station wordt automatisch in de controlecabine gemeld, en moet van daaruit op elk ogenblik onderbroken kunnen worden door de gestuurde afsluiter te sluiten, vermeld in artikel 5.16.4.4.4, § 10, 1°. Bij niet publiek toegankelijke bevoorradingsstations moet de verdeelzuil op elk ogenblik onderbroken kunnen worden door de gestuurde afsluiter te sluiten, vermeld in artikel 5.16.4.4.4, § 10, 1°.
Als er zich benzine- of dieselpompen bevinden op minder dan drie meter van de lpg-verdeelzuil van een lpg-station, moet hun werking ook onderbroken kunnen worden vanuit de controlecabine. Voor niet publiek toegankelijke bevoorradingsstations moet de werking van benzine- of dieselpompen die zich op minder dan drie meter van de lpg-verdeelzuil bevinden, vanop een veilige afstand onderbroken kunnen worden.
```

### flemish-vlarem-ii-1995 p-ca42a605987291f637c72337 (context by lk-9687da64-ae9e-4823-94de-00db19164500)

```text
§6. Bij lpg-stations met selfservice worden duidelijke instructies, met verklarende tekeningen, goed zichtbaar voor de verbruiker, aan de verdeelzuil en ook in de controlecabine opgehangen. Bij niet publiek toegankelijke bevoorradingsstations is die verplichting alleen van toepassing op de verdeelzuil.
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f246dbecdaaa85efcb04bbb9 (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek als vermeld in artikel 5.6.1.2.8, §2 wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.2.8. en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-f9634dd5049db60a734833dd (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2.
```

### flemish-vlarem-ii-1995 p-a611b130a66a7e094d9c46a2 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.6.1.2.11, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-4104a89df2d3248d5a143b8f (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-841cbaf349996066f6f0d3a1 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
ART. 5.6.1.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-80a4ef91bec1c10aedb66767 (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.2.8 en 5.17.4.2.9.
```

### flemish-vlarem-ii-1995 p-6c1a2b01b90144ea99275acf (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-58f77494570b7ecff5f758a6 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§3. Voor houders zoals vermeld in paragraaf 1 voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5.000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectieysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders zoals vermeld in paragraaf 1 die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-b060f0419df5983a00f32827 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.2.11, §2.
```

### flemish-vlarem-ii-1995 p-90ed657e14799e3bee4d4026 (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-b44353b65dbb1b6a364c55e3 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
ART. 5.17.4.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2cf67269a1f3f87ae385c2d6 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§3. Voor houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesusteem.
Het lekdetectiesysteem is evenmin verplicht voor houders, vermeld in paragraaf 1, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-5de6622e78f87d177e2373dd (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
ART. 5.6.1.2.7. (vanaf 2025-01-01)
Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.6.1.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
Voormelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag brandbare vloeistoffen, bestemd voor de verwarming van gebouwen van een erkend technicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-20c18d93c7eb9423bb9dad51 (cited by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
ART. 5.6.1.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d0b761213e52dbe9459354ca (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden, wordt de installatie onderworpen aan een beperkt onderzoek. Dat beperkte onderzoek omvat de volgende elementen als die relevant zijn:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, conform artikel 5.6.1.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° een dichtheidsbeproeving conform punt 5° van paragraaf 2 van dit artikel op de houders, vermeld in artikel 5.6.1.2.11, §5.
9° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-a212a2242eb578072d9cc995 (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen.
In afwijking van het eerste lid wordt de installatie onderworpen aan een algemeen onderzoek tijdens de kortste van de volgende de periodes voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen;
3° ten minste om een periode van 50% van de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als dat technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor moet worden blootgelegd;
4° in geval van de situatie, vermeld in artikel 5.6.1.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-b6ab68ec5b9a37883d709caf (cited by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13.
```

### flemish-vlarem-ii-1995 p-3b4c56c273ebedf1806dface (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van brandbare vloeistoffen, bestemd voor de verwarming van gebouwen, door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-a13f0d5d316d3e7889767ba3 (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
ART. 5.17.4.2.7. (vanaf 2025-01-01)
Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Vermelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2, bestemd voor de verwarming van gebouwen van een erkende stookolietechnicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.17.4.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
```

### flemish-vlarem-ii-1995 p-be34f758add79b8a9acbefd7 (cited by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
ART. 5.17.4.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f944a07956ca007ccff8f119 (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden wordt de installatie onderworpen aan een beperkt onderzoek, omvattende indien relevant:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4.),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, overeenkomstig artikel 5.17.4.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4.);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° de controle op de doeltreffendheid van de voorzieningen ten behoeve van damprecuperatie;
9° een dichtheidsbeproeving overeenkomstig paragraaf 2, 5°, van dit artikel op de houders, vermeld in artikel 5.17.4.2.11, §6.
10° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-fcef8027ca7ba6b9d12538aa (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen.
In afwijking van het eerste lid wordt de installatie binnen de volgende periodes onderworpen aan een algemeen onderzoek voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen;
3° ten minste om de periode die 50% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als het technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor blootgelegd moet worden;
4° in geval van de situatie, vermeld in artikel 5.17.4.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet-toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk, die aanvaard is door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat om de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-04520f92d1dcb01a7a7d1822 (cited by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13.
```

### flemish-vlarem-ii-1995 p-d015b3353cb10402ca09004f (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

