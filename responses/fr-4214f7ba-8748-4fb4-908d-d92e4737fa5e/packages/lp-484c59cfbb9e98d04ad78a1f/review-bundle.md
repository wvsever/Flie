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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at e68985e4cb1fdda2c1705742b4c87ac311dfda14"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at e68985e4cb1fdda2c1705742b4c87ac311dfda14"
 }
]
```

## lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92

- inputSha256: `72244cb7dea18b68c96bd2220f95bb60903955838ae801a5d8b6fa4f8cc0e76c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2c9047916b07c128dbfefba0 (context), flemish-vlarem-ii-1995/p-0ab6e9ae32706fd01536c7e4 (cited), flemish-vlarem-ii-1995/p-d6bd304a5dc71b13e1501ae1 (cited), flemish-vlarem-ii-1995/p-eb3537e571214dd8a41c2adb (cited), flemish-vlarem-ii-1995/p-d1f185c01fc22afd4de66555 (context), flemish-vlarem-ii-1995/p-bc62252a70c9bd2a5f12ad17 (context), flemish-vlarem-ii-1995/p-d5d3a29ff1094f57c352f361 (cited), flemish-vlarem-ii-1995/p-23a7cb43c440f50a1fb0f521 (context), flemish-vlarem-ii-1995/p-e470ba957c0325a64d136143 (cited), flemish-vlarem-ii-1995/p-77bb25f05e5556b37ad3644c (context), flemish-vlarem-ii-1995/p-02a2c95adbcd34c91222fc88 (context), flemish-vlarem-ii-1995/p-f9d0b6f5515eaa5a645745eb (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92","kind":"obligation","title":"VLAREM II arts. 4.1.8.1 §§ 1, 2° and 2 and 4.1.8.2 § 2 (versions from 3 November 2026): the annual environmental report is also due for an installation whose total emission of a relevant pollutant exceeds the thresholds of the report's emission forms, but for waste-water discharges only from a permitted or actual flow of more than 1 m³ per hour, 10 m³ per day and/or 250 m³ per month (an actual flow below that but a permitted flow above it must be proven by flow measurements); once a threshold is exceeded, the duty continues for the three following years unless a permanent remediation measure brought the emissions below it; a class 1 installation with permit self-monitoring files its first report in the first year after start-up, other newly started installations in the year after the first full calendar year of operation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ab6e9ae32706fd01536c7e4","versionStart":"2026-11-03","quote":"ART. 4.1.8.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6bd304a5dc71b13e1501ae1","versionStart":"2026-11-03","quote":"2° een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten voor ten minste één relevante verontreinigende stof in het beschouwde jaar groter is dan de drempelwaarden, vermeld in de overzichtstabel van verontreinigende stoffen in de deelformulieren «Luchtemissies » en « Wateremissies » van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag. Voor de lozing van afvalwater, ongeacht of dat wordt afgevoerd voor zuivering in externe afvalwaterzuiveringsinstallaties, geldt de verplichting pas vanaf een vergund of werkelijk geloosd debiet van meer dan 1 m3 per uur, 10 m3 per dag en/of 250 m3 per maand. Ingeval het werkelijk geloosde debiet maar niet het vergunde debiet onder dit minimumdrempel ligt, moet het werkelijk geloosde debiet gestaafd worden aan de hand van debietmetingen. Als de totale emissie alleen met een bepaalde onzekerheidsmarge bekend is, moet het maximum binnen de onzekerheidsmarge vergeleken worden met die drempelwaarden om uit te maken of de bepalingen van deze afdeling van toepassing zijn op de inrichting;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eb3537e571214dd8a41c2adb","versionStart":"2026-11-03","quote":"§ 2. Als een ingedeelde inrichting of activiteit overeenkomstig §1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel. De exploitant moet daarvan het bewijs kunnen leveren aan de toezicht­houdende overheid die de termijn maximaal kan ver­korten tot 2 jaar."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d5d3a29ff1094f57c352f361","versionStart":"2026-11-03","quote":"ART. 4.1.8.2. (vanaf 2026-11-03)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e470ba957c0325a64d136143","versionStart":"2026-11-03","quote":"§2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, §1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, §1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9d0b6f5515eaa5a645745eb","versionStart":"2026-11-03","quote":"3° afvalwater afgevoerd voor zuivering in een externe afvalwaterzuiveringsinstallatie : het deelformulier « Identificatiegegevens » en het deelformulier « Wateremissies »;"}],"actor":{"text":"The operator of a classified installation whose emissions, including waste-water discharges, exceed the thresholds of the integrated annual environmental report, or of a newly started installation covered by art. 4.1.8.1 § 1.","evidenceIds":["e2","e5"]},"action":{"text":"Files the annual environmental report (integraal milieujaarverslag) with the forms applicable to it; for waste water sent to an external treatment plant, the identification form and the water-emissions form.","evidenceIds":["e2","e6"]},"conditions":[{"text":"The total emission of at least one relevant pollutant in the year exceeds the thresholds in the 'air emissions' and 'water emissions' forms; for waste water the duty applies only from a permitted or actual discharge of more than 1 m³ per hour, 10 m³ per day and/or 250 m³ per month; if only the actual flow is below that minimum, flow measurements must prove it; with an uncertainty margin the maximum within the margin is compared.","evidenceIds":["e2"]}],"exceptions":[{"text":"The three-year continuation does not apply if the reduction below the thresholds results from a permanent remediation measure, which the operator must be able to prove; the supervising authority can shorten the three-year period, but to no less than two years.","evidenceIds":["e3"]}],"timing":[{"text":"After a threshold is exceeded, the section keeps applying for the three following years.","evidenceIds":["e3"]},{"text":"First report: in the first year after start-up for a class 1 installation with permit self-monitoring duties (§ 1, 1°); for other newly started installations under § 1 in the year following the first full calendar year of operation.","evidenceIds":["e5"]},{"text":"Articles in their versions from 3 November 2026.","evidenceIds":["e1","e4"]}],"quantities":[{"text":"Waste-water minimum: more than 1 m³ per hour, 10 m³ per day and/or 250 m³ per month.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 4.1.8.1 and 4.1.8.2 is shown in its version 'vanaf 2026-11-03'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Complements lk-481aff2f-35b0-4baa-b000-c1a54146f908 (scope §§ 1, 1° and 4°, yearly filing through the digital application), which cites the amending decree and already states the first-report timing of art. 4.1.8.2 § 2 repeated here; new in this proposition are the emission-threshold scope of § 1, 2°, the waste-water minimum flow, the three-year continuation of § 2 and the sub-forms of § 5, 3°; the emission thresholds themselves are in the annex to the decree of 2 April 2004 and were not read.","Whether a construction company's site discharges (for example dewatering water) are 'waste water' for this threshold was not established; dewatering water is defined separately from industrial waste water.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5e88b252-3e1f-437a-9957-8d23cd37c313

- inputSha256: `40ec29305f308b2523ffd133af3c5aa8774eac7a96d48d18095145035079dfdf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6062f4fe35b8a4bbcd18f141 (context), flemish-vlarem-ii-1995/p-8fd9bf1f5938e6455e0a5c59 (cited), flemish-vlarem-ii-1995/p-eaa4555c75b276f1ba6e29dc (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5e88b252-3e1f-437a-9957-8d23cd37c313","kind":"deadline","title":"VLAREM II art. 4.1.6.3 (version from 23 February 2017): without prejudice to other rules and conditions, installations or parts that the operator has definitively taken out of service must, within 36 months of being taken out of use, be adapted so that environmental damage or nuisance is excluded","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8fd9bf1f5938e6455e0a5c59","versionStart":"2017-02-23","quote":"Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8fd9bf1f5938e6455e0a5c59","versionStart":"2017-02-23","quote":"moeten de definitief door de exploitant buiten bedrijf gestelde installaties of onderdelen ervan, binnen de 36 maanden na de buitengebruikstelling zo zijn aangepast dat schade aan het milieu of hinder uitgesloten zijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"}],"actor":{"text":"The operator of a classified installation who definitively takes installations or parts out of service.","evidenceIds":["e2","e3"]},"action":{"text":"Adapts the decommissioned installations or parts so that environmental damage or nuisance is excluded.","evidenceIds":["e2"]},"conditions":[{"text":"Other legal provisions, VLAREM II conditions and special permit conditions apply without prejudice (for example specific rules for tanks taken out of use).","evidenceIds":["e1"]}],"timing":[{"text":"Within 36 months after the installation or part is taken out of use.","evidenceIds":["e2"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-8fd9bf1f5938e6455e0a5c59; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.6.3 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.6.3 and art. 3.1.1 (both from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.6.3 or art. 3.1.1. The version from 23 February 2017 of art. 4.1.6.3 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 201 (p-766450e24a151cd65042b7d8) only replaces 'milieuvergunningsvoorwaarden' by 'bijzondere milieuvoorwaarden'; its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","Sector rules (for example for fuel tanks in chapters 5.6 and 5.17) may set shorter or more specific duties; they were not read in this batch.","For Flie: if the office records that a yard installation (for example a fuel tank) is taken out of service, Flie could show the 36-month date as an office reminder, labelled as the office's own unvalidated reading.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5eb64146-ae50-4668-8dc3-f6dac509f450

- inputSha256: `a47b5dd347003d212101316a21aced6dba420f0d391ea60980cf7124ee59c721`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-9133059840163eac5e6d5a88 (context), flemish-vlarem-ii-1995/p-78498d83e9de3a3fd789bb48 (cited), flemish-vlarem-ii-1995/p-48ead7d927e1c88ddc1ddafc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5eb64146-ae50-4668-8dc3-f6dac509f450","kind":"exception","title":"VLAREM II arts. 6.5.7.1 and 6.5.7.2 (private heating-oil storage, versions from 1 January 2025): tanks first filled before 1 August 1995 are existing tanks, to which the chapter's prohibition and distance rules and construction and installation methods do not apply, but a replacement tank must meet the chapter except for the prohibition and distance rules; installations with underground tanks put into use before 1 January 2025 keep the date of their next control, after which the five-yearly periodicity of art. 6.5.5.1 applies","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"ART. 6.5.7.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"ART. 6.5.7.2. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.\nNa de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78498d83e9de3a3fd789bb48","versionStart":"2025-01-01","quote":"§1. Opslaginstallaties met ondergrondse houders worden vanaf de datum van de plaatsing vijfjaarlijks onderworpen aan een periodieke controle."}],"actor":{"text":"Owner or operator of a private heating-oil tank first filled before 1 August 1995, or of an underground-tank installation put into use before 1 January 2025.","evidenceIds":["e2","e6"]},"action":{"text":"Is exempt from the chapter's prohibition and distance rules and construction and installation methods for an existing tank, and keeps the next-control date of an underground installation put into use before 2025.","evidenceIds":["e3","e6"]},"conditions":[{"text":"When the existing tank is replaced, the new tank must meet the chapter, except the prohibition and distance rules.","evidenceIds":["e4"]},{"text":"After the retained next control, periodic controls follow the periodicity of art. 6.5.5.1.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Existing tanks: first filled before 1 August 1995; retained control date for underground installations in use before 1 January 2025; article versions from 1 January 2025.","evidenceIds":["e2","e6","e1","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 6.5.7.1 and 6.5.7.2 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Extraction anomaly: the passage p-fd31c82a7a5c35d1e4e534e7 is mechanically labelled art. 6.5.7.2 but continues with the start of annex 5.17.2; only the article sentences are used here. The same passage is cited by lk-deb5acad-1ee4-4256-906a-17370f0b9c32 and lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42 for annex 5.17.2.","For renovation work, the replacement rule matters: a new tank for an old installation must meet current chapter 6.5 rules.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a

- inputSha256: `7a4b999bbbd60d6ec60b61630900cf668bd3786e34f645a7d85b24df2fe783bc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (cited), flemish-vlarem-ii-1995/p-9c9bd04ff698539b79e9b087 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a","kind":"obligation","title":"VLAREM II art. 5.6.1.1.10, first subparagraph 6° and second and third subparagraphs (storage of flammable liquids, version from 1 January 2025): the tanker standing place, grouped filling and emptying points and dispensing filling zones lie on the installation's own site, are load-bearing and liquid-resistant, with a fixed liquid-tight zone of at least 8 m² under the tanker pumps and connections when filling fixed tanks, a fully liquid-tight standing place when filling tankers, liquid-tight filling zones at the dispenser and collection of spilled liquids; the permit may allow equivalent measures, and 6° does not apply to storage solely for heating buildings or to class 3 storage of flammable liquids","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.10. (vanaf 2025-01-01)\nMet betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;\nf) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58194de3c671807a6bd4c83c","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.\nHet eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"}],"actor":{"text":"Operator of a classified storage of flammable liquids with tanker filling or a dispensing installation.","evidenceIds":["e1","e2"]},"action":{"text":"Places the tanker standing place, filling and emptying points and dispenser filling zones on the site, load-bearing and resistant, and equips them to collect and remove leaked liquids and limit fire spread.","evidenceIds":["e2","e3","e4","e6"]},"exceptions":[{"text":"The environmental permit may allow equivalent provisions or measures.","evidenceIds":["e5"]},{"text":"Point 6° does not apply to storage solely for heating buildings or to storage of flammable liquids classified in class 3.","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 1 January 2025; no transition for existing installations was found in the assigned passages.","evidenceIds":["e1"]}],"quantities":[{"text":"Fixed liquid-tight zone of at least 8 m² above which the tanker pumps and connections must be, when filling fixed tanks.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.6.1.1.10 is shown in its version 'vanaf 2025-01-01'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Section 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, older version, read as context); whether a contractor's diesel tank at a depot is classified, and in which class, depends on VLAREM I thresholds not checked here.","Points b), c), d), f) and g) of 6° (full liquid-tight standing place for tanker filling, protection of couplings, collection-system capacity) were read but are summarised only; check the full text.","Whether a transitional period exists for installations permitted before 1 January 2025 elsewhere in VLAREM II was not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a540a991-9766-44b2-b878-8815f76c6342

- inputSha256: `d23d0d6c1381cbc5c35f6d61a5fe2a0ca9b41fa66f66b9e9fadd5456a3c865ff`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7381abcb682cd388c348ec47 (context), flemish-vlarem-ii-1995/p-7d06dd26fbb65b7964bf56f8 (cited), flemish-vlarem-ii-1995/p-292b8c8bc6effe3f6e6bd3ef (cited), flemish-vlarem-ii-1995/p-3c70bc5d0260b18722a80c34 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a540a991-9766-44b2-b878-8815f76c6342","kind":"obligation","title":"Boreholes taken out of service (VLAREM II art. 5.55.1.3 §§ 1-2, wording from 26 November 2022): when the operator takes a borehole or its installation out of service, the exposed aquifer is sealed with impermeable material (swelling clay, cement); a borehole taken out of service that is a potential danger to groundwater quality must be filled in accordance with the code of good practice in annex 5.53.1","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7d06dd26fbb65b7964bf56f8","versionStart":"2022-11-26","quote":"Als de exploitant een boorgat of de erin aangebrachte installatie of een onderdeel ervan, buiten dienst stelt, dekt hij de ontsluiting van de watervoerende laag af met een ondoorlatend materiaal (zwelklei, cement) om verontreiniging of waterverlies te voorkomen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-292b8c8bc6effe3f6e6bd3ef","versionStart":"2022-11-26","quote":"De exploitant is verplicht een buiten dienst gesteld boorgat of een onderdeel daarvan op te vullen als het een potentieel gevaar betekent voor de kwaliteit van het grondwater. Het boorgat of het onderdeel ervan wordt opgevuld overeenkomstig de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."}],"actor":{"text":"The operator of a borehole within chapter 5.55 (rubric 55, drilling).","evidenceIds":["e1","e2"]},"action":{"text":"Seal the exposure of the aquifer with an impermeable material such as swelling clay or cement when taking the borehole, its installation or a part out of service; fill the borehole or part of it according to the code of good practice for drilling, exploiting and closing groundwater wells (annex 5.53.1) when it is a potential danger to groundwater quality.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The filling duty of § 2 applies where the borehole or part of it is a potential danger to groundwater quality.","evidenceIds":["e2"]}],"limitations":["Paragraph 1 is a context passage outside the assigned batch (p-7d06dd26fbb65b7964bf56f8); § 3 (two days' advance notice of constructing or filling a boring subject to permit or notification) is noted in the proposition on art. 5.53.5.2.","Annex 5.53.1 (code of good practice) was not read; who decides whether a borehole is a 'potential danger' is not stated.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-ad1da95c-d086-4492-958d-51de25b03c55

- inputSha256: `3598b5b6a258827766b0a13efa5ad37d3180dde147a6a42bfb7b6c2c5e56ec51`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5a164c902688faf863460fbe (context), flemish-vlarem-ii-1995/p-e59bad1c306804b54e0ec6f5 (cited), flemish-vlarem-ii-1995/p-4fc81f566b924ab45420b66d (context), flemish-vlarem-ii-1995/p-45b46d5a85ac988b6f72dd25 (context), flemish-vlarem-ii-1995/p-2c3d182c7d48797db010244a (cited), flemish-vlarem-ii-1995/p-a6e75c48388c77d26a7cede4 (context), flemish-vlarem-ii-1995/p-b4dbfe22fa7a2198b2b48bf1 (context), flemish-vlarem-ii-1995/p-37bd316972335af936c808b0 (cited), flemish-vlarem-ii-1995/p-ab56b748e24d114362314115 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad1da95c-d086-4492-958d-51de25b03c55","kind":"prohibition","title":"VLAREM II art. 5.19.1.3: classified woodworking installations (rubric 19) may not carry out rest-disturbing work from 19:00 to 07:00 or on Sundays and public holidays unless the environmental permit states otherwise; woodworking tied to the construction or demolition works themselves is not classified in rubric 19","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e59bad1c306804b54e0ec6f5","versionStart":"2017-02-23","quote":"Onverminderd de bepalingen van hoofdstuk 4.5. zijn rustverstorende werkzaamheden verboden gedurende de periode vanaf 19 uur tot 7 uur, alsook op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2c3d182c7d48797db010244a","versionStart":"2012-03-31","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in rubriek 19."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37bd316972335af936c808b0","versionStart":"2026-11-03","quote":"Uitzondering: Het verwerken van hout, houtschors, riet, vlas, stro of soortgelijke producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37bd316972335af936c808b0","versionStart":"2026-11-03","quote":"19.3. | inrichtingen voor het mechanisch behandelen en het vervaardigen van artikelen van hout en dergelijke, met een geïnstalleerde totale drijfkracht van:\n1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3\nb) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3"}],"actor":{"text":"Operator of an installation classified in rubric 19 (wood), for example a company joinery or carpentry workshop at its own premises.","evidenceIds":["e2","e4"]},"action":{"text":"Do not carry out rest-disturbing work during the protected hours, without prejudice to the general noise rules of chapter 4.5.","evidenceIds":["e1"]},"conditions":[{"text":"The installation is classified in rubric 19; for mechanical woodworking (rubric 19.3) the classification starts at 5 kW installed total motive power.","evidenceIds":["e2","e4"]}],"exceptions":[{"text":"The environmental permit of the installation may state otherwise.","evidenceIds":["e1"]},{"text":"Processing wood tied to carrying out the construction or demolition works themselves is not classified in rubric 19, so this section does not reach it through rubric 19.","evidenceIds":["e3"]}],"timing":[{"text":"Prohibited from 19:00 to 07:00 and all day on Sundays and public holidays.","evidenceIds":["e1"]}],"quantities":[{"text":"Rubric 19.3 class 3 band: 5 kW to 200 kW fully in an industrial area, 5 kW to 100 kW wholly or partly outside one.","evidenceIds":["e4"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026. The Codex table of contents gives the cited article version as valid from 23 February 2017 with no end date; whether a later amendment, an annulment or a transitional rule changes it on 9 December 2026 was not verified against the Belgian Official Gazette.","The rubric rows are quoted from the classification list (annex 1) as extracted; the index labels these passages mechanically as 'Art. 5.59.1.2'. The annex version shown in the archive and whether rubric 19.3 has other bands or later amendments were not verified beyond the quoted lines.","Chapter 5bis.19.8 (integral environmental conditions for standard woodworking companies) was checked at review: the Codex table of contents lists its articles with a version from 1 October 2019, and the saved text of those article versions is only '...', so the copy holds no conditions there that would replace chapter 5.19. Municipal police regulations and the chapter 4.5 noise standards may add further limits. Rubric 19.3, 2° (class 2 above 200 kW in an industrial area, above 100 kW elsewhere) was read and is not quoted.","The Flemish government decree of 1 October 2026 on industrial emissions (numac 2026008277, Gazette 20 November 2026, in force 3 November 2026) does not amend the rubric 19 exception or rubric 19.3 quoted in e3 and e4: it changes column 6 codes of 19.1, 19.2, 19.4, 4°, 19.5 and 19.9 and repeals 19.4, 3° and 19.7 (art. 41, 106° to 112°), which the archived annex version from 3 November 2026 already shows. Re-check of 9 December 2026: docs/legal-knowledge/research-results/p1-081-085-amending-acts.md.","Research proposition only, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it."]}
```

## lk-aebea175-fa1f-46ee-bc35-5f41808efd92

- inputSha256: `4b0bb68fe75f911499567283a10cdd09cfb77cdef209889ceadb4e0559c38944`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f1cbfa6394d242593c42f759 (context), flemish-vlarem-ii-1995/p-166c9b961ba257811e573b14 (cited), flemish-vlarem-ii-1995/p-f06e35b4504e7e1307015f69 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aebea175-fa1f-46ee-bc35-5f41808efd92","kind":"obligation","title":"VLAREM II annex 5.28 (version from 1 October 2019), chapter II, binding through art. 5.28.2.3, § 2, a) and art. 5.28.4.3, § 2, 1°: manure silo safety for operators and vehicles","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-166c9b961ba257811e573b14","versionStart":"2019-10-01","quote":"De constructie van een mestsilo moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden voorkomen. Indien nodig wordt boven aan de silo een afrastering aangebracht."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-166c9b961ba257811e573b14","versionStart":"2019-10-01","quote":"Rondom een mestsilo moeten zodanige voorzieningen zijn aangebracht, dat de constructie op kwetsbare plaatsen niet door langsrijdende of bij de meststofbehandeling in gebruik zijnde voertuigen kan worden aangereden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-166c9b961ba257811e573b14","versionStart":"2019-10-01","quote":"Onverminderd de voorschriften van het Algemeen reglement voor de arbeidsbescherming dient rekening gehouden met het volgende:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"de constructie van een mengmestopslagplaats moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden; daartoe moeten de openingen voor het mengen van de mest en/of mangaten worden afge-dekt met een stevig deksel"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"}],"actor":{"text":"The operator of a slurry store in a classified animal-manure installation (subrubric 28.2) or of a store for other liquid fertilisers (rubric 28.4), who must have the store built to these rules of good workmanship; the designer and builder carry them out.","evidenceIds":["e4","e6","e8"]},"action":{"text":"Build the silo so that risks to operators and third parties are prevented, with a top railing where needed and impact protection against passing vehicles at vulnerable points.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The rules bind through art. 5.28.2.3, § 2, a) for slurry stores of installations in subrubric 28.2, and through art. 5.28.4.3, § 2, 1° for stores of other liquid fertilisers (rubric 28.4), which are built under the control of an architect or one of the listed engineers.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Top railing only where needed.","evidenceIds":["e1"]},{"text":"Applies without prejudice to the general labour-protection regulation.","evidenceIds":["e3"]},{"text":"Art. 5.28.2.3, § 2, d) itself also requires a slurry store to be built so that risks to operating persons and third parties are avoided, with mixing openings and manholes covered by a sturdy lid.","evidenceIds":["e9"]}],"exceptions":[{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e10"]}],"limitations":["How the annex binds: annex 5.28 has no force of its own. Art. 5.28.2.3, § 2, a) (version from 1 October 2019) requires every slurry store (opslagplaats voor mengmest) of an installation in subrubric 28.2 (storage of animal manure, art. 5.28.2.1, § 1) to be built according to the rules of good workmanship of annex 5.28 (chapter 1 manure cellar, chapter 2 manure silo, chapter 3 foil basin or manure bag); art. 5.28.4.3, § 2, 1° does the same for stores of other liquid fertilisers (rubric 28.4), built under the control of an architect or one of the engineers it lists. Chapters I to III are therefore binding conditions on the operator of those stores, not a recommendation; a) names no alternative code, and departures rest on the annex's own expert-study clauses or on the environmental permit. Art. 5.28.2.3, § 9 applies only § 2, b) to f) to slurry stores that already existed (from 1 January 1998), so a) and the annex do not reach those by that route. A contractor is bound only through the operator's order; the text sets no duty on the builder as such.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","The reference to the Algemeen reglement voor de arbeidsbescherming is historical; much of it has been replaced by the Codex over het welzijn op het werk.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-af021c3a-98ca-4855-9ed0-f06dc7252d23

- inputSha256: `a93c924caae30f35a96eb205822a808890001c943e08be2f6e7bd576d55cc490`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b67e08f980da06907f2109f7 (context), flemish-vlarem-ii-1995/p-f9cffd465bfceeb4e3e3db94 (cited), flemish-vlarem-ii-1995/p-2503894e3898e48b4f663c7d (cited), flemish-vlarem-ii-1995/p-9c3e08af0a2cc7b4008aedf3 (cited), flemish-vlarem-ii-1995/p-d2886907eabd4cafa052d4e6 (cited), flemish-vlarem-ii-1995/p-e7ab73393f9f0c9301736f07 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af021c3a-98ca-4855-9ed0-f06dc7252d23","kind":"obligation","title":"VLAREM II annex 5.28 (version from 1 October 2019), chapter I, binding through art. 5.28.2.3, § 2, a) and art. 5.28.4.3, § 2, 1°: manure cellar walls, finishing and pipe penetrations","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9cffd465bfceeb4e3e3db94","versionStart":"2019-10-01","quote":"De dikte en de constructie zijn zodanig dat zowel aan de druk van de omliggende grond als aan deze van de meststof kan worden weerstaan zonder vorming van scheuren welke infiltratie zouden toelaten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9cffd465bfceeb4e3e3db94","versionStart":"2019-10-01","quote":"metselwerk van betonblokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte);"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9cffd465bfceeb4e3e3db94","versionStart":"2019-10-01","quote":"ontwerp en uitvoering volgens NBN B 15-001, NBN B 15-103 (of EN 1992) en NBN B 15-004. Minimale dikte: 10 cm."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2503894e3898e48b4f663c7d","versionStart":"2019-10-01","quote":"De aansluiting tussen de grondplaat en de opstaande muren is met een bepleistering op een aan beide delen vastgemaakt roestvrij versterkingsnet of een andere gelijkwaardige methode dichtgemaakt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c3e08af0a2cc7b4008aedf3","versionStart":"2019-10-01","quote":"In geval van metselwerk wordt aan beide zijden een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een mestdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2886907eabd4cafa052d4e6","versionStart":"2019-10-01","quote":"Doorvoeringen van leidingen en voorzieningen voor behandeling van de meststoffen door de constructie moeten steeds zodanig zijn uitgevoerd dat:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2886907eabd4cafa052d4e6","versionStart":"2019-10-01","quote":"geen lekken kunnen optreden;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2886907eabd4cafa052d4e6","versionStart":"2019-10-01","quote":"In geval van andere materialen en uitvoeringen dient de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"}],"actor":{"text":"The operator of a slurry store in a classified animal-manure installation (subrubric 28.2) or of a store for other liquid fertilisers (rubric 28.4), who must have the store built to these rules of good workmanship; the designer and builder carry them out.","evidenceIds":["e9","e11","e13"]},"action":{"text":"Build the walls to resist soil and manure pressure without cracks allowing infiltration, using one of the listed masonry or reinforced-concrete options, seal the slab-wall joint, render masonry on both sides to be manure-tight, and make pipe penetrations leak-free.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The rules bind through art. 5.28.2.3, § 2, a) for slurry stores of installations in subrubric 28.2, and through art. 5.28.4.3, § 2, 1° for stores of other liquid fertilisers (rubric 28.4), which are built under the control of an architect or one of the listed engineers.","evidenceIds":["e9","e10","e11","e12","e13"]},{"text":"Wall thickness depends on the material and on the depth of the cellar.","evidenceIds":["e2"]}],"exceptions":[{"text":"Other materials and designs are possible if an expert study demonstrates their soundness.","evidenceIds":["e8"]},{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e14"]}],"quantities":[{"text":"Concrete block masonry: minimum 19 cm above 80 cm depth and 29 cm above 120 cm depth.","evidenceIds":["e2"]},{"text":"Reinforced concrete walls: minimum 10 cm.","evidenceIds":["e3"]}],"limitations":["How the annex binds: annex 5.28 has no force of its own. Art. 5.28.2.3, § 2, a) (version from 1 October 2019) requires every slurry store (opslagplaats voor mengmest) of an installation in subrubric 28.2 (storage of animal manure, art. 5.28.2.1, § 1) to be built according to the rules of good workmanship of annex 5.28 (chapter 1 manure cellar, chapter 2 manure silo, chapter 3 foil basin or manure bag); art. 5.28.4.3, § 2, 1° does the same for stores of other liquid fertilisers (rubric 28.4), built under the control of an architect or one of the engineers it lists. Chapters I to III are therefore binding conditions on the operator of those stores, not a recommendation; a) names no alternative code, and departures rest on the annex's own expert-study clauses or on the environmental permit. Art. 5.28.2.3, § 9 applies only § 2, b) to f) to slurry stores that already existed (from 1 January 1998), so a) and the annex do not reach those by that route. A contractor is bound only through the operator's order; the text sets no duty on the builder as such.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","Brick and sand-lime masonry options, exposure classes 5b/5c and acid-resistant coating for closed stores are in the same passage but summarised only.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-af3a4591-80ce-448e-a993-7d413b2634f1

- inputSha256: `037d6d05468fa8e0b0c3d9d9446b523abdbcd25997cc223e07acb88584443c9b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-495056c89be37053114ea341 (context), flemish-vlarem-ii-1995/p-3527c6381cada72deb9a4db9 (cited), flemish-vlarem-ii-1995/p-5c4900c5dfba2e50eeca4794 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af3a4591-80ce-448e-a993-7d413b2634f1","kind":"exception","title":"Re-drilling groundwater wells (VLAREM II art. 5.53.2.3): re-drilling a groundwater extraction well is allowed if the new well is built under the conditions of the permit granted, the total permitted flow is not affected, no other aquifer is drilled into, the new well lies less than 10 m from the well it replaces and on the cadastral plots named in the permit decision, and the old unused well is either covered and filled under art. 5.53.5.1 or fitted out and used as an observation well","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3527c6381cada72deb9a4db9","versionStart":"2014-10-04","quote":"Het herboren van grondwaterwinningsputten is toegelaten mits:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3527c6381cada72deb9a4db9","versionStart":"2014-10-04","quote":"1° deze worden aangelegd volgens de voorwaarden bepaald in de verleende vergunning;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3527c6381cada72deb9a4db9","versionStart":"2014-10-04","quote":"2° dit geen weerslag heeft op het totaal vergunde debiet;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3527c6381cada72deb9a4db9","versionStart":"2014-10-04","quote":"3° geen andere watervoerende laag wordt aangeboord;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3527c6381cada72deb9a4db9","versionStart":"2014-10-04","quote":"4° de nieuwe grondwaterwinningsputten gelegen zijn op een afstand van minder dan 10 meter van de te vervangen grondwaterwinningsputten en op de kadastrale percelen, opgenomen in het vergunningsbesluit;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3527c6381cada72deb9a4db9","versionStart":"2014-10-04","quote":"5° de oude niet-gebruikte putten ofwel worden afgedekt en opgevuld volgens de bepalingen van artikel 5.53.5.1, ofwel worden ingericht en gebruikt als peilput."}],"actor":{"text":"The operator of a permitted groundwater extraction (and, in practice, the drilling contractor working for it).","evidenceIds":["e1","e2"]},"action":{"text":"May re-drill a groundwater extraction well under the existing permit.","evidenceIds":["e1"]},"conditions":[{"text":"The new well is built according to the conditions of the permit granted.","evidenceIds":["e2"]},{"text":"The total permitted flow is not affected.","evidenceIds":["e3"]},{"text":"No other aquifer is drilled into.","evidenceIds":["e4"]},{"text":"The new well lies less than 10 m from the well it replaces and on the cadastral plots listed in the permit decision.","evidenceIds":["e5"]},{"text":"The old unused well is either covered and filled under art. 5.53.5.1 or fitted out and used as an observation well.","evidenceIds":["e6"]}],"quantities":[{"text":"Less than 10 metres from the replaced well.","evidenceIds":["e5"]}],"limitations":["Research package rq-ce591ccd4316c51e9150f670c50c82c0 (flemish-vlarem-ii-1995). Assigned passages p-3527c6381cada72deb9a4db9.","Force (P1-079 phase 2, 9 December 2026): the Codex Vlaanderen consolidation on 9 December 2026 shows this version of art. 5.53.2.3 (from 4 October 2014) as current, with no later or future version; Official Gazette amending decrees not read, and the authentic Gazette text was not checked.","Scope: chapter 5.53 applies to the installations of rubric 53 of the classification list (art. 5.53.1.1 § 1, version from 26 November 2022, passage p-c72543cbe603ddb9a990141e); § 2 of that article is '...' in Codex, so possible exclusions are unknown. Whether section 5.53.2 is meant for temporary construction dewatering under subrubric 53.2, which has its own subsection 5.53.6.1, was not resolved.","Closing the old well: art. 5.53.5.1 § 1 (current version from 6 October 2024, passages p-a37693d879125ce572552bf9, p-846bb2ff64bc429ad8f7c223) requires a temporarily or permanently abandoned groundwater extraction to be taken out of service under the code of good practice for drilling, operating and closing wells in annex 5.53.1; § 2 is '...' (p-d39c921b1966fad187a5c447). The wording 'covered and filled' in art. 5.53.2.3, 5° dates from 2014 and refers to art. 5.53.5.1, whose current text speaks of taking out of service under the code.","Annex 5.53.1 (code of good practice for drilling, operating and closing groundwater wells) is archived since round 3 (10 December 2026) as its Official Gazette publication of 27 January 2009, annex 5 to the Flemish government decree of 19 September 2008: flemish-vlarem-ii-annex-5-53-1-gazette-2009-01-27-part-1 (printed pages 4724 to 4736) and flemish-vlarem-ii-annex-5-53-1-gazette-2009-01-27-part-2 (printed pages 4737 to 4778). Both are scanned images without a text layer: the index holds only page-level passages, nothing can be searched, and nothing is quoted here until a transcription exists. Read as images, its contents list (printed pages 4724 and 4725) has chapter 1 on drilling and operating wells and chapter 2 'Verlaten grondwaterwinningen', with who may fill abandoned wells (2.3), filling and finishing permanently abandoned cased and dug wells (4.2), temporarily abandoned wells (4.3) and re-use as an observation well (5); the technical requirements themselves were not transcribed. The copy is the 2009 text without later amendments. Those of 25 July 2009, 4 October 2014, 23 February 2017 and 1 October 2019 are known only from Codex's note in flemish-vlarem-ii-1995 (passages p-c887dee5735b115249c84479 to p-8d5af81093c30c63f5356ff6); the note names them as the decrees of 24 April 2009 (Gazette 15 July 2009, arts. 34 to 48), 16 May 2014 (art. 568), 10 February 2017 (art. 64) and 3 May 2019 (art. 209). According to that note, whose sentence is complete in the archive (corrected by Fable on 10 December 2026: the earlier text said it broke off), the 2019 amendment replaces, in point 2.3 of chapter 2, the two sentences saying that the law has no provisions on this and advising a specialised firm with a rule that abandoned groundwater extractions may from 1 January 2015 only be filled by a drilling company recognised under VLAREL for the discipline concerned (VLAREL art. 6, 7°, a)), if that activity is not excluded from the scope of such a drilling company. The amending decrees themselves were not read.","Water-catchment protection: under art. 3, 7° of the Flemish Executive decree of 27 March 1985 on activities in water-catchment areas and protection zones (flemish-water-catchment-activities-decree-1985, passage p-cffc124eaa6637b16eef6c5a), drilling, excavations and digging works more than 2.50 m below ground level are prohibited in protection zones type II, observation wells excepted. Whether that ban reaches a re-drilling covered by a permit was not established; Codex gives no dates for that article version.","The parenthetical in the actor about the drilling contractor is an interpretation, not stated in the passage; the provision speaks only of the re-drilling being allowed.","For Flie: a well-drilling or groundwater company could keep the permit reference, plot and distance to the replaced well on the work order; Flie must not decide that the conditions are met.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c

- inputSha256: `5c39e7d20eba202764b258a115bb1489a9c611e76a5853f1c70a512f942dde20`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-78afe8f1b35fb5ef045aa0f3 (cited), flemish-vlarem-ii-1995/p-40efb4f0aa966d6e8f616849 (cited), flemish-vlarem-ii-1995/p-b40717bc7250153cd987255d (cited), flemish-vlarem-ii-1995/p-4aac447d9d3afb55857db8ca (context), flemish-vlarem-ii-1995/p-02db2e97d81049b9126f7286 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c","kind":"obligation","title":"Flemish VLAREM II art. 5.6.2.1.5 (fuel dispensing installations for motor vehicles, rubric 6.5): the refuelling stand for group 1 dangerous liquids is always in the open air on the installation's own ground, with a liquid-tight load-bearing floor sloped (with raised edges where needed) so that spilled fuel drains to a collector and is removed as prescribed, and no trenches, crawl spaces or rooms beneath; this does not apply to in-line assembly systems of car plants, where refuelling takes place above a bund","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40efb4f0aa966d6e8f616849","versionStart":"2015-06-01","quote":"§1. De bevoorradingsstandplaats van de motorvoertuigen voor gevaarlijke vloeistoffen van groep 1 bevindt zich steeds in de open lucht en op het terrein van de inrichting. De vloer van de voormelde standplaats is vloeistofdicht en voldoende draagkrachtig."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40efb4f0aa966d6e8f616849","versionStart":"2015-06-01","quote":"Deze vloer is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gemorste vloeibare brandstoffen afvloeien naar een collector en overeenkomstig de reglementaire bepalingen worden verwijderd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40efb4f0aa966d6e8f616849","versionStart":"2015-06-01","quote":"Onder de voormelde standplaats mogen geen groeven, kruipkelders of lokalen worden ingericht."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40717bc7250153cd987255d","versionStart":"2015-06-01","quote":"§2. Paragraaf 1 is niet van toepassing op het “in lijn'” of “lopende band”-systeem van autoassemblagebedrijven waar de nieuwe geassembleerde auto's voor de eerste maal getankt worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40717bc7250153cd987255d","versionStart":"2015-06-01","quote":"De brandstofbevoorrading van de motorvoertuigen gebeurt boven een inkuiping teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78afe8f1b35fb5ef045aa0f3","versionStart":"2015-06-01","quote":"ART. 5.6.2.1.5. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):\n6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3\n6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B"},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 2”:\na) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en\nb) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;"}],"actor":{"text":"The operator of a classified fuel dispensing installation for motor vehicles. § 1 is worded in the passive and names no addressee; a contractor building the refuelling stand carries it out in practice.","evidenceIds":["e6"]},"action":{"text":"Places the refuelling stand in the open air on the installation's ground with a liquid-tight, sloped floor draining to a collector and nothing built beneath.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies to the refuelling stand for group 1 dangerous liquids.","evidenceIds":["e1"]},{"text":"Group 1 dangerous liquids are CLP flammable liquids of hazard category 1, 2 or 3 with a flash point below 55 °C; GHS02-labelled liquid fuels and petroleum products with a flash point of 55 °C or more are group 2. A fuel with a flash point of 55 °C or more is therefore not group 1 under this definition.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Not applicable to in-line or assembly-line first refuelling of new cars in car assembly plants; refuelling there takes place above a bund.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Rubric 6.5 (installations filling the fuel tanks of motor vehicles with liquid hydrocarbons for their own engines): at most 2 dispensing hoses class 3; other installations class 2.","evidenceIds":["e7"]}],"limitations":["Research package rq-ebb1530eb4bac7ff75dc223fea48f096 (flemish-vlarem-ii-1995). Assigned passages p-78afe8f1b35fb5ef045aa0f3, p-b40717bc7250153cd987255d; context passage p-40efb4f0aa966d6e8f616849.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.2.1.5 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.2 applies to installations under rubric 6.5 of the classification list (art. 5.6.2.1.1 § 1, version from 23 February 2017, context passage p-b7bb40509e778f8fc5bc94f2). Phase-2 follow-up: rubric 6.5 (annex 1, version from 3 November 2026, no later or announced version in Codex on 9 December 2026) and the art. 1.1.2 definitions of groups 1 and 2 are now quoted, from the version from 12 December 2026 (unchanged from the version of 3 November 2026 and the one for 11 December 2026). Rubric 6.5 speaks of motor vehicles ('motorvoertuigen'); whether a pump that fills only non-road construction machinery is covered was not established, and whether a particular depot pump is classified is not concluded here.","For Flie: a contractor building a refuelling stand or forecourt could hold these features as the office's own checklist for that work order; no computed check.","Phase-2 follow-up: the group definitions resolve the earlier open point on diesel only in part. Petrol is the typical group 1 fuel; a diesel with a flash point of 55 °C or more is group 2 if GHS02-labelled, group 3 if it carries only other CLP pictograms, and otherwise outside the three groups. The flash point of a particular fuel (its label, safety data sheet or product standard) was not checked, so these group 1 rules are not shown to apply to a diesel-only pump.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-2c9047916b07c128dbfefba0 (context by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§ 3. In geval van schending van een milieuvoorwaarde inzake geïntegreerde preventie en bestrijding van verontreiniging, inzake voorkoming of beperking van emissies in lucht, water en bodem of inzake voorkoming van het ontstaan van afvalstoffen, brengt de exploitant van een inrichting die onder het toepassingsgebied valt van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies en emissies uit de veehouderij (geïntegreerde preventie en bestrijding van verontreiniging), de toezichthouder daarvan onmiddellijk op de hoogte en treft de exploitant onmiddellijk de nodige maatregelen om ervoor te zorgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.
Als de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien, als die bij de exploitant bekend is, onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de mens en het milieu af te wenden of te herstellen.
Als de schending van een milieuvoorwaarde, vermeld in het eerste lid, een direct gevaar voor de menselijke gezondheid oplevert of als ze onmiddellijke en aanzienlijk nadelige gevolgen voor het milieu dreigt te hebben, stopt de exploitant de exploitatie van de inrichting, vermeld in het eerste lid, of het deel ervan onmiddellijk, tenzij de door de exploitant genomen maatregelen vermeld in het eerste lid en de eventuele aanvullende door de toezichthouder opgelegde maatregelen waarborgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.
```

### flemish-vlarem-ii-1995 p-0ab6e9ae32706fd01536c7e4 (cited by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
ART. 4.1.8.1. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-d6bd304a5dc71b13e1501ae1 (cited by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§ 1. De bepalingen van deze afdeling zijn getroffen ter gedeeltelijke uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
De bepalingen van deze afdelingen zijn van toepassing op :
1° een ingedeelde inrichting of activiteit, ingedeeld in de eerste klasse waarvoor verplichtingen inzake zelfcontrole gelden die voortkomen uit de omgevingsvergunning;
2° een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten voor ten minste één relevante verontreinigende stof in het beschouwde jaar groter is dan de drempelwaarden, vermeld in de overzichtstabel van verontreinigende stoffen in de deelformulieren «Luchtemissies » en « Wateremissies » van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag. Voor de lozing van afvalwater, ongeacht of dat wordt afgevoerd voor zuivering in externe afvalwaterzuiveringsinstallaties, geldt de verplichting pas vanaf een vergund of werkelijk geloosd debiet van meer dan 1 m3 per uur, 10 m3 per dag en/of 250 m3 per maand. Ingeval het werkelijk geloosde debiet maar niet het vergunde debiet onder dit minimumdrempel ligt, moet het werkelijk geloosde debiet gestaafd worden aan de hand van debietmetingen. Als de totale emissie alleen met een bepaalde onzekerheidsmarge bekend is, moet het maximum binnen de onzekerheidsmarge vergeleken worden met die drempelwaarden om uit te maken of de bepalingen van deze afdeling van toepassing zijn op de inrichting;
3° een ingedeelde inrichting of activiteit met een totaal finaal energiegebruik van tenminste 0,1 petajoule per jaar;
4° een ingedeelde inrichting of activiteit waarvan een of meer inrichtingen of activiteiten aangeduid zijn met een M1 of M2 in de zesde kolom van de indelingslijst;
5° een ingedeelde inrichting of activiteit met een opslagcapaciteit voor stuivende stoffen van meer dan 50.000 m2 grondoppervlakte, inrichtingen met een gemiddelde overslaghoeveelheid van stuivende stoffen over de drie voorgaande kalenderjaren van meer dan 700 000 ton per jaar en inrichtingen met een verwachte overslaghoeveelheid van stuivende stoffen van meer dan 700 000 ton per jaar.
```

### flemish-vlarem-ii-1995 p-eb3537e571214dd8a41c2adb (cited by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§ 2. Als een ingedeelde inrichting of activiteit overeenkomstig §1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel. De exploitant moet daarvan het bewijs kunnen leveren aan de toezicht­houdende overheid die de termijn maximaal kan ver­korten tot 2 jaar.
```

### flemish-vlarem-ii-1995 p-d1f185c01fc22afd4de66555 (context by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§ 3. De toezichthoudende over­heid kan een exploitant verzoeken om aan te tonen dat de ingedeelde inrich­ting of activiteit al of niet onder de toepassing van deze afdeling valt.
```

### flemish-vlarem-ii-1995 p-bc62252a70c9bd2a5f12ad17 (context by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§ 6. ...
```

### flemish-vlarem-ii-1995 p-d5d3a29ff1094f57c352f361 (cited by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
ART. 4.1.8.2. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-23a7cb43c440f50a1fb0f521 (context by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§1. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, vult jaarlijks in het jaar dat volgt op het kalenderjaar waarop het jaarverslag betrekking heeft, het milieujaarverslag in via de digitale rapporteringstoepassing.
```

### flemish-vlarem-ii-1995 p-e470ba957c0325a64d136143 (cited by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, §1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, §1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in.
```

### flemish-vlarem-ii-1995 p-77bb25f05e5556b37ad3644c (context by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
ART. 4.1.9.1.1. (vanaf 2026-11-03)
De bepalingen van deze afdeling zijn genomen ter uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
Ze zijn van toepassing op de ingedeelde inrichtingen of activiteiten die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse.
```

### flemish-vlarem-ii-1995 p-02a2c95adbcd34c91222fc88 (context by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§ 4. Bij de opmaak van het milieujaarver­slag wordt er optimaal gebruikgemaakt van de resultaten van emis­siemetingen die aan de ex­ploitant zijn opgelegd door dit reglement, door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en/of in het kader van de afvalwaterheffingen.
```

### flemish-vlarem-ii-1995 p-f9d0b6f5515eaa5a645745eb (cited by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§ 5. Het milieujaarverslag wordt ingediend door middel van de volgende deelformulieren van het integrale milieujaarverslag waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, is gevoegd:
1° inrichtingen als 'vermeld in § 1, 2°, 4° en 5° : het deelformulier « Identificatiegegevens », het deelformulier «Luchtemissies », het relevante gedeelte van het deelformulier « Energiegegevens » , deelformulier « Wateremissies » en deelformulier « Bodememissies, verontreinigende stoffen uit afval »;
2° inrichtingen als vermeld in artikel 4.1.8.1, § 1, 3° : het deelformulier « Identificatiegegevens » en het relevante gedeelte van het deelformulier « Energiegegevens ».
3° afvalwater afgevoerd voor zuivering in een externe afvalwaterzuiveringsinstallatie : het deelformulier « Identificatiegegevens » en het deelformulier « Wateremissies »;
4° inrichtingen als vermeld in paragraaf 1, tweede lid, 4°, die het deelformulier “Luchtemissies”, “Wateremissies” of “Afvalproducent” moeten indienen: het deelformulier “Productievolumes".
```

### flemish-vlarem-ii-1995 p-6062f4fe35b8a4bbcd18f141 (context by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
§ 2. Om te kunnen voldoen aan de verwerkingshirarchie zoals beschreven in § 1 moeten afvalstromen die een verschillende verwerking dienen te ondergaan of kunnen ondergaan, gescheiden worden opgevangen of na ophaling mechanisch worden gescheiden.
```

### flemish-vlarem-ii-1995 p-8fd9bf1f5938e6455e0a5c59 (cited by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
ART. 4.1.6.3. (vanaf 2017-02-23)
Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moeten de definitief door de exploitant buiten bedrijf gestelde installaties of onderdelen ervan, binnen de 36 maanden na de buitengebruikstelling zo zijn aangepast dat schade aan het milieu of hinder uitgesloten zijn.
```

### flemish-vlarem-ii-1995 p-eaa4555c75b276f1ba6e29dc (context by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
ART. 4.1.7.1. (vanaf 2017-02-23)
Vaste stoffen in bulk
Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten vaste stoffen in bulk, die uitloogbare stoffen van bijlage 2B en gevaarlijke producten volgens de CLP-verordening bevatten, worden opgeslagen op een vloeistofdichte ondergrond, voorzien van een opvangsysteem. Deze bepaling is niet van toepassing op afvalstortplaatsen.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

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

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (context by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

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

### flemish-vlarem-ii-1995 p-9133059840163eac5e6d5a88 (context by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
ART. 6.5.5.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-78498d83e9de3a3fd789bb48 (cited by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
§1. Opslaginstallaties met ondergrondse houders worden vanaf de datum van de plaatsing vijfjaarlijks onderworpen aan een periodieke controle.
De periodieke controle, vermeld in het eerste lid, wordt uitgevoerd door een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-48ead7d927e1c88ddc1ddafc (context by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
§2. De periodieke controle, vermeld in paragraaf 1, omvat:
1° een controle van de opslaginstallatie met inbegrip van een controle van de wanden van de houder als dat niet het uitgraven van de houder of het verwijderen van het aanvullingsmateriaal vereist;
2° een controle op verontreiniging in de directe omgeving van de opslaginstallatie;
3° een controle van het systeem tegen overvulling;
4° een controle op de aanwezigheid van water en slib in de houder;
5° een controle van de doeltreffendheid van het eventueel aanwezige lekdetectiesysteem;
6° een controle van het attest van de vorige controle;
7° als dat mogelijk is, een meting van het potentiaalverschil tussen de rechtstreeks in de grond ingegraven metalen houder en de omhullende bodem of aanvulling;
8° de uitvoering van een dichtheidsbeproeving op rechtstreeks in de grond ingegraven houders die niet zijn uitgerust met een permanent lekdetectiesysteem en de niet-toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar het detecteren van niet-dichte houders of het classificeren van houders naargelang de kwaliteitstoestand. De voormelde dichtheidsbeproeving wordt uitgevoerd conform een code van goede praktijk die de afdeling Milieu, bevoegd voor de omgevingsvergunning, heeft aanvaard.
```

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
ART. 5.6.1.1.10. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:
1° de nodige maatregelen worden getroffen om het morsen van brandbare vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang, die dient voor het bevoorraden, wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen;
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is die zone rond de vul- en lospunten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
7° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk;
Het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
```

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-9c9bd04ff698539b79e9b087 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
ART. 5.6.1.1.11. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-7381abcb682cd388c348ec47 (context by lk-a540a991-9766-44b2-b878-8815f76c6342)

```text
ART. 5.55.1.3. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-7d06dd26fbb65b7964bf56f8 (cited by lk-a540a991-9766-44b2-b878-8815f76c6342)

```text
§ 1. Als de exploitant een boorgat of de erin aangebrachte installatie of een onderdeel ervan, buiten dienst stelt, dekt hij de ontsluiting van de watervoerende laag af met een ondoorlatend materiaal (zwelklei, cement) om verontreiniging of waterverlies te voorkomen.
```

### flemish-vlarem-ii-1995 p-292b8c8bc6effe3f6e6bd3ef (cited by lk-a540a991-9766-44b2-b878-8815f76c6342)

```text
§ 2. De exploitant is verplicht een buiten dienst gesteld boorgat of een onderdeel daarvan op te vullen als het een potentieel gevaar betekent voor de kwaliteit van het grondwater. Het boorgat of het onderdeel ervan wordt opgevuld overeenkomstig de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-3c70bc5d0260b18722a80c34 (context by lk-a540a991-9766-44b2-b878-8815f76c6342)

```text
§ 3. De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige boring, zodat haar toezichthouders mogelijk aanwezig kunnen zijn.
```

### flemish-vlarem-ii-1995 p-5a164c902688faf863460fbe (context by lk-ad1da95c-d086-4492-958d-51de25b03c55)

```text
§ 2. De in § 1 vermelde verbodsbepaling is niet van toepassing op bestaande inrichtingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-e59bad1c306804b54e0ec6f5 (cited by lk-ad1da95c-d086-4492-958d-51de25b03c55)

```text
ART. 5.19.1.3. (vanaf 2017-02-23)
Onverminderd de bepalingen van hoofdstuk 4.5. zijn rustverstorende werkzaamheden verboden gedurende de periode vanaf 19 uur tot 7 uur, alsook op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-4fc81f566b924ab45420b66d (context by lk-ad1da95c-d086-4492-958d-51de25b03c55)

```text
ART. 5.19.2.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-45b46d5a85ac988b6f72dd25 (context by lk-ad1da95c-d086-4492-958d-51de25b03c55)

```text
ART. 5.19.1.1. (vanaf 2012-03-31)
```

### flemish-vlarem-ii-1995 p-2c3d182c7d48797db010244a (cited by lk-ad1da95c-d086-4492-958d-51de25b03c55)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in rubriek 19.
```

### flemish-vlarem-ii-1995 p-a6e75c48388c77d26a7cede4 (context by lk-ad1da95c-d086-4492-958d-51de25b03c55)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-b4dbfe22fa7a2198b2b48bf1 (context by lk-ad1da95c-d086-4492-958d-51de25b03c55)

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

### flemish-vlarem-ii-1995 p-37bd316972335af936c808b0 (cited by lk-ad1da95c-d086-4492-958d-51de25b03c55)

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

### flemish-vlarem-ii-1995 p-ab56b748e24d114362314115 (context by lk-ad1da95c-d086-4492-958d-51de25b03c55)

```text
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
19.4. | inrichtingen voor het chemisch behandelen van hout en soortgelijke producten:
1° | installaties voor houtverduurzaming met een jaarlijks oplosmiddelenverbruik van maximaal 25 ton met: producten met minder dan 150 g VOS/l op emulsie- of dispersiebasis door instrijken/indompeling of drenking in een bad, toegepast in een houtverduurzamingsstation waaraan de technische goedkeuring ATG van de Belgische Unie voor de technische goedkeuring in de bouw (BUtgb) is toegekend | 3 | | | | O
2° | andere installaties voor houtverduurzaming | 2 | | | | A
3° | [...]
4° | de conservering van hout en houtproducten met behulp van chemische stoffen met een productiecapaciteit van meer dan 75 m³ per dag, met uitzondering van de behandeling die uitsluitend gericht is op het voorkomen van sapvlekken (Er kan overlapping zijn met een of meer rubrieken van rubriek 19.) | 1 | M,X | A | M1 | B,S
19.5. | droogovens voor hout en dergelijke, met een elektrisch vermogen van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 75 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | meer dan 75 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
3° | meer dan 200 kW | 1 | | B | M2
19.6. | opslagplaatsen van hout (hout, houtschors, riet, vlas (houtachtig gedeelte), stro of soortgelijke producten), met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:
1° | als de inrichting volledig is gelegen in een industriegebied:
a) | meer dan 40 m3 tot en met 400 m3 in een lokaal | 3
b) | meer dan 200 m³ tot en met 1600 m3 in openlucht | 3
c) | meer dan 400 m3 in een lokaal | 2 | T
d) | meer dan 1600 m3 in openlucht | 2 | T
2° | als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied:
a) | meer dan 40 m3 tot en met 200 m3 in een lokaal | 3
```

### flemish-vlarem-ii-1995 p-f1cbfa6394d242593c42f759 (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92)

```text
§7. Andere constructies
Indien een ander materiaal dan hierboven werd beschreven, wordt aangewend voor de constructie van een mestsilo dient de degelijkheid van de voorgestelde uitvoering door een studie van deskundigen te worden aangetoond.
```

### flemish-vlarem-ii-1995 p-166c9b961ba257811e573b14 (cited by lk-aebea175-fa1f-46ee-bc35-5f41808efd92)

```text
§8. Veiligheid
Onverminderd de voorschriften van het Algemeen reglement voor de arbeidsbescherming dient rekening gehouden met het volgende:
De constructie van een mestsilo moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden voorkomen. Indien nodig wordt boven aan de silo een afrastering aangebracht.
De mestsilo moet zodanig zijn uitgevoerd dat, rekening houdend met het wisselend vullingsniveau, er geen ruimten boven de meststof kunnen ontstaan die van de buitenlucht volledig zijn afgesloten.
Rondom een mestsilo moeten zodanige voorzieningen zijn aangebracht, dat de constructie op kwetsbare plaatsen niet door langsrijdende of bij de meststofbehandeling in gebruik zijnde voertuigen kan worden aangereden.
HOOFDSTUK III REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN FOLIEBASSINS EN MESTZAKKEN
```

### flemish-vlarem-ii-1995 p-f06e35b4504e7e1307015f69 (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92)

```text
§1. Levensduur
De constructie van een foliebassin en van een mestzak, of delen ervan moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste 10 jaar. In afwijking van het voorgaande geldt voor de UV-bestendige beschermfolie een minimale levensduur van 5 jaar.
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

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

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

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

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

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

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-b67e08f980da06907f2109f7 (context by lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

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

### flemish-vlarem-ii-1995 p-f9cffd465bfceeb4e3e3db94 (cited by lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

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

### flemish-vlarem-ii-1995 p-2503894e3898e48b4f663c7d (cited by lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
het beton dient nabehandeld te worden zoals voorgeschreven in hoofdstuk 10.6 van NBN B 15-001.
het beton moet drager zijn van het merk van overeenkomstigheid BENOR.
De aansluiting tussen de grondplaat en de opstaande muren is met een bepleistering op een aan beide delen vastgemaakt roestvrij versterkingsnet of een andere gelijkwaardige methode dichtgemaakt.
Binnen de beschermingszones mogen alleen mestkelders met bodem en opstaande muren uit gewapend beton overeenkomstig de hoger vermelde normen en voorschriften worden opgericht.
Een duurzame verbinding tussen de grondplaat en de opstaande muren wordt verwezenlijkt door een aangepaste wapening.
```

### flemish-vlarem-ii-1995 p-9c3e08af0a2cc7b4008aedf3 (cited by lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§3. Afwerking
In geval van metselwerk wordt aan beide zijden een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een mestdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag. De afwerking moet bestand zijn tegen sulfaten en is in afgesloten bewaarplaatsen zuurbestendig.
In geval van metselwerk van kalkzandsteen met mortel van categorie M3 of met lijmmortel, wordt enkel aan de buitenzijde een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een waterdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag
In geval van stortbeton zal het al dan niet aanbrengen van een afdichtingslaag (2 tot 6 mm) afhangen van de aanwezigheid van zichtbare scheuren en hun risico van mestdoorlatendheid.
```

### flemish-vlarem-ii-1995 p-d2886907eabd4cafa052d4e6 (cited by lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§4. Leidingen
Doorvoeringen van leidingen en voorzieningen voor behandeling van de meststoffen door de constructie moeten steeds zodanig zijn uitgevoerd dat:
geen lekken kunnen optreden;
doorgevoerde onderdelen steeds gemonteerd en gedemonteerd kunnen worden, tenzij deze onderdelen een verwachte levensduur hebben die tenminste gelijk is aan deze van de opslagplaats.
In geval van andere materialen en uitvoeringen dient de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond.
HOOFDSTUK II REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN MESTSILO'S
```

### flemish-vlarem-ii-1995 p-e7ab73393f9f0c9301736f07 (context by lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§1. Levensduur
De constructie van een mestsilo of delen ervan moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:
20 jaar voor betonnen, stalen of houten constructies;
10 jaar voor folieconstructies voor binnenafdichtingsfolies;
10 jaar voor overige constructies.
```

### flemish-vlarem-ii-1995 p-495056c89be37053114ea341 (context by lk-af3a4591-80ce-448e-a993-7d413b2634f1)

```text
ART. 5.45.6.0.1. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995 p-3527c6381cada72deb9a4db9 (cited by lk-af3a4591-80ce-448e-a993-7d413b2634f1)

```text
ART. 5.53.2.3. (vanaf 2014-10-04)
Het herboren van grondwaterwinningsputten is toegelaten mits:
1° deze worden aangelegd volgens de voorwaarden bepaald in de verleende vergunning;
2° dit geen weerslag heeft op het totaal vergunde debiet;
3° geen andere watervoerende laag wordt aangeboord;
4° de nieuwe grondwaterwinningsputten gelegen zijn op een afstand van minder dan 10 meter van de te vervangen grondwaterwinningsputten en op de kadastrale percelen, opgenomen in het vergunningsbesluit;
5° de oude niet-gebruikte putten ofwel worden afgedekt en opgevuld volgens de bepalingen van artikel 5.53.5.1, ofwel worden ingericht en gebruikt als peilput.
```

### flemish-vlarem-ii-1995 p-5c4900c5dfba2e50eeca4794 (context by lk-af3a4591-80ce-448e-a993-7d413b2634f1)

```text
ART. 5.53.6.2.4. (vanaf 2014-10-04)
Indien de inrichting toelaat het grondwater in meerdere richtingen rond te pompen, wordt er, in afwijking van artikel 5.53.3.1, één of meerdere meetinrichtingen voorzien, zodat het opgepompte volume grondwater per pomprichting en per watervoerende laag getotaliseerd kan worden. Daarnaast wordt er op elke spuileiding een meetinrichting voor het gespuide grondwater aangebracht. In afwijking van artikel 5.53.3.1, tweede lid, moet er alleen na een debietmeter die op een spuileiding staat, een kraan geplaatst worden met een inwendige schroefdraad die geschikt is voor de aansluiting van een buis met uitwendige diameter van één duim.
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

### flemish-vlarem-ii-1995 p-b40717bc7250153cd987255d (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

```text
§2. Paragraaf 1 is niet van toepassing op het “in lijn'” of “lopende band”-systeem van autoassemblagebedrijven waar de nieuwe geassembleerde auto's voor de eerste maal getankt worden. Met behoud van de toepassing van de andere wettelijke of reglementaire bepalingen ter zake treft de exploitant de vereiste beschermingsmaatregelen tegen de risico's van brand, ontploffing en verontreiniging. De brandstofbevoorrading van de motorvoertuigen gebeurt boven een inkuiping teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-4aac447d9d3afb55857db8ca (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7fe55cd0474f3b2d6fe48c65 (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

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

