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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at c8a385ddd4fd1fb0828614f9cce77d79866f310f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at c8a385ddd4fd1fb0828614f9cce77d79866f310f"
 }
]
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

## lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58

- inputSha256: `0ea08c5d1dd5410bd0b240e24e94f02270af842f5a8843220d630b0dd3ef5d80`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-854f1cd9bdea3018ad6722f7 (context), flemish-vlarem-ii-1995/p-807c9b4f2b37d04fbf5e4f9e (cited), flemish-vlarem-ii-1995/p-e40ba8319afc6f0d3790d8be (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-eabc25d3e1fbb31d3464472f (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-768b93a23df1679a7815870d (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7cecbd5679aef46285dea741 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58","kind":"obligation","title":"VLAREM II art. 4.1.5.3, failure of treatment equipment or exceeded standards: if an installation's treatment equipment fails through a malfunction or any other cause, or emission or immission standards are exceeded for any other reason, the operator informs the supervising authority without delay","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-807c9b4f2b37d04fbf5e4f9e","versionStart":"2013-09-20","quote":"Als de zuiveringstechnische voorzieningen van een inrichting wegens storing of enige andere oorzaak uitvallen, of als om enige andere reden de emissie- of immissienormen worden overschreden, brengt de exploitant de toezichthouder daarvan onverwijld op de hoogte."},{"id":"e2","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-768b93a23df1679a7815870d","versionId":"1533300","versionStart":"2026-12-12","quote":"\"toezichthouder\" : de persoon die krachtens titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid als toezichthouder is aangesteld;"}],"actor":{"text":"The operator of a classified installation in Flanders.","evidenceIds":["e1"]},"action":{"text":"Informs the supervising authority (toezichthouder).","evidenceIds":["e1"]},"conditions":[{"text":"Treatment equipment fails for any reason, or emission or immission standards are exceeded for any other reason.","evidenceIds":["e1"]},{"text":"The supervising authority (toezichthouder) is the person appointed as supervisor under title XVI of the decree of 5 April 1995 on general provisions of environmental policy (DABM) (art. 1.1.2).","evidenceIds":["e2"]}],"timing":[{"text":"Without delay (onverwijld).","evidenceIds":["e1"]}],"limitations":["Research package rq-080cf3e16f608c5f4bbdd97dd35b701f (flemish-vlarem-ii-1995). Assigned passages p-807c9b4f2b37d04fbf5e4f9e.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited version (art. 4.1.5.3, from 20 September 2013) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.","Part 4 of VLAREM II sets general environmental conditions for classified installations or activities (ingedeelde inrichtingen) and applies to the whole environmental-technical unit (art. 4.1.0.1, not cited). The duty is the operator's (exploitant) under the environmental permit or notification; whether a company depot, workshop, fuel storage or a temporary site installation (for example dewatering) is a classified installation, and who its operator is, was not checked.","'Toezichthouder' is defined in art. 1.1.2 by reference to title XVI of the DABM (now cited as a condition); who is appointed, and how to reach them, is set under the DABM and its implementing decree, not read. Sectoral chapters may set their own reporting rules (for example art. 5.2.3bis.4.12 for biomass incineration in this batch).","For Flie: example, an oil separator or a settling tank at a depot or wash bay that fails; Flie could hold a contact and a 'reported at' time in an incident record but must not send the report.","Art. 1.1.2 (definitions) is cited in its version from 12 December 2026; the versions for 11 December 2026 only and from 12 December 2026 are now saved, and the follow-up of 10 December 2026 found this definition unchanged in both (last limitation).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-6384ae63-20f5-42c1-bdef-fa16c03fe4c7

- inputSha256: `624d9cdeb1d5891fa44df828ce7191423e9d46aee6910430dc48c3032968d8f8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d015b3353cb10402ca09004f (context), flemish-vlarem-ii-1995/p-c2b1588c5d46554f59dd24b2 (cited), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (cited), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6384ae63-20f5-42c1-bdef-fa16c03fe4c7","kind":"prohibition","title":"VLAREM II arts. 5.17.4.2.9 and 5.17.4.2.10 (underground tanks for dangerous liquids, versions from 1 January 2025): after the placement check or a periodic inspection the expert or recognised technician signs a certificate stating whether tank and installation comply and puts a green, orange or red sticker or plate on the filling pipe with the recognition number and the month and year of the last and next check; green-labelled tanks may be filled and operated, orange-labelled tanks for at most six months from the first of the following month (once for the same defects, extendable exceptionally in writing) until a new check, and filling or having filled a tank with a red label or without a label is prohibited; a red label is reported to the supervisor within fourteen days","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2b1588c5d46554f59dd24b2","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.9. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2b1588c5d46554f59dd24b2","versionStart":"2025-01-01","quote":"Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.17.4.2.7, of de periodieke onderzoeken, vermeld in artikel 5.17.4.2.8, stellen de deskundigen of de erkend technicus een attest op waaruit ondubbelzinnig moet blijken of de houder en de installatie al dan niet voldoen aan de voorschriften van dit reglement. Het voormelde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkende stookolietechnicus, die het onderzoek heeft uitgevoerd. De deskundige of erkende technicus ondertekent het voormelde attest."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2b1588c5d46554f59dd24b2","versionStart":"2025-01-01","quote":"Ze brengen op de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing hetzij de laatst uitgevoerde controle en van de volgende uit te voeren controle vermeld zijn."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2b1588c5d46554f59dd24b2","versionStart":"2025-01-01","quote":"De klever of plaat heeft de volgende kleur:\n1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;\n2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;\n3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c7e271f764e626da1757b8b","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.10. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c7e271f764e626da1757b8b","versionStart":"2025-01-01","quote":"Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c7e271f764e626da1757b8b","versionStart":"2025-01-01","quote":"Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c7e271f764e626da1757b8b","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c7e271f764e626da1757b8b","versionStart":"2025-01-01","quote":"Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c7e271f764e626da1757b8b","versionStart":"2025-01-01","quote":"Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen."}],"actor":{"text":"Operator of a classified underground tank for dangerous liquids; the environmental expert, competent expert or recognised fuel-oil technician who checks it; anyone filling or ordering the filling of the tank.","evidenceIds":["e2","e9"]},"action":{"text":"Fills only tanks with a green label, fills orange-labelled tanks only during the transition period, and does not fill or have filled tanks with a red label or without a label.","evidenceIds":["e6","e7","e9","e10"]},"conditions":[{"text":"After the placement check or a periodic inspection the expert or technician issues a signed certificate stating unambiguously whether tank and installation comply, with name and recognition number.","evidenceIds":["e2"]},{"text":"The sticker or plate on the filling pipe shows the recognition number and the year and month of the last check and of the next check; green means compliant, orange non-compliant without risk of pollution outside the tank, red non-compliant with (risk of) pollution outside the tank or the same defects after at most six months of orange.","evidenceIds":["e3","e4"]},{"text":"With a red label the operator restores the installation according to the expert's certificate and has it checked again.","evidenceIds":["e9"]}],"exceptions":[{"text":"The six-month orange period may exceptionally be extended by the expert or technician for measures that cannot be done in time, with measures and terms set in writing; if defects remain afterwards, the label becomes red.","evidenceIds":["e8"]}],"timing":[{"text":"Orange: at most six months from the first day of the month after the month on the label, once for the same defects; a new check before the period ends.","evidenceIds":["e7"]},{"text":"Red label reported by the expert or technician to the supervisor within fourteen days, and to the drinking-water company for tanks in a water-catchment area or protection zone type I, II or III.","evidenceIds":["e9"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Six months; fourteen days.","evidenceIds":["e7","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.17.4.2.9 and 5.17.4.2.10 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Section 5.17.4 applies to stores of dangerous liquids classified under rubric 17 (scope in art. 5.17.4.1.1, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); subsection 5.17.4.2 covers underground tanks and 5.17.4.3 above-ground tanks. Groups 1, 2 and 3 of dangerous liquids are defined in art. 1.1.2, which was not re-read; whether a given tank is classified, and in which class, was not verified.","The same labelling scheme for flammable-liquid tanks (arts. 5.6.1.2.9-5.6.1.2.10, 5.6.1.3.15-5.6.1.3.16) is lk-6fdadc6a-677f-4814-8051-e6d010cd6126, and for above-ground dangerous-liquid tanks lk-9ade937a-2bd6-4335-a24d-b09763fd62d7.","For Flie: an office record could hold the label colour and next-check month as read from the tank; Flie must not decide the colour, tell a driver a tank may be filled, or block a worker.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502

- inputSha256: `5d096ef47e2e10b8c77f8d7868baab4d1c730d8b9001bff0494163afeb568994`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4df04e4cd69152610309d09e (cited), flemish-vlarem-ii-1995/p-38a324f8aa802bc1163b60f1 (cited), flemish-vlarem-ii-1995/p-7058f639a69dc8efcec5e4f7 (cited), flemish-vlarem-ii-1995/p-feecf6cd7d4c7a614dffcf97 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (cited), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-1af4b221f689e8b9c6dcb498 (context), flemish-vlarem-ii-1995/p-0c0d1f93bc57422230b0fa66 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d962927103e28698ba772ae8 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c2125e48bb401ff99aa677e3 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-2a44b7d484f6d8240892251d (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-345a43da2228d6fe427e06ef (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d7e58c62cdddecebd16b2acf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502","kind":"obligation","title":"Flemish VLAREM II arts. 5.2.1.1 and 5.2.1.3 (installations for the processing of waste, rubric 2): the operator has at the start of activities a work plan, by type of installation, covering operation, the organisation of waste supply, processing and removal, a plan of the storage and treatment areas, processing when the installation is out of service and drainage; the work plan must bear the approval of the supervising authority, which follows it up; the conditions on acceptance of waste, the work plan and facilities do not apply to storage of waste, pending its regular removal, in the installation where it is produced; the general section does not apply to rubrics 2.2.2 h), 2.3.2 f) and 2.3.3 b)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38a324f8aa802bc1163b60f1","versionStart":"2013-09-20","quote":"§ 1. De exploitant beschikt bij de aanvang der activiteiten over een werkplan dat naargelang de aard van de inrichting omvat:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38a324f8aa802bc1163b60f1","versionStart":"2013-09-20","quote":"1° een overzichtelijke en duidelijke handleiding met betrekking tot de exploitatie van de inrichting;\n2° de organisatie van de aanvoer van de afvalstoffen;\n3° de organisatie van de verwerking van de aangevoerde afvalstoffen;\n4° een plan van de opslag- en behandelingsruimte met aanduiding van de soort en de opslagcapaciteit voor de diverse afvalstoffen.\n5° de organisatie van de afvoer van de afvalstoffen;\n6° de verwerkingswijze van de aangevoerde afvalstoffen indien de inrichting (tijdelijk) buiten werking is;\n7° het afwateringsplan omvattende het schema, de organisatie en de uitvoering van de maatregelen inzake de afwatering van de inrichting en/of het terrein;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7058f639a69dc8efcec5e4f7","versionStart":"2013-09-20","quote":"§ 2. Het werkplan dient de goedkeuring van de toezichthoudende overheid te dragen. Het goedgekeurde werkplan wordt opgevolgd door de toezichthouder."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4df04e4cd69152610309d09e","versionStart":"2013-09-20","quote":"ART. 5.2.1.3. (vanaf 2013-09-20)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-35ade0d11276f3da02893ce9","versionStart":"2014-10-04","quote":"ART. 5.2.1.1. (vanaf 2014-10-04)"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"| h) | | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | | | | | | | | | | | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur, met uitzondering van hand- en rugspuitapparatuur | | | | | | | | | | | 2 | O,T"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen | | | | | | | | | | | 2 | O,T"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-d962927103e28698ba772ae8","versionId":"1553161","versionStart":"2026-11-03","quote":"2.2.2. | a) | | inerte afvalstoffen, met een opslagcapaciteit van:\n2.2.2. | a) | | 1° | | | | | maximaal 1000 m3 | | | | | | 2 | O,T | | | A\n2.2.2. | a) | | 2° | | | | | meer dan 1000 m3 | | | | | | 1 | O,T | B | M2 | A"}],"actor":{"text":"The operator of a waste processing installation classified under rubric 2.","evidenceIds":["e1","e4","e7","e8"]},"action":{"text":"Has a work plan from the start of activities and obtains the supervising authority's approval of it.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chapter 5.2 applies to installations under rubric 2 of the classification list; the work plan content depends on the type of installation.","evidenceIds":["e1","e4"]},{"text":"The excluded rubrics are: 2.2.2 h), waste from one specific construction and demolition site or road works, at least 50 % reused after treatment at the place where it arose, the installation operating at most one year and within 1,000 m of the road works or on the site parcel or an adjoining parcel (class 3); and 2.3.2 f) and 2.3.3 b), residual liquids from filling and cleaning pesticide application equipment.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"The acceptance, work-plan and facility conditions do not apply to storage of waste, pending its regular removal, in the installation where the waste is produced.","evidenceIds":["e5"]},{"text":"The general section 5.2.1 does not apply to installations under rubrics 2.2.2 h), 2.3.2 f) and 2.3.3 b).","evidenceIds":["e6"]}],"timing":[{"text":"The work plan must exist at the start of activities.","evidenceIds":["e1"]}],"quantities":[{"text":"For comparison, storage and mechanical treatment of inert waste (rubric 2.2.2 a), for example a fixed crushing yard): up to 1,000 m³ storage capacity class 2, more than 1,000 m³ class 1.","evidenceIds":["e12"]}],"limitations":["Research package rq-be9938c633aacf797b491b4f53749297 (art. 5.2.1.3) and rq-8d3da36a5c2f0b91ce9b70406ea19634 (art. 5.2.1.1) (flemish-vlarem-ii-1995). Assigned passages p-4df04e4cd69152610309d09e, p-7058f639a69dc8efcec5e4f7, p-35ade0d11276f3da02893ce9, p-5df3a91da09e0d979d427f31; context passages p-38a324f8aa802bc1163b60f1, p-577faf214a349a9bf2fde6ea, p-516a3862efc1c268a557b9e6.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.2.1.1 (version from 4 October 2014) and art. 5.2.1.3 (version from 20 September 2013) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Related proposition from a concurrent batch: lk-120df18c-37da-4568-8a69-ca33f7962ca9 (art. 5.2.1.8, notice before the start of operation).","Phase-2 follow-up: rubric 2 (annex 1, Codex article versions 1553161 and 1553162 from 3 November 2026, no later or announced version on 9 December 2026) is now quoted for the excluded sub-rubrics and for inert waste. The general exceptions in the rubric 2 heading (storage at the place of production, including the company seat for producers working at external locations) are proposed in lk-d6c12e1c-9674-46c8-829e-599379e9cec3. Specific sub-sections may restrict the work plan content (see lk-7016b71a-2f4a-42a2-af92-000000000039). Whether a particular crusher or sorting installation is classified is not concluded.","For Flie: the § 3 exclusion means a contractor's own temporary waste storage at the place where the waste arises, pending regular removal, is outside these conditions; a company that runs a classified crushing or sorting installation keeps its approved work plan as its own document, and Flie may hold it as a permit attachment (ADR 0036).","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-6d01c539-7f20-4888-a7bf-45c678918023

- inputSha256: `a929366470bf8a7dcdeab5b63f240beab5ae6a915bb89caafdc8aaa0ec3530e1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (cited), flemish-vlarem-ii-1995/p-ff39ed8846f1a9ed094d5f6e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6d01c539-7f20-4888-a7bf-45c678918023","kind":"obligation","title":"VLAREM II annex 5.17.7, point 1 (systems to prevent overfilling, version from 1 January 2025): the overfill system is an emergency system, not a means to reach maximum filling, set at no more than 95% of nominal water capacity for an acoustic warning or 98% for automatic shut-off; it must allow a functional check before filling starts; before filling the maximum quantity that may be added is determined with a suitable level-measuring system and the level is available at the filling zone; overfill system and level measurement are separate, independent systems; the operator or his appointee tests the overfill system yearly, and the experts check it at periodic inspections","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"Er wordt benadrukt dat het systeem tegen overvulling een noodsysteem is dat menselijke fouten beperkt. Het systeem tegen overvulling mag geen systeem zijn om maximale vulling van de houder te verkrijgen. Bijgevolg zal bij een correcte vuloperatie het systeem tegen overvulling niet geactiveerd worden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"De bovenvermelde systemen moeten zodanig ontworpen en afgestemd worden dat een controle van de goede werking van de installatie mogelijk is vóór het starten van de vuloperatie."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"Om overvulling te voorkomen, voorziet de reglementering in de plaatsing van een systeem tegen overvulling dat ingesteld moet worden op maximaal 95% van het nominale waterinhoudsvermogen als het gaat om een waarschuwingssysteem dat een akoestisch signaal geeft, of op maximaal 98% van het nominale waterinhoudsvermogen als het gaat om een beveiligingssysteem dat automatisch de vloeistoftoevoer zal afsluiten, als de houder de maximale vullingsgraad bereikt heeft."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"Voor het vullen mag beginnen, moet de maximaal toegelaten toe te voegen hoeveelheid vloeistof van een houder voorafgaandelijk bepaald worden aan de hand van een geschikt niveaumetingssysteem en de eventueel bijbehorende peiltabel. Bijgevolg moet het vloeistofniveau in de houder beschikbaar zijn ter hoogte van de vulzone."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"De goede werking van het systeem tegen overvulling wordt jaarlijks getest door de exploitant of zijn aangestelde."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"De controle van de goede werking van het systeem tegen overvulling maakt deel uit van het periodieke onderzoek door de erkende milieudeskundige, de bevoegde deskundige of de erkende technicus."}],"actor":{"text":"Operator of a tank with an overfill-prevention system, or his appointee.","evidenceIds":["e7"]},"action":{"text":"Tests the working of the overfill system every year and, before each filling, determines the maximum quantity that may be added using a suitable level-measuring system.","evidenceIds":["e7","e5"]},"conditions":[{"text":"The overfill system is an emergency system limiting human error and must not be used to reach maximum filling; in a correct filling it is not activated.","evidenceIds":["e2"]},{"text":"The system is designed so that its working can be checked before filling starts.","evidenceIds":["e3"]},{"text":"Set at no more than 95% of the nominal water capacity for an acoustic warning system, or no more than 98% for an automatic shut-off system, when the maximum filling degree is reached.","evidenceIds":["e4"]},{"text":"Overfill system and level measurement are two separate, independent systems; the liquid level is available at the filling zone.","evidenceIds":["e5","e6"]},{"text":"The check of the overfill system is part of the periodic inspection by the recognised expert, competent expert or recognised technician.","evidenceIds":["e8"]}],"timing":[{"text":"Yearly test; level determined before each filling; annex version from 1 January 2025.","evidenceIds":["e7","e5","e1"]}],"quantities":[{"text":"95% (acoustic warning) and 98% (automatic shut-off) of nominal water capacity.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","The text does not say how the yearly test is recorded. For a company with its own depot tank, the yearly test is an internal recurring task Flie could schedule and record as the company's own note.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d

- inputSha256: `a45e58feb3d9cd4cab5d299ad9151d9e490d4739d40b21518faa19e3bcafe64e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9394f3dcd2d465bc22b58fdc (context), flemish-vlarem-ii-1995/p-4ce6a96f227813279c4c5d42 (cited), flemish-vlarem-ii-1995/p-d43225701d011130d74ead4c (cited), flemish-vlarem-ii-1995/p-8ebfced2e761c6e9bc7b8a58 (cited), flemish-vlarem-ii-1995/p-e8448aba6c102db380061212 (cited), flemish-vlarem-ii-1995/p-6944328d13c8ad2c885655ad (context), flemish-vlarem-ii-1995/p-df3169f40aa954844459463c (context), flemish-vlarem-ii-1995/p-21738c00dcb7662a02e1193b (cited), flemish-vlarem-ii-1995/p-e1792b638f9a25af1c84645e (cited), flemish-vlarem-ii-1995/p-9a9ca853e71ca12902216ac6 (cited), flemish-vlarem-ii-1995/p-b8378bec699a701a62f7a188 (cited), flemish-vlarem-ii-1995/p-5747bc46679de8f31a8266e5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d","kind":"obligation","title":"VLAREM II art. 4.5.4.1 §§ 1-4 (version from 23 February 2017): for an existing class 1 or 2 installation, the inspector may require a full acoustic study at the operator's cost when a limited study shows the guide values are exceeded; if the full study shows the specific noise in the open air exceeds the annex 4.5.4 guide value by 10 dB(A) or more, the operator must draw up and carry out a remediation plan at its own cost; if the excess is less than 10 dB(A), the permitting authority may impose one; indoor noise of such installations sharing a wall or floor with inhabited rooms must approach the annex 2.2.2 guide values as closely as possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ce6a96f227813279c4c5d42","versionStart":"2017-02-23","quote":"kan de toezichthouder de exploitant(en) verplichten tot uitvoering van een volledig akoestisch onderzoek en dit op kosten van de exploitant(en)."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d43225701d011130d74ead4c","versionStart":"2017-02-23","quote":"§ 2. Indien het volledige akoestische onderzoek, bedoeld in § 1, uitwijst dat het specifieke geluid in open lucht voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bedoelde richtwaarde met 10 dB(A) of meer overschrijdt, moet(en) de exploitant(en) van de betrokken inrichting(en) op zijn (hun) kosten een saneringsplan opstellen en uitvoeren overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ebfced2e761c6e9bc7b8a58","versionStart":"2017-02-23","quote":"de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt, kan de vergunningverlenende overheid"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ebfced2e761c6e9bc7b8a58","versionStart":"2017-02-23","quote":"een saneringsplan ter uitvoering opleggen overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8448aba6c102db380061212","versionStart":"2017-02-23","quote":"§ 4. Onverminderd de bepalingen van § 1, 2 en 3 wordt het specifieke geluid binnenshuis van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken zodanig beperkt dat de richtwaarden van bijlage 2.2.2 bij dit besluit zo goed mogelijk worden benaderd"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21738c00dcb7662a02e1193b","versionStart":"2017-02-23","quote":"Een volledig akoestisch onderzoek wordt uitgevoerd door een milieudeskundige, erkend in de discipline geluid en trillingen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21738c00dcb7662a02e1193b","versionStart":"2017-02-23","quote":"Het volledige akoestische onderzoek wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid, die het ter beoordeling en goedkeuring voorlegt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9a9ca853e71ca12902216ac6","versionStart":"2017-02-23","quote":"Het saneringsplan of ontwerp-saneringsplan wordt opgesteld in overleg met een milieudeskundige, erkend in de discipline geluid en trillingen. Het wordt ondertekend door deze milieudeskundige en de exploitant die zich hierdoor akkoord verklaart met de inhoud."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9a9ca853e71ca12902216ac6","versionStart":"2017-02-23","quote":"Het saneringsplan wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8378bec699a701a62f7a188","versionStart":"2017-02-23","quote":"Na de beoordeling en de goedkeuring, bedoeld in artikel 2 van deze bijlage, vat de exploitant de uitvoering van het saneringsplan onmiddellijk aan."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1792b638f9a25af1c84645e","versionStart":"2017-02-23","quote":"Het bevat eveneens een voorstel betreffende de uitvoeringstermijnen van de voorgestelde saneringsmaatregelen."}],"actor":{"text":"The operator of an existing classified installation of class 1 or 2 (section 4.5.4 of VLAREM II).","evidenceIds":["e2","e5"]},"action":{"text":"Draws up and carries out, at its own cost, a remediation plan under annex 4.5.3 when a full acoustic study shows that the specific noise in the open air exceeds the annex 4.5.4 guide value by 10 dB(A) or more.","evidenceIds":["e2"]},"conditions":[{"text":"The full acoustic study may be required by the inspector, at the operator's cost, after a limited acoustic study finds an excess of the guide values.","evidenceIds":["e1"]},{"text":"If the excess is less than 10 dB(A), the permitting authority may impose a remediation plan (on advice of the environment department and, for class 2, the municipal environment service).","evidenceIds":["e3","e4"]},{"text":"Also: Indoor noise of existing class 1 or 2 installations sharing a wall or floor with inhabited rooms is limited so that the annex 2.2.2 guide values are approached as closely as possible (§ 4).","evidenceIds":["e5"]},{"text":"Annex 4.5.2: the full acoustic study is carried out by an environmental expert recognised in the discipline noise and vibrations (some measurements may be done by the operator with the authorities' consent) and sent by the operator in three copies to the permitting authority for assessment and approval.","evidenceIds":["e6","e7"]},{"text":"Annex 4.5.3: the remediation plan is drawn up with such an expert, signed by the expert and the operator, contains a proposal for implementation deadlines, and is sent in three copies to the permitting authority.","evidenceIds":["e8","e9","e11"]}],"timing":[{"text":"After assessment and approval, the operator starts carrying out the remediation plan immediately.","evidenceIds":["e10"]}],"quantities":[{"text":"Excess of 10 dB(A) or more over the annex 4.5.4 guide value: remediation plan mandatory; less than 10 dB(A): remediation plan possible.","evidenceIds":["e2","e3"]}],"limitations":["Research packages rq-bf45260833a70bf6d2ea90f31b6c6a84 and rq-84bcdc261bccc1f1243c63e0977202b7 (flemish-vlarem-ii-1995). Assigned passages are split over two packages: p-d43225701d011130d74ead4c (§ 2) in rq-bf45260833a70bf6d2ea90f31b6c6a84 and p-8ebfced2e761c6e9bc7b8a58 (§ 3) and p-e8448aba6c102db380061212 (§ 4) in rq-84bcdc261bccc1f1243c63e0977202b7. Context passages p-4ce6a96f227813279c4c5d42.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.5.4.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.5.4.1 and of annexes 4.5.2 and 4.5.3 (all from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.5.4.1 or annexes 4.5.2 and 4.5.3. The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 239 (p-5d1edbf265ace02c524795bd) renames the advising division in art. 4.5.4.1 § 3 and replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in § 4, third paragraph, and its arts. 533 and 534 (p-c5c343945f33c9a3b43a10ec, p-fd68d876f2c4bd7be0b79790) rename the division in art. 2 of annexes 4.5.2 and 4.5.3. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","§ 4 also sets 1 August 1997 as the compliance date for indoor noise unless the permit says otherwise; that historical date is not carried into this proposition. Phase 2 (9 December 2026): annexes 4.5.2 (full acoustic study, p-df3169f40aa954844459463c, p-21738c00dcb7662a02e1193b) and 4.5.3 (remediation plan, p-e1792b638f9a25af1c84645e, p-9a9ca853e71ca12902216ac6, p-b8378bec699a701a62f7a188) were read; the minimum content of the study (art. 1 of annex 4.5.2) is not repeated here.","Scope: existing classified installations of class 1 or 2 only; not temporary construction-site noise. Whether a company's yard, workshop or crushing installation is class 1 or 2 depends on the classification list (annex 1) and its permit.","For Flie: Flie may at most hold the permit, any acoustic study and a remediation-plan deadline as documents and dates the office enters; it must not assess noise compliance.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-877bd244-2801-473f-9ea2-90a3044c44db

- inputSha256: `1e9a27df207bf70831e94c03787622abf58f16bcbfb5f6a0d160fd142f568857`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-31eb648680af7e78a60457e3 (context), flemish-vlarem-ii-1995/p-fd355f6b8c5aa3b9e6eca6b0 (cited), flemish-vlarem-ii-1995/p-dfa05101451144b877e58355 (context), flemish-vlarem-ii-1995/p-aae6ff484820d53a326d2261 (context), flemish-vlarem-ii-1995/p-47a5a6205711e214ab9e730b (cited), flemish-vlarem-ii-1995/p-13fec7f716bb24aa71f305ab (context), flemish-vlarem-ii-1995/p-3345515c47d45ce2666b30a7 (context), flemish-vlarem-ii-1995/p-4a670db8708e3fb17d08efb8 (cited), flemish-vlarem-ii-1995/p-2a81824dcea2fa57d8d5fe02 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-877bd244-2801-473f-9ea2-90a3044c44db","kind":"definition","title":"VLAREM II annex 4.4.7.1 (version from 1 October 2019), used by art. 4.4.7.2.1: dust-sensitivity categories for sand and other bulk materials","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd355f6b8c5aa3b9e6eca6b0","versionStart":"2019-10-01","quote":"Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47a5a6205711e214ab9e730b","versionStart":"2019-10-01","quote":"| speelzand (grof zand, vochtgehalte 2,5 %) | SC2 | 5)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47a5a6205711e214ab9e730b","versionStart":"2019-10-01","quote":"| zilverzand (vochtgehalte 2,0 %) | SC2 | 5)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47a5a6205711e214ab9e730b","versionStart":"2019-10-01","quote":"| zilverzand (vochtgehalte 3,8 %) | SC3 | 5)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47a5a6205711e214ab9e730b","versionStart":"2019-10-01","quote":"5. ingedeeld op basis van meting met Lundgrenmethode"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"1° SC1 : stuifgevoelig, niet bevochtigbaar;\n2° SC2 : stuifgevoelig, wel bevochtigbaar;\n3° SC3 : nauwelijks stuifgevoelig;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :"}],"actor":{"text":"Operators handling or storing dust-sensitive bulk materials subject to article 4.4.7.2.1.","evidenceIds":["e1"]},"action":{"text":"Annex 4.4.7.1 assigns each listed product a dust-sensitivity category (SC1, SC2, SC3) used by article 4.4.7.2.1; for example play sand (coarse sand, 2.5% moisture) and silver sand at 2.0% moisture are SC2 and silver sand at 3.8% moisture is SC3.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Art. 4.4.7.2.1 classes dusty substances through annex 4.4.7.1 into SC1 (dust-sensitive, not wettable), SC2 (dust-sensitive, wettable) and SC3 (hardly dust-sensitive).","evidenceIds":["e6","e7"]},{"text":"The category of some products depends on the stated moisture content.","evidenceIds":["e3","e4"]},{"text":"Rows marked with footnote 5 were classified on the basis of a measurement with the Lundgren method.","evidenceIds":["e2","e3","e4","e5"]}],"exceptions":[{"text":"From 1 January 2014 the operator sets the category itself, by comparison with the annex or a specific test, when a listed substance's properties on site put it in another category or when the substance is not listed, and keeps the category and its reasons available to the supervisor.","evidenceIds":["e8"]}],"quantities":[{"text":"Silver sand: SC2 at 2.0% moisture, SC3 at 3.8% moisture.","evidenceIds":["e3","e4"]}],"limitations":["Only the heading and the final table rows (sand types to sulphur, and the footnotes) are in this package; the rows for cement, gravel, clay, rubble (puin), masonry rubble and recycled granulates are in neighbouring passages outside this batch and may be covered by another batch.","Art. 4.4.7.2.1 (version from 1 October 2019) is now read for what the categories mean; the measures attached to each category (arts. 4.4.7.2.2 and following) and which installations section 4.4.7 covers were not read, so the category alone does not establish which measures apply on a building site. The register entry is the environmental permit conditions (REG-21d350fa).","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists art. 4.4.7.2.1 and annex 4.4.7.1 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7

- inputSha256: `7546e16168d7b46fcb40c8cf401617e0f4e70a39a5bc420486b136d139775aa6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-afcaf3bf92bf3bfb83e0bbef (context), flemish-vlarem-ii-1995/p-36009889948c072c96281874 (cited), flemish-vlarem-ii-1995/p-1ceb0f7949bf00cb15f622ca (cited), flemish-vlarem-ii-1995/p-da0278e595518f6e219a7467 (cited), flemish-vlarem-ii-1995/p-27f82285e1fd336095734bd5 (context), flemish-vlarem-ii-1995/p-8687630e38d85738c443e568 (context), flemish-vlarem-ii-1995/p-c4875976d2ba53a0357235c5 (cited), flemish-vlarem-ii-1995/p-8841802ee237c48a06bbc856 (context), flemish-vlarem-ii-1995/p-50f8fa1db5cb2a9814d9ebf9 (context), flemish-vlarem-ii-1995/p-ffcd7dc2ffd53049c7630b34 (cited), flemish-vlarem-ii-1995/p-1ed75e5ee943caa77491675e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7","kind":"obligation","title":"VLAREM II annex 5.17.6 (pits for underground tanks): a pit (groeve) may be built of reinforced concrete, fibre concrete, sprayed concrete, brick masonry or concrete-block masonry, designed for earth and groundwater pressure, the tank load and roof loads under the applicable standards, made watertight and liquid-tight, and built according to the annex or an equivalent code of good practice accepted by an environmental expert in the discipline of containers for gases or hazardous substances or a competent expert","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36009889948c072c96281874","versionStart":"2017-02-23","quote":"BIJLAGE 5.17.6. (vanaf 2017-02-23)\n1. MATERIALEN\nDe volgende materialen mogen voor de bouw van een groeve worden aangewend:\n- gewapend beton;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"- vezelbeton;\n- spuitbeton;\n- metselwerk in baksteen;\n- metselwerk in betonblokken.\n2. STABILITEIT\nBij het ontwerp van de groeve en de onderdelen waaruit zij bestaat, dient tekening gehouden met volgende belastingen:\n- de optredende gronddrukken en grondwaterdrukken;\n- de lastverdeling van de tank op de groeve;\n- de daklasten"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"3. WATERDICHTHEID VAN DE GROEVE"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da0278e595518f6e219a7467","versionStart":"2017-02-23","quote":"De groeve wordt gebouwd overeenkomstig de bepalingen van deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"De waterdichtheid van de groeve kan verzekerd worden volgens de regels beschreven in hoofdstuk 6.5 van aflevering 6 van de Technische Voorschriften van het Algemeen Bestek voor de uitvoering van Privé-Bouwwerken."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"Ten einde de vloeistofdichtheid van de groeve te verzekeren dient het sub 3 gekozen dichtheidssysteem bestand te zijn tegen de in de tank opgeslagen produkten."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"Indien bij metalen houders, de groeve wordt opgevuld met zand, aarde of een andere materiaal dan moet door een bevoegd corrosiebureau worden bevestigd dat de aangebrachte grond “weinig corrosief” is, geen bestanddelen bevat die kunnen leiden tot een mechanische beschadiging van de wand of van een corrosiewerende buitenbekleding, of dat het materiaal inert is t.o.v. de houder, zijn bekleding, de opgeslagen vloeistof en het materiaal van de wanden en vloeren."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"De berekening en de dimensionering gebeurt in overeenkomst met de hiervoor geldende normen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4875976d2ba53a0357235c5","versionStart":"2025-01-01","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffcd7dc2ffd53049c7630b34","versionStart":"2025-01-01","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6."}],"actor":{"text":"Whoever builds a pit for an underground tank under art. 5.6.1.2.5, § 3 (flammable liquids) or art. 5.17.4.2.5, § 3 (hazardous products); the annex itself names no actor.","evidenceIds":["e1","e4","e9","e10"]},"action":{"text":"Build the pit according to annex 5.17.6 or an equivalent accepted code of good practice.","evidenceIds":["e4"]},"conditions":[{"text":"Permitted materials: reinforced concrete, fibre concrete, sprayed concrete, brick masonry, concrete-block masonry.","evidenceIds":["e1","e2"]},{"text":"The design accounts for earth and groundwater pressures, the tank load on the pit and roof loads; calculation and sizing follow the applicable standards.","evidenceIds":["e2","e8"]},{"text":"Watertightness can be ensured under the rules of the named technical specifications for private building works (section 3); for liquid-tightness the sealing system chosen must resist the products stored in the tank (section 4).","evidenceIds":["e3","e5","e6"]},{"text":"If the pit of a metal tank is filled with sand, earth or another material, a competent corrosion bureau must confirm that the fill is 'little corrosive', holds nothing that can damage the wall or its coating, or is inert (section 6).","evidenceIds":["e7"]}],"exceptions":[{"text":"An equivalent code of good practice accepted by a recognised environmental expert or a competent expert.","evidenceIds":["e4"]}],"limitations":["Arts. 5.6.1.2.5, § 3 and 5.17.4.2.5, § 3 (versions from 1 January 2025) make the annex binding; their other paragraphs on pits are in lk-e18bbe8f-3139-486c-87ef-d8a9a42c1ff2. Section 5 of the annex (a recommendation) and the rest of section 6 (fill for thermosetting-plastic tanks; filling is mandatory for group 1 hazardous liquids unless the permit says otherwise) are not claimed here. The mechanical article label of these passages ('Art. 5.60.4') is wrong: the text is annex 5.17.6.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-vlarem-ii-1995 p-854f1cd9bdea3018ad6722f7 (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
ART. 4.1.3.4. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-807c9b4f2b37d04fbf5e4f9e (cited by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
ART. 4.1.5.3. (vanaf 2013-09-20)
Als de zuiveringstechnische voorzieningen van een inrichting wegens storing of enige andere oorzaak uitvallen, of als om enige andere reden de emissie- of immissienormen worden overschreden, brengt de exploitant de toezichthouder daarvan onverwijld op de hoogte.
```

### flemish-vlarem-ii-1995 p-e40ba8319afc6f0d3790d8be (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
ART. 4.1.7.3. (vanaf 2013-09-20)
Verwijderen van gemorste verontreinigende stoffen
Met behoud van de toepassing van afdeling 4.1.12 moeten gemorste, al dan niet verdunde, verontreinigende stoffen verwijderd overeenkomstig de van toepassing zijnde reglementering.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-eabc25d3e1fbb31d3464472f (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-768b93a23df1679a7815870d (cited by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7cecbd5679aef46285dea741 (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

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

### flemish-vlarem-ii-1995 p-d015b3353cb10402ca09004f (context by lk-6384ae63-20f5-42c1-bdef-fa16c03fe4c7)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-c2b1588c5d46554f59dd24b2 (cited by lk-6384ae63-20f5-42c1-bdef-fa16c03fe4c7)

```text
ART. 5.17.4.2.9. (vanaf 2025-01-01)
Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.17.4.2.7, of de periodieke onderzoeken, vermeld in artikel 5.17.4.2.8, stellen de deskundigen of de erkend technicus een attest op waaruit ondubbelzinnig moet blijken of de houder en de installatie al dan niet voldoen aan de voorschriften van dit reglement. Het voormelde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkende stookolietechnicus, die het onderzoek heeft uitgevoerd. De deskundige of erkende technicus ondertekent het voormelde attest.
Ze brengen op de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing hetzij de laatst uitgevoerde controle en van de volgende uit te voeren controle vermeld zijn.
De klever of plaat heeft de volgende kleur:
1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;
2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;
3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (cited by lk-6384ae63-20f5-42c1-bdef-fa16c03fe4c7)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (context by lk-6384ae63-20f5-42c1-bdef-fa16c03fe4c7)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-4df04e4cd69152610309d09e (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
ART. 5.2.1.3. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-38a324f8aa802bc1163b60f1 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 1. De exploitant beschikt bij de aanvang der activiteiten over een werkplan dat naargelang de aard van de inrichting omvat:
1° een overzichtelijke en duidelijke handleiding met betrekking tot de exploitatie van de inrichting;
2° de organisatie van de aanvoer van de afvalstoffen;
3° de organisatie van de verwerking van de aangevoerde afvalstoffen;
4° een plan van de opslag- en behandelingsruimte met aanduiding van de soort en de opslagcapaciteit voor de diverse afvalstoffen.
5° de organisatie van de afvoer van de afvalstoffen;
6° de verwerkingswijze van de aangevoerde afvalstoffen indien de inrichting (tijdelijk) buiten werking is;
7° het afwateringsplan omvattende het schema, de organisatie en de uitvoering van de maatregelen inzake de afwatering van de inrichting en/of het terrein;
8° de maatregelen voor het opvangen van storingen of ongewenste neveneffecten en het voorkomen van hinder.
```

### flemish-vlarem-ii-1995 p-7058f639a69dc8efcec5e4f7 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 2. Het werkplan dient de goedkeuring van de toezichthoudende overheid te dragen. Het goedgekeurde werkplan wordt opgevolgd door de toezichthouder.
```

### flemish-vlarem-ii-1995 p-feecf6cd7d4c7a614dffcf97 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
ART. 5.2.2.2.2. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-2f3a8665f4e0fdefa9d18311 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net).
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-1af4b221f689e8b9c6dcb498 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 2. De exploitant moet de resultaten van de uitgevoerde metingen bijhouden in een meetdossier dat steeds ter inzage van de toezichthouders ligt.
```

### flemish-vlarem-ii-1995 p-0c0d1f93bc57422230b0fa66 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 6. De voorwaarden vermeld in deze afdeling worden schematisch weergegeven in de beslissingsschema's 4.5.6.1 en 4.5.6.3 in bijlage 4.5.6 bij dit reglement.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d962927103e28698ba772ae8 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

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

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c9e0fb7c6da089eb59498de1 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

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

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-a2813122220ef653add589ed (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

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

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c2125e48bb401ff99aa677e3 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.2.6. | opslag en inwendige reiniging van lege (op hun ladingsresten na) recipiënten waarin stoffen zijn opgeslagen, die getransporteerd worden over de weg, het spoor of het water, en die als afvalstoffen zijn gerangschikt bij de:
2.2.6. | a) | | inerte afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.6. | b) | | niet-gevaarlijke biologische afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.6. | c) | | andere niet-gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.2.6. | d) | | gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.2.6. | Recipiënten zijn verpakkingen, containers, laadkisten voor vervoer, vaten, tanks, tankwagens, bulkwagens, spoorwagons en scheepsruimen, exclusief kratten en rolcontainers voor niet-gevaarlijke afvalstoffen, huisvuilwagens en veegmachines.
2.2.6. | uitzondering: het wassen - bij de vuller of gebruiker - van recipiënten die bestemd en ontworpen zijn om binnen hun levensduur een aantal omlopen te maken, dat wil zeggen die opnieuw gevuld of gebruikt worden voor hetzelfde doel als waarvoor ze zijn ontworpen, is geen inrichting voor de verwerking van afvalstoffen.
2.2.6. | Uitzondering: Reinigen van scheepsruimen, waarbij, voor wat betreft het lozen door schepen van deze eigen waswaters, blijvend, voor zover cumulatief, wordt voldaan aan: 1° de lozingsvoorwaarden voorzien in het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart ondertekend te Straatsburg op 9 september 1996 (CDNI-verdrag); 2° de uitzonderingen op de losstandaarden voorzien door de havenkapiteindiensten binnen de Vlaamse havenbesturen.
2.2.7. | […]
2.2.8. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
2.2.8. | a) | | opslag in afwachting van behandeling | | | | | | | | | | | 3 | | | | A
2.2.8. | b) | | mechanische, fysisch-chemisch of biologische behandeling | | | | | | | | | | | 3 | | | | A
2.2.9. | Ontginning van een stortplaats, voor de valorisatie van gestorte afvalstoffen | | | | | | | | | | | | | 1 | G,O,M | A | M2
2.3. | opslag en verwijdering van afvalstoffen Alle inrichtingen onder 2.3 zijn inrichtingen waarin handelingen gebeuren die leiden tot de vernietiging of de definitieve opslag in of op de bodem van afvalstoffen, met uitzondering van subrubriek 2.3.11. Het verbranden en meeverbranden van afvalstoffen alsook het reinigen van recipiënten door uitbranden zijn ingedeeld onder deze rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
2.3.1. | andere opslag en mechanische behandeling dan de opslag en mechanische behandeling, vermeld in rubriek 2.3.7, van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen, onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven.
2.3.1. | a) | | niet-gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | B | M2 | A
2.3.1. | b) | | gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | A | M2 | B
2.3.2. | opslag en fysisch-chemische behandeling, al of niet in combinatie met andere mechanische behandeling dan de mechanische behandeling, vermeld in rubriek 2.3.7, van : Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, regenereren, reduceren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.2.5 . Uitzonderingen: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins, nabezinkstanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties, betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2. De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld. opmerking: de behandeling van risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie met vochtige hitte, is niet ingedeeld in rubriek 2.3.2, maar in rubriek 2.3.13.
2.3.2. | a) | | niet-gevaarlijke slibs met een opslagcapaciteit van:
2.3.2. | a) | | 1° | | | | | | | | maximaal 25 ton | | | 2 | M,O,T | A | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-2a44b7d484f6d8240892251d (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.3.2. | a) | | 2° | | | | | | | | meer dan 25 ton | | | 1 | M,O,T | A | M2 | A
2.3.2. | b) | | gevaarlijke slibs | | | | | | | | | | | 1 | M,O,T | A | M2 | A
2.3.2. | c) | | afgewerkte olie | | | | | | | | | | | 1 | M,O,T | A | M2 | A
2.3.2. | d) | | organische oplosmiddelen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.3.2. | e) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.3.2. | e) | | 1° | | | | | | | | maximaal 25 ton | | | 2 | O,T | A | | A
2.3.2. | e) | | 2° | | | | | | | | meer dan 25 ton | | | 1 | O,T | A | M2 | A
2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur, met uitzondering van hand- en rugspuitapparatuur | | | | | | | | | | | 2 | O,T
2.3.2. | g) | | andere gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.3.3. | andere opslag en biologische behandeling dan de opslag en biologische behandeling, vermeld in rubriek 2.3.7, van : Uitzondering: De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld.
2.3.3. | a) | | niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.3.3. | | | 1° | | | | | | | | | maximaal 25 m³ | | 2 | O,T | A
2.3.3. | | | 2° | | | | | | | | | meer dan 25 m³ | | 1 | O,T | A | M2
2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen | | | | | | | | | | | 2 | O,T
2.3.3. | c) | | andere gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | A | M2 | B
2.3.4. | opslag en verbranding of meeverbranding, al dan niet als experiment, met of zonder energiewinning en met of zonder terugwinning van stoffen van:
2.3.4. | uitzondering: De volgende activiteiten zijn niet ingedeeld:
2.3.4. | 1. | | het verbranden van de hierna vermelde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen
2.3.4. | 2. | | het maken van vuur in openlucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990
2.3.4. | 3. | | het maken van vuur in openlucht in natuurgebieden, als beheermaatregel, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-345a43da2228d6fe427e06ef (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.3.4. | 4. | | de verbranding in openlucht van plantaardige afvalstoffen, afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is
2.3.4. | 5. | | het verbranden van droog onbehandeld hout bij het maken van een open vuur
2.3.4. | 6. | | het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer
2.3.4. | 7. | | het verbranden van dierlijke bijproducten die worden beschouwd als afvalstoffen zoals vermeld in het Materialendecreet, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten
2.3.4. | 8. | | het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen
2.3.4.1. | opslag en verbranding van:
2.3.4.1. | a) | | Biomassa-afval :
2.3.4.1. | a) | | 1° | | | | | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval - onbehandeld houtafval,met een nominaal thermisch vermogen van:
2.3.4.1. | a) | | 1° | | | | | 1° tot en met 5 MW | | | | | | 2 | ,O,T
2.3.4.1. | a) | | 1° | | | | | 2° meer dan 5 MW | | | | | | 1 | M,O,T | B | M2
2.3.4.1. | a) | | 2° | | | | | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.1. | a) | | 2° | | | | | 1° tot en met 5 MW | | | | | | 2 | M,O,T
2.3.4.1. | a) | | 2° | | | | | 2° meer dan 5 MW | | | | | | 1 | M,O,T | B | M2
2.3.4.1. | b) | | verontreinigd behandeld houtafval | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | c) | | afgewerkte olie | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | d) | | […]
2.3.4.1. | e) | | niet-gevaarlijke huishoudelijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | f) | | niet-gevaarlijke bedrijfsafvalstoffen die vergelijkbaar zijn met huishoudelijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | g) | | vast niet-risicohoudend medisch afval | | | | | | | | | | | 1 | G,M,O,T | B | M2
2.3.4.1. | h) | | risicohoudend medisch afval en vloeibaar en pasteus niet-risicohoudend medisch afval | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d7e58c62cdddecebd16b2acf (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.1.2. | d) | | | 2° meer dan 100 ton | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.2. | e) | | | meer dan 1 ton asbesthoudend afval (afval waarvan het totaalgehalte aan asbestvezels groter is dan het bepaalde in artikel 2.3.2.1, § 1, 5°, van het VLAREMA), bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.2. | f) | | | meer dan 1 ton afvalstoffen, bestaande uit al dan niet een combinatie van gemengde afvalstoffen, zoals bepaald in rubriek 2.1.1.b), mengsels van afvalstoffen, zoals bepaald in rubriek 2.1.1.b), en gevaarlijke afvalstoffen | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.3. | tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Bijbehorende beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek.
2.1.3. | 1° | | | | met een capaciteit van maximaal 10.000 m³ | | | | | | | | | 2 | O | N | | O
2.1.3. | 2° | | | | met een capaciteit van meer dan 10.000 m³ | | | | | | | | | 1 | O | N | | A
2.2. | opslag en nuttige toepassing van afvalstoffen Alle inrichtingen onder 2.2 zijn inrichtingen waarin handelingen gebeuren waardoor nuttige toepassing van het merendeel van de afvalstoffen mogelijk wordt. Het verbranden en meeverbranden van afvalstoffen, alsook het reinigen van recipiënten door uitbranden, zijn ingedeeld onder rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
2.2.1. | opslag en sortering van: Sorteren is de afvalstoffen manueel of met lichte gereedschappen soort bij soort voegen. Als het sorteren deel is van andere ingedeelde handelingen op afvalstoffen, valt 2.2.1 weg.
2.2.1. | a) | | inerte afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.1. | b) | | selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (recyclagepark) Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen. | | | | | | | | | | | 2 | O,T | | | A
2.2.1. | c) | | niet-gevaarlijke afvalstoffen, bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw- en sloopafval, met een opslagcapaciteit van (het betreft inrichtingen waar twee of meer afvalstromen van elkaar worden gescheiden)
| | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
| | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
| d) | | andere niet-gevaarlijke afvalstoffen, met een opslagcapaciteit van (het betreft inrichtingen die gericht zijn op het sorteren van één specifieke afvalstroom):
| d) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
| d) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
| e) | | gevaarlijke afvalstoffen, uitgezonderd de inrichtingen, vermeld in subrubriek 2.2.1, b), met een opslagcapaciteit van:
| e) | | 1° | | | | | maximaal 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 2 | O,T
| e) | | 2° | | | | | maximaal 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 2 | O,T
| e) | | 3° | | | | | meer dan 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | A | M2 | B
```

### flemish-vlarem-ii-1995 p-e3c10cc98e4a645217a341a4 (context by lk-6d01c539-7f20-4888-a7bf-45c678918023)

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

### flemish-vlarem-ii-1995 p-54ff44ac08f26944db24fb6e (cited by lk-6d01c539-7f20-4888-a7bf-45c678918023)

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

### flemish-vlarem-ii-1995 p-4f8b3198ac9d0c083b26ed41 (cited by lk-6d01c539-7f20-4888-a7bf-45c678918023)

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

### flemish-vlarem-ii-1995 p-ff39ed8846f1a9ed094d5f6e (context by lk-6d01c539-7f20-4888-a7bf-45c678918023)

```text
2. Overvulbeveiligings- en overvulwaarschuwingssystemen
2.1. Het overvulwaarschuwingssysteem
Het doel van het overvulwaarschuwingssysteem is de toezichter (exploitant of zijn aangestelde) van de vuloperatie op de hoogte te brengen zodra de te vullen houder voor maximaal 95% van het nominale waterinhoudsvermogen is gevuld (zoals beschreven onder punt 1).
Om in voldoende mate de aandacht van de toezichter (exploitant of zijn aangestelde) te hebben, wordt gekozen voor een akoestisch signaal. De meting van het alarmniveau van de vloeistof kan op verschillende manieren, zoals mechanisch met vlotter, hydrostatisch, elektrisch, akoestisch, optisch, elektromagnetisch, radiometrisch of met trilvorken gebeuren. Dat geldt ook voor de overbrenging van het meetsignaal naar het akoestische signaal. Het afstellen van het waarschuwingssysteem op een vullingsgraad van maximaal 95% geeft aan de toezichter (exploitant of zijn aangestelde) de nodige tijd om de vuloperatie stil te zetten vóór overvulling kan ontstaan.
Het systeem wordt zo ingesteld dat een waarschuwingssignaal hoorbaar (≥ 70 dB) is op de vulplaats als de inhoud van het compartiment of de houder het alarmniveau bereikt.
Het audiosignaal kan gecombineerd worden met een visueel signaal. Het visuele signaal mag pas doven als het volume in de houder daalt onder de vullingsgraad van maximaal 95% van het nominale waterinhoudsvermogen.
Bij langeafstandsvulling is het noodzakelijk rekening te houden met de inhoud van de houder, de vulleiding en de vulslang van de vrachtwagen. Daarvoor moet het peilmetingssysteem voorzien zijn van een systeem om de vuloperatie tijdig te kunnen stoppen.
Het gebruik van een alarmfluit als waarschuwingssysteem is niet afdoende. Bijkomende voorzieningen om het signaal over te brengen zijn dus vereist in de gevallen waar de vulopening relatief ver verwijderd is van de ontluchtingsleiding.
Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van systemen met batterijen. In een dergelijk geval zal het systeem tegen overvulling uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery).
2.2. Het beveiligingssysteem
Het doel van het beveiligingssysteem is de automatische onderbreking bij overvulling van de vuloperatie zonder tussenkomst van de toezichter (exploitant of zijn aangestelde). Het onderbreken van de vuloperatie moet ingaan als de houder voor maximaal 98% van het nominale waterinhoudsvermogen is gevuld (zoals beschreven onder punt 1).
De meting van het alarmniveau van de vloeistof kan zoals vermeld onder punt 2.1. Het overbrengen van het alarmsignaal naar een afsluitkraan bij gravitaire vulling of naar een vulpomp kan ook mechanisch of elektrisch. Aangezien de afsluitkraan of de vulpomp alsook een signaalversterker in de praktijk opgesteld zijn op de bevoorradende tankwagen, moet de meetsonde of de grenswaardeschakelaar verenigbaar zijn met de installatie op de bevoorradende tankwagen.
Elke houder die voorzien is van een grenswaardeschakelaar moet afzonderlijk kunnen worden aangesloten op de signaalversterker.
Bij toestellen die de voeding rechtstreeks onderbreken in de vulpijp (mechanische kleppen) op de houder, moeten de nodige voorzieningen getroffen worden om een gevaarlijke overdruk door de vulpomp in de vulslang te voorkomen.
De bemerkingen voor langeafstandsvulling, zoals vermeld onder punt 2.1, over het lager instellen van het alarmsignaal gelden ook voor het automatische beveiligingssysteem.
2.3. De controle op de bouw van een systeem tegen overvulling
2.3.1. Controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling
2.3.1.1. Voorafgaand onderzoek van het uitvoeringsdossier van een afzonderlijk gebouwd systeem tegen overvulling
Het uitvoeringsdossier bevat ten minste:
1° de naam en het adres van de constructielocatie;
```

### flemish-vlarem-ii-1995 p-9394f3dcd2d465bc22b58fdc (context by lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d)

```text
ART. 4.5.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-4ce6a96f227813279c4c5d42 (cited by lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d)

```text
§ 1. Indien volgens een beperkt akoestisch onderzoek een door de inrichting veroorzaakte overschrijding van de in bijlage 4.5.4, 4.5.5 en/of bijlage 2.2.2 bij dit besluit bepaalde richtwaarden wordt vastgesteld, kan de toezichthouder de exploitant(en) verplichten tot uitvoering van een volledig akoestisch onderzoek en dit op kosten van de exploitant(en).
Dit volledige akoestische onderzoek wordt uitgevoerd overeenkomstig bijlage 4.5.2 bij dit besluit en bepaalt de bijdrage van de inrichting of, in voorkomend geval, van elke inrichting tot voormelde overschrijding.
```

### flemish-vlarem-ii-1995 p-d43225701d011130d74ead4c (cited by lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d)

```text
§ 2. Indien het volledige akoestische onderzoek, bedoeld in § 1, uitwijst dat het specifieke geluid in open lucht voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bedoelde richtwaarde met 10 dB(A) of meer overschrijdt, moet(en) de exploitant(en) van de betrokken inrichting(en) op zijn (hun) kosten een saneringsplan opstellen en uitvoeren overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-8ebfced2e761c6e9bc7b8a58 (cited by lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d)

```text
§ 3. Indien het volledige akoestische onderzoek, bedoeld in § 1, uitwijst dat het specifieke geluid in open licht voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt, kan de vergunningverlenende overheid, op advies van de afdeling Milieu, bevoegd voor de omgevingsvergunning voor de inrichtingen van de 1ste klasse en van de afdeling Milieu, bevoegd voor de omgevingsvergunning en van de bevoegde gemeentelijke milieudienst voor inrichtingen van de 2de klasse, een saneringsplan ter uitvoering opleggen overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-e8448aba6c102db380061212 (cited by lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d)

```text
§ 4. Onverminderd de bepalingen van § 1, 2 en 3 wordt het specifieke geluid binnenshuis van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken zodanig beperkt dat de richtwaarden van bijlage 2.2.2 bij dit besluit zo goed mogelijk worden benaderd, rekening houdend met de bepalingen van artikel 4.5.1.1 en met gebruik van de beste beschikbare technieken.
Het specifieke geluid van de inrichting wordt gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moet het specifieke geluid van de inrichting aan de bepalingen van deze paragraaf voldoen uiterlijk op 1 augustus 1997.
```

### flemish-vlarem-ii-1995 p-6944328d13c8ad2c885655ad (context by lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d)

```text
§ 5. Als het geluid in open lucht van een inrichting een incidenteel, fluctuerend, intermitterend of impulsachtig karakter vertoont, dan worden de in bijlage 4.5.5 bij dit besluit aangegeven richtwaarden toegepast op de toepasselijke waarde. De toepasselijke waarde is de in bijlage 4.5.4 bij dit besluit aangegeven richtwaarde voor de verschillende gebieden.
```

### flemish-vlarem-ii-1995 p-df3169f40aa954844459463c (context by lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d)

```text
Artikel 1. Inhoud
Een volledig akoestisch onderzoek omvat ten minste :
1° een beschrijving van de bestaande akoestische situatie op basis van immissieniveaus op enkele representatieve meetplaatsen, gemeten onder representatieve meetomstandigheden die voldoen aan de bepalingen van bijlage 4.5.1. bij dit besluit;
2° een weergave en bespreking van de meetresultaten en van de meetomstandigheden met vermelding van de heersende windrichting en windsnelheid op het ogenblik van de metingen;
3° een grondplan met aanduiding van de schaal, waarop de meetpunten zijn aangeduid;
4° een verantwoording van de meetperiode en meetduur van de metingen en van de keuze van de meetpunten en van de meetgrootheden;
5° een beoordeling van de meetresultaten volgens de bepalingen van artikel 4 van bijlage 4.5.1 bij dit besluit en van de artikelen 4.5.1.1 tot en met 4.5.6.1 van dit besluit;
6° een weergave van de door de inrichting veroorzaakte overschrijding van de richtwaarden en/of van de volgens artikel 4.5.6.1 van dit besluit opgelegde bijzondere grenswaarden;
7° een beoordeling of aan de bepalingen van art. 4.5.1.1, § 1, van dit besluit is voldaan indien het specifieke geluid voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt.
```

### flemish-vlarem-ii-1995 p-21738c00dcb7662a02e1193b (cited by lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d)

```text
Art. 2. Uitvoering
Een volledig akoestisch onderzoek wordt uitgevoerd door een milieudeskundige, erkend in de discipline geluid en trillingen. Mits toestemming van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving en op verantwoordelijkheid van de milieudeskundige, erkend in de discipline geluid en trillingen, mogen evenwel bepaalde metingen door de exploitant worden uitgevoerd.
Het volledige akoestische onderzoek wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid, die het ter beoordeling en goedkeuring voorlegt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving.
BIJLAGE 4.5.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-e1792b638f9a25af1c84645e (cited by lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d)

```text
Artikel 1. Inhoud
Een saneringsplan of ontwerp-saneringsplan bevat, naast de elementen van het in bijlage 4.5.2. bij dit besluit vermelde volledige akoestische onderzoek, een inventarisatie van de te saneren geluidsbronnen met vermelding van hun relevante geluidsvermogenniveau en hun frequentiespectrum, een beschrijving van de mogelijkheden tot verbetering van de situatie en van de maatregelen die moeten getroffen worden opdat het specifieke geluid van de betrokken inrichting de richtwaarden zo goed mogelijk zou benaderen, rekening houdend met de bepalingen van artikel 4.5.1.1.van dit besluit en met gebruik van de beste beschikbare technologie dat geen overmatig hoge kosten met zich meebrengt. Het bevat eveneens een voorstel betreffende de uitvoeringstermijnen van de voorgestelde saneringsmaatregelen.
```

### flemish-vlarem-ii-1995 p-9a9ca853e71ca12902216ac6 (cited by lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d)

```text
Art. 2. Redactie
Het saneringsplan of ontwerp-saneringsplan wordt opgesteld in overleg met een milieudeskundige, erkend in de discipline geluid en trillingen. Het wordt ondertekend door deze milieudeskundige en de exploitant die zich hierdoor akkoord verklaart met de inhoud.
Het saneringsplan wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid, die het ter beoordeling en goedkeuring voorlegt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving.
```

### flemish-vlarem-ii-1995 p-b8378bec699a701a62f7a188 (cited by lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d)

```text
Art. 3. Uitvoering
Na de beoordeling en de goedkeuring, bedoeld in artikel 2 van deze bijlage, vat de exploitant de uitvoering van het saneringsplan onmiddellijk aan.
Het saneringsplan wordt uitgevoerd in overleg met de milieudeskundige, erkend in de discipline geluid en trillingen, bedoeld in deze bijlage.
BIJLAGE 5.2.2.13 B (vanaf 2017-02-23)
Bijlage 5.2.2.13.B. Relatie temperatuur en druk voor verzadigde stoom
De relatie tussen temperatuur- en drukcondities voor verzadigde stoom kan worden beschreven op de volgende wijze.
T = A + B/( ln(P/10) + C ) | met | T = temperatuur (K) P = druk (bar) A = 42,6776 K B = -3.892,7 K C = -9,48654
(beeld: niet opgenomen)
Dat resulteert in de volgende koppels (temperatuur - druk).
T (K) | P (MPa) | T (° C) | P (bar)
383,15 | 0,143 | 110 | 1,43
384,15 | 0,148 | 111 | 1,48
385,15 | 0,153 | 112 | 1,53
386,15 | 0,158 | 113 | 1,58
387,15 | 0,163 | 114 | 1,63
388,15 | 0,168 | 115 | 1,68
389,15 | 0,174 | 116 | 1,74
390,15 | 0,180 | 117 | 1,80
391,15 | 0,186 | 118 | 1,86
392,15 | 0,192 | 119 | 1,92
```

### flemish-vlarem-ii-1995 p-5747bc46679de8f31a8266e5 (context by lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d)

```text
393,15 | 0,198 | 120 | 1,98
394,15 | 0,204 | 121 | 2,04
395,15 | 0,211 | 122 | 2,11
396,15 | 0,217 | 123 | 2,17
397,15 | 0,224 | 124 | 2,24
398,15 | 0,231 | 125 | 2,31
399,15 | 0,238 | 126 | 2,38
400,15 | 0,246 | 127 | 2,46
401,15 | 0,253 | 128 | 2,53
402,15 | 0,261 | 129 | 2,61
403,15 | 0,269 | 130 | 2,69
404,15 | 0,277 | 131 | 2,77
405,15 | 0,286 | 132 | 2,86
406,15 | 0,294 | 133 | 2,94
407,15 | 0,303 | 134 | 3,03
408,15 | 0,312 | 135 | 3,12
409,15 | 0,321 | 136 | 3,21
410,15 | 0,331 | 137 | 3,31
411,15 | 0,340 | 138 | 3,40
412,15 | 0,350 | 139 | 3,50
```

### flemish-vlarem-ii-1995 p-31eb648680af7e78a60457e3 (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Voor de berekening van de fugitieve emissie van de apparaten, waarover wordt gerapporteerd in het rapporteringsdocument, vermeld in hoofdstuk VI, wordt de volgende berekeningsmethodiek gehanteerd.
Andere methoden kunnen aanvaard worden indien hiervoor de schriftelijke toestemming van de toezichthoudende overheid werd verkregen.
Berekening fugitieve VOS-emissies per apparaat in kg/uur/apparaat
Voor de jaarlijkse berekening van de fugitieve VOS-emissie per apparaat in kg/uur wordt de correlatiemethode gebruikt. Hierbij worden de emissies per apparaat ingeschat door gebruik te maken van een vergelijking waarin de emissie (uitgedrukt in massa VOS / uur / apparaat) uitgedrukt wordt als een functie van de meetwaarde van een bepaald type apparaat.
De volgende methoden uit het document 'protocol for equipment leaks emission estimates'(EPA- 453/R-95-017) worden hierbij toegepast :
1° de correlation approach;
2° de unit-specific correlation approach.
Berekening jaarlijkse fugitieve VOS-emissies per apparaat in kg/jaar/apparaat
1) De fugitieve emissies van een apparaat in kg/uur/apparaat, berekend volgens bovenstaande methode, moet vermenigvuldigd worden met het aantal werkingsuren van het apparaat in kwestie.
2) Als één meetwaarde beschikbaar is gedurende het jaar dan moet de omrekening naar jaaremissies gebeuren op basis van die ene meetwaarde, waarbij verondersteld wordt dat de afgeleide emissiefactor (kg/uur/apparaat) constant is gedurende het hele jaar.
3) Als twee of meer meetwaarden beschikbaar zijn gedurende het jaar, met name voor en na een reparatie, dan moet het voorbeeld in de onderstaande figuur 1 gevolgd worden als benadering van de jaarlijkse emissie van het betreffende apparaat.
Figuur 1 : Voorbeeld verrekening naar jaaremissies bij een reparatie
(niet opgenomen: figuur)
Berekening jaarlijkse fugitieve VOS-emissies van de inrichting in kg/jaar/apparaat
1) Per type apparaat wordt een inschatting gemaakt van de jaarlijkse fugitieve emissies volgens de bovenvermelde methoden.
2) Als niet alle apparaten van het type werden opgemeten tijdens het jaar, moet het resultaat geëxtrapoleerd worden naar de volledige populatie van dit type.
3) De totale jaarlijkse emissie van de inrichting wordt verkregen door de som te maken van de jaarlijkse emissie van elk type apparaat voor alle apparaten van de inrichting.
HOOFDSTUK VI.
RAPPORTERINGSDOCUMENT
bedrijf:
```

### flemish-vlarem-ii-1995 p-fd355f6b8c5aa3b9e6eca6b0 (cited by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Inrichting:
productie-eenheid:
jaar controle:
toegepaste techniek[1]:
uitvoerder:
toegepast meetprogramma[2]:
type apparaat | aantal gecontroleerde apparaten | aantal apparaten boven herstelcriterium of gevisualiseerd met IR camera | aantal apparaten met meetwaarde groter dan 100.000 ppm [3] | Geschatte fugitieve emissie van alle apparaten [4] (in kg)
| type 1 | type 2 | type 1 | type 2 | type1 | type2 | type 1 | type 2
overige kleppen
regelkleppen open einden
veiligheidskleppen, pompen, compressoren, roerwerken, monsternamepunten
flenzen en andere verbindingen
TOTAAL
[1] EN15446:2008, NTA8399:2015 of een andere methodiek, goedgekeurd door de toezichthouder
[2] paragraaf 4, 5 of 7 van artikel 4.4.6.2.3
[3] alleen in geval van controle met EN15446:2008 in te vullen
[4] voor apparaten, gecontroleerd met behulp van een IR-camera wordt de emissie ingeschat op basis van de laatste controle met EN15446:2008
BIJLAGE 4.4.7.1. (vanaf 2019-10-01)
Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1
Product | Specificatie | Stuifcategorie | Voetnoot
```

### flemish-vlarem-ii-1995 p-dfa05101451144b877e58355 (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Abbrände (pyrietas) | | SC2
Aluinaarde | | SC1
Bariet | | SC1
Bariet (gemalen) | | SC1
Bauxiet | China gecalcineerd | SC1
| gecalcineerd | SC1
| ruw bauxiet | SC3
Bimskies | | SC2
Borax | | SC1
Bodemas | vochtgehalte 30 % | SC2 | 4)
Bruinsteen | | SC2
Calcium Carbid | | SC1
Carborundum | | SC3
Cement | vochtgehalte 0,3 % | SC1 | 5)
| Klinker (grondstof) | SC1
Cokes | steenkoolcokes | SC2
| petroleumcokes, grof | SC2
| petroleumcokes, fijn | SC2
| petroleumcokes, gecalcineerd | SC1
| petroleumcokes oiled/non-oiled | SC2 | 5)
```

### flemish-vlarem-ii-1995 p-aae6ff484820d53a326d2261 (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Wolastonie | | SC3
Wegenzout | | SC3
Zaden en aanverwante produkten | darizaad | SC1
| kanariezaad | SC3
| kardizaad | SC1
| koolzaad | SC1
| lijnzaad | SC3
| maanzaad | SC3
| millietzaad | SC3
| mosterdzaad | SC3
| negerzaad | SC3
| paricumzaad | SC1
| raapzaad | SC3
| safflowerzaad | SC3
| sesamzaad | SC3
| tamarinzaad | SC1
| zonnebloemzaad | SC3
Zand | fijn zand | SC2
| grof zand (waaronder beton-, metsel- en filterzand voor de betonmortel en betonproductenindustrie) | SC2
| olivinzand | SC2
```

### flemish-vlarem-ii-1995 p-47a5a6205711e214ab9e730b (cited by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
| rutielzand (zie Titaan)
| speelzand (grof zand, vochtgehalte 2,5 %) | SC2 | 5)
| zilverzand (vochtgehalte 2,0 %) | SC2 | 5)
| zilverzand (vochtgehalte 3,8 %) | SC3 | 5)
| zirconzand | SC1
Zwaarspaat | | SC3
Zwavel | grof | SC2
| Fijn | SC1
Voetnoten
1. geldt voor opslag; laden en lossen SC2
2. geldt voor opslag; laden en lossen SC3
3. voorlopige indeling
4. ingedeeld op basis van meting met methode EPA-microwindtunnel
5. ingedeeld op basis van meting met Lundgrenmethode
BIJLAGE 5. (vanaf 2019-10-01)
Bijlage 5. Inrichtingen als bedoeld in de indelingsrubrieken 17.2 of 48.1.1.1°
Voor gevaarlijke stoffen die vallen onder de gevarencategorieën, opgenomen in kolom 1 van deel 1 van deze bijlage, gelden de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 1.
Als een gevaarlijke stof onder deel 1 van deze bijlage valt en ook is opgenomen in deel 2, zijn de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 2 van toepassing.
DEEL 1
Categorieën gevaarlijke stoffen
```

### flemish-vlarem-ii-1995 p-13fec7f716bb24aa71f305ab (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Dit deel beslaat alle gevaarlijke stoffen die onder de gevarencategorieën, vermeld in kolom 1, vallen:
kolom 1 | kolom 2 | kolom 3
gevarencategorieën overeenkomstig Verordening (EG) nr. 1272/2008 | drempelwaarden (in ton) van toepassing voor :
VLAREM-rubriek 17.2.1 | VLAREM-rubriek 17.2.2
rubriek „H” - GEZONDHEIDSGEVAREN
H1 ACUUT TOXISCH categorie 1, alle blootstellingsroutes | 5 | 20
H2 ACUUT TOXISCH - | categorie 2, alle blootstellingsroutes - | categorie 3, inademingsblootstellingsroute (zie noot 7) | 50 | 200
H3 SPECIFIEKE DOELORGAANTOXICITEIT (SPECIFIC TARGET ORGAN TOXICITY, STOT) — EENMALIGE BLOOTSTELLING STOT SE Categorie 1 | 50 | 200
Rubriek „P” — FYSISCHE GEVAREN
P1a ONTPLOFBARE STOFFEN (zie aantekening 8) - | instabiele ontplofbare stoffen, of - | ontplofbare stoffen van subklasse 1.1, 1.2, 1.3, 1.5 of 1.6, of - | stoffen of mengsels met explosieve eigenschappen volgens methode A.14 van Verordening (EG) nr. 440/2008 (zie aantekening 9) die niet behoren tot de gevarenklassen organische peroxiden of zelfontledende stoffen en mengsels | 10 | 50
P1b ONTPLOFBARE STOFFEN (zie aantekening 8) ontplofbare stoffen van subklasse 1.4 (zie aantekening 10) | 50 | 200
P2 ONTVLAMBARE GASSEN ontvlambare gassen van categorie 1 of 2 | 10 | 50
P3a ONTVLAMBARE AEROSOLEN (zie aantekening 11.1) „ontvlambare” aerosolen van categorie 1 of 2, die ontvlambare gassen van categorie 1 of 2 of ontvlambare vloeistoffen van categorie 1 bevatten | 150 (netto) | 500 (netto)
P3b ONTVLAMBARE AEROSOLEN (zie aantekening 11.1) „ontvlambare” aerosolen van categorie 1 of 2, die geen ontvlambare gassen van categorie 1 of 2, noch ontvlambare vloeistoffen van categorie 1 bevatten (zie aantekening 11.2) | 5000 (netto) | 50.000 (netto)
P4 OXIDERENDE GASSEN oxiderende gassen van categorie 1 | 50 | 200
P5a ONTVLAMBARE VLOEISTOFFEN - | ontvlambare vloeistoffen van categorie 1 of - | ontvlambare vloeistoffen van categorie 2 of 3 die bij een temperatuur hoger dan hun kookpunt worden gehouden, of — overige vloeistoffen met een vlampunt ≤ 60 °C, die bij een temperatuur hoger dan hun kookpunt worden gehouden (zie aantekening 12) | 10 | 50
P5b ONTVLAMBARE VLOEISTOFFEN - | ontvlambare vloeistoffen van categorie 2 of 3, waarbij bijzondere procescondities, zoals een hoge druk of hoge temperatuur, gevaren voor zware ongevallen kunnen doen ontstaan, of - | overige vloeistoffen met een vlampunt ≤ 60 °C, waarbij bijzondere verwerkingsomstandigheden, zoals een hoge druk of hoge temperatuur, gevaren voor zware ongevallen kunnen geven (zie aantekening 12) | 50 | 200
P5c ONTVLAMBARE VLOEISTOFFEN ontvlambare vloeistoffen van categorie 2 of 3 die niet onder P5a en P5b vallen | 5000 | 50.000
P6a ZELFONTLEDENDE STOFFEN EN MENGSELS en ORGANISCHE PEROXIDEN zelfontledende stoffen en mengsels van type A of B of organische peroxiden van type A of B | 10 | 50
P6b ZELFONTLEDENDE STOFFEN EN MENGSELS en ORGANISCHE PEROXIDEN zelfontledende stoffen en mengsels van type C, D, E of F of organische peroxiden van type C, D, E of F | 50 | 200
```

### flemish-vlarem-ii-1995 p-3345515c47d45ce2666b30a7 (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
ART. 4.4.6.2.5. (vanaf 2019-10-01 tot 2026-12-11)
Jaarlijks en uiterlijk op 14 maart wordt voor de volledige inrichting het rapporteringsdocument, vermeld in hoofdstuk VI van bijlage 4.4.6, over het vorige kalenderjaar ingevuld. Als het meet- en beheersprogramma wordt toegepast per individuele productie-eenheid, wordt het rapporteringsdocument ingevuld per productie-eenheid.
Als conform afdeling 4.1.8 een integraal emissiejaarverslag opgemaakt moet worden, wordt dat document als bijlage bij het milieujaarverslag gevoegd.
Per productie-eenheid wordt een overzichtslijst ter beschikking gehouden van alle apparaten die nog te herstellen zijn, met daarin ten minste de volgende gegevens:
1° de identificatie van het apparaat;
2° de datum van de identificatie van het lek;
3° de geplande hersteltermijn, zijnde één, drie of meer dan drie maanden);
4° de oorzaak dat het apparaat niet hersteld kan worden binnen een termijn van één of drie maanden en de emissie per jaar (in kg/jaar) die daarmee gepaard gaat, als dat van toepassing is.
De video-opnames van alle lekkende apparaten die nog te herstellen zijn, en de controle-opnames na herstelling, worden ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (cited by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
ART. 4.4.7.2.1. (vanaf 2019-10-01)
Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :
1° SC1 : stuifgevoelig, niet bevochtigbaar;
2° SC2 : stuifgevoelig, wel bevochtigbaar;
3° SC3 : nauwelijks stuifgevoelig;
De minister kan bijlage 4.4.7.1 aanvullen of wijzigen.
Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :
1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;
2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen. Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-afcaf3bf92bf3bfb83e0bbef (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
totaal chroom | 5,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
totaal koper | 4,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
totaal lood | 1,0 | 0,50
totaal nikkel | 5,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
totaal tin | | 0,50
totaal zilver | | 0,10
totaal zink | 7,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
cadmium :
galvanotechniek :
totaal cadmium | 0,60 | v.g.t.g.
totaal cadmium maandgemiddelde | 0,12
som metalen :
Cu+Ni+Zn+Cr+Pb | 15,0
(*) Op de datum van inwerkingtreding van deze voorwaarden hebben ze voorrang op de bijzondere milieuvoorwaarden die dezelfde problematiek regelen. In afwijking daarvan blijven de strengere bijzondere milieuvoorwaarden uit de vergunning die op die datum loopt, verder gelden.
c) Met behoud van de toepassing van de voorwaarden vermeld in dit artikel, gelden voor de inrichtingen, vermeld in rubriek 29.5.5 en 29.5.7, de volgende voorwaarden, tot en met 31 december 2018. Vanaf 1 januari 2019 gelden alleen de voorwaarden, vermeld in punt a) en b) :
o Afvalwaterstromen worden gescheiden overeenkomstig de noodzakelijke behandeling zodat een slibsamenstelling wordt verkregen waaruit de metalen gerecupereerd kunnen worden. De behandeling wordt uitgevoerd in batchreactoren.
o Cadmium- en kwikhoudende afvalwaterstromen worden afzonderlijk behandeld en bemonsterd. De maximumconcentraties in die afvalwaterstromen zijn :
totaal cadmium | 0,2 | mg/l
totaal kwik | 0,05 | mg/l
o Voor lozing in de openbare riolering of in oppervlaktewater wordt het afvalwater behandeld zodat de concentraties van de volgende substanties de volgende gehalten niet overschrijden :
```

### flemish-vlarem-ii-1995 p-36009889948c072c96281874 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
totaal chroom | 0,5 | mg/l
totaal chroom (VI) | 0,1 | mg Cr/l
totaal koper | 0,5 | mg/l
totaal lood | 0,5 | mg/l
totaal nikkel | 0,5 | mg/l
totaal zink | 0,5 | mg/l
vrij cyanide | 0,2 | mg/l
som van vluchtige organische halogeenverbindingen, matig vluchtige organische halogeenverbindingen | 0,1 | mg Cl/l
Die gehalten worden bereikt zonder enige vorm van verdunning.
Inrichtingen met een kleine metaalvracht (dat is een vracht waarbij het effluent van de afvalwaterbehandelingsinstallatie een som van totaal chroom, totaal koper, totaal lood, totaal nikkel en totaal zink bevat die kleiner is dan 200 gram per dag), mogen na motivatie door de vergunningverlenende overheid maximaal de volgende gehalten aan totaal chroom, totaal koper, totaal nikkel en totaal zink lozen :
totaal chroom | 2,0 | mg/l
totaal koper | 2,0 | mg/l
totaal nikkel | 2,0 | mg/l
totaal zink | 2,0 | mg/l
o Afvalwater van processen waar vluchtige gehalogeneerde verbindingen worden gebruikt, zoals bij vetten en ontvetten, wordt afzonderlijk behandeld en mag de volgende gehalten niet overschrijden :
som van trichlooretheen, tetrachlooretheen en dichloormethaan | 0,1 | mg Cl/l
BIJLAGE 5.17.6. (vanaf 2017-02-23)
1. MATERIALEN
De volgende materialen mogen voor de bouw van een groeve worden aangewend:
- gewapend beton;
```

### flemish-vlarem-ii-1995 p-1ceb0f7949bf00cb15f622ca (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
- vezelbeton;
- spuitbeton;
- metselwerk in baksteen;
- metselwerk in betonblokken.
2. STABILITEIT
Bij het ontwerp van de groeve en de onderdelen waaruit zij bestaat, dient tekening gehouden met volgende belastingen:
- de optredende gronddrukken en grondwaterdrukken;
- de lastverdeling van de tank op de groeve;
- de daklasten
De berekening en de dimensionering gebeurt in overeenkomst met de hiervoor geldende normen.
3. WATERDICHTHEID VAN DE GROEVE
De waterdichtheid van de groeve kan verzekerd worden volgens de regels beschreven in hoofdstuk 6.5 van aflevering 6 van de Technische Voorschriften van het Algemeen Bestek voor de uitvoering van Privé-Bouwwerken.
4. VLOEISTOFDICHTHEID
Ten einde de vloeistofdichtheid van de groeve te verzekeren dient het sub 3 gekozen dichtheidssysteem bestand te zijn tegen de in de tank opgeslagen produkten.
5. AANBEVELING
Onverminderd de boven vermelde voorschriften kan men zich inspireren op de Regels van goed vakmanschap voor het bouwen van opslagplaatsen voor mengmest in bijlage 4, hoofdstuk I.
6. OPVULING VAN DE GROEVE
Indien bij metalen houders, de groeve wordt opgevuld met zand, aarde of een andere materiaal dan moet door een bevoegd corrosiebureau worden bevestigd dat de aangebrachte grond “weinig corrosief” is, geen bestanddelen bevat die kunnen leiden tot een mechanische beschadiging van de wand of van een corrosiewerende buitenbekleding, of dat het materiaal inert is t.o.v. de houder, zijn bekleding, de opgeslagen vloeistof en het materiaal van de wanden en vloeren. Zo mag de eventuele opvulgrond geen as, gepollueerde of zure grond, steenafval, organisch afval of hoge zoutconcentraties bevatten. De opvulling van de groeve is verplicht voor de opslag van gevaarlijke vloeistoffen van groep 1, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Voor houders van thermohardende kunststoffen dient er op gelet dat het aanvulmateriaal geen elementen bevat elke kunnen aanleiding geven tot mechanische beschadiging van de wand, of dat het materiaal inert is t.o.v. de opgeslagen vloeistof en het materiaal van de wanden en vloeren.
7. CODES VAN GOEDE PRAKTIJK
```

### flemish-vlarem-ii-1995 p-da0278e595518f6e219a7467 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
De groeve wordt gebouwd overeenkomstig de bepalingen van deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
BIJLAGE 5.51.3 (vanaf 2017-02-23)
Deel 2
Criteria voor de indeling van genetisch gemodificeerde micro-organismen en organismen in risicoklasse 1
A. Micro-organismen
B. Dieren
C. Genetisch gemodificeerde micro-organismen
Een genetisch gemodificeerd micro-organismen wordt ondergebracht in risicoklasse 1 als aan al de volgende criteria voldaan is.
i) Het ouder- of gastheermicro-organisme mag niet pathogeen zijn voor de mens, voor dieren of planten.
ii) De vector en het insert moeten van die aard zijn dat ze het genetisch gemodificeerde micro-organisme niet belasten met een fenotype dat rechtstreeks of onrechtstreeks een ziekte kan verwekken bij de mens, bij dieren of planten of een negatief effect kan hebben op het leefmilieu.
Voor de interpretatie van deze drie vooropgestelde criteria worden de hiernavolgende richtsnoeren gebruikt.
1° De criteria i) tot en met ii) hebben betrekking op immunocompetente mensen en gezonde dieren of planten.
2° Met betrekking tot criterium i) worden de hieronder opgesomde richtsnoeren nageleefd.
a) Om te beslissen of het ouder- of gastheermicro-organisme schadelijke effecten kan hebben op het leefmilieu of een ziekte kan verwekken bij dier- of plantensoorten, moet het leefmilieu in acht genomen worden dat vermoedelijk wordt blootgesteld aan dit GGM.
b) Niet-virulente stammen van erkende pathogene soorten kunnen beschouwd worden als onwaarschijnlijk voor het veroorzaken van ziekten en dus voldoen aan criterium i). In dat geval moet aan minstens een van de volgende voorwaarden voldaan zijn:
1) de niet-virulente stam heeft een voorgeschiedenis van een vaststaand veilig gebruik in het laboratorium en/of in de industrie en geen negatieve impact heeft op de gezondheid van de mens, van dier- en plantensoorten;
2) de stam is op irreversibele wijze deficiënt in genetisch materiaal dat de virulentie bepaalt, of draagt stabiele mutaties die de virulentie voldoende verminderen.
Als het niet essentieel is alle virulentiedeterminanten te verwijderen van een pathogeen, moet speciale aandacht besteed worden aan genen die voor toxines coderen en aan virulentiedeterminanten die gecodeerd worden door plasmiden of fagen. In deze omstandigheden is een beoordeling geval per geval noodzakelijk.
c) De gastheer- of ouderstam/cellijn mag geen bekende contaminerende biologische agentia bevatten (symbionten, mycoplasmen, virussen, viroïden, enz.) die potentieel schadelijk zijn.
3° Met betrekking tot criterium ii), worden de hieronder opgesomde richtsnoeren nageleefd.
```

### flemish-vlarem-ii-1995 p-27f82285e1fd336095734bd5 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
a) De vector/het insert mag geen genen bevatten die coderen voor een actief eiwit of transcript (bijvoorbeeld virulentiedeterminanten, toxines, enz.) in een hoeveelheid of in een zodanige vorm dat dit het genetisch gemodificeerd micro-organisme belast met een fenotype dat rechtstreeks of onrechtstreeks een ziekte kan veroorzaken bij de mens, bij dier- of plantensoorten. In ieder geval, als de vector/het insert sequenties bevat die schadelijke eigenschappen tot expressie kunnen brengen in sommige micro-organismen, maar die het micro-organisme niet belasten met een fenotype dat rechtstreeks of onrechtstreeks een ziekte kan veroorzaken bij de mens, bij dier- of plantensoorten of negatieve effecten kan hebben op het leefmilieu, mag de vector/ het insert niet zelfoverdraagbaar zijn en moet deze/dit moeilijk te mobiliseren zijn.
b) Bij activiteiten op grote schaal moeten de volgende punten in acht genomen worden:
1) vectoren mogen niet zelfoverdraagbaar zijn, noch bestaan uit functionele overdraagbare sequenties. Zij moeten weinig mibiliseerbaar zijn;
2) om te beslissen of een vector/insert het genetisch gemodificeerd micro-organisme belast met een fenotype dat een ziekte kan veroorzaken bij de mens, bij dier- of plantensoorten, of negatieve effecten kan hebben op het leefmilieu, is het belangrijk om ervoor te zorgen dat de vector of het insert goed gekarakeriseerd is of dat de grootte ervan zo veel mogelijk beperkt blijft tot de genetische sequenties die noodzakelijk zijn voor het uitoefenen van de nagestreefde functie.
4° Met betrekking tot criterium iii) worden de hieronder opgesomde richtsnoeren nageleefd.
a) Om te beslissen of het genetisch gemodificeerd micro-organisme een ziekte kan veroorzaken bij dier- of plantensoorten, of negatieve effecten kan hebben op het leefmilieu, moet het leefmilieu in acht genomen worden dat vermoedelijk blootgesteld kan worden aan het GGM.
b) Bij activiteiten op grote schaal moeten, naast criterium iii), ook de volgende punten in acht genomen worden:
1) het genetisch gemodificeerd micro-organisme mag geen resistentiemerkers overdragen op micro-organismen of organismen, als dergelijke overdracht de ziektebehandeling zou benadelen;
2) het genetisch gemodificeerd mircro-organisme moet in de inrichting even veilig zijn als het gastheer- of oudermicro-organisme of organisme, of eigenschappen bezitten die zijn overleving en genenoverdracht beperken;
3) het genetisch gemodificeerd micro-organisme mag niet sporulerend zijn of zijn sporulatiemechanisme moet zodanig gewijzigd zijn dat zijn sporulatiecapaciteit maximaal beperkt is of zijn sporulatiefrequentie tot een minimum beperkt is.
c) Andere GGM’s die ondergebracht kunnen worden in risicoklasse 1, op voorwaarde dat zij geen negatieve effecten hebben op het leefmilieu en voldoen aan de vereisten van punt i), zijn de micro-organismen die opgebouwd zijn uitgaande van één enkel prokaryoot gastheerorganisme (met inbegrip van zijn eigen plasmiden, springende genen en virussen), of uitgaande van één enkel eukaryoot gastheerorganisme (met inbegrip van zijn chloroplasten, mitochondria, plasmiden, maar met uitsluiting van virussen), of volledig bestaan uit genensequenties afkomstig van verschillende soorten die deze sequenties uitwisselen via bekende fysiologische processen. Vooraleer te beslissen of deze GGM’s ondergebracht kunnen worden in risicoklasse 1, moet nagegaan worden of zij vrijgesteld kunnen worden van het huidige besluit op grond van de bepalingen van bijlage 1.5.1.1.B, punt 4), rekening houdend met het feit dat zelfkloning beantwoordt aan het verwijderen van een nucleïnzuur uit een cel of organisme, gevolgd door herinbrengen van hetzelfde nucleïnezuur of een gedeelte ervan - met of zonder enzymatische, scheikundige of mechanische stap - in dezelfde cel (of cellijn) of in cellen van fylogenetisch nauwverwante soorten die op natuurlijke wijze genetisch materiaal uitwisselen met de donorsoorten.
B Transgene dieren
Deze criteria worden bepaald door de technisch deskundige.
C Transgene planten
Deze criteria worden bepaald door de technisch deskundige.
(verv. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
BIJLAGE 5.51.3 (vanaf 2017-02-23)
Deel 4
Referentielijsten en biologische risicoklassen van bepaalde micro-organismen en organismen (inclusief taxonomische synoniemen) als zodanig of als donor of recipiënt van genen bestemd voor ingeperkt gebruik in het laboratorium
Inhoudsopgave
```

### flemish-vlarem-ii-1995 p-8687630e38d85738c443e568 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c4875976d2ba53a0357235c5 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-8841802ee237c48a06bbc856 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§4. In het laagste punt van de groeve worden de nodige voorzieningen aangebracht om eventuele lekvloeistof of water te kunnen vaststellen en verwijderen.
```

### flemish-vlarem-ii-1995 p-50f8fa1db5cb2a9814d9ebf9 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-ffcd7dc2ffd53049c7630b34 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-1ed75e5ee943caa77491675e (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§4. In het laagste punt van de groeve worden de nodige voorzieningen aangebracht om eventuele lekvloeistof of water te kunnen vaststellen en verwijderen.
```

