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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 15ebeaf0f404ecfa44ec98e378bd26bc59c36f16"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 15ebeaf0f404ecfa44ec98e378bd26bc59c36f16"
 }
]
```

## lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8

- inputSha256: `cac392b0ea3f0a6656c509b75e569f242d61d7ecb5fec90c06da9a8f4b86189d`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-f54fceb7d24861307d2d9d17 (context), flemish-materials-decree-2011/p-78d76ba647a522155085c801 (cited), flemish-materials-decree-2011/p-5c65aaadc59b61c5ba114016 (context), flemish-materials-decree-2011/p-5c2da223b17177e19e138b40 (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (cited), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (cited), flemish-materials-decree-2011/p-32df2c1b2328b7b230b4999b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8","kind":"obligation","title":"Materials Decree art. 24 with art. 3 § 1, 4° and 6°: a producer of business waste (bedrijfsafvalstoffen, waste from an industrial, craft or scientific activity) must recover or dispose of that waste at its own cost, unless the Flemish Government provides otherwise under art. 10","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-78d76ba647a522155085c801","versionId":"1185463","versionStart":"2012-06-01","quote":"Producenten van bedrijfsafvalstoffen moeten op hun kosten de afvalstoffen een nuttige toepassing geven of verwijderen, tenzij het anders bepaald is door de Vlaamse Regering overeenkomstig artikel 10."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-ad1f9981b8ee2565b67030a9","versionId":"1548713","versionStart":"2026-08-20","quote":"4° afvalstoffenproducent : elke natuurlijke persoon of rechtspersoon wiens activiteiten afvalstoffen voortbrengen, zijnde de eerste afvalproducent, of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;"},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-38fbca2c18b9de426f196c14","versionId":"1548713","versionStart":"2026-08-20","quote":"6° bedrijfsafvalstoffen : afvalstoffen die ontstaan ten gevolge van een industriële, ambachtelijke of wetenschappelijke activiteit, en de afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;"}],"actor":{"text":"The producer of business waste: the person whose activities generate the waste (the first waste producer) or who changes its nature or composition.","evidenceIds":["e1","e2"]},"action":{"text":"Has the business waste recovered or disposed of at its own cost.","evidenceIds":["e1"]},"conditions":[{"text":"The waste is business waste: waste arising from an industrial, craft or scientific activity, or waste assimilated to it by government decree.","evidenceIds":["e3"]}],"exceptions":[{"text":"The Flemish Government may provide otherwise under art. 10.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 24 is shown in its version from 1 June 2012 and art. 3 § 1 in its version from 20 August 2026. Each quoted article appears in one version with no end date in the archive; whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Whether a contractor or its client is the producer of construction and demolition waste on a given site is not settled by these passages; art. 10 and the VLAREMA implementing rules were not read for this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-1dd0b4f8-6a69-4e02-8ac4-e18303ef1d0a

- inputSha256: `4742dbf57d9e9af770f56a4a18edaf66d5fff7f0c0f21860df2c32e07569e580`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-01ed2e4b82e6b538d3f6e15d (context), flemish-materials-decree-2011/p-3302813bbd68667fa051c72e (cited), flemish-materials-decree-2011/p-1c585c82f5ca5c676ca1f54c (cited), flemish-materials-decree-2011/p-fdb7bda90f0afd18a1d9ff4b (cited), flemish-materials-decree-2011/p-6045dc1b167827d842be17bc (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (context), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (cited), flemish-materials-decree-2011/p-32df2c1b2328b7b230b4999b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1dd0b4f8-6a69-4e02-8ac4-e18303ef1d0a","kind":"prohibition","title":"Materials Decree art. 12 §§ 1-3 (version from 18 July 2022): abandoning or managing waste, or using or consuming materials, in breach of the decree or its implementing orders is prohibited, and whoever manages waste (collection, interim storage, transport, recovery including sorting, disposal) must take all reasonably possible measures to prevent or limit danger to human health or the environment, in particular risks to water, air, soil, fauna and flora, noise or odour nuisance and damage to nature and landscape","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-3302813bbd68667fa051c72e","versionId":"1451116","versionStart":"2022-07-18","quote":"§ 1. Het is verboden afvalstoffen achter te laten of te beheren in strijd met de voorschriften van dit decreet of de uitvoeringsbesluiten ervan."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-1c585c82f5ca5c676ca1f54c","versionId":"1451116","versionStart":"2022-07-18","quote":"§ 2. Het is verboden materialen te gebruiken of te verbruiken in strijd met de voorschriften van dit decreet of de uitvoeringsbesluiten ervan."},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-fdb7bda90f0afd18a1d9ff4b","versionId":"1451116","versionStart":"2022-07-18","quote":"§ 3. De natuurlijke persoon of rechtspersoon die afvalstoffen beheert, is verplicht alle maatregelen te nemen die redelijkerwijs kunnen worden genomen om gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald risico voor water, lucht, bodem, fauna en flora, geluids- of geurhinder, schade aan natuur- en landschapsschoon te voorkomen of zoveel mogelijk te beperken."},{"id":"e4","sourceId":"flemish-materials-decree-2011","passageId":"p-38fbca2c18b9de426f196c14","versionId":"1548713","versionStart":"2026-08-20","quote":"7° beheren van afvalstoffen : het inzamelen, het tussentijds opslaan en overslaan, het vervoeren, het nuttig toepassen, met inbegrip van sortering, en het verwijderen van afvalstoffen,"}],"actor":{"text":"Any natural or legal person who manages waste, including collecting, storing in the interim, transporting, recovering (including sorting) and disposing of it.","evidenceIds":["e3","e4"]},"action":{"text":"Does not abandon or manage waste, or use materials, in breach of the decree and its implementing orders, and takes all reasonably possible measures to prevent or limit danger to people and the environment.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The risks named include water, air, soil, fauna and flora, noise or odour nuisance and damage to nature and landscape.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 12 is shown in its version from 18 July 2022 and art. 3 § 1 in its version from 20 August 2026. Each quoted article appears in one version with no end date in the archive; whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The passage of art. 12 § 1 is also cited by lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad (open burning, VLAREM II art. 6.11.1 with the art. 46 § 1 levy); this proposition covers the general duties only. The government may specify the measures of § 3 (VLAREMA), which was not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-2172a676-6e1f-4525-a76d-5d17552973bf

- inputSha256: `6e1e036db65cb8d9e53951714e5c5eec70abc870334c11e80e219b02fe369c14`
- dependencyDigests: `{}`
- passages: flemish-municipal-permit-acts-list-decree-2026-02-06/p-dae89634d07782b72dbcbe5e (context), flemish-municipal-permit-acts-list-decree-2026-02-06/p-2709d79c47a10052b0f795b0 (cited), flemish-municipal-permit-acts-list-decree-2026-02-06/p-b0f720f91e841c2228578aac (cited), flemish-municipal-permit-acts-list-decree-2026-02-06/p-cae93e02fa5c8d4094259f49 (context), flemish-municipal-permit-acts-list-decree-2026-02-06/p-3cd7602293e0f4d83969ce5c (cited), flemish-municipal-permit-acts-list-decree-2026-02-06/p-cd5b218cbf13847b77e80e65 (context), flemish-municipal-permit-acts-list-decree-2026-02-06/p-0be7c6f7e09f0ec59d86176c (context), flemish-municipal-permit-acts-list-decree-2026-02-06/p-580a8c3d2930a3bed5e8e397 (cited), flemish-municipal-permit-acts-list-decree-2026-02-06/p-2d85b8c9249b1b3e5b177af4 (context), vcro-codex/p-0b1ebeed58d3a71c17d879b1 (context), vcro-codex/p-598982f71e4140d4a06dc4f5 (cited), vcro-codex/p-2926c75157a1cb2268911a51 (cited), vcro-codex/p-1a504b44b424bd2d70709501 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2172a676-6e1f-4525-a76d-5d17552973bf","kind":"reference","title":"Flemish Government decree of 6 February 2026 on the limitative list of municipal permit duties (in force 1 March 2026): a municipal council may, only by an urban-development regulation and only for the listed acts, impose a permit duty for otherwise exempt or non-permit-bound acts: felling high-stem trees within 15 m of the dwelling or farm or company buildings, felling trees with a trunk circumference of 50 cm to 1 m inside or outside that radius (unless felled for the reasons of art. 6.1 of the permit-free acts decree), felling or grubbing inventoried woody plantings with heritage value, and listed roof and external-wall works on protected monuments and goods in protected town- and villagescapes, or on unprotected heritage in a delimited part of the territory, including replacing roofing and gutters, changing finishes, joinery, adding advertising, solar panels or solar water heaters and outdoor heat-pump and air-conditioning units; the regulation must name the points it uses and cannot deviate from their wording","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"Voor de volgende stedenbouwkundige handelingen kan de gemeenteraad met een stedenbouwkundige verordening een vergunningsplicht invoeren:"},{"id":"e2","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"1° hoogstammige bomen vellen die geen deel uitmaken van een bos, die liggen binnen een straal van maximaal vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;"},{"id":"e3","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"2° bomen vellen die op een hoogte van één meter boven het maaiveld een stamomtrek tussen 50 centimeter en één meter hebben, en die liggen buiten een straal van vijftien meter"},{"id":"e4","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"3° bomen vellen die op een hoogte van één meter boven het maaiveld een stamomtrek tussen 50 centimeter en één meter hebben, en die liggen binnen een straal van maximaal vijftien meter"},{"id":"e5","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"4° houtige beplantingen met erfgoedwaarde, opgenomen in de inventaris van landschappelijk erfgoed, vermeld in artikel 4.1.1, eerste lid, 4°, van het Onroerenderfgoeddecreet van 12 juli 2013, vellen of rooien;"},{"id":"e6","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"5° de volgende handelingen aan het dak en de buitenmuren uitgevoerd aan beschermde monumenten en aan goederen in beschermde stads- en dorpsgezichten:\na) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;\nb) het wijzigen van de kleur van de afwerkingslagen;"},{"id":"e7","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"d) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;"},{"id":"e8","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"f) het aanbrengen van publiciteitsinrichtingen;\ng) het aanbrengen van zonnepanelen of zonneboilers, of van bovengrondse onderdelen van warmtepompen en airco’s."},{"id":"e9","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"6° de handelingen, vermeld in punt 5°, uitgevoerd aan niet beschermd onroerend erfgoed. De gemeentelijke stedenbouwkundige verordening bakent het deel van het grondgebied af"},{"id":"e10","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"1° hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft;"},{"id":"e11","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"De gemeentelijke stedenbouwkundige verordening, vermeld in het eerste lid, geeft aan voor welke van de punten, vermeld in het eerste lid, 1° tot en met 6°, de gemeente in kwestie een vergunningsplicht invoert. De gemeentelijke stedenbouwkundige verordening kan daarbij niet afwijken van de tekst van die punten."},{"id":"e12","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-b0f720f91e841c2228578aac","versionId":"1539374","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e13","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-3cd7602293e0f4d83969ce5c","versionId":"1539389","quote":"Het basisprincipe hierbij is dat alleen de Vlaamse Regering bepaalt welke handelingen vergunnings-plichtig, meldingsplichtig of vrijgesteld zijn."},{"id":"e14","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-580a8c3d2930a3bed5e8e397","versionId":"1539389","quote":"Met andere woorden, aangezien voorliggend besluit in werking treedt op 1 maart 2026, dienen gemeentelijke of provinciale stedenbouwkundige verordeningen die een vergunningsplicht (of meldingsplicht) bevatten voor handelingen die niet voorkomen op de limitatieve lijst, aangepast te worden tegen 1 maart 2028.\nZijn deze niet aangepast, worden deze op dat ogenblik van rechtswege opgeheven."},{"id":"e15","sourceId":"vcro-codex","passageId":"p-598982f71e4140d4a06dc4f5","versionId":"1510519","versionStart":"2024-07-20","quote":"Een gemeentelijke stedenbouwkundige verordening kan voor het gehele grondgebied van de gemeente of voor een deel ervan, alleen een vergunningsplicht invoeren voor vrijgestelde of niet-vergunningsplichtige stedenbouwkundige handelingen die voorkomen op een door de Vlaamse Regering vast te stellen limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau."},{"id":"e16","sourceId":"vcro-codex","passageId":"p-2926c75157a1cb2268911a51","versionId":"1510520","versionStart":"2024-07-20","quote":"Bepalingen in bestaande gemeentelijke of provinciale stedenbouwkundige verordeningen die bijkomende vergunningsplichten ingevoerd hebben, die niet zijn voorzien in artikel 4.2.5, worden van rechtswege opgeheven twee jaar na de datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld."},{"id":"e17","sourceId":"vcro-codex","passageId":"p-2926c75157a1cb2268911a51","versionId":"1510520","versionStart":"2024-07-20","quote":"Bepalingen in bestaande gemeentelijke of provinciale stedenbouwkundige verordeningen die bijkomende meldingsplichten regelen, worden van rechtswege opgeheven twee jaar na de datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld."},{"id":"e18","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"c) het aanbrengen, verwijderen, vervangen of wijzigen van de textuur of samenstelling van de afwerkingslagen, inclusief het verwijderen van voegen en het hervoegen;"},{"id":"e19","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"e) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;"}],"actor":{"text":"The municipal council, which may impose the permit duty; clients and contractors carrying out the listed acts in a municipality that has done so.","evidenceIds":["e1"]},"action":{"text":"A municipality may make the listed acts subject to an environmental permit for urban-development acts only through a municipal urban-development regulation that names the points it uses, without deviating from their wording (VCRO art. 4.2.5: a municipal regulation can impose a permit duty only for exempt or non-permit-bound acts on the list set by the Flemish Government).","evidenceIds":["e1","e11","e13","e15"]},"conditions":[{"text":"Tree felling outside a forest: high-stem trees (trunk circumference of one metre at one metre above ground) within at most 15 m of the dwelling, farm dwelling or buildings, or company dwelling or buildings; and trees with a circumference between 50 cm and 1 m, inside or outside that 15 m radius. No permit duty if the trees are felled for the reasons of art. 6.1, first paragraph, 2° to 7°, of the permit-free acts decree.","evidenceIds":["e2","e3","e4","e10"]},{"text":"Felling or grubbing woody plantings with heritage value listed in the inventory of landscape heritage.","evidenceIds":["e5"]},{"text":"Roof and external-wall works on protected monuments and goods in protected town- and villagescapes: removing, replacing or changing roofing and gutters, changing the colour or texture of finishes (including repointing), external joinery, doors, windows, shutters and gates, fixed elements, wrought iron and sculpture, advertising, solar panels or solar water heaters and above-ground parts of heat pumps and air conditioners.","evidenceIds":["e6","e7","e8","e18","e19"]},{"text":"The same works on unprotected immovable heritage, only in a part of the territory the regulation delimits for its architectural, urban-planning, aesthetic, cultural, historical or scientific value.","evidenceIds":["e9"]}],"timing":[{"text":"In force 1 March 2026. Older municipal or provincial regulations: under art. 4.2.6 of the VCRO, provisions with additional permit duties not provided for in art. 4.2.5, and provisions with additional notification duties, are repealed by law two years after the date on which the Flemish Government established the list. The report to the government counts from the entry into force and gives 1 March 2028 (regulations not adapted by then lapse on that date); counted from the date of the decree, 6 February 2026, it would be 6 February 2028. The saved texts do not settle which date applies.","evidenceIds":["e12","e14","e16","e17"]}],"quantities":[{"text":"15 m radius; trunk circumference 50 cm to 1 m, or 1 m for high-stem trees, measured at 1 m above ground.","evidenceIds":["e2","e3","e10"]}],"limitations":["Archived Codex Vlaanderen text of the Flemish Government decree of 6 February 2026 on the limitative list of urban-development acts for which a municipality can impose a permit duty (flemish-municipal-permit-acts-list-decree-2026-02-06, SHA-256 b660c888…), art. 1 in its version from 1 March 2026, with the report to the government. Later amendments were not checked.","Per the report the basic principle is that only the Flemish Government decides which acts need a permit, a notification or nothing; arts. 4.2.5 and 4.2.6 of the VCRO were read on 10 December 2026 in the archived consolidation (vcro-codex, versions dated from 20 July 2024). Art. 4.2.6 counts the two years from the date on which the Flemish Government established the list, the report from the entry into force of this decree (1 March 2028); the report is explanation, not operative text, so the date of the lapse is shown with both readings and is not settled. Whether arts. 71 and 79 of the decree of 17 May 2024, which the notification amendment decree of 6 February 2026 brings into force on 1 March 2026, bear on these two VCRO articles was not checked. Art. 6.1 of the permit-free acts decree and the heritage inventories were not read for this proposition.","Whether a given municipality has adopted such a regulation, and which points it uses, is local law that is not archived.","For Flie: whether a job in a given municipality needs a permit under such a regulation depends on local rules and facts Flie cannot verify; Flie may at most record the company's own note for a site as unvalidated office data.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-340092f4-6b5b-446f-abbd-f2dfd03f2ce9

- inputSha256: `25d7dae2fd06586ac5e31e691e83f1080d2b1e0e12e025f5db6474531035c332`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-2fb9754ec9ba1e5d60dd0109 (context), flemish-materials-decree-2011/p-0f9d92228586fd74970bebc0 (cited), flemish-materials-decree-2011/p-ffcb4c20684b0f80da055998 (context), flemish-vlarema-2012/p-3193c092592ebe43b3c7d295 (context), flemish-vlarema-2012/p-223ee0b029f8dfad11e7e4e5 (cited), flemish-vlarema-2012/p-2837848adf8dbb038d22fc76 (context), flemish-vlarema-2012/p-3dfc4130cb203197cba5e1a6 (context), flemish-vlarema-2012/p-bde5aea1c8e6ae8b253fd14c (cited), flemish-vlarema-2012/p-829637951309e1486bd5123c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-340092f4-6b5b-446f-abbd-f2dfd03f2ce9","kind":"obligation","title":"Materials Decree art. 25 § 2 (version from 11 April 2021): every hand-over of business waste to a third party is made against a delivery receipt (afgiftebewijs), paper or electronic, which the holder must be able to show at any time for at least five years after the hand-over; not required when the business waste is comparable to household waste in nature, composition and quantity and is collected in one round together with household waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-0f9d92228586fd74970bebc0","versionId":"1422348","versionStart":"2021-04-11","quote":"Iedere afgifte van bedrijfsafvalstoffen als vermeld in paragraaf 1, 2° en 3°, gebeurt tegen de ontvangst van een afgiftebewijs, al dan niet in elektronische vorm. Met behoud van de toepassing van artikel 23 moeten de houders van bedrijfsafvalstoffen dat afgiftebewijs op elk moment kunnen voorleggen tot minstens vijf jaar na de datum van de afgifte van de afvalstoffen."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-0f9d92228586fd74970bebc0","versionId":"1422348","versionStart":"2021-04-11","quote":"1° de aard, samenstelling en hoeveelheid van het bedrijfsafval van de afvalstoffenproducent zijn vergelijkbaar met de aard, samenstelling en hoeveelheid van huishoudelijke afvalstoffen. De Vlaamse Regering kan hiertoe nadere regels bepalen;"},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-0f9d92228586fd74970bebc0","versionId":"1422348","versionStart":"2021-04-11","quote":"2° het bedrijfsafval van de afvalstoffenproducent wordt samen met huishoudelijk afval in één ronde ingezameld."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-223ee0b029f8dfad11e7e4e5","versionId":"1546449","versionStart":"2026-07-23","quote":"§ 4. Het identificatieformulier kan dienen als een afgiftebewijs als vermeld in artikel 25, § 2, van het Materialendecreet."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"De uitzondering op het gebruik van een identificatieformulier geldt met behoud van de verplichte afgifte van bedrijfsafvalstoffen tegen de ontvangst van een afgiftebewijs als vermeld in artikel 25 van het Materialendecreet."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"3° de zelfstandige of kleine ondernemer, die geen afvalstoffenverwerker is, met minder dan tien werknemers, die de afvalstoffen waarvan hij de producent is, naar inzamelpunten van afvalstoffen brengt;"}],"actor":{"text":"A holder of business waste that hands the waste over to a permitted or notified processor, a registered dealer or broker, or a processor in another region or country.","evidenceIds":["e1"]},"action":{"text":"Receives a delivery receipt (paper or electronic) for each hand-over and can show it at any time.","evidenceIds":["e1"]},"conditions":[{"text":"VLAREMA, as further rule: the identification form that must accompany the transport of waste can serve as this delivery receipt (art. 6.1.1.2, § 4); where VLAREMA exempts a transport from the identification form (art. 6.1.1.2, § 1, for example a self-employed person or small business with fewer than ten employees bringing its own waste to a collection point), the hand-over against a delivery receipt remains required.","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"No receipt is needed when, cumulatively, the business waste is comparable to household waste in nature, composition and quantity, and it is collected together with household waste in one round.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The receipt must be producible for at least five years after the date of the hand-over.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 25 § 2 is shown in its version from 11 April 2021. Each quoted article appears in one version with no end date in the archive; whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Art. 25 § 3 (outside the cited passage, read on second reading on 10 December 2026) lists what the receipt states: the date of hand-over, name and address of the producer or establishment the waste comes from, name and address of the person receiving it, the nature, origin, composition and quantity of the waste and the intended processing; the government may set further rules. VLAREMA art. 6.1.1.2, §§ 1 and 4 (flemish-vlarema-2012, version from 23 July 2026) was read on 10 December 2026; see the companion proposition lk-8e38aa24-6c90-4263-b3a7-ee04442d472b on the identification form. The other VLAREMA rules on the receipt's content and the art. 23 reporting duties were not read. Flie could store receipts per site as the company's own record; it would not establish compliance.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986

- inputSha256: `f7e540c5beb64c76a683451f0ebe6471420222db2c7b8b251eef15cc0d476d6d`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-ffcb4c20684b0f80da055998 (context), flemish-materials-decree-2011/p-3afe76ecf447ffae6b41cc0b (cited), flemish-materials-decree-2011/p-1b1732a9c5966f94c7547bf9 (cited), flemish-materials-decree-2011/p-79677c135239e8690c883fb3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986","kind":"obligation","title":"Materials Decree art. 30 §§ 1-2 (version from 11 April 2021): hazardous waste that is disposed of must be registered and identified; during collection, transport and temporary storage it must be properly packaged or stored and labelled under international and European rules, and every transport of hazardous waste is accompanied by an identification form (paper or electronic) with the applicable data of annex I B of Regulation (EC) No 1013/2006","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-3afe76ecf447ffae6b41cc0b","versionId":"1422349","versionStart":"2021-04-11","quote":"§ 1. Gevaarlijke afvalstoffen die worden verwijderd, moeten worden geregistreerd en geïdentificeerd."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-1b1732a9c5966f94c7547bf9","versionId":"1422349","versionStart":"2021-04-11","quote":"§ 2. Gevaarlijke afvalstoffen moeten bij de inzameling, het vervoer en de tijdelijke opslag deugdelijk zijn verpakt of opgeslagen en voorzien worden van een etiket, overeenkomstig de geldende internationale en Europese voorschriften."},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-1b1732a9c5966f94c7547bf9","versionId":"1422349","versionStart":"2021-04-11","quote":"Telkens als gevaarlijke afvalstoffen worden vervoerd, moet er een identificatieformulier bijgevoegd zijn, al dan niet in elektronische vorm, met de toepasselijke gegevens, vermeld in bijlage I B van verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen."},{"id":"e4","sourceId":"flemish-materials-decree-2011","passageId":"p-1b1732a9c5966f94c7547bf9","versionId":"1422349","versionStart":"2021-04-11","quote":"De Vlaamse Regering kan nadere regels vaststellen voor de verpakking, opslag en identificatie van gevaarlijke afvalstoffen."}],"actor":{"text":"Whoever collects, transports or temporarily stores hazardous waste (the article names no actor; it states the duty for the waste).","evidenceIds":["e2","e3"]},"action":{"text":"Packages or stores the hazardous waste properly, labels it under international and European rules, and has an identification form with each transport; hazardous waste that is disposed of is registered and identified.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The Flemish Government may set further rules on packaging, storage and identification.","evidenceIds":["e4"]}],"timing":[{"text":"The identification form accompanies every transport of hazardous waste.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 30 §§ 1-2 are shown in their version from 11 April 2021. Each quoted article appears in one version with no end date in the archive; whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Which construction waste is hazardous follows the waste list of art. 35 and the government's implementing rules, which were not read. The VLAREMA identification-form rules are covered by lk-aaf59c65-3da7-4d54-8bef-a58dee5325be and were not re-read here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5a99d39e-dc01-438d-81f1-e5a066e10c2f

- inputSha256: `23e080a1cf4de9b982bd8707df97944b6f4b7c42357fe6d7710ca4f3a4d10072`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-55e65a648a4885bedca0296e (context), flemish-materials-decree-2011/p-2871af2cc932cda388f86c84 (cited), flemish-materials-decree-2011/p-9f38f8f1cd0d22907f35b582 (cited), flemish-materials-decree-2011/p-773deac7813db52eba59570c (context), flemish-materials-decree-2011/p-c1c48b9c9c4e7c582f2c6b85 (cited), flemish-materials-decree-2011/p-2af44d057ebd9712a89bf0ce (cited), flemish-materials-decree-2011/p-0faf33b6077cdcbbe495aaa1 (context), flemish-materials-decree-2011/p-3ded1ba424b6fccc626dd39a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5a99d39e-dc01-438d-81f1-e5a066e10c2f","kind":"financial","title":"Materials Decree art. 46 § 1, first subparagraph, 2°, and second and third subparagraphs (version from 1 January 2026): abandoning waste in breach of art. 12 § 1, or storing waste not covered by an environmental permit, carries an environmental levy of 25 euro per tonne per quarter x K x D1/D2 (K = 4 hazardous, 1 other non-hazardous, 0.5 inert; D1 days of unpermitted storage, D2 days in the quarter), owed by whoever abandons or manages the waste from the day the unpermitted storage is found until the day its end or removal to a permitted facility is found; amounts are multiplied by 1.5 from 1 July 2015 and the 2° amount is indexed on the November 2022 consumer price index","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-2871af2cc932cda388f86c84","versionId":"1536886","versionStart":"2026-01-01","quote":"2° voor het achterlaten van afvalstoffen in strijd met de voorschriften van dit decreet of de uitvoeringsbesluiten ervan zoals bedoeld in artikel 12 paragraaf 1 of het opslaan van afvalstoffen als de opslag niet gedekt is door een omgevingsvergunning overeenkomstig de geldende wetgeving: 25 euro per ton per kwartaal x K x D1/D2 waarbij:"},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-2871af2cc932cda388f86c84","versionId":"1536886","versionStart":"2026-01-01","quote":"x K x D1/D2 waarbij:\nK = 4 voor gevaarlijke afvalstoffen;\nK = 1 voor andere niet-gevaarlijke afvalstoffen; K = 0,5 voor inerte afvalstoffen;"},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-2871af2cc932cda388f86c84","versionId":"1536886","versionStart":"2026-01-01","quote":"D1 = het aantal dagen dat het afval zonder vergunning wordt opgeslagen;\nD2 = het totaal aantal dagen in het betreffende kwartaal;"},{"id":"e4","sourceId":"flemish-materials-decree-2011","passageId":"p-9f38f8f1cd0d22907f35b582","versionId":"1536886","versionStart":"2026-01-01","quote":"In de gevallen vermeld in het eerste lid, 1° en 2°, is de heffingsplichtige de natuurlijke persoon of rechtspersoon die de afvalstoffen respectievelijk verbrandt, achterlaat of beheert."},{"id":"e5","sourceId":"flemish-materials-decree-2011","passageId":"p-9f38f8f1cd0d22907f35b582","versionId":"1536886","versionStart":"2026-01-01","quote":"In de gevallen, vermeld in het eerste lid, 2°, geldt de heffingsplicht voor de periode vanaf de dag van de vaststelling van de niet vergunde opslag tot en met de dag van de vaststelling van het beëindigen van de niet vergunde opslag en/of de afvoer van de afvalstoffen naar een daarvoor vergunde inrichting."},{"id":"e6","sourceId":"flemish-materials-decree-2011","passageId":"p-2af44d057ebd9712a89bf0ce","versionId":"1536886","versionStart":"2026-01-01","quote":"De bedragen van de milieuheffing, vermeld in paragraaf 1, eerste lid, 1° tot en met 19°, en paragraaf 2, eerste lid, worden vanaf 1 juli 2015 vermenigvuldigd met 1,5."},{"id":"e7","sourceId":"flemish-materials-decree-2011","passageId":"p-c1c48b9c9c4e7c582f2c6b85","versionId":"1536886","versionStart":"2026-01-01","quote":"In afwijking van het tweede lid wordt het vanaf 1 januari 2023 ingevoerde bedrag, vermeld in punt 2° van paragraaf 1, aangepast aan het indexcijfer van de consumptieprijzen met als basisindex het indexcijfer van de consumptieprijzen van november 2022, basis 1996."}],"actor":{"text":"The natural or legal person who abandons the waste or manages the unpermitted storage.","evidenceIds":["e4"]},"action":{"text":"Owes the environmental levy for abandoned waste or for waste stored without an environmental permit.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The waste is abandoned in breach of the decree (art. 12 § 1), or stored where the storage is not covered by an environmental permit.","evidenceIds":["e1"]}],"timing":[{"text":"From the day the unpermitted storage is found until the day its end, or removal of the waste to a permitted facility, is found.","evidenceIds":["e5"]},{"text":"The x 1.5 multiplier applies from 1 July 2015.","evidenceIds":["e6"]}],"quantities":[{"text":"25 euro per tonne per quarter x K x D1/D2; K = 4 for hazardous waste, 1 for other non-hazardous waste, 0.5 for inert waste; D1 the days of unpermitted storage, D2 the days in the quarter.","evidenceIds":["e1","e2","e3"]},{"text":"Multiplied by 1.5 and indexed on the consumer price index with November 2022 as base for the 2° amount.","evidenceIds":["e6","e7"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 46 is shown in its version from 1 January 2026. Each quoted article appears in one version with no end date in the archive; whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The passage p-2871af2cc932cda388f86c84 is also cited by lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad for the open-burning levy of point 1°; this proposition covers point 2° only. The indexed amount for 2026 was not computed. Whether temporary waste storage on a construction site needs an environmental permit depends on VLAREM classification and was not checked.","Second reading (10 December 2026): the x 1.5 sentence names the amounts of § 1, first subparagraph, 1° to 19°, which literally includes point 2°, while the indexation sentence speaks of the point 2° amount \"introduced from 1 January 2023\". How the multiplier and the November 2022 index combine for that amount is not worked out here and should be taken from OVAM, not computed by Flie. § 3 (zero rates) and § 4 (activities not subject to the levy) were read and name no case of abandoned or unpermitted stored waste.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-942ffa4a-d673-46aa-adf7-853fe23b2bf3

- inputSha256: `2f6456d137c3ccfcfe50db991c9b78eee8d71148bd3be2faaf40d19e7759e378`
- dependencyDigests: `{}`
- passages: flemish-klip-government-decree-2009/p-46117eb6a8d8c44265be600d (context), flemish-klip-government-decree-2009/p-4b37e4af66c436be1605b1f0 (cited), flemish-klip-government-decree-2009/p-6458ec57f80504ca7c8bfedc (cited), flemish-klip-government-decree-2009/p-88e6e5ce404998aead88acec (context), flemish-klip-government-decree-2009/p-34009547b412d9f42bfc2d0b (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-942ffa4a-d673-46aa-adf7-853fe23b2bf3","kind":"deadline","title":"KLIP implementing decree of 20 March 2009 art. 4 §§ 4-5 (version from 1 January 2016): before suspending or revoking the registration of a professional plan requester (grounds in § 2 include meeting the conditions for a fine under art. 17, 3° or 4°, of the KLIP decree), the agency notifies it electronically; it may comment within five working days, the agency decides definitively within five working days, the decision date is the effective date, a suspension lasts three months unless the agency decides otherwise, and a suspended or revoked professional falls back to private plan requester status","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-klip-government-decree-2009","passageId":"p-4b37e4af66c436be1605b1f0","versionId":"1328348","versionStart":"2016-01-01","quote":"§ 4. Als het agentschap van oordeel is dat een professionele planaanvrager of ODB zich bevindt in een van de toepassingsgevallen om tot een schorsing of opheffing van de registratie over te gaan, brengt het agentschap de desbetreffende professionele planaanvrager of ODB daarvan met een elektronisch bericht op de hoogte."},{"id":"e2","sourceId":"flemish-klip-government-decree-2009","passageId":"p-4b37e4af66c436be1605b1f0","versionId":"1328348","versionStart":"2016-01-01","quote":"De aanvrager kan dan binnen vijf werkdagen via een elektronisch bericht opmerkingen formuleren bij het voornemen van het agentschap om de registratie te schorsen of op te heffen."},{"id":"e3","sourceId":"flemish-klip-government-decree-2009","passageId":"p-4b37e4af66c436be1605b1f0","versionId":"1328348","versionStart":"2016-01-01","quote":"In het licht van die nadere toelichting of het ontbreken ervan dient het agentschap vervolgens binnen vijf werkdagen definitief te beslissen over de schorsing of opheffing en de geregistreerde professionele planaanvrager of ODB daarvan vervolgens met een elektronisch bericht op de hoogte te brengen."},{"id":"e4","sourceId":"flemish-klip-government-decree-2009","passageId":"p-4b37e4af66c436be1605b1f0","versionId":"1328348","versionStart":"2016-01-01","quote":"Als beslist wordt tot schorsing of opheffing, geldt de datum van de definitieve beslissing als datum van effectieve schorsing of opheffing."},{"id":"e5","sourceId":"flemish-klip-government-decree-2009","passageId":"p-6458ec57f80504ca7c8bfedc","versionId":"1328348","versionStart":"2016-01-01","quote":"§ 5. Een schorsing van de registratie geldt, behoudens andersluidend besluit van het agentschap, voor een periode van drie maanden."},{"id":"e6","sourceId":"flemish-klip-government-decree-2009","passageId":"p-34009547b412d9f42bfc2d0b","versionId":"1328348","versionStart":"2016-01-01","quote":"§ 2. Tot de opheffing of de schorsing van de registratie als een professionele planaanvrager kan door het agentschap worden besloten als hij voldoet aan de voorwaarden om gestraft te worden met een geldboete vermeld in artikel 17, 3°, of 4°, van het decreet van 14 maart 2008, als de registratie heeft plaatsgevonden in strijd met de procedure of voorwaarden om geregistreerd te worden of indien hij niet meer voldoet aan de definitie van professionele planaanvrager."},{"id":"e7","sourceId":"flemish-klip-government-decree-2009","passageId":"p-34009547b412d9f42bfc2d0b","versionId":"1328348","versionStart":"2016-01-01","quote":"Bij een schorsing of een opheffing van de registratie als professionele planaanvrager valt hij terug op de hoedanigheid van particuliere planaanvrager."}],"actor":{"text":"The KLIP agency, and a registered professional plan requester (or public-domain manager).","evidenceIds":["e1"]},"action":{"text":"The agency announces an intended suspension or revocation electronically, hears the professional's comments, and then decides definitively and informs it electronically; a suspended or revoked professional plan requester falls back to the status of private plan requester.","evidenceIds":["e1","e2","e3","e7"]},"conditions":[{"text":"Grounds for a professional plan requester (§ 2, context): meeting the conditions for a fine under art. 17, 3° (no or late plan request) or 4° (wrong information or misuse) of the decree, a registration made contrary to the procedure or conditions, or no longer meeting the definition.","evidenceIds":["e6"]}],"exceptions":[{"text":"A suspension lasts three months unless the agency decides otherwise.","evidenceIds":["e5"]}],"timing":[{"text":"Comments within five working days; definitive decision within five working days after that; the date of the definitive decision is the effective date.","evidenceIds":["e2","e3","e4"]},{"text":"Suspension period: three months by default.","evidenceIds":["e5"]}],"quantities":[{"text":"Five working days; three months.","evidenceIds":["e2","e3","e5"]}],"limitations":["KLIP implementing decree of the Flemish Government of 20 March 2009, Codex Vlaanderen consolidation archived with SHA-256 c0250e06…; art. 4 §§ 4 and 5 is quoted in its version from 1 January 2016. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Art. 4 § 2 is cited as context only (not an assigned passage).","Art. 4 § 2 still refers to a 'geldboete' under art. 17, 3° or 4°, while art. 17 of the decree (version from 8 September 2026) now provides a level 1 penalty; it does not mention art. 17, 3°/1 (starting before plans arrive). The regulatory register (REG-21d350fa, 6 December 2026) notes the same; how the reference now reads was not verified.","§ 4 says 'De aanvrager' for the registered professional; read here as the professional plan requester or ODB concerned.","Flie should not present a suspension risk as certain; whether grounds exist is the agency's assessment.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a5c8e824-6764-4b9c-a164-2109269ee5b5

- inputSha256: `ef2184f2675aa70bacc02c8987a35902d7a7834623b4e9c128070c1c1e9fdb18`
- dependencyDigests: `{}`
- passages: flemish-klip-government-decree-2009/p-255259dd9be7d18c7da91e6b (context), flemish-klip-government-decree-2009/p-db2c6617ca82838676bcd6f1 (cited), flemish-klip-government-decree-2009/p-88e6e5ce404998aead88acec (context), flemish-klip-government-decree-2009/p-fbe2bbfdca7758d73c122a07 (context), flemish-klip-government-decree-2009/p-67c73109b64df86c1246f1e7 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-a5c8e824-6764-4b9c-a164-2109269ee5b5","kind":"deadline","title":"KLIP implementing decree of 20 March 2009 art. 3 § 2 (version from 1 January 2016): if the agency intends to refuse a registration in KLIP (for example as professional plan requester), it notifies the applicant electronically; the applicant may within three working days give further explanation and comments, the agency then decides within three working days, and if registration is granted after all, the application date counts as the date of registration","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-klip-government-decree-2009","passageId":"p-db2c6617ca82838676bcd6f1","versionId":"1328347","versionStart":"2016-01-01","quote":"§ 2. Als het agentschap op grond van de controle van oordeel is dat de aanvrager niet voldoet aan de definities, vermeld in artikel 2 van het decreet van 14 maart 2008, of als er een opheffing is van een eerdere registratie als professionele planaanvrager of ODB en de reden hiervoor volgens het agentschap een nieuwe registratie verhindert, wordt de aanvrager door het agentschap met een elektronisch bericht op de hoogte gebracht van het voornemen om zijn registratie te weigeren."},{"id":"e2","sourceId":"flemish-klip-government-decree-2009","passageId":"p-db2c6617ca82838676bcd6f1","versionId":"1328347","versionStart":"2016-01-01","quote":"De aanvrager kan dan binnen drie werkdagen met een elektronisch bericht nadere toelichting verstrekken bij zijn aanvraag en opmerkingen formuleren bij het voornemen van het agentschap om de registratie te weigeren."},{"id":"e3","sourceId":"flemish-klip-government-decree-2009","passageId":"p-db2c6617ca82838676bcd6f1","versionId":"1328347","versionStart":"2016-01-01","quote":"In het licht van die nadere toelichting of het ontbreken ervan dient het agentschap vervolgens binnen drie werkdagen te beslissen over de registratie en de aanvrager daarvan vervolgens met een elektronisch bericht op de hoogte te brengen."},{"id":"e4","sourceId":"flemish-klip-government-decree-2009","passageId":"p-db2c6617ca82838676bcd6f1","versionId":"1328347","versionStart":"2016-01-01","quote":"Als alsnog beslist wordt tot registratie, geldt de aanvraagdatum als datum van effectieve registratie."},{"id":"e5","sourceId":"flemish-klip-government-decree-2009","passageId":"p-67c73109b64df86c1246f1e7","versionId":"1328346","versionStart":"2016-01-01","quote":"Het agentschap voert, nadat het een elektronische aanvraag tot registratie heeft ontvangen, binnen drie werkdagen een controle uit."}],"actor":{"text":"The KLIP agency, and a person applying for registration as KLB, professional plan requester or public-domain manager (ODB).","evidenceIds":["e1","e5"]},"action":{"text":"On an intended refusal the agency informs the applicant electronically; the applicant may respond, after which the agency decides and informs the applicant electronically.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Refusal is intended where the applicant does not meet the definitions of art. 2 of the decree, or where an earlier registration as professional plan requester or ODB was revoked for a reason that in the agency's view prevents a new registration.","evidenceIds":["e1"]}],"timing":[{"text":"The agency checks an electronic registration application within three working days (art. 2, context).","evidenceIds":["e5"]},{"text":"The applicant may respond within three working days; the agency decides within three working days after that.","evidenceIds":["e2","e3"]},{"text":"If registration is granted after all, the application date is the date of effective registration.","evidenceIds":["e4"]}],"quantities":[{"text":"Three working days for each step.","evidenceIds":["e2","e3","e5"]}],"limitations":["KLIP implementing decree of the Flemish Government of 20 March 2009, Codex Vlaanderen consolidation archived with SHA-256 c0250e06…; art. 3 § 2 is quoted in its version from 1 January 2016. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Art. 2 is cited as context only.","The text does not say from when the applicant's three working days run (presumably from the agency's message); that is not stated and was not verified.","Until registration, a company is a private plan requester under art. 2 § 1, 6° of the decree; what that changes in practice (handling rules, fees) was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ce4f3de3-4ec9-48cb-a5da-c0c0c405d6ac

- inputSha256: `edbc7914b1ad95de692076e5dbf9b27473cd8f7a1bbfb2099aabb09ace09ec38`
- dependencyDigests: `{}`
- passages: flemish-lez-government-decree-2016/p-8cfb456566786e9647008033 (context), flemish-lez-government-decree-2016/p-e47db4874232a40449dc291f (cited), flemish-lez-government-decree-2025-11-28/p-a354e8a9fef68c3e5fc882bc (context), flemish-lez-government-decree-2025-11-28/p-dfa4006431711e90e86b8cf9 (cited), flemish-lez-government-decree-2025-11-28/p-5eb532cb5c7e17e243841078 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ce4f3de3-4ec9-48cb-a5da-c0c0c405d6ac","kind":"exception","title":"Flemish government decree of 26 February 2016 on LEZ, art. 3, 1° (as replaced from 15 December 2025): municipal access conditions are differentiated by vehicle emissions, stricter for higher emissions, but a municipality may make an exception for ceremonial transport, for vehicles specially equipped by their construction, equipment or other permanent features for supervision, inspection or maintenance of infrastructure and installations of general interest, and for vehicles used by or for the army, police, road authority, civil protection or fire service in emergencies or rescue operations","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-lez-government-decree-2016","passageId":"p-e47db4874232a40449dc291f","versionId":"1535123","versionStart":"2025-12-15","quote":"Bij de onderwerping aan voorwaarden voor toegang tot een LEZ ter uitvoering van artikel 4, §2, van het decreet van 27 november 2015 gelden de volgende bepalingen:"},{"id":"e2","sourceId":"flemish-lez-government-decree-2016","passageId":"p-e47db4874232a40449dc291f","versionId":"1535123","versionStart":"2025-12-15","quote":"1° de toegangsvoorwaarden worden gedifferentieerd op basis van de emissie van de voertuigen, waarbij voertuigen met hogere emissies aan strengere voorwaarden worden onderworpen. Er kan op die verplichting een uitzondering gemaakt worden voor ceremonieel vervoer, voor voertuigen die door hun bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle, onderhoud van infrastructuur en installaties van algemeen belang, en voor voertuigen die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;"},{"id":"e3","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-dfa4006431711e90e86b8cf9","versionId":"1535066","versionStart":"2025-12-15","quote":"Artikel 3 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, wordt vervangen door wat volgt:"}],"actor":{"text":"A Flemish municipality setting access conditions for vehicles not admitted under the regional rules.","evidenceIds":["e1"]},"action":{"text":"Differentiates its access conditions by vehicle emissions, stricter for higher emissions, and may exempt the listed vehicle groups from that differentiation.","evidenceIds":["e2"]},"conditions":[{"text":"The rule applies to the conditions a municipality sets under art. 4 § 2 of the decree of 27 November 2015.","evidenceIds":["e1"]}],"exceptions":[{"text":"Vehicles specially equipped, by their construction, equipment or other permanent features, for supervision, inspection or maintenance of infrastructure and installations of general interest.","evidenceIds":["e2"]},{"text":"Ceremonial transport, and vehicles used by or for the army, police, road authority, civil protection or fire service in emergencies or rescue operations.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 3 as replaced by the government decree of 28 November 2025; the replaced version dated from the decree of 22 September 2023.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 26 February 2016 on low-emission zones (SHA-256 17924cb5…), which already contains the changes of the government decree of 28 November 2025 (in force 15 December 2025). Codex records, in the metadata of the 28 November 2025 decree and not in a quotable passage, an action for annulment before the Council of State (G/A 247.278/XIV-40.059) still pending; its outcome, and whether the quoted versions are still in force on 9 December 2026, were not verified.","Each municipality's own LEZ regulation (zone boundary, dates, permits, prices and fine amounts) is not part of these sources and decides how the regional framework is applied on a given street; only the Ghent and Antwerp regulations are recorded in the regulatory register.","The exception is a power of the municipality, not a regional exemption: a utility or maintenance vehicle is only exempt where the municipality's own regulation says so, and the meaning of \"specially equipped\" and \"installations of general interest\" was not verified.","Flie must not mark a company vehicle as exempt on the basis of this article; a company records the exemption or permit a city grants, with its source.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d3563df6-d2e1-4b9b-9fa0-bfe033d26e74

- inputSha256: `e319249a1928a8070ab116ea8f8521b6991fe5908c1499cc896f05cb5b8cc2b7`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-89e99f9bb5f9d0c1defb64c9 (context), flemish-materials-decree-2011/p-2fb9754ec9ba1e5d60dd0109 (cited), flemish-materials-decree-2011/p-0f9d92228586fd74970bebc0 (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (context), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (cited), flemish-materials-decree-2011/p-32df2c1b2328b7b230b4999b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d3563df6-d2e1-4b9b-9fa0-bfe033d26e74","kind":"obligation","title":"Materials Decree art. 25 § 1 (version from 11 April 2021): holders of business waste, and waste dealers and brokers, recover or dispose of it within the company where it arose under its permit or other applicable rules, or by handing it over to a person with a permit or notification for its processing or to a registered waste dealer or broker, or to a person in another region or country allowed to recover it (or to dispose of it, only if no markedly closer permitted disposal facility exists)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-2fb9754ec9ba1e5d60dd0109","versionId":"1422348","versionStart":"2021-04-11","quote":"§ 1. Houders van bedrijfsafvalstoffen en afvalstoffenmakelaars en -handelaars moeten de afvalstoffen nuttig toepassen of verwijderen :"},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-2fb9754ec9ba1e5d60dd0109","versionId":"1422348","versionStart":"2021-04-11","quote":"1° binnen de onderneming waarin de afvalstoffen zijn ontstaan of worden behandeld, in overeenstemming met de omgevingsvergunning, vermeld in artikel 11, of met de andere toepasselijke wettelijke, decretale of reglementaire voorschriften;"},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-2fb9754ec9ba1e5d60dd0109","versionId":"1422348","versionStart":"2021-04-11","quote":"2° door afgifte aan een natuurlijk persoon of rechtspersoon die overeenkomstig artikel 11 houder is van een vergunning voor de verwijdering of nuttige toepassing van de afvalstoffen, of die voldaan heeft aan de meldingsplicht, of die een geregistreerde afvalstoffenhandelaar of -makelaar is als vermeld in artikel 13;"},{"id":"e4","sourceId":"flemish-materials-decree-2011","passageId":"p-2fb9754ec9ba1e5d60dd0109","versionId":"1422348","versionStart":"2021-04-11","quote":"a) mag verwijderen als er geen merkelijk dichterbij gelegen, vergunde verwijderingsinrichting is die de afvalstoffen op een verantwoorde wijze kan verwijderen onder vergelijkbare voorwaarden;"},{"id":"e5","sourceId":"flemish-materials-decree-2011","passageId":"p-38fbca2c18b9de426f196c14","versionId":"1548713","versionStart":"2026-08-20","quote":"16° houder van afvalstoffen : de afvalstoffenproducent of de natuurlijke persoon of rechtspersoon die de afvalstoffen in zijn bezit heeft;"},{"id":"e6","sourceId":"flemish-materials-decree-2011","passageId":"p-2fb9754ec9ba1e5d60dd0109","versionId":"1422348","versionStart":"2021-04-11","quote":"3° door afgifte aan een in een ander gewest of land gevestigde natuurlijk persoon of rechtspersoon die overeenkomstig de daar geldende wetgeving de afvalstoffen :"},{"id":"e7","sourceId":"flemish-materials-decree-2011","passageId":"p-2fb9754ec9ba1e5d60dd0109","versionId":"1422348","versionStart":"2021-04-11","quote":"b) nuttig mag toepassen."}],"actor":{"text":"A holder of business waste (the producer or whoever has the waste in its possession), and waste dealers and brokers.","evidenceIds":["e1","e5"]},"action":{"text":"Recovers or disposes of the waste only by one of the listed routes: within the company where it arose or is treated, in line with its environmental permit or other rules; or by handing it to a person holding a permit or having notified for its processing, or to a registered waste dealer or broker.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Handing over to a person in another region or country is allowed if that person may recover the waste there, or may dispose of it when no markedly closer permitted disposal facility can do so responsibly under comparable conditions.","evidenceIds":["e6","e4","e7"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 25 § 1 is shown in its version from 11 April 2021 and art. 3 § 1 in its version from 20 August 2026. Each quoted article appears in one version with no end date in the archive; whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Art. 11 (permit and notification duty for processing) and art. 13 (register) are only cross-referenced here; how a site skip or container service fits these routes depends on VLAREMA and the processor's permit, which were not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-materials-decree-2011 p-f54fceb7d24861307d2d9d17 (context by lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8)

```text
De producenten van bedrijfsafvalstoffen houden een chronologisch afvalstoffenregister bij waarin onder meer de aard, oorsprong, samenstelling, hoeveelheid, bestemming en wijze van nuttige toepassing of verwijdering van de afvalstoffen worden vermeld. De Vlaamse Regering stelt de nadere regels vast voor de inhoud en de structuur van het afvalstoffenregister.
De producenten van bedrijfsafvalstoffen melden sommige gegevens uit het afvalstoffenregister aan de OVAM. De Vlaamse Regering bepaalt welke gegevens op welke wijze gemeld worden. Ze kan de melding laten doen via het integraal milieujaarverslag, vermeld in artikel 3.5.3 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
De Vlaamse Regering kan bepaalde categorieën van producenten ontslaan van de verplichtingen, vermeld in het eerste en het tweede lid, wegens de geringe hoeveelheden en de geringe schadelijkheidsgraad van de door hen voortgebrachte afvalstoffen.
```

### flemish-materials-decree-2011 p-78d76ba647a522155085c801 (cited by lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8)

```text
Producenten van bedrijfsafvalstoffen moeten op hun kosten de afvalstoffen een nuttige toepassing geven of verwijderen, tenzij het anders bepaald is door de Vlaamse Regering overeenkomstig artikel 10.
```

### flemish-materials-decree-2011 p-5c65aaadc59b61c5ba114016 (context by lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8)

```text
De gemeenten en verenigingen van gemeenten kunnen met de OVAM overeenkomsten sluiten om de organisatie van de selectieve ophaling of inzameling van huishoudelijke afvalstoffen te bevorderen of te begeleiden.
De provincies kunnen, binnen het kader van het Vlaamse afvalstoffenbeleid, ondersteunende initiatieven en acties aanbieden die gericht zijn op concrete realisaties op het terrein.
```

### flemish-materials-decree-2011 p-5c2da223b17177e19e138b40 (context by lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8)

```text
§ 8. Vanaf 1 januari 2019 worden de bedragen, vermeld in paragraaf 1, 16°, 16° /1, 17° en 17° /1, en geïndexeerd overeenkomstig de bepalingen van paragraaf 5, met 4 euro per ton verminderd, meer bepaald in de gevallen dat de betreffende afvalstoffen per trein worden aangevoerd. Vanaf 1 januari 2023 wordt in dezelfde gevallen de heffing met 12 euro per ton verminderd. Het bedrag van 12 euro per ton word aangepast aan het indexcijfer van de consumptieprijzen met als basisindex het indexcijfer van de consumptieprijzen van november 2022, basis 1996. Het bedrag wordt jaarlijks automatisch geïndexeerd op 1 januari van elk jaar.
```

### flemish-materials-decree-2011 p-ad1f9981b8ee2565b67030a9 (cited by lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8, lk-1dd0b4f8-6a69-4e02-8ac4-e18303ef1d0a, lk-d3563df6-d2e1-4b9b-9fa0-bfe033d26e74)

```text
§ 1. In dit decreet wordt verstaan onder :
1° afvalstof : elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen. Worden niet als afvalstoffen beschouwd :
a) gasvormige effluenten die in de atmosfeer worden uitgestoten, en koolstofdioxide dat wordt afgevangen en getransporteerd met het oog op geologische opslag, en dat geologisch is opgeslagen overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond, dan wel op grond van artikel 37, tweede lid, van het decreet van 8 mei 2009 betreffende de diepe ondergrond buiten het toepassingsgebied van dit laatstgenoemde decreet valt;
b) dierlijke mest als vermeld in het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen;
c) afvalwater dat voldoet aan de geldende lozingsvoorwaarden zoals opgenomen in, hetzij de omgevingsvergunning van de producent van het afvalwater, hetzij in de van toepassing zijnde algemene of sectorale voorwaarden inzake lozing van dat afvalwater in oppervlaktewater, zoals vermeld in het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, en dat nuttig wordt gebruikt in een productieproces;
d) huishoudelijk en bedrijfsafvalwater dat overeenkomstig de bepalingen van het decreet van 24 januari 1984 inzake het grondwaterbeheer en van het decreet van 25 april 2014 betreffende de omgevingsvergunning indirect wordt geloosd in het grondwater;
e) onuitgegraven bodem, met inbegrip van duurzaam met de bodem verbonden gebouwen;
f) radioactieve afvalstoffen, voor zover ze niet als vrijgegeven afvalstoffen worden beschouwd als vermeld in het samenwerkingsakkoord tussen de federale Staat en de Gewesten van 17 oktober 2002 met betrekking tot het beheer van vrijgegeven afvalstoffen;
g) stoffen die bestemd zijn voor gebruik als voedermiddelen als vermeld in artikel 3, lid 2, g), van verordening (EG) nr. 767/2009 van het Europees Parlement en de Raad van 13 juli 2009 betreffende het in de handel brengen en het gebruik van diervoeders, tot wijziging van Verordening (EG) nr. 1831/2003 van het Europees Parlement en de Raad en tot intrekking van Richtlijn 79/373/EEG van de Raad, Richtlijn 80/511/EEG van de Commissie, Richtlijnen 82/471/EEG, 83/228/EEG, 93/74/EEG, 93/113/EG en 96/25/EG van de Raad en Beschikking 2004/217/EG van de Commissie, en die geen dierlijke bijproducten bevatten of daaruit bestaan;
h) het gebruik van teruggewonnen water waarvoor een toelating voor gebruik werd afgeleverd of waarvoor een melding met aktename gebeurde overeenkomstig het besluit van de Vlaamse regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water;
i) ongezuiverd afvalwater, uitgezonderd afvalwater van afvalverwerkende activiteiten, dat met het oog op de zuivering en lozing ervan, vervoerd wordt tussen twee bedrijven die behoren tot dezelfde vennootschapsgroep;
j) het al dan niet verontreinigde water dat wordt geloosd in een oppervlaktewater of in de openbare waterzuiveringsstructuur. In deze context wordt de in-situbehandeling, met inbegrip van de ontwatering van het ter plaatse geproduceerde slib, die bedoeld is om dat water in overeenstemming te brengen met de milieuvoorwaarden die gelden voor de lozing, niet als een afvalstoffenverwerking aanzien;
k) bemalingswater zoals gedefinieerd in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne dat terug in de ondergrond gebracht of nuttig gebruikt wordt overeenkomstig de bepalingen van titel II van VLAREM;
2° afvalstoffenhandelaar : iedere onderneming die als verantwoordelijke optreedt bij het aankopen en vervolgens verkopen van afval, met inbegrip van handelaars die de afvalstoffen niet fysiek in hun bezit hebben;
3° afvalstoffenmakelaar : iedere onderneming die ten behoeve van anderen de verwijdering of de nuttige toepassing van afvalstoffen organiseert, met inbegrip van makelaars die de afvalstoffen niet fysiek in hun bezit hebben;
4° afvalstoffenproducent : elke natuurlijke persoon of rechtspersoon wiens activiteiten afvalstoffen voortbrengen, zijnde de eerste afvalproducent, of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;
5° afvalstoffenverwerking : nuttige toepassing of verwijdering, met inbegrip van voorbereidende handelingen die aan nuttige toepassing of verwijdering voorafgaan;
5° /1 asbesthoudende materialen:
a) materialen die op basis van voorkennis en een beoordeling met het blote oog of op basis van een geldige monstername en analyse asbest bevatten;
b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;
```

### flemish-materials-decree-2011 p-38fbca2c18b9de426f196c14 (cited by lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8, lk-1dd0b4f8-6a69-4e02-8ac4-e18303ef1d0a, lk-d3563df6-d2e1-4b9b-9fa0-bfe033d26e74)

```text
5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een beoordeling met het blote oog mogelijk asbest bevatten;
6° bedrijfsafvalstoffen : afvalstoffen die ontstaan ten gevolge van een industriële, ambachtelijke of wetenschappelijke activiteit, en de afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
7° beheren van afvalstoffen : het inzamelen, het tussentijds opslaan en overslaan, het vervoeren, het nuttig toepassen, met inbegrip van sortering, en het verwijderen van afvalstoffen, met inbegrip van het houden van toezicht op die handelingen en het uitvoeren van de nazorg voor de stortplaatsen na sluiting, en met inbegrip van activiteiten van afvalstoffenhandelaars of -makelaars;
8° beste beschikbare technieken: beste beschikbare technieken als vermeld bij of krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning;
9° bijzondere afvalstoffen : huishoudelijke, gevaarlijke, bedrijfsafvalstoffen of andere afvalstoffen die wegens hun aard, samenstelling, herkomst of verwerking een bijzondere regeling behoeven. De Vlaamse Regering kan bepalen welke afvalstoffen als bijzondere afvalstoffen worden beschouwd;
9° /1 bioafval: biologisch afbreekbaar tuin-en plantsoenafval, levensmiddelen-en keukenafval van huishoudens, kantoren, restaurants en andere voedingsdiensten, groothandels, kantines, cateringfaciliteiten en winkels, en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
10° de OVAM : de Openbare Vlaamse Afvalstoffenmaatschappij, vermeld in artikel 10.3.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
11° gemengd stedelijk afval : huishoudelijk afval, alsmede bedrijfs-, industrieel en institutioneel afval dat qua aard en samenstelling te vergelijken is met huishoudelijk afval, behoudens de in bijlage van beschikking 2000/532/EG onder 20 01 genoemde fracties die afzonderlijk aan de bron worden ingezameld, en de onder 20 02 van die bijlage genoemde andere afvalstoffen;
12° gescheiden inzameling : de inzameling waarbij een afvalstroom gescheiden wordt naar soort en aard van het afval om een specifieke behandeling te vergemakkelijken;
13° gevaarlijke afvalstoffen : afvalstoffen die een bijzonder gevaar voor de gezondheid van de mens of voor het milieu opleveren of kunnen opleveren of die in speciale inrichtingen verwerkt moeten worden. De Vlaamse Regering bepaalt welke afvalstoffen als gevaarlijke afvalstoffen worden beschouwd overeenkomstig de geldende Europese voorschriften;
14° grondstofverklaring : een verklaring afgeleverd door de Vlaamse overheid waarin wordt gesteld dat een bepaald materiaal niet of niet meer als een afvalstof moet worden beschouwd, eventueel gekoppeld aan een aantal randvoorwaarden;
15° hergebruik : elke handeling waarbij voorwerpen of componenten van voorwerpen die geen afvalstoffen zijn, opnieuw worden gebruikt voor hetzelfde doel als dat waarvoor zij waren bedoeld;
16° houder van afvalstoffen : de afvalstoffenproducent of de natuurlijke persoon of rechtspersoon die de afvalstoffen in zijn bezit heeft;
17° huishoudelijke afvalstoffen : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding en afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
18° inzameling : het verzamelen van afvalstoffen, inclusief de voorlopige sortering en de voorlopige opslag van afvalstoffen, om deze daarna te vervoeren naar een afvalverwerkingsinstallatie;
19° levenscyclusdenken : een benadering waarbij wordt gekeken naar de effecten die optreden tijdens de hele levenscyclus van een materiaal;
19° /1 levensmiddelenafval: alle levensmiddelen als vermeld in artikel 2 van verordening (EG) nr. 178/2002 van het Europees Parlement en de Raad van 28 januari 2002 tot vaststelling van de algemene beginselen en voorschriften van de levensmiddelenwetgeving, tot oprichting van een Europese Autoriteit voor voedselveiligheid en tot vaststelling van procedures voor voedselveiligheidsaangelegenheden, die afvalstoffen zijn geworden;
20° lokale besturen : provincies, provinciebedrijven, gemeenten, gemeentebedrijven en intergemeentelijke samenwerkingsverbanden;
21° materiaal : elke stof die wordt of is ontgonnen, gewonnen, geteeld, verwerkt, geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw verwerkt, of elk voorwerp dat wordt geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw gebruikt, inclusief de daaruit ontstane afvalstoffen;
22° materiaalkringloop : het geheel van opeenvolgende handelingen in een levenscyclus of stofstroom, gaande van de ontginning of winning en teelt, over de verwerking, de productie, de distributie, de opslag of overslag, het transport, het gebruik en hergebruik, de afdanking, de verwijdering en het eventueel opnieuw inzetten waarbij een of meer materialen, bedoeld of onbedoeld, worden doorgegeven van de ene fase in de levenscyclus naar een andere;
```

### flemish-materials-decree-2011 p-32df2c1b2328b7b230b4999b (context by lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8, lk-1dd0b4f8-6a69-4e02-8ac4-e18303ef1d0a, lk-d3563df6-d2e1-4b9b-9fa0-bfe033d26e74)

```text
22° /1 niet-gevaarlijke afvalstof: een afvalstof die geen gevaarlijke afvalstof is;
23° nuttige toepassing : elke handeling met als voornaamste resultaat dat afvalstoffen een nuttig doel dienen door hetzij in de betrokken installatie, hetzij in de ruimere economie andere materialen te vervangen die anders voor een specifieke functie zouden zijn gebruikt, of waardoor de afvalstof voor die functie wordt klaargemaakt, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
24° preventie : maatregelen die worden genomen voordat een stof of voorwerp afvalstof is geworden, ter vermindering van :
a) de hoeveelheid afvalstoffen, inclusief via het hergebruik van voorwerpen of de verlenging van de levensduur van voorwerpen;
b) de negatieve gevolgen van de geproduceerde afvalstoffen voor het milieu en de menselijke gezondheid;
c) het gehalte aan schadelijke stoffen in materialen;
25° recyclage : elke nuttige toepassing waardoor afvalstoffen opnieuw worden bewerkt tot producten of stoffen, voor het oorspronkelijke doel of voor een ander doel. Dat omvat het opnieuw bewerken van organisch afval, maar het omvat niet energieterugwinning, noch het opnieuw bewerken tot materialen die bestemd zijn om te worden gebruikt als brandstof of als opvulmateriaal;
25° /1 regeling voor uitgebreide producentenverantwoordelijkheid: een reeks maatregelen die de Vlaamse Regering conform artikel 21 vaststelt om ervoor te zorgen dat producenten van producten de financiële of financiële en organisatorische verantwoordelijkheid dragen voor het beheer van de afvalfase in de levenscyclus van een product;
25° /2 stedelijk afval: gemengd afval en gescheiden ingezameld afval van huishoudens, met inbegrip van papier en karton, glas, metaal, plastic, bioafval, hout, textiel, verpakkingen, afgedankte elektrische en elektronische apparatuur, afgedankte batterijen en accu's, grofvuil, met inbegrip van matrassen en meubels, en gemengd afval en gescheiden ingezameld afval uit andere bronnen dan de voormelde bronnen als de aard en samenstelling van dat afval vergelijkbaar zijn met de aard en samenstelling van afval van huishoudens. Stedelijk afval omvat geen afval van productie, landbouw, bosbouw, visserij, septische tanks en het riolerings- en zuiveringsstelsel, met inbegrip van zuiveringsslib, afgedankte voertuigen of bouw- en sloopafval;
26° verwijdering : iedere handeling die geen nuttige toepassing is, zelfs indien de handeling er in tweede instantie toe leidt dat stoffen of energie worden teruggewonnen, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
27° voorbereiding voor hergebruik : elke nuttige toepassing die bestaat uit het controleren, schoonmaken of repareren, waarbij voorwerpen of componenten van voorwerpen die afvalstoffen zijn geworden, worden klaargemaakt zodat ze kunnen worden hergebruikt zonder dat verdere voorbehandeling nodig is.
De definitie, vermeld in het eerste lid, 25° /2, doet geen afbreuk aan de toewijzing van verantwoordelijkheden voor afvalbeheer aan publieke of private actoren.
```

### flemish-materials-decree-2011 p-01ed2e4b82e6b538d3f6e15d (context by lk-1dd0b4f8-6a69-4e02-8ac4-e18303ef1d0a)

```text
§ 5. De gegevens die in het kader van paragraaf 1 tot en met 4 van dit artikel gemeld worden aan de OVAM of uitgewisseld worden met de OVAM, vormen de basis van het materialeninformatiesysteem.
De Vlaamse Regering kan nadere regels opleggen over de modaliteiten voor de opmaak, het beheer en het gebruik van het materialeninformatiesysteem.
In dit artikel wordt verstaan onder het materialeninformatiesysteem: een systeem dat bestaat uit een ICT-toepassing, een databank en een dataplatform met gegevens over afvalstoffen en materialen ten behoeve van het traceren door de OVAM en de toezichthouders van afvalstoffen en materialen, het opvolgen van de sluiting van materiaalkringlopen, het voldoen aan Vlaamse, Europese en internationale rapporteerverplichtingen, en het bepalen van het aandeel afval dat gerecycleerd, gestort, verbrand of op een andere manier verwerkt wordt.
Omdat het materialeninformatiesysteem commercieel vertrouwelijke gegevens bevat, neemt de OVAM passende technische en organisatorische maatregelen die nodig zijn voor de bescherming van deze commercieel vertrouwelijke gegevens.
Deze maatregelen zullen een passend beveiligingsniveau verzekeren rekening houdend, enerzijds, met de stand van de techniek ter zake en de kosten voor het toepassen van de maatregelen en, anderzijds, met de aard van de te beveiligen gegevens en de potentiële risico's.
```

### flemish-materials-decree-2011 p-3302813bbd68667fa051c72e (cited by lk-1dd0b4f8-6a69-4e02-8ac4-e18303ef1d0a)

```text
§ 1. Het is verboden afvalstoffen achter te laten of te beheren in strijd met de voorschriften van dit decreet of de uitvoeringsbesluiten ervan.
```

### flemish-materials-decree-2011 p-1c585c82f5ca5c676ca1f54c (cited by lk-1dd0b4f8-6a69-4e02-8ac4-e18303ef1d0a)

```text
§ 2. Het is verboden materialen te gebruiken of te verbruiken in strijd met de voorschriften van dit decreet of de uitvoeringsbesluiten ervan.
```

### flemish-materials-decree-2011 p-fdb7bda90f0afd18a1d9ff4b (cited by lk-1dd0b4f8-6a69-4e02-8ac4-e18303ef1d0a)

```text
§ 3. De natuurlijke persoon of rechtspersoon die afvalstoffen beheert, is verplicht alle maatregelen te nemen die redelijkerwijs kunnen worden genomen om gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald risico voor water, lucht, bodem, fauna en flora, geluids- of geurhinder, schade aan natuur- en landschapsschoon te voorkomen of zoveel mogelijk te beperken.
De Vlaamse Regering kan die maatregelen nader omschrijven.
```

### flemish-materials-decree-2011 p-6045dc1b167827d842be17bc (context by lk-1dd0b4f8-6a69-4e02-8ac4-e18303ef1d0a)

```text
§ 4. De natuurlijke persoon of rechtspersoon die asbesthoudende materialen beheert, is verplicht alle maatregelen te nemen die redelijkerwijs kunnen worden genomen om het gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald het risico voor water, lucht en bodem te voorkomen of zoveel mogelijk te beperken.
De Vlaamse Regering kan de maatregelen, vermeld in het eerste lid, nader omschrijven.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-dae89634d07782b72dbcbe5e (context by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- de Vlaamse Codex Ruimtelijke Ordening, artikel 4.2.5, vervangen bij decreet het decreet van 17 mei 2024.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 17 juni 2025.
- De Strategische Adviesraad Ruimtelijke Ordening - Onroerend Erfgoed heeft advies gegeven op 27 augustus 2025.
- De Raad van State heeft advies nr. 78.589/1 gegeven op 24 december 2025, met toepassing van artikel 84, §1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-2709d79c47a10052b0f795b0 (cited by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Voor de volgende stedenbouwkundige handelingen kan de gemeenteraad met een stedenbouwkundige verordening een vergunningsplicht invoeren:
1° hoogstammige bomen vellen die geen deel uitmaken van een bos, die liggen binnen een straal van maximaal vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;
2° bomen vellen die op een hoogte van één meter boven het maaiveld een stamomtrek tussen 50 centimeter en één meter hebben, en die liggen buiten een straal van vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen en die geen deel uitmaken van een bos. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;
3° bomen vellen die op een hoogte van één meter boven het maaiveld een stamomtrek tussen 50 centimeter en één meter hebben, en die liggen binnen een straal van maximaal vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen en die geen deel uitmaken van een bos. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;
4° houtige beplantingen met erfgoedwaarde, opgenomen in de inventaris van landschappelijk erfgoed, vermeld in artikel 4.1.1, eerste lid, 4°, van het Onroerenderfgoeddecreet van 12 juli 2013, vellen of rooien;
5° de volgende handelingen aan het dak en de buitenmuren uitgevoerd aan beschermde monumenten en aan goederen in beschermde stads- en dorpsgezichten:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het wijzigen van de kleur van de afwerkingslagen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van de textuur of samenstelling van de afwerkingslagen, inclusief het verwijderen van voegen en het hervoegen;
d) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
e) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
f) het aanbrengen van publiciteitsinrichtingen;
g) het aanbrengen van zonnepanelen of zonneboilers, of van bovengrondse onderdelen van warmtepompen en airco’s.
6° de handelingen, vermeld in punt 5°, uitgevoerd aan niet beschermd onroerend erfgoed. De gemeentelijke stedenbouwkundige verordening bakent het deel van het grondgebied af dat omwille van zijn architectonische, stedenbouwkundige, esthetische, culturele, historische of wetenschappelijke waarde, aan de vergunningsplicht onderworpen wordt. De afbakening kan per gebied, per straatwand, per kadastraal perceel of op een andere wijze gebeuren.
In het eerste lid wordt verstaan onder:
1° hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft;
2° Stedenbouwkundig Vrijstellingenbesluit: het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is.
De gemeentelijke stedenbouwkundige verordening, vermeld in het eerste lid, geeft aan voor welke van de punten, vermeld in het eerste lid, 1° tot en met 6°, de gemeente in kwestie een vergunningsplicht invoert. De gemeentelijke stedenbouwkundige verordening kan daarbij niet afwijken van de tekst van die punten.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-b0f720f91e841c2228578aac (cited by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-cae93e02fa5c8d4094259f49 (context by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-3cd7602293e0f4d83969ce5c (cited by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
VERSLAG AAN DE VLAAMSE REGERING
1. Kadering
Op 17 mei 2024 bekrachtigde de Vlaamse Regering het Verzameldecreet Omgeving 2024.[1]
Dit decreet wijzigde de mogelijkheden voor overheden om via verordeningen een lokaal ruimtelijk beleid te voeren.
De memorie van toelichting bij dit Verzameldecreet Omgeving 2024[2] geeft aan dat de situatie, waarbij een lokaal bestuur via een stedenbouwkundige verordening quasi ongeremd bijkomende meldings- of vergunningsplichten kon invoeren, tot een enorme complexiteit van potentieel 300 verschillende regeltjes voor vrijstellingen en meldingsplichtige handelingen leidde.
Hierdoor zien burgers en bedrijven door de bomen het bos niet meer.
Zo bestaat er op vandaag in heel wat gemeenten een specifieke vergunningsplicht met betrekking tot het vellen van bomen en houtige beplantingen. Ook rond erfgoed hebben heel wat steden en gemeenten een strengere regeling en extra vergunningsplichten.
Dit leidt ook vaak tot willekeur, onbegrip en zelfs inbreuken, omdat de van toepassing zijnde regels niet of onvoldoende duidelijk zijn.
Daar waar in gemeente X een melding volstaat, zal in gemeente Y hiervoor een vergunningsaanvraag ingediend moeten worden, vaak met bijkomende stukken.
Het Verzameldecreet Omgeving 2024 voorziet dan ook in een systeem dat de principes van duidelijkheid en uniformiteit combineert met lokale autonomie en maatwerk, waarbij inspiratie werd gezocht bij de regeling inzake Onroerend Erfgoed en de gemeentelijke toelatingsplichten.
Het basisprincipe hierbij is dat alleen de Vlaamse Regering bepaalt welke handelingen vergunnings-plichtig, meldingsplichtig of vrijgesteld zijn. Gemeenten kunnen slechts in beperkte mate een vergunningsplicht invoeren voor die vrijgestelde of niet-vergunningsplichtige stedenbouwkundige handelingen die opgelijst worden door de Vlaamse Regering.
Gemeenten die dit wensen, kunnen uit de opgelijste handelingen die handelingen kiezen waarvoor zij voor (delen van) hun grondgebied een vergunningsplicht willen invoeren.
Gemeenten kunnen alleen kiezen uit de handelingen opgenomen in deze limitatieve lijst.
Gemeenten die een bijkomende vergunningsplicht wensen in te voeren, kunnen die alleen doen via een stedenbouwkundige verordening.
Hierbij wordt gewezen op een andere wijziging die het Verzameldecreet Omgeving 2024 aanbracht, met name de vooropgestelde heroriëntatie van het systeem van vrijstellingen en meldingen bij de stedenbouwkundige vergunningsplicht.
Zo worden meldingen geheroriënteerd naar die tijdelijke handelingen waarvoor een melding gewenst is.[3] Tegelijkertijd wordt ook het toepassingsgebied van de vrijstellingen herbekeken, deze zullen betrekking hebben op occasionele handelingen en de zeer frequent voorkomende handelingen met een beperkte impact.[4]
Voorliggend besluit inzake de limitatieve lijst gemeentelijke vergunningsplichten moet samen gelezen worden met de wijzigingen aan het Stedenbouwkundig Vrijstellingenbesluit en het Meldingsbesluit.
2. Handelingen waarvoor de gemeente een vergunningsplicht kan invoeren
Bomen vellen
Door het geldende Stedenbouwkundige Vrijstellingenbesluit is er een vergunningsplicht voor het vellen van hoogstammige bomen, verder dan vijftien meter gelegen van de betrokken woning van de persoon die de boom wil vellen.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-cd5b218cbf13847b77e80e65 (context by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Dit geldt tenzij er beroep kan gedaan worden op een andere vrijstelling, opgenomen in artikel 6.1, 2° tot en met 7°, van het Stedenbouwkundige Vrijstellingenbesluit.
Ligt de hoogstammige boom op minder dan vijftien meter van de woning, dan geldt in principe een vrijstelling.
Meerdere gemeenten vinden dit te soepel en willen een uitgebreidere vergunningsplicht. Vaak hebben ze via verordeningen reeds een vergunningsplicht ingevoerd rond het vellen van bomen. Deze verordeningen zijn zeer verscheiden van aard, zodat het aangewezen is om met de limitatieve lijst meer uniformiteit te verkrijgen. Er worden dan ook drie mogelijkheden om te verstrengen voorzien.
1° Gemeenten kunnen het vellen van hoogstammige bomen, dichter bij de woning, vergunningsplichtig maken.
2° Gemeenten kunnen het vellen van dunnere bomen (50 cm tot 1 meter omtrek), op minstens vijftien meter afstand van woningen, vergunningsplichtig maken. Dit geldt ook als er op het perceel geen woning aanwezig is.
3° Het vellen van dunnere bomen kan ook vergunningsplichtig worden gemaakt op minder dan vijftien meter van de woning.
Dit wordt geïllustreerd in de tekening hieronder, waarbij een dik punt een hoogstammige boom voorstelt en een dun punt een boom met diameter tussen 50 cm en 1 meter.
Ook combinaties van deze punten zijn mogelijk. Logische mogelijkheden en combinaties lijken:
Extra vergunningsplicht voor alle bomen (punten 1°, 2° en 3°)
Extra vergunningsplicht voor alle bomen 1° en 2°, en dus niet voor de dunnere bomen vlakbij woningen
Extra vergunningsplicht voor alleen bomen 1°
Extra vergunningsplicht voor alleen bomen 2°
Volgende mogelijkheden lijken minder logisch maar zijn niet strikt verboden:
Extra vergunningsplicht voor alleen bomen 3°
Extra vergunningsplicht voor alleen bomen 1° en 3°
Extra vergunningsplicht voor alleen bomen 2° en 3°
Het lijkt immers logisch om strenger te zijn naar het vellen van bomen die verder verwijderd zijn van woningen dan voor deze vlak bij woningen.
Houtige beplantingen met erfgoedwaarde vellen of rooien (punt 4°)
Ook wat houtige beplantingen met erfgoedwaarde betreft voelen sommige gemeenten de nood om bijkomende vergunningsplichten in te voeren.
De erfgoedwaarde van deze beplantingen is dan bepalend voor de vergunningsplicht, en niet de stamomtrek of de afstand tot een vergunde woning (zoals in punten 1°, 2° en 3° van voorliggend besluit). Alle lokale besturen zijn sinds 2017 bevoegd voor het inventariseren van houtige beplantingen met erfgoedwaarde/landschappelijk erfgoed. Gemeenten die erkend zijn als onroerend erfgoedgemeente zijn er sinds 2023 zelfs toe verplicht en beschikken over de mogelijkheid om deze inventaris vast te stellen. De vaststelling van deze inventaris brengt volgens het Onroerenderfgoeddecreet een zorg- en motiveringsplicht met zich mee, maar heeft geen impact op het al dan niet vergunningsplichtig zijn van het vellen of rooien van onroerende goederen die zijn opgenomen in de vastgestelde inventaris van landschappelijk erfgoed. Desalniettemin zetten veel gemeenten in op het inventariseren van houtig erfgoed. De mogelijkheid tot het invoeren van een eventuele vergunningsplicht stelt steden en gemeenten in staat in te zetten op het behoud van of de zorg voor bepaalde waardevolle bomen en struiken. Voorwaarde is wel dat deze beplantingen zijn opgenomen in de inventaris van landschappelijk erfgoed, die onderdeel vormt van de Inventaris Onroerend Erfgoed, de centrale referentiedatabank van onroerend erfgoed in Vlaanderen. Alle goederen waaraan het thema “houtige beplantingen met erfgoedwaarde," is of wordt toegekend, vallen onder het toepassingsgebied van deze bepaling (punt 4° in het BVR). Dit betekent niet dat deze houtkanten en bomen niet meer kunnen verdwijnen. Het vellen of rooien kan immers vergund worden als dit verantwoord is.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-0be7c6f7e09f0ec59d86176c (context by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Handelingen aan beschermd onroerend erfgoed of erfgoed met architectonische, stedenbouwkundige, esthetische, culturele, historische of wetenschappelijke waarde
Ook wat erfgoed betreft voelen sommige gemeenten de nood om bijkomende vergunningsplichten in te voeren. De regeling inzake onroerend erfgoed biedt reeds mogelijkheden maar die worden amper gebruikt omwille van de zwaarheid van de procedure.
Daarom worden hier twee mogelijkheden ingevoerd.
De mogelijkheid van punt 5° betreft wijzigingen aan beschermd onroerend erfgoed. Een gemeente die hiervoor kiest maakt deze handelingen, die normalerwijze enkel een erfgoed-machtiging behoeven, omgevingsvergunningsplichtig.
Deze handelingen stemmen overeen met de handelingen vermeld in hoofdstuk 4, afdeling 2, onderafdeling 2 van het Onroerenderfgoedbesluit.
Dit zijn de handelingen aan één of meerdere onroerende goederen in een vast te stellen inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013 waarvoor erkende onroerenderfgoedgemeenten een toelatingsplicht kunnen opleggen.
Aan de opsomming is enkel een bijkomend punt inzake zonnepanelen en zonneboilers toegevoegd. Stekkerzonnepanelen en zonneboilers kunnen het straatbeeld sterk beïnvloeden, maar deze installaties worden soms niet nagelvast aan de gevel of het balkon bevestigd, maar er los aan bevestigd en vallen dus in dat geval niet onder de andere punten.
De mogelijkheid van punt 6° voert een vergelijkbare vergunningsplicht in voor niet beschermd onroerend erfgoed. Dit wordt door de gemeente aangeduid in de verordening en kan dus ook over andere gebouwen dan geïnventariseerd onroerend erfgoed gaan. Dit is zeker aangewezen gelet op de ouderdom van de inventarissen in bepaalde streken. Recenter, visueel interessant erfgoed is vaak nog niet in de inventaris opgenomen.
Let wel, hierbij wordt verduidelijkt dat de afbakening door de gemeente slechts voor een deel van het grondgebied mag gebeuren. Wordt de vergunningsplicht ingevoerd voor deze handelingen uitgevoerd aan niet beschermd onroerend erfgoed, dient de gemeentelijke stedenbouwkundige verordening duidelijk het deel van het grondgebied af te bakenen waarop de vergunningsplicht geldt, alsook de redenen hiervoor. Als de gemeente er voor zou kunnen opteren om deze vergunningsplicht voor wijzigen van gevels op haar hele grondgebied in te voeren, doorkruist zij de administratieve vereenvoudiging die de Vlaamse Regering heeft gewenst voor het isoleren van gevels en daken van woningen en gebouwen. Dit is totaal ongewenst en wordt daarom onmogelijk gemaakt.
Punten 5° en 6° maken kleine en grote gevelwijzigingen vergunningsplichtig. Het is logisch dat ook een sloop van een gebouw zorgt voor een gevelwijziging. En dus gevat wordt door deze gemeentelijke vergunningsplicht, zo de gemeente die invoert.
Geen andere handelingen dan de vermelde handelingen
Uitgangspunt van de gewijzigde regeling is duidelijkheid en uniformiteit.
Gemeenten kunnen voor de opgelijste handelingen een vergunningsplicht voorzien, maar ook alleen voor deze handelingen.
Zij kunnen bijvoorbeeld niet bij verordening vastleggen dat er een vergunningsplicht geldt voor het vellen van dunnere bomen (50 cm tot 1 meter omtrek) vanaf 12 m of 7 m van de woning. Het is of geen vergunningsplicht, of een vergunningsplicht vanaf 15 m. (punt 2°) of voor het vellen van alle dunnere bomen (punt 2° en 3°)
Idem voor de handelingen aan onroerend erfgoed. Het is een vergunningsplicht voor a) tot en met e) of geen vergunningsplicht.
3. Bespreking van de overgangsmaatregelen
Gezien enkel gemeentelijke verordeningen vergunningsplichten kunnen bevatten voor handelingen die opgenomen zijn op de limitatieve lijst, zullen verordeningen die daarmee strijdig zijn moeten worden opgeheven.
Opdracht voor gemeenten en provincies
Artikel 4.2.6, eerste lid, VCRO bevat hiertoe een opdracht naar de lokale besturen: zij passen bestaande bouwverordeningen of stedenbouwkundige verordeningen waarin bijkomende vergunningsplichten of meldingsplichten zijn opgenomen, aan binnen twee jaar nadat de Vlaamse Regering de limitatieve lijst heeft vastgesteld, voor zover deze verordeningen andere vergunningsplichten of meldingsplichten bevatten die niet opgenomen worden op de limitatieve lijst.
Ook hiervoor dient de procedure tot opheffing van verordeningen gevolgd te worden (expliciet geregeld door het Verzameldecreet Omgeving 2024).
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-580a8c3d2930a3bed5e8e397 (cited by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Hierbij wordt gewezen op de gewijzigde regelgeving voor het opheffen van oude verordeningen.
Voor de loutere opheffing van bouwverordeningen of stedenbouwkundige verordeningen die zijn vastgesteld voor 1 september 2009[5], kan de Vlaamse Regering, de provincieraad of de gemeenteraad onmiddellijk tot opheffing overgaan.
Opheffing van rechtswege
Daarnaast wordt een hakbijl voorzien in artikel 4.2.6, tweede en derde lid, VCRO: zijn de verordeningen niet tijdig aangepast, zullen de bepalingen die een vergunningsplicht of meldingsplicht bevatten, van rechtswege opgeheven zijn na deze 2 jaar.
Hierbij is wel voorzien dat bij een opheffing van rechtswege een aanvraag voor een omgevingsvergunning die is ingediend voor de datum van de van rechtswege opheffing, behandeld wordt op grond van de bepalingen die geldig waren op het tijdstip waarop de aanvraag is ingediend.
Met andere woorden, aangezien voorliggend besluit in werking treedt op 1 maart 2026, dienen gemeentelijke of provinciale stedenbouwkundige verordeningen die een vergunningsplicht (of meldingsplicht) bevatten voor handelingen die niet voorkomen op de limitatieve lijst, aangepast te worden tegen 1 maart 2028.
Zijn deze niet aangepast, worden deze op dat ogenblik van rechtswege opgeheven.
Aanvragen die worden ingediend op 1 december 2027 zullen behandeld worden, rekening houdend met betrokken oude verordening. Betrokken oude, niet aangepaste verordening zal niet langer spelen voor aanvragen ingediend vanaf 1 maart 2028.
[1] Decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening, B.S. 10 juli 2024.
[2] Parl.St. Vl.Parl. 2023-24, nr. 2182/1.
[3] Wijziging van artikel 4.2.2 VCRO.
[4] Wijziging van artikel 4.2.3 VCRO.
[5] Datum waarop de regeling van het decreet van 27 maart 2009 tot aanpassing van het ruimtelijke plannings-, vergunnings- en handhavingsbeleid in werking is getreden
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-2d85b8c9249b1b3e5b177af4 (context by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Raad van State
afdeling Wetgeving
advies 78.589/1
van 24 december 2025
over
een ontwerp van besluit van de Vlaamse Regering ‘tot vaststelling van de limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau, vermeld in artikel 4.2.5 van de Vlaamse Codex Ruimtelijke Ordening’
Op 2 december 2025 is de Raad van State, afdeling Wetgeving, door de Vlaamse minister van Omgeving en Landbouw verzocht binnen een termijn van dertig dagen een advies te verstrekken over een ontwerp van besluit van de Vlaamse Regering ‘tot vaststelling van de limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau, vermeld in artikel 4.2.5 van de Vlaamse Codex Ruimtelijke Ordening’.
Het ontwerp is door de eerste kamer onderzocht op 16 december 2025. De kamer was samengesteld uit Wilfried Van Vaerenbergh, eerste voorzitter van de Raad van State, Pierre Lefranc, kamervoorzitter, Tim Corthaut, staatsraad, Michel Tison, assessor, en Eline Yoshimi, griffier.
Het verslag is uitgebracht door Githa Scheppers, eerste auditeur.
Het advies, waarvan de tekst hierna volgt, is gegeven op 24 december 2025.
*
1. Met toepassing van artikel 84, § 3, eerste lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973, heeft de afdeling Wetgeving zich toegespitst op het onderzoek van de bevoegdheid van de steller van de handeling, van de rechtsgrond, alsmede van de vraag of aan de te vervullen vormvereisten is voldaan.
*
Strekking van het ontwerp
2. Artikel 4.2.5, eerste lid, van de Vlaamse Codex Ruimtelijke Ordening machtigt de Vlaamse Regering een limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau vast te stellen. Enkel voor de vrijgestelde of niet-vergunningsplichtige stedenbouwkundige handelingen die voorkomen op die lijst, kan een gemeentelijke stedenbouwkundige verordening voor het gehele grondgebied van de gemeente of voor een deel ervan, een vergunningsplicht invoeren.
Het ontwerp voert deze machtiging uit en stelt de limitatieve lijst vast van stedenbouwkundige handelingen waarvoor de gemeenteraad met een stedenbouwkundige verordening een vergunningsplicht kan invoeren.[1]
Onderzoek van de tekst
Inwerkingtreding
3. Gelet op de samenhang met de voormelde adviesaanvragen 78.591/1 en 78.593/1 dient de inwerkingtreding van de te nemen besluiten op elkaar te worden afgestemd om ongewilde rechtsgevolgen te voorkomen.
[1] Uit het verslag aan de Vlaamse Regering blijkt dat voorliggend ontwerp moet worden samen gelezen met het ontwerp van besluit van de Vlaamse Regering ‘tot wijziging van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is en van het besluit van de Vlaamse Regering van 7 mei 2021 tot uitvoering van diverse bepalingen uit de wet van 28 december 1967 betreffende de onbevaarbare waterlopen en tot wijziging van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft het toezicht op de naleving van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen’, ingeschreven op de rol met het nummer 78.593/1, en het ontwerp van besluit van de Vlaamse Regering ‘tot wijziging van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening’, ingeschreven op de rol met het nummer 78.591/1.
```

### vcro-codex p-0b1ebeed58d3a71c17d879b1 (context by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
De Vlaamse Regering bepaalt de lijst van de handelingen waarvoor in afwijking van artikel 4.2.1 geen omgevingsvergunning voor stedenbouwkundige handelingen vereist is. Ze houdt hierbij rekening met:
1° het occasioneel karakter van de handelingen, of;
2° de ruimtelijke impact van de handelingen omwille van hun omvang, aard of ligging.
Handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt, worden uitgesloten van de lijst van handelingen waarvoor in afwijking van artikel 4.2.1 geen omgevingsvergunning voor stedenbouwkundige handelingen vereist is.
```

### vcro-codex p-598982f71e4140d4a06dc4f5 (cited by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Een gemeentelijke stedenbouwkundige verordening kan voor het gehele grondgebied van de gemeente of voor een deel ervan, alleen een vergunningsplicht invoeren voor vrijgestelde of niet-vergunningsplichtige stedenbouwkundige handelingen die voorkomen op een door de Vlaamse Regering vast te stellen limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau.
Een verordening kan de vergunningsplicht niet vervangen door een meldingsplicht of vrijstelling. Een verordening kan een meldingsplicht niet vervangen door een vergunningsplicht of vrijstelling.
```

### vcro-codex p-2926c75157a1cb2268911a51 (cited by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
De gemeenteraden en provincieraden brengen eventueel bestaande bouwverordeningen of stedenbouwkundige verordeningen waarin bijkomende vergunningsplichten of meldingsplichten zijn opgenomen die niet zijn voorzien in artikel 4.2.5, in overeenstemming met de bepalingen van deze codex binnen een termijn van twee jaar na datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld.
Bepalingen in bestaande gemeentelijke of provinciale stedenbouwkundige verordeningen die bijkomende vergunningsplichten ingevoerd hebben, die niet zijn voorzien in artikel 4.2.5, worden van rechtswege opgeheven twee jaar na de datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld.
Bepalingen in bestaande gemeentelijke of provinciale stedenbouwkundige verordeningen die bijkomende meldingsplichten regelen, worden van rechtswege opgeheven twee jaar na de datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld.
```

### vcro-codex p-1a504b44b424bd2d70709501 (context by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
De uitvoering van vergunde stedenbouwkundige handelingen betreffende een constructie mag worden gecombineerd met de uitvoering van de volgende stedenbouwkundige handelingen:
1° handelingen die niet zijn onderworpen aan de vergunningsplicht, opgenomen in artikel 4.2.1;
2° handelingen die zijn vrijgesteld van de vergunningsplicht in toepassing van artikel 4.2.3;
3° handelingen die zijn onderworpen aan de meldingsplicht in toepassing van artikel 4.2.2, voor zover deze handelingen beperkt blijven tot handelingen binnen in gebouwen.
Het eerste lid is slechts van toepassing voor zover de handelingen, opgesomd in het eerste lid, niet uitdrukkelijk verboden of beperkt zijn in de vergunning.
In afwijking van het eerste lid kunnen handelingen die het voorwerp uitmaken van gemeentelijke stedenbouwkundige verordeningen, opgemaakt met toepassing van artikel 4.2.5 of 4.2.6, niet gecombineerd worden met de uitvoering van vergunde stedenbouwkundige handelingen betreffende een constructie.
De handelingen, vermeld in het eerste lid, worden niet beschouwd als strijdig met de verleende stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen.
```

### flemish-materials-decree-2011 p-2fb9754ec9ba1e5d60dd0109 (cited by lk-340092f4-6b5b-446f-abbd-f2dfd03f2ce9, lk-d3563df6-d2e1-4b9b-9fa0-bfe033d26e74)

```text
§ 1. Houders van bedrijfsafvalstoffen en afvalstoffenmakelaars en -handelaars moeten de afvalstoffen nuttig toepassen of verwijderen :
1° binnen de onderneming waarin de afvalstoffen zijn ontstaan of worden behandeld, in overeenstemming met de omgevingsvergunning, vermeld in artikel 11, of met de andere toepasselijke wettelijke, decretale of reglementaire voorschriften;
2° door afgifte aan een natuurlijk persoon of rechtspersoon die overeenkomstig artikel 11 houder is van een vergunning voor de verwijdering of nuttige toepassing van de afvalstoffen, of die voldaan heeft aan de meldingsplicht, of die een geregistreerde afvalstoffenhandelaar of -makelaar is als vermeld in artikel 13;
3° door afgifte aan een in een ander gewest of land gevestigde natuurlijk persoon of rechtspersoon die overeenkomstig de daar geldende wetgeving de afvalstoffen :
a) mag verwijderen als er geen merkelijk dichterbij gelegen, vergunde verwijderingsinrichting is die de afvalstoffen op een verantwoorde wijze kan verwijderen onder vergelijkbare voorwaarden;
b) nuttig mag toepassen.
```

### flemish-materials-decree-2011 p-0f9d92228586fd74970bebc0 (cited by lk-340092f4-6b5b-446f-abbd-f2dfd03f2ce9, lk-d3563df6-d2e1-4b9b-9fa0-bfe033d26e74)

```text
§ 2. Iedere afgifte van bedrijfsafvalstoffen als vermeld in paragraaf 1, 2° en 3°, gebeurt tegen de ontvangst van een afgiftebewijs, al dan niet in elektronische vorm. Met behoud van de toepassing van artikel 23 moeten de houders van bedrijfsafvalstoffen dat afgiftebewijs op elk moment kunnen voorleggen tot minstens vijf jaar na de datum van de afgifte van de afvalstoffen.
Het eerste lid is niet van toepassing als voldaan is aan de volgende cumulatieve voorwaarden:
1° de aard, samenstelling en hoeveelheid van het bedrijfsafval van de afvalstoffenproducent zijn vergelijkbaar met de aard, samenstelling en hoeveelheid van huishoudelijke afvalstoffen. De Vlaamse Regering kan hiertoe nadere regels bepalen;
2° het bedrijfsafval van de afvalstoffenproducent wordt samen met huishoudelijk afval in één ronde ingezameld.
```

### flemish-materials-decree-2011 p-ffcb4c20684b0f80da055998 (context by lk-340092f4-6b5b-446f-abbd-f2dfd03f2ce9, lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986)

```text
§ 3. Het afgiftebewijs vermeldt :
1° datum van afgifte;
2° naam en woonplaats van de producent of de inrichting waarvan de afvalstoffen in ontvangst worden genomen;
3° naam en woonplaats van de natuurlijke persoon of rechtspersoon, vermeld in paragraaf 1, 2° en 3°, aan wie de afvalstoffen worden afgegeven;
4° aard, herkomst, samenstelling en hoeveelheid van de afgegeven afvalstoffen;
5° beoogde wijze van verwerking.
De Vlaamse Regering kan nadere regels vaststellen voor het afgiftebewijs, vermeld in paragraaf 2 en 3.
```

### flemish-vlarema-2012 p-3193c092592ebe43b3c7d295 (context by lk-340092f4-6b5b-446f-abbd-f2dfd03f2ce9)

```text
§ 3. Als verordening (EU) 2024/1157 van toepassing is, gelden voor het vervoer van de afvalstoffen het vervoersdocument en de afschriften van het kennisgevingsdocument als identificatieformulier.
Bij de overbrenging voor nuttige toepassing van de afvalstoffen, vermeld in bijlagen III, IIIA en IIIB van de verordening, vermeld in het eerste lid, geldt het document, vermeld in bijlage VII van de verordening, als identificatieformulier.
```

### flemish-vlarema-2012 p-223ee0b029f8dfad11e7e4e5 (cited by lk-340092f4-6b5b-446f-abbd-f2dfd03f2ce9)

```text
§ 4. Het identificatieformulier kan dienen als een afgiftebewijs als vermeld in artikel 25, § 2, van het Materialendecreet.
```

### flemish-vlarema-2012 p-2837848adf8dbb038d22fc76 (context by lk-340092f4-6b5b-446f-abbd-f2dfd03f2ce9)

```text
§ 5. De afvalstoffenproducent ontvangt een kopie van het tot zover ingevulde identificatieformulier en bewaart die kopie gedurende een periode van minimaal vijf jaar.
```

### flemish-vlarema-2012 p-3dfc4130cb203197cba5e1a6 (context by lk-340092f4-6b5b-446f-abbd-f2dfd03f2ce9)

```text
§2. Bestaande ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, aanbesteed door de overheid, die al in gebruik genomen zijn vóór 1 januari 2027, vallen niet onder het verbod, vermeld in paragraaf 1.
Ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, uit bestaande voorraden, die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, kunnen nog tot en met 31 december 2029 in gebruik worden genomen.
```

### flemish-vlarema-2012 p-bde5aea1c8e6ae8b253fd14c (cited by lk-340092f4-6b5b-446f-abbd-f2dfd03f2ce9)

```text
§ 1. Een identificatieformulier is aanwezig tijdens het vervoer van alle afvalstoffen, met uitzondering van :
1° de inzameling in één ophaalronde van huishoudelijke afvalstoffen, met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen of niet-gevaarlijke bedrijfsafvalstoffen;
2° de particulier die zijn afvalstoffen naar inzamelpunten van afvalstoffen brengt;
3° de zelfstandige of kleine ondernemer, die geen afvalstoffenverwerker is, met minder dan tien werknemers, die de afvalstoffen waarvan hij de producent is, naar inzamelpunten van afvalstoffen brengt;
4° de afvalstoffenproducent van afvalstoffen die zijn ontstaan uit verleende onderhoudsdiensten bij derden, die de afvalstoffen naar zijn bedrijfsterrein of naar een verwerkingsinrichting brengt;
5° de leverancier van goederen die in het kader van de terugnameplicht, van de aanvaardingsplicht of van vrijwillige terugname, ter gelegenheid van een levering van goederen, lege verpakkingen of afgedankte goederen naar zijn bedrijfsterrein of naar een inzamelpunt voor afgedankte goederen brengt;
6° de houder van afvalstoffen die in het kader van de terugnameplicht, de aanvaardingsplicht of een vrijwillige terugname de afvalstoffen terugbrengt naar zijn leverancier van soortgelijke goederen;
7° het kringloopcentrum of het hergebruikcentrum voor EEA dat de ingezamelde afgedankte EEA, die een visuele voorselectie op herbruikbaarheid hebben ondergaan, vervoert naar een hergebruikcentrum voor EEA, met het oog op de voorbereiding voor hergebruik;
8° de afvalstoffenproducenten die hun afvalstoffen via pijpleidingen vervoeren.
9° de inzamelaar, afvalstoffenhandelaar of -makelaar die niet-gevaarlijke afvalstoffen van een recyclagepark naar een inzamelpunt van afvalstoffen of naar een verwerkingsinrichting brengt;
10° de afvalstoffenproducent die in het kader van een collectieve regeling met andere bedrijven die gevestigd zijn op hetzelfde bedrijventerrein, de eigen bedrijfsafvalstoffen vervoert naar een inzamelpunt van afvalstoffen op het bedrijventerrein waar hij zelf gevestigd is, en dat alleen voor die bedrijven bedoeld is, waarbij tijdens het transport het terrein niet verlaten wordt of de kortste route genomen wordt. Het bedrijventerrein is officieel ruimtelijk bestemd als bedrijventerrein en bevindt zich niet in een zeehavengebied.
De uitzondering op het gebruik van een identificatieformulier geldt met behoud van de verplichte afgifte van bedrijfsafvalstoffen tegen de ontvangst van een afgiftebewijs als vermeld in artikel 25 van het Materialendecreet.
De OVAM stelt een model van identificatieformulier ter beschikking via haar website.
Het is mogelijk een digitaal identificatieformulier te gebruiken na voorafgaande goedkeuring door de OVAM. De gegevens op het identificatieformulier moeten altijd voorgelegd kunnen worden aan de toezichthouder. Vanaf 1 januari 2023 is het verplicht om een digitaal identificatieformulier te gebruiken, afgeleverd door een systeem dat door de OVAM werd goedgekeurd.
```

### flemish-vlarema-2012 p-829637951309e1486bd5123c (context by lk-340092f4-6b5b-446f-abbd-f2dfd03f2ce9)

```text
§ 2. Het identificatieformulier voor niet-gevaarlijke afvalstoffen bevat ten minste de volgende gegevens :
1° twee unieke volgnummers: een eerste start met een drielettercode die het systeem identificeert waarmee het identificatieformulier is aangemaakt, het tweede heeft de vorm van een Universally Unique Identifier. Minstens een van de twee voormelde volgnummers wordt gevisualiseerd op het identificatieformulier;
2° datum van vervoer;
3° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de afvalstoffenproducent en in geval van zeeschepen de naam van het schip en het adres van de ligplaats, of van de afvalstoffenverwerker die de afvalstoffen afvoert vanaf de eigen inrichting, en het adres van verzending van de afvalstoffen;
4° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de inzamelaar, afvalstoffenhandelaar of -makelaar, als dat van toepassing is;
5° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vervoerders;
6° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de verwerker, met vermelding van de aard van de verwerking (R- of D-code, vermeld in afdeling 4.2);
7° omschrijving, hoeveelheid in ton en de EURAL-codes van de afvalstoffen, vermeld in bijlage 2.1;
8° vanaf 1 januari 2023, de geo-locatie van de start van het transport en de geo-locatie van de afgifte van de afvalstoffen door de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalstoffenproducent die zelf regelingen treft voor zijn afvalstoffen
Het identificatieformulier voor gevaarlijke afvalstoffen bevat ten minste de volgende gegevens :
1° twee unieke volgnummers: een eerste start met een drielettercode die het systeem identificeert waarmee het identificatieformulier is aangemaakt, het tweede heeft de vorm van een Universally Unique Identifier. Minstens een van de twee voormelde volgnummers wordt gevisualiseerd op het identificatieformulier;
2° datum van vervoer;
3° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de afvalstoffenproducent en in geval van zeeschepen de naam van het schip en het adres van de ligplaats, of van de afvalstoffenverwerker die de afvalstoffen afvoert vanaf de eigen inrichting, en het adres van verzending van de afvalstoffen;
4° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de inzamelaar, afvalstoffenhandelaar of -makelaar, als dat van toepassing is;
5° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vervoerders;
6° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de verwerker, met vermelding van de aard van de verwerking (R- of D-code, vermeld in afdeling 4.2) en de gebruikte techniek van de verwerking;
7° omschrijving, hoeveelheid in ton, chemische samenstelling en de EURAL-codes van de afvalstoffen, vermeld bijlage 2.1;
8° fysische eigenschappen van de afvalstoffen;
9° type en aantal verpakkingen;
10° speciale instructies voor het transport, indien van toepassing;
```

### flemish-materials-decree-2011 p-3afe76ecf447ffae6b41cc0b (cited by lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986)

```text
§ 1. Gevaarlijke afvalstoffen die worden verwijderd, moeten worden geregistreerd en geïdentificeerd.
```

### flemish-materials-decree-2011 p-1b1732a9c5966f94c7547bf9 (cited by lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986)

```text
§ 2. Gevaarlijke afvalstoffen moeten bij de inzameling, het vervoer en de tijdelijke opslag deugdelijk zijn verpakt of opgeslagen en voorzien worden van een etiket, overeenkomstig de geldende internationale en Europese voorschriften. Telkens als gevaarlijke afvalstoffen worden vervoerd, moet er een identificatieformulier bijgevoegd zijn, al dan niet in elektronische vorm, met de toepasselijke gegevens, vermeld in bijlage I B van verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen.
De Vlaamse Regering kan nadere regels vaststellen voor de verpakking, opslag en identificatie van gevaarlijke afvalstoffen.
```

### flemish-materials-decree-2011 p-79677c135239e8690c883fb3 (context by lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986)

```text
§ 3. De natuurlijke personen of rechtspersonen die aan afvalstoffenverwerking doen, mogen gevaarlijke afvalstoffen niet mengen met andere categorieën gevaarlijke afvalstoffen, noch met andere afvalstoffen, stoffen of materialen. Onder mengen wordt ook het verdunnen van gevaarlijke stoffen verstaan.
Van de verbodsbepaling, vermeld in het eerste lid, kan worden afgeweken, indien de Vlaamse Regering andere maatregelen voorziet om ervoor te zorgen dat gevaarlijke afvalstoffen niet worden gemengd met andere categorieën gevaarlijke afvalstoffen, noch met andere afvalstoffen, stoffen of materialen.
```

### flemish-materials-decree-2011 p-55e65a648a4885bedca0296e (context by lk-5a99d39e-dc01-438d-81f1-e5a066e10c2f)

```text
§ 6. De verwerver kan de nietigheid vorderen van de overdracht die heeft plaatsgevonden in strijd met de bepalingen van dit artikel.
De nietigheid kan niet meer worden ingeroepen als de verwerver zijn verzaking van de nietigheidsvordering uitdrukkelijk in de authentieke akte heeft laten opnemen en hij een geldig asbestinventarisattest heeft gekregen.
```

### flemish-materials-decree-2011 p-2871af2cc932cda388f86c84 (cited by lk-5a99d39e-dc01-438d-81f1-e5a066e10c2f)

```text
§ 1. Het bedrag van de milieuheffing wordt, afhankelijk van de soort afvalstof en de soort verwerkingswijze, als volgt vastgesteld :
1° voor het verbranden van afvalstoffen als de afvalverbranding niet gedekt is door een omgevings- of exploitatievergunning overeenkomstig de geldende wetgeving : 150 euro per ton x K waarbij:
K = 4 voor gevaarlijke afvalstoffen;
K = 1 voor niet-gevaarlijke afvalstoffen; Daarbij geldt een minimum van 250 euro.
2° voor het achterlaten van afvalstoffen in strijd met de voorschriften van dit decreet of de uitvoeringsbesluiten ervan zoals bedoeld in artikel 12 paragraaf 1 of het opslaan van afvalstoffen als de opslag niet gedekt is door een omgevingsvergunning overeenkomstig de geldende wetgeving: 25 euro per ton per kwartaal x K x D1/D2 waarbij:
K = 4 voor gevaarlijke afvalstoffen;
K = 1 voor andere niet-gevaarlijke afvalstoffen; K = 0,5 voor inerte afvalstoffen;
D1 = het aantal dagen dat het afval zonder vergunning wordt opgeslagen;
D2 = het totaal aantal dagen in het betreffende kwartaal;
3° voor het storten op een daartoe vergunde stortplaats van brandbare afvalstoffen : 75 euro per ton. Vanaf 1 juli 2016 geldt een tarief van 100 euro per ton;
4° voor het storten van huishoudelijke afvalstoffen die niet konden worden verwerkt in een inrichting vergund voor het verwerken van huishoudelijke afvalstoffen, aangezien de exploitant zijn inrichting op vrijwillige basis tijdelijk en buiten de normale onderhoudsperiodes buiten dienst heeft gesteld omdat hij niet kan voldoen aan de opgelegde vergunningsvoorwaarden : 20 euro per ton. Die afwijking geldt voor elke inrichting slechts gedurende een periode van achttien maanden te rekenen vanaf de eerste dag van de maand waarin de inrichting op vrijwillige basis werd gesloten;
5° voor het storten op een daartoe vergunde stortplaats van niet-brandbare afvalstoffen : 40 euro per ton. Vanaf 1 juli 2016 geldt een tarief van 55 euro per ton;
6° a) voor het storten op een daartoe vergunde stortplaats van procesresidu's die vrijkomen bij een nat reinigingsproces en afkomstig van bedrijven die grond, rioolkolkenslib, zeefzand, veegvuil en vergelijkbare zandhoudende afvalstoffen in een daartoe vergunde inrichting fysicochemisch reinigen met het oog op het herwinnen van zand en granulaten als nieuwe grondstof: 2 euro per ton. De hoeveelheid te storten procesresidu's moet kleiner zijn dan 40 gewichtsprocent op droge stof basis. Dit percentage moet beschouwd worden als een maximum van 40% op droge stof basis per gereinigde partij, tenzij OVAM op verzoek van de exploitant toestemming verleent om voor een bepaalde partij van het gewichtspercentage af te wijken. Vanaf 1 januari 2019 geldt een tarief van 0 euro per ton;
b) Voor het storten op een daartoe vergunde stortplaats van afvalstoffen van bodemsaneringsoperaties, niet reinigbare grond en van residu's andere dan bedoeld in artikel 46, § 1, 6°, a), van het reinigen van grond, rioolkolkenslib, zeefzand, veegvuil en vergelijkbare zandhoudende afvalstoffen, waarbij overeenkomstig het advies van de OVAM andere sanerings- of verwerkingswijzen dan uitgraven en/of storten onredelijk hoge kosten met zich meebrengen of onmogelijk zijn: 2 euro per ton. Vanaf 1 januari 2019 geldt een tarief van 0 euro per ton. In afwijking hiervan geldt het heffingstarief van 0 euro per ton voor het storten op een daartoe vergunde stortplaats van afvalstoffen afkomstig van door de OVAM goedgekeurde bodemsaneringswerken, al dan niet in het kader van een overeengekomen convenant, waarvoor uiterlijk op 31 december 2012 door de OVAM een verklaring is afgeleverd dat het nultarief van toepassing is. In afwijking hiervan geldt het heffingstarief van 0 euro per ton voor het storten op een daartoe vergunde stortplaats van afvalstoffen afkomstig van door de OVAM goedgekeurde Enhanced Landfill Mining-projecten die voldoen aan de volgende voorwaarden:
- het ELFM-project betreft een stortplaats;
- de afgraving en herontwikkeling is opgenomen in een bodemsaneringsproject of levert een grondstoffen-, energie- of ruimtewinst op;
c) vanaf 1 juli 2016 : 15 euro per ton voor het storten op een daarvoor vergunde stortplaats van zandachtige niet-recycleerbare procesresidu's afkomstig van PST-installaties waarbij overeenkomstig het advies van de OVAM andere verwerkingswijzen dan storten onredelijk hoge kosten met zich meebrengen of onmogelijk zijn;
7° voor het storten op een daartoe vergunde stortplaats van residu's afkomstig van de verwerking van rioolkolkenslib in daartoe vergunde inrichtingen : 3 euro per ton; Dit tarief geldt tot en met het vierde kwartaal van 2017.
8° voor het storten op een daartoe vergunde stortplaats van slibresidu's afkomstig van de reiniging van zeefzand in daartoe vergunde bedrijven : 3 euro per ton; Dit tarief geldt tot en met het vierde kwartaal van 2017.
9° voor het storten op een daartoe vergunde stortplaats van geïmmobiliseerde niet-brandbare afvalstoffen afkomstig van daartoe vergunde bedrijven, op voorwaarde dat de immobilisatie noodzakelijk is om te voldoen aan de vergunningsvoorwaarden van de stortplaats : 23 euro per ton. Vanaf 1 juli 2016 geldt een tarief van 30 euro per ton. Ook in geval van export naar een ander gewest of lidstaat geldt het tarief slechts voor niet-brandbare afvalstoffen waarvoor wordt aangetoond dat de immobilisatie noodzakelijk is om te voldoen aan de in het Vlaamse Gewest geldende voorwaarden voor het storten van de betreffende afvalstoffen;
```

### flemish-materials-decree-2011 p-9f38f8f1cd0d22907f35b582 (cited by lk-5a99d39e-dc01-438d-81f1-e5a066e10c2f; excerpt; retrieve the complete passage with source.passages)

```text
[... 1978 characters before]
t verbranden van afvalstoffen andere dan bedoeld in punt 16°, in een daartoe vergunde installatie: 32 euro per ton. Dit tarief geldt met ingang van 1 januari 2026;
17° voor het meeverbranden van rioolwaterzuiveringsslib en ander industrieel slib in een daartoe vergunde installatie : 7 euro per ton;
17° /1 voor het meeverbranden van afvalstoffen andere dan bedoeld in punt 17° in een daartoe vergunde installatie: 32 euro per ton. Dit tarief geldt met ingang van 1 januari 2026;
18° voor het sorteren of voorbehandelen van afvalstoffen in een daartoe vergunde inrichting : de bedragen overeenkomstig punt 1° tot en met 17°, die worden bepaald door de op de niet-gerecycleerde of hergebruikte afvalstoffen toegepaste verwerkingswijze. Indien de verwerking van de niet-gerecycleerde of niet-hergebruikte afvalstoffen buiten het Vlaamse Gewest plaatsvindt, zijn de bepalingen van het hierna vermelde punt 19° van toepassing;
19° voor de afvalstoffen geproduceerd in het Vlaamse Gewest die worden overgebracht met het oog op het verwerken ervan in een daartoe vergunde inrichting buiten het Vlaamse Gewest : de bedragen vermeld in punt 1° tot en met 18°, die worden bepaald door de toegepaste verwerkingswijze. Indien een gelijksoortige milieuheffing van toepassing is in het gewest of land waar de bedoelde afvalstoffen worden verwerkt, wordt het bedrag van de heffing verminderd met het bedrag van de voormelde gelijksoortige milieuheffing zonder dat dit evenwel tot lager dan nul kan worden herleid.
In de gevallen vermeld in het eerste lid, 1° en 2°, is de heffingsplichtige de natuurlijke persoon of rechtspersoon die de afvalstoffen respectievelijk verbrandt, achterlaat of beheert.
In de gevallen, vermeld in het eerste lid, 2°, geldt de heffingsplicht voor de periode vanaf de dag van de vaststelling van de niet vergunde opslag tot en met de dag van de vaststelling van het beëindigen van de niet vergunde opslag en/of de afvoer van de afvalstoffen naar een daarvoor vergunde inrichting.
In het eerste lid, 3°, 5° en 9°, wordt verstaan onder brandbare afvalstoffen : afvalstoffen met een gloeiverlies > 10 % en een TOC-gehalte > 6 %.
In afwijking van de gevallen, vermeld in het eerste lid, 16°, 16° /1, 17° en 17° /1, geldt met ingang van het heffingsjaar 2019 voor het verbranden of meeverbranden van verpulpingsresidu's en ontinktingsslib van papier- en kartonafval die ontstaan bij bedrijven die papier- en kartonafval gebruiken als grondstof voor de aanmaak van nieuwe stoffen of producten, een heffingstarief van 0 euro per ton.
In afwijking van de gevallen, vermeld in het eerste lid, 16°, 16° /1, 17° en 17° /1, geldt voor recyclageresidu's van kunststofafval van bedrijven die kunststofafval gebruiken als grondstof voor de aanmaak van nieuwe stoffen of producten, met ingang van het heffingsjaar 2010, een heffingstarief van 3,69 euro per ton..
In afwijking van de gevallen vermeld in het eerste lid, 16°, 16° /1, 17° en 17° /1, geldt voor het verbranden of meeverbranden van afvalstoffen van bodemsaneringsoperaties waarbij overeenkomstig het advies van de OVAM andere saneringswijzen dan uitgraven en verbranden of meeverbranden onredelijk hoge kosten met zich meebrengen of onmogelijk zijn, met ingang van het heffingsjaar 2013, een heffingstarief van 2,2 euro/ton. Vanaf 1 januari 2019 geldt een tarief van 0 euro per ton. In afwijking hiervan geldt het heffingstarief van 0 euro per ton voor het verbranden of meeverbranden in een daartoe vergunde inrichting van afvalstof
[... 1066 characters after]
```

### flemish-materials-decree-2011 p-773deac7813db52eba59570c (context by lk-5a99d39e-dc01-438d-81f1-e5a066e10c2f)

```text
In afwijking van de gevallen, vermeld in het eerste lid, 16°, 16°/1, 17° en 17°/1, worden voor het verbranden of meeverbranden van afvalstoffen in afwijking van de verbrandingsverboden zoals bepaald in afdeling 4.5 van het besluit van 17 februari 2012 van de Vlaamse Regering tot vaststelling van het Vlaams reglement betreffende het duurzaambeheer van materiaalkringlopen en afvalstoffen, de bedragen, vermeld in het eerste lid, 16°, 16°/1, 17° en 17°/1, vermenigvuldigd met 2.
In het eerste lid, 18°, wordt verstaan onder voorbehandelen : het behandelen van afvalstoffen waarbij de aard en de samenstelling van de afvalstoffen wijzigt zodat ze geschikt gemaakt worden voor een verdere stap in de voorbehandeling of voor recyclage of voor eindverwerking van afvalstoffen.
In afwijking van de gevallen vermeld in het eerste lid, 18°, is deze milieuheffing niet verschuldigd indien de vergunde opslag-, overslag-, sorteer- of voorbehandelinginrichting aantoont dat de afvalstoffen na opslag, overslag, sortering of voorbehandeling gerecycleerd of hergebruikt werden en, voor wat betreft het niet-gebruikte en niet-gerecycleerde gedeelte, werden verwerkt met betaling van de milieuheffing overeenkomstig het vermelde in punten 1° tot en met 17°.
Onverminderd de bepalingen, vermeld in punt 19°, wordt het bedrag van de milieuheffing voor het overbrengen van in het Vlaamse Gewest geproduceerd papier- en kartonafval naar een vergunde inrichting buiten het Vlaamse Gewest waar het betrokken papier- en kartonafval wordt onderworpen aan handelingen met EU-code R12/R13, berekend op de toegepaste verwerkingswijze van de uit de R12/R13 handeling ontstane residu's, volgens de bedragen vermeld in punt 1° tot en met 18°, die worden bepaald door de toegepaste verwerkingswijze van de residu's indien deze ontstaan uit handelingen met EU-code R12/R13 die binnen het Vlaamse Gewest worden gesteld.
```

### flemish-materials-decree-2011 p-c1c48b9c9c4e7c582f2c6b85 (cited by lk-5a99d39e-dc01-438d-81f1-e5a066e10c2f)

```text
§ 5. Bij het berekenen van de heffingstarieven worden de bedragen steeds afgerond tot de hogere cent.
De bedragen van de milieuheffing, vermeld in paragraaf 1 en paragraaf 2, worden aangepast aan het indexcijfer van de consumptieprijzen met als basisindex het indexcijfer van de consumptieprijzen van december 2006, basis 1996. De bedragen worden jaarlijks automatisch geïndexeerd zonder voorafgaande mededeling, op 1 januari van elk jaar. De aangepaste bedragen worden eveneens afgerond op de hogere cent. Vanaf het begrotingsjaar 2017 gebeurt de jaarlijkse indexering op basis van het indexcijfer van de maand november van het voorgaande jaar, een eerste keer op 1 januari 2017 op basis van het indexcijfer van november 2016, basis 2006.
In afwijking van het tweede lid worden de vanaf 1 januari 2018 ingevoerde bedragen, vermeld in punt 6°, a) en b), van paragraaf 1 aangepast aan het indexcijfer van de consumptieprijzen met als basisindex het indexcijfer van de consumptieprijzen van november 2017, basis 1996.
In afwijking van het tweede lid worden de bedragen die vanaf 1 januari 2026 worden ingevoerd, vermeld in punt 16° /1 en 17° /1 van paragraaf 1 aangepast aan het indexcijfer van de consumptieprijzen met als basisindex het indexcijfer van de consumptieprijzen van november 2025, basis 1996. De eerste indexering wordt toegepast vanaf 1 januari 2027.
In afwijking van het tweede lid wordt het vanaf 1 januari 2023 ingevoerde bedrag, vermeld in punt 2° van paragraaf 1, aangepast aan het indexcijfer van de consumptieprijzen met als basisindex het indexcijfer van de consumptieprijzen van november 2022, basis 1996.
```

### flemish-materials-decree-2011 p-2af44d057ebd9712a89bf0ce (cited by lk-5a99d39e-dc01-438d-81f1-e5a066e10c2f)

```text
§ 6. De bedragen van de milieuheffing, vermeld in paragraaf 1, eerste lid, 3° tot en met 19°, en paragraaf 2, eerste lid, worden vanaf 2007 tot en met het tweede kwartaal van 2015 vermenigvuldigd met 0,70 voor de heffingsplichtigen die overeenkomstig artikel 179 van het Wetboek van de Inkomstenbelastingen 1992 onderworpen zijn aan de vennootschapsbelasting.
De bedragen van de milieuheffing, vermeld in paragraaf 1, eerste lid, 1° tot en met 19°, en paragraaf 2, eerste lid, worden vanaf 1 juli 2015 vermenigvuldigd met 1,5. Deze bepaling is niet van toepassing op de bedragen, vermeld in paragraaf 1, eerste lid, 16° /1 en 17° /1.
```

### flemish-materials-decree-2011 p-0faf33b6077cdcbbe495aaa1 (context by lk-5a99d39e-dc01-438d-81f1-e5a066e10c2f)

```text
§ 7. Vanaf 1 januari 2017 worden de bedragen vermeld in paragraaf 1, 16°, 16° /1, 17° en 17° /1, en geïndexeerd overeenkomstig de bepalingen van paragraaf 5, met 4 euro per ton verminderd, meer bepaald in de gevallen dat de betreffende afvalstoffen per schip worden aangevoerd. Vanaf 1 januari 2023 wordt in dezelfde gevallen de heffing met 12 euro per ton verminderd. Het bedrag van 12 euro per ton word aangepast aan het indexcijfer van de consumptieprijzen met als basisindex het indexcijfer van de consumptieprijzen van november 2022, basis 1996. Het bedrag wordt jaarlijks automatisch geïndexeerd op 1 januari van elk jaar.
```

### flemish-materials-decree-2011 p-3ded1ba424b6fccc626dd39a (context by lk-5a99d39e-dc01-438d-81f1-e5a066e10c2f)

```text
§ 4. De volgende activiteiten zijn niet aan een milieuheffing onderworpen :
1° het gebruik in de afdichtlaag van een vergunde stortplaats van mengsels van enerzijds reagentia en/of toeslagstoffen en anderzijds de volgende afvalstoffen die overeenkomstig de beste beschikbare technieken (BBT) niet reinigbaar zijn : zuiveringsslib, gronden/zanden, bodemassen en assen, afkomstig van de verbranding van zuiveringsslib;
2° het storten van gronden die beantwoorden aan de voorwaarden voor het gebruik als bodem en die gebruikt worden als tussenafdek;
3° het verbranden of meeverbranden van houtafval in een daartoe vergunde inrichting, met recuperatie van energie.
```

### flemish-klip-government-decree-2009 p-46117eb6a8d8c44265be600d (context by lk-942ffa4a-d673-46aa-adf7-853fe23b2bf3)

```text
§ 3. Tot de opheffing of de schorsing van de registratie van een ODB kan door het agentschap worden besloten als hij voldoet aan de voorwaarden om gestraft te worden met een geldboete als vermeld in artikel 17, 4°, van het decreet van 14 maart 2008. Bij een schorsing of een opheffing van de registratie als ODB valt hij terug op de hoedanigheid van particuliere planaanvrager.
```

### flemish-klip-government-decree-2009 p-4b37e4af66c436be1605b1f0 (cited by lk-942ffa4a-d673-46aa-adf7-853fe23b2bf3)

```text
§ 4. Als het agentschap van oordeel is dat een professionele planaanvrager of ODB zich bevindt in een van de toepassingsgevallen om tot een schorsing of opheffing van de registratie over te gaan, brengt het agentschap de desbetreffende professionele planaanvrager of ODB daarvan met een elektronisch bericht op de hoogte.
De aanvrager kan dan binnen vijf werkdagen via een elektronisch bericht opmerkingen formuleren bij het voornemen van het agentschap om de registratie te schorsen of op te heffen. In het licht van die nadere toelichting of het ontbreken ervan dient het agentschap vervolgens binnen vijf werkdagen definitief te beslissen over de schorsing of opheffing en de geregistreerde professionele planaanvrager of ODB daarvan vervolgens met een elektronisch bericht op de hoogte te brengen. Als beslist wordt tot schorsing of opheffing, geldt de datum van de definitieve beslissing als datum van effectieve schorsing of opheffing.
```

### flemish-klip-government-decree-2009 p-6458ec57f80504ca7c8bfedc (cited by lk-942ffa4a-d673-46aa-adf7-853fe23b2bf3)

```text
§ 5. Een schorsing van de registratie geldt, behoudens andersluidend besluit van het agentschap, voor een periode van drie maanden.
```

### flemish-klip-government-decree-2009 p-88e6e5ce404998aead88acec (context by lk-942ffa4a-d673-46aa-adf7-853fe23b2bf3, lk-a5c8e824-6764-4b9c-a164-2109269ee5b5)

```text
§ 1. Tot de opheffing van de registratie van een KLB kan door het agentschap worden besloten als hij effectief geen kabels en leidingen meer in beheer heeft.
```

### flemish-klip-government-decree-2009 p-34009547b412d9f42bfc2d0b (cited by lk-942ffa4a-d673-46aa-adf7-853fe23b2bf3)

```text
§ 2. Tot de opheffing of de schorsing van de registratie als een professionele planaanvrager kan door het agentschap worden besloten als hij voldoet aan de voorwaarden om gestraft te worden met een geldboete vermeld in artikel 17, 3°, of 4°, van het decreet van 14 maart 2008, als de registratie heeft plaatsgevonden in strijd met de procedure of voorwaarden om geregistreerd te worden of indien hij niet meer voldoet aan de definitie van professionele planaanvrager. Bij een schorsing of een opheffing van de registratie als professionele planaanvrager valt hij terug op de hoedanigheid van particuliere planaanvrager.
```

### flemish-klip-government-decree-2009 p-255259dd9be7d18c7da91e6b (context by lk-a5c8e824-6764-4b9c-a164-2109269ee5b5)

```text
§ 1. Als uit de controle blijkt dat de aanvrager voldoet aan de definities, vermeld in artikel 2 van het decreet van 14 maart 2008 en er geen opheffing is van een eerdere registratie als professionele planaanvrager of ODB of als de reden hiervoor volgens het agentschap een nieuwe registratie niet verhindert, wordt de aanvrager als KLB, professionele planaanvrager of ODB geregistreerd in het KLIP. De aanvraagdatum geldt als datum van effectieve registratie.
Het agentschap brengt de aanvrager met een elektronisch bericht op de hoogte van de registratie. De betrokkene kan, na validatie van het paswoord, gebruikmaken van de functionaliteiten van het KLIP waarvoor hij werd geregistreerd.
```

### flemish-klip-government-decree-2009 p-db2c6617ca82838676bcd6f1 (cited by lk-a5c8e824-6764-4b9c-a164-2109269ee5b5)

```text
§ 2. Als het agentschap op grond van de controle van oordeel is dat de aanvrager niet voldoet aan de definities, vermeld in artikel 2 van het decreet van 14 maart 2008, of als er een opheffing is van een eerdere registratie als professionele planaanvrager of ODB en de reden hiervoor volgens het agentschap een nieuwe registratie verhindert, wordt de aanvrager door het agentschap met een elektronisch bericht op de hoogte gebracht van het voornemen om zijn registratie te weigeren. De aanvrager kan dan binnen drie werkdagen met een elektronisch bericht nadere toelichting verstrekken bij zijn aanvraag en opmerkingen formuleren bij het voornemen van het agentschap om de registratie te weigeren. In het licht van die nadere toelichting of het ontbreken ervan dient het agentschap vervolgens binnen drie werkdagen te beslissen over de registratie en de aanvrager daarvan vervolgens met een elektronisch bericht op de hoogte te brengen. Als alsnog beslist wordt tot registratie, geldt de aanvraagdatum als datum van effectieve registratie.
```

### flemish-klip-government-decree-2009 p-fbe2bbfdca7758d73c122a07 (context by lk-a5c8e824-6764-4b9c-a164-2109269ee5b5)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, is belast met de uitvoering van dit besluit.
```

### flemish-klip-government-decree-2009 p-67c73109b64df86c1246f1e7 (cited by lk-a5c8e824-6764-4b9c-a164-2109269ee5b5)

```text
Het agentschap voert, nadat het een elektronische aanvraag tot registratie heeft ontvangen, binnen drie werkdagen een controle uit. Bij de controle wordt nagegaan of de persoon die om de registratie verzoekt als een professionele planaanvrager, KLB of ODB, voldoet aan de definitie, vermeld in artikel 2 van het decreet van 14 maart 2008, en of zijn registratie als professionele planaanvrager of ODB niet eerder al opgeheven was en wat hiervoor in voorkomend geval de reden was.
```

### flemish-lez-government-decree-2016 p-8cfb456566786e9647008033 (context by lk-ce4f3de3-4ec9-48cb-a5da-c0c0c405d6ac)

```text
§6. Op basis van het voortgangsrapport dat in het kader van het Luchtbeleidsplan wordt opgesteld, zal de Vlaamse Regering, en voor het eerst in 2027, de effecten van de LEZ evalueren. In functie hiervan zal zij een beslissing nemen over, indien nodig, het verstrengen van de toegangsvoorwaarden vermeld in §1 of, indien mogelijk, het afschaffen van het LEZ-kader.
```

### flemish-lez-government-decree-2016 p-e47db4874232a40449dc291f (cited by lk-ce4f3de3-4ec9-48cb-a5da-c0c0c405d6ac)

```text
Bij de onderwerping aan voorwaarden voor toegang tot een LEZ ter uitvoering van artikel 4, §2, van het decreet van 27 november 2015 gelden de volgende bepalingen:
1° de toegangsvoorwaarden worden gedifferentieerd op basis van de emissie van de voertuigen, waarbij voertuigen met hogere emissies aan strengere voorwaarden worden onderworpen. Er kan op die verplichting een uitzondering gemaakt worden voor ceremonieel vervoer, voor voertuigen die door hun bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle, onderhoud van infrastructuur en installaties van algemeen belang, en voor voertuigen die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal een jaar en is hernieuwbaar;
3° met behoud van de toepassing van punt 2° kan aan alle voertuigen voor maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden. Bij de toekenning van een LEZ-dagpas is geen verdere differentiatie op basis van emissies vereist;
4° de gemeenten bepalen de verdere toekenningsvoorwaarden van een individuele toelating en van de LEZ-dagpas. Bij de toekenning van een individuele toelating, vermeld in punt 2°, houdt de gemeente rekening met een mogelijk beperkte financiële draagkracht van de titularis van de nummerplaat. Er is sprake van een beperkte financiële draagkracht als de titularis recht heeft op een verhoogde tegemoetkoming.
Als een voertuig een LEZ betreedt zonder voorafgaande individuele toelating, kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.
```

### flemish-lez-government-decree-2025-11-28 p-a354e8a9fef68c3e5fc882bc (context by lk-ce4f3de3-4ec9-48cb-a5da-c0c0c405d6ac)

```text
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode, en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van de toepassing van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, § 2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW;
m) de voertuigen die niet in België ingeschreven zijn die sinds meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor vijf jaar;
n) de voertuigen die in België ingeschreven zijn onder een van de kentekenplaten, vermeld in artikel 4, § 2, van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, als ze sinds meer dan dertig jaar in gebruik zijn genomen.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.".
```

### flemish-lez-government-decree-2025-11-28 p-dfa4006431711e90e86b8cf9 (cited by lk-ce4f3de3-4ec9-48cb-a5da-c0c0c405d6ac)

```text
Artikel 3 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, wordt vervangen door wat volgt:
"Art. 3. Bij de onderwerping aan voorwaarden voor toegang tot een LEZ ter uitvoering van artikel 4, § 2, van het decreet van 27 november 2015 gelden de volgende bepalingen:
1° de toegangsvoorwaarden worden gedifferentieerd op basis van de emissie van de voertuigen, waarbij voertuigen met hogere emissies aan strengere voorwaarden worden onderworpen. Er kan op die verplichting een uitzondering gemaakt worden voor ceremonieel vervoer, voor voertuigen die door hun bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle, onderhoud van infrastructuur en installaties van algemeen belang, en voor voertuigen die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal een jaar en is hernieuwbaar;
3° met behoud van de toepassing van punt 2° kan aan alle voertuigen voor maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden. Bij de toekenning van een LEZ-dagpas is geen verdere differentiatie op basis van emissies vereist;
4° de gemeenten bepalen de verdere toekenningsvoorwaarden van een individuele toelating en van de LEZ-dagpas. Bij de toekenning van een individuele toelating, vermeld in punt 2°, houdt de gemeente rekening met een mogelijk beperkte financiële draagkracht van de titularis van de nummerplaat. Er is sprake van een beperkte financiële draagkracht als de titularis recht heeft op een verhoogde tegemoetkoming.
Als een voertuig een LEZ betreedt zonder voorafgaande individuele toelating, kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.".
```

### flemish-lez-government-decree-2025-11-28 p-5eb532cb5c7e17e243841078 (context by lk-ce4f3de3-4ec9-48cb-a5da-c0c0c405d6ac)

```text
In artikel 2 van hetzelfde besluit wordt een zesde paragraaf toegevoegd:
"§ 6. Op basis van het voortgangsrapport dat in het kader van het Luchtbeleidsplan wordt opgesteld, zal de Vlaamse Regering, en voor het eerst in 2027, de effecten van de LEZ evalueren. In functie hiervan zal zij een beslissing nemen over, indien nodig, het verstrengen van de toegangsvoorwaarden vermeld in § 1 of, indien mogelijk, het afschaffen van het LEZ-kader.".
```

### flemish-materials-decree-2011 p-89e99f9bb5f9d0c1defb64c9 (context by lk-d3563df6-d2e1-4b9b-9fa0-bfe033d26e74)

```text
§ 2. Als de Vlaamse Regering conform artikel 21, § 1, eerste lid, regelingen voor uitgebreide producentenverantwoordelijkheid vaststelt, neemt ze de nodige maatregelen om ervoor te zorgen dat de financiële bijdragen die de producent betaalt om zijn verplichtingen voor de uitgebreide producentenverantwoordelijkheid na te komen, aan de volgende voorwaarden voldoen:
1° ze dekken minstens de volgende kosten voor de producten die de producent op de markt brengt:
a) de kosten van de gescheiden inzameling van afval en vervolgens het vervoer en de verwerking ervan, met inbegrip van de verwerking die nodig is om te voldoen aan de doelstellingen, rekening houdend met de inkomsten uit het gebruik en de verkoop van secundaire grondstoffen van hun producten en niet-opgeëist statiegeld;
b) de kosten van het verstrekken van passende informatie aan afvalstoffenhouders conform paragraaf 1, 5° ;
c) de kosten van het verzamelen en rapporteren van gegevens conform paragraaf 1, 3° ;
2° in geval van collectieve uitvoering van de verplichtingen voor de uitgebreide producentenverantwoordelijkheid zijn ze, als dat mogelijk is, gedifferentieerd voor afzonderlijke producten of groepen van soortgelijke producten. Daarbij wordt uitgegaan van de gehele levenscyclus, in afstemming met de geldende Europese vereisten en, als die beschikbaar zijn, op basis van geharmoniseerde Europese criteria. Voor de differentiatie kan rekening worden gehouden met:
a) duurzaamheid;
b) repareerbaarheid;
c) herbruikbaarheid en recycleerbaarheid;
d) de aanwezigheid van gevaarlijke stoffen;
3° ze bedragen niet meer dan de kosten die nodig zijn om de afvalbeheersdiensten op kostenefficiënte wijze te verrichten. Die kosten worden op transparante wijze vastgesteld tussen de betrokken actoren.
De voorwaarde, vermeld in het eerste lid, 1°, is niet van toepassing op regelingen voor uitgebreide producentenverantwoordelijkheid die zijn vastgesteld voor afgedankte elektrische en elektronische apparatuur, afgedankte voertuigen of afgedankte batterijen en accu's.
Als dat wordt gerechtvaardigd door de noodzaak om een adequaat afvalbeheer en de economische levensvatbaarheid van de regeling voor uitgebreide producentenverantwoordelijkheid te waarborgen, kan er afgeweken worden van de verdeling van financiële verantwoordelijkheid, vermeld in het eerste lid, 1°, a). Die afwijking kan alleen op voorwaarde dat de producenten ten minste 80% van de noodzakelijke kosten dragen en mits de overige kosten worden gedragen door de afvalstoffenproducent of de distributeur van het product waaruit het afval is voortgekomen.
```

