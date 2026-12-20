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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at 69fd6f874d8f222de36da8344f6ad5f7c656dfe2"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 69fd6f874d8f222de36da8344f6ad5f7c656dfe2"
 }
]
```

## lk-0ef33276-41d0-40ab-91b7-fd31debe5504

- inputSha256: `a19aec49ea2b8c36c92d66ecb504286e656fbce07e1b42b0ab4af0ed27f4ba31`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-851fce94a7bf3246faa99108 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0ef33276-41d0-40ab-91b7-fd31debe5504","kind":"amendment","title":"Environmental enforcement decree of 23 May 2025 (Omgevingshandhavingsbesluit, annex 3, art. 1, 1°, as amended by art. 41 of the decree of 1 October 2026, from 11 December 2026): 'titel IX' of the decree of 5 April 1995 on general provisions of environmental policy (DABM) is inserted next to title III, so that the new air-quality title of the DABM is added to the regulation that provision lists","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"ART 41. (vanaf 2026-12-11)"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"In artikel 1, 1° van Bijlage 3 bij het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt tussen de zinsnede “titel III” en de zinsnede “van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid” de zinsnede “titel IX” ingevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"The Flemish Government, amending annex 3 to its decree of 23 May 2025 on environmental enforcement.","evidenceIds":["e2"]},"action":{"text":"Inserts 'titel IX' between 'titel III' and 'van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid' in art. 1, 1° of annex 3.","evidenceIds":["e2"]},"timing":[{"text":"The insertion applies from 11 December 2026 (arts. 41 and 42).","evidenceIds":["e1","e3"]}],"limitations":["The Omgevingshandhavingsbesluit of 23 May 2025 is not archived in the repository: what annex 3 regulates (for example which regulations, supervisors or sanctions it covers) and the full wording of its art. 1, 1° were not read, so the practical effect on a construction or field-service company (for example which breaches of air-quality rules can be enforced or fined, and by whom) is not established. The report to the Government (explanatory text, passage p-c3af29cf6dc2c24a108e7783, not law) says annex 3 entered into force on 1 April 2026.","Title IX of the DABM (inserted, according to the legal-basis section, by a decree of 13 May 2026) was not archived or read.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","The Omgevingshandhavingsbesluit is now archived (flemish-environmental-enforcement-government-decree-2025-05-23; proposition lk-a2bb7b4e): annex 3, art. 1 lists the rules for which municipal restoration authorities (municipal and intermunicipal staff, the mayor) are competent for class 2 and 3 installations, non-classified installations and offences in the open field; the Codex version from 11 December 2026 reads '1° titel III titel IX van het decreet van 5 april 1995', so title IX is added to that list.","Update, 9 December 2026: the DABM, including title IX, is now archived (`flemish-dabm-decree-1995`); the limitation above saying title IX was not archived or read is out of date. See lk-e9081024-305b-422d-8f49-63dfcd29dfc4 and the report flemish-dabm-decree-1995.md."]}
```

## lk-c50f66c2-0170-47fc-af45-e9555aa98701

- inputSha256: `bb71927dd33d2580ff9e2f7b720f5e591f90cc54bde1c103f748fd0e8fb298fa`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-10/p-44cf01f334723cc0a1f3bdcd (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-31c50edccae2c55576312163 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-361bb8252512ec7a1e4332c5 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-4fe538d379aef43dee59aebb (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-78b2d92763b274a0ed8410f6 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-9a69e4f2e07d5c8600ad83b8 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-b0f2dcf605c4560975adf007 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-49a5b45774b735949ff6e5a8 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-5da3f713d884227c0742285c (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-d48999a4d8c028aed66f96f3 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-ff85aa410463a7a9e992127b (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-31dfe82627b7fefc30920e7e (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-2c3e65ae9ba57aff55efb9b4 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-5f69bcd8954496c12018462e (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-25e93d6b2942dda40cb7ad83 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-bbf277dc3dd5f04425977fbc (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-9f4657917077dc475d5f9452 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-68b767b36cde4fb694d033e9 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1f71388a7e8ccff909ad58b2 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-435db22208bd8b80c6a8ab43 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c3ae21bb0912d63254a90f05 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-195f773dabbd0354dd393246 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-0e83babd7ae53fbe751c715d (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-ac39bb89dbeab29c65256242 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c50f66c2-0170-47fc-af45-e9555aa98701","kind":"obligation","title":"VLAREM II arts. 5.17.4.5.1 to 5.17.4.5.4 as they read from 12 December 2026 (Codex consolidation published 10 December 2026; new wording by arts. 16-19 of the decree of 12 September 2025): above-ground fixed rubric 17 tanks holding organic liquids with a vapour pressure above 13.3 kPa at 35 °C are checked for emissions to the atmosphere with an IR camera to EN 17628:2022, yearly (at most 16 months apart) if they hold liquids classified CMR 1A or 1B and two-yearly (at most 32 months apart) otherwise; tanks under 100 m³ (CMR) or 500 m³ (other liquids) are exempt unless part of activities under VLAREM title III chapter 3.7 or 3.9; measurements and the inspection report are by a recognised air laboratory, with an EN 15446:2008 alternative in § 6","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-31c50edccae2c55576312163","versionStart":"2026-12-12","quote":"Deze subafdeling is van toepassing op de opslagplaatsen, vermeld in rubriek 17 van de indelingslijst, als het bovengrondse vaste houders betreffen die organische vloeibare producten bevatten met een dampdruk van meer dan 13,3 kPa bij een temperatuur van 35 ° C."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-31c50edccae2c55576312163","versionStart":"2026-12-12","quote":"Deze subafdeling is niet van toepassing op de activiteiten, vermeld in rubriek 59 van de indelingslijst, tenzij die activiteiten ook onder het toepassingsgebied vallen van hoofdstuk 3.9 van titel III van het VLAREM van 16 mei 2014."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-4fe538d379aef43dee59aebb","versionStart":"2026-12-12","quote":"§1. Houders die periodiek of continu vloeistoffen die zijn ingedeeld als CMR 1A of 1B, bevatten, worden jaarlijks, zonder dat een periode van zestien maanden tussen twee opeenvolgende controles wordt overschreden, met behulp van een IR-camera conform EN 17628:2022 op emissies naar de atmosfeer gecontroleerd."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-4fe538d379aef43dee59aebb","versionStart":"2026-12-12","quote":"Houders met een volume kleiner dan 100 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-78b2d92763b274a0ed8410f6","versionStart":"2026-12-12","quote":"§2. Voor houders die andere vloeistoffen bevatten dan vermeld in paragraaf 1, geldt een tweejaarlijkse controle, zonder dat een periode van tweeëndertig maanden tussen twee opeenvolgende controles wordt overschreden."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-78b2d92763b274a0ed8410f6","versionStart":"2026-12-12","quote":"Houders met een volume kleiner dan 500 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-9a69e4f2e07d5c8600ad83b8","versionStart":"2026-12-12","quote":"§3. De controle wordt uitgevoerd op het moment dat de houders producten bevatten met een damspanning van meer dan 13,3 kPa bij een temperatuur van 35° C."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-b0f2dcf605c4560975adf007","versionStart":"2026-12-12","quote":"§4. Horizontale en bolvormige houders die reeds periodiek gecontroleerd worden op lekken in uitvoering van het meet- en beheersprogramma zoals vermeld in afdeling 4.4.6, zijn vrijgesteld van de verplichtingen, vermeld in paragraaf 1 en 2."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-5da3f713d884227c0742285c","versionStart":"2026-12-12","quote":"§6. Voor houders die niet voorzien zijn van een vlottend dak en waarvan alle potentiële emissiebronnen bereikbaar zijn met een meettoestel, vermeld in methode EN 15446 :2008, kan deze methode gehanteerd worden in plaats van de methode, vermeld in paragraaf 1. In dat geval worden de metingen uitgevoerd door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b) van het VLAREL, of door de exploitant conform artikel 4.4.6.2.3, § 3. Exploitanten die opteren voor dit alternatief, maken hiervan melding bij de toezichthouder."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-d48999a4d8c028aed66f96f3","versionStart":"2026-12-12","quote":"De metingen, vermeld in artikel 5.17.4.5.2, worden uitgevoerd door een erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-ff85aa410463a7a9e992127b","versionStart":"2026-12-12","quote":"Van elke houder wordt door het erkende laboratorium een inspectierapport opgemaakt.\nDaarnaast wordt van elke controle een video-opname bewaard waaruit duidelijk blijkt dat alle onderdelen van de houder zijn gecontroleerd op lekken.\nDe rapporten en video-opnames worden door de exploitant voor een periode van vijf jaar ter beschikking gehouden van de toezichthouder."},{"id":"e24","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-5f69bcd8954496c12018462e","versionStart":"2026-12-12","quote":"De exploitant kan de metingen volgens EN 15446:2008 ook zelf uitvoeren als hij apparatuur en een code van goede praktijk hanteert die goedgekeurd zijn door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010, dat erkend is voor die meting."},{"id":"e25","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-9f4657917077dc475d5f9452","versionStart":"2026-12-12","quote":"- \"CMR 1A\": CMR-stof of CMR-mengsel van categorie 1A, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;\n- \"CMR 1B\": CMR-stof of CMR-mengsel van categorie 1B, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;"},{"id":"e26","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-49a5b45774b735949ff6e5a8","versionStart":"2026-12-12","quote":"§5. ..."},{"id":"e11","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-435db22208bd8b80c6a8ab43","versionStart":"2025-12-05","quote":"Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026."},{"id":"e12","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-0e83babd7ae53fbe751c715d","versionStart":"2026-12-12","quote":"3° paragraaf 5 wordt opgeheven."}],"actor":{"text":"The operator (exploitant) of storages of rubric 17 with above-ground fixed tanks holding organic liquid products with a vapour pressure above 13.3 kPa at 35 °C; the measurements of art. 5.17.4.5.2 and the inspection report of each tank are by a recognised laboratory in the discipline air (VLAREL art. 6, 5°, b)), and the operator keeps the reports and video recordings.","evidenceIds":["e13","e22","e23"]},"action":{"text":"Have each tank that periodically or continuously holds liquids classified CMR 1A or 1B checked yearly, no more than sixteen months between two checks, and each tank holding other liquids every two years, no more than thirty-two months between two checks, for emissions to the atmosphere with an IR camera according to EN 17628:2022 (the IR-camera method is named in § 1 and § 6 calls it the method of § 1); the check is made while the tanks hold products with a vapour pressure above 13.3 kPa at 35 °C; the recognised laboratory makes an inspection report for each tank, a video recording of each check shows that all parts of the tank were checked for leaks, and the operator keeps reports and recordings available to the supervisor for five years.","evidenceIds":["e15","e17","e19","e21","e22","e23"]},"conditions":[{"text":"The subsection applies to storages of rubric 17 of the classification list consisting of above-ground fixed tanks that hold organic liquid products with a vapour pressure above 13.3 kPa at 35 °C.","evidenceIds":["e13"]},{"text":"CMR 1A and CMR 1B are defined in VLAREM II art. 1.1.2 (version from 12 December 2026) as CMR substances or mixtures of category 1A or 1B as defined in the CLP Regulation, described as carrying hazard statements H340, H350 and H360.","evidenceIds":["e25"]}],"exceptions":[{"text":"Tanks under 100 m³ are exempt from the yearly CMR check unless they form part of activities within the scope of chapter 3.7 or 3.9 of VLAREM title III.","evidenceIds":["e16"]},{"text":"Tanks under 500 m³ are exempt from the two-yearly check of tanks holding other liquids unless they form part of activities within the scope of chapter 3.7 or 3.9 of VLAREM title III.","evidenceIds":["e18"]},{"text":"Horizontal and spherical tanks already checked periodically for leaks under the measurement and control programme of section 4.4.6 are exempt from §§ 1 and 2.","evidenceIds":["e20"]},{"text":"The subsection does not apply to activities of rubric 59 of the classification list, unless they also fall within chapter 3.9 of VLAREM title III.","evidenceIds":["e14"]},{"text":"For tanks without a floating roof whose potential emission sources are all reachable with a measuring device of EN 15446:2008, that method may be used instead of the IR-camera method of § 1; the measurements are then made by a laboratory recognised for them in the discipline air or by the operator under art. 4.4.6.2.3, § 3 (which, from 12 December 2026, lets the operator measure itself with equipment and a code of good practice approved by a recognised laboratory), and the operator notifies the supervisor.","evidenceIds":["e21","e24"]}],"timing":[{"text":"Articles 16 to 19 of the decree of 12 September 2025, which give arts. 5.17.4.5.1 to 5.17.4.5.4 this wording, take effect on 12 December 2026; article 17, 3°, repeals § 5 (the first-check deadline of 31 December 2016), which the consolidation shows as '§5. ...'.","evidenceIds":["e11","e12","e26"]}],"quantities":[{"text":"Yearly check, at most sixteen months apart, for tanks holding CMR 1A or 1B liquids; two-yearly check, at most thirty-two months apart, for tanks holding other liquids.","evidenceIds":["e15","e17"]},{"text":"Volume exemptions below 100 m³ (§ 1) and below 500 m³ (§ 2); vapour-pressure threshold 13.3 kPa at 35 °C.","evidenceIds":["e13","e16","e18"]},{"text":"Reports and video recordings are kept for five years.","evidenceIds":["e23"]}],"limitations":["Source: the Codex Vlaanderen consolidation of VLAREM II as published on 10 December 2026 (SHA-256 2a6640cd…), whose articles 5.17.4.5.1 to 5.17.4.5.4 are headed '(vanaf 2026-12-12)', and the amending decree of 12 September 2025 (SHA-256 8875086c…) for its entry-into-force article 100 and the repeal of § 5. The proposition describes the rule from 12 December 2026 only; the version until 11 December 2026 (exemptions below 100 m³ and 500 m³ without the proviso for chapters 3.7 and 3.9, and rubric 16.3 cooling installations also excluded) is not restated. The Codex consolidation is publisher metadata, not the official text; publication in the Belgisch Staatsblad of 25 November 2025 and any later amendment were not verified.","Open point, not settled by the text from 12 December 2026: art. 5.17.4.5.3 says the measurements 'vermeld in artikel 5.17.4.5.2' are carried out by a recognised laboratory, while § 6 of that same article 5.17.4.5.2, in the same consolidated version, still lets the operator itself carry out the EN 15446:2008 alternative under art. 4.4.6.2.3, § 3, and art. 5.17.4.5.4 has the recognised laboratory make the inspection report for each tank. The consolidation keeps both side by side, so this is not an artefact of quoting the amending decree alone. One reading treats § 6 as a specific exception to art. 5.17.4.5.3 for the EN 15446:2008 alternative only; another reads art. 5.17.4.5.3 as now requiring a recognised laboratory for every measurement of art. 5.17.4.5.2. Neither reading is stated in the text; it should be checked with the competent authority or an advisor, and Flie must not present either as settled.","The Council of State (advice 77.841/1, point 10, in the amending decree's file) asked why these articles should not apply immediately to new installations with a transition for existing ones; the adopted article 100 keeps 12 December 2026 for all of them. The advice and the explanatory report are not law.","Whether a construction company's yard tank falls in scope depends on the rubric 17 classification and on the product: petrol (gasoline) has a vapour pressure above 13.3 kPa and is commonly classified carcinogenic category 1B, diesel normally is neither; neither point is stated in these passages and must be checked on the product's safety data sheet and the permit. Typical contractor tanks are far below 100 m³ and would then fall under the exemption; this is a reading, not a finding.","The CMR 1A and 1B definitions both list H340, H350 and H360; the category itself (1A or 1B under the CLP Regulation) is what distinguishes them.","The repair duties of art. 5.17.4.5.5 are not restated here.","VLAREL annex 3, 2° (wording from 7 February 2026) lists air laboratory packages L.11.1 (leak detection programmes (LDAR) and emission determination) and L.11.3 (Optical Gas Imaging in leak detection) (lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8); which package a laboratory must hold for this inspection was not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company's activity is classified, which rubric or class applies, or that it complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-ed48f3df-2489-4fbc-9cb6-2043bab37615

- inputSha256: `0dc2913ddbbcb38efdd7a8c06f2e47511ab037af21f4a05afd9ba13ca14f1b52`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3345515c47d45ce2666b30a7 (context), flemish-vlarem-ii-1995/p-4a670db8708e3fb17d08efb8 (cited), flemish-vlarem-ii-1995/p-2a81824dcea2fa57d8d5fe02 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed48f3df-2489-4fbc-9cb6-2043bab37615","kind":"obligation","title":"VLAREM II art. 4.4.7.2.1: dusty substances are classed SC1 (dust-sensitive, cannot be wetted), SC2 (dust-sensitive, can be wetted) or SC3 (hardly dust-sensitive) in annex 4.4.7.1; from 1 January 2014 the operator itself determines and records the category, with its reasons, for a substance not listed or one whose properties on site differ, before the goods are received, and acts at once to minimise dust if a delivery turns out to belong to another category","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :\n1° SC1 : stuifgevoelig, niet bevochtigbaar;\n2° SC2 : stuifgevoelig, wel bevochtigbaar;\n3° SC3 : nauwelijks stuifgevoelig;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;"}],"actor":{"text":"Operator of a classified installation that stores, transports or handles dusty substances (section 4.4.7 on non-ducted dust emissions).","evidenceIds":["e1","e2"]},"action":{"text":"Determine the dust category (SC1, SC2 or SC3) of a substance by comparison with annex 4.4.7.1 or by a specific test, record the category and its reasons and keep them available for the supervising authority.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"The substance is not listed in annex 4.4.7.1, or it is listed but its physico-chemical properties on the site constantly place it in another category.","evidenceIds":["e3","e5"]},{"text":"For goods received on the site, the category and reasons are recorded before the goods arrive.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 1 January 2014.","evidenceIds":["e2"]},{"text":"When a delivery turns out to belong to another category than expected, measures to minimise dust are taken immediately.","evidenceIds":["e4"]}],"quantities":[{"text":"Three dust categories: SC1 dust-sensitive and not wettable, SC2 dust-sensitive and wettable, SC3 hardly dust-sensitive.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Annex 4.4.7.1 (the list of substances and their categories) and the measures per category in the rest of section 4.4.7 were not read; which construction materials (sand, gravel, rubble, cement) fall into which category is not established here.","Section 4.4.7 applies to classified installations; whether a contractor's yard or a temporary site installation is classified, and under which rubric, was not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42

- inputSha256: `0552d1bc0d8c837fc0ea14e45530184525eb7e4b55a9119d8cca8ca12e27cc7c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7092161ec63f90199ddea7d5 (cited), flemish-vlarem-ii-1995/p-e883cf182650ba895a87cf23 (cited), flemish-vlarem-ii-1995/p-d14bc45906dd7746318d0fe8 (cited), flemish-vlarem-ii-1995/p-d26ecd875ff5f64e32748647 (cited), flemish-vlarem-ii-1995/p-0fe4741f6beef2e9033e15ad (cited), flemish-vlarem-ii-1995/p-33ad535767c2693419686cef (cited), flemish-vlarem-ii-1995/p-b4b858bd3d792b75befebdbd (cited), flemish-vlarem-ii-1995/p-9e61a5bce0b1ccc30e76113a (context), flemish-vlarem-ii-1995/p-494c4c0c513b9ebdd58bcef6 (context), flemish-vlarem-ii-1995/p-406a8c8321bf296eb0375225 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (cited), flemish-vlarem-ii-1995/p-898beabcb97888fa6bf65810 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42","kind":"obligation","title":"Flemish VLAREM II arts. 5.6.1.3.2 and 5.6.1.3.6 (flammable liquids in above-ground tanks, rubric 6.4): fixed tanks are built according to annex 5.17.2; the bund and foundation of a fixed tank of 10,000 l or more are built to a code of good practice under the supervision and directions of an architect or a civil or industrial construction engineer, who for class 1 or 2 stores certifies that the code was accepted and followed; tanks stand on a support of sufficient size against uneven settlement, with a stability study by that expert from 50,000 l; the bund is liquid-tight, resistant and strong enough for the contents of the largest tank; earthen dams are of very clayey compacted soil with slopes of at most 4/4, a crest of at least 50 cm and grass; pipes may cross the bund only if it stays tight; bunds wider than 30 m have escape ladders within half the width plus 15 m","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e883cf182650ba895a87cf23","versionStart":"2015-06-01","quote":"§1. De inkuiping en de fundering voor vaste houders met een individueel waterinhoudsvermogen vanaf 10.000 l worden gebouwd volgens een code van goede praktijk onder het toezicht en volgens de richtlijnen van een architect, een burgerlijk ingenieur architect, een burgerlijk bouwkundig ingenieur of een industrieel ingenieur in de bouwkunde."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e883cf182650ba895a87cf23","versionStart":"2015-06-01","quote":"Voor in klasse 1 of 2 ingedeelde opslagplaatsen bevestigt voormelde deskundige in een attest dat hij de aangewende code van goede praktijk aanvaardt en dat deze werd nageleefd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d14bc45906dd7746318d0fe8","versionStart":"2015-06-01","quote":"§2. Vaste houders dienen op een steunblok of -vlak van voldoende afmetingen geplaatst te worden om te beletten dat de belasting ongelijke inzakkingen veroorzaakt, waaruit een gevaar voor kanteling of voor breuk zou kunnen ontstaan."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d14bc45906dd7746318d0fe8","versionStart":"2015-06-01","quote":"Voor de opstelling van houders met een individueel waterinhoudsvermogen vanaf 50.000 l wordt een stabiliteitsstudie gemaakt door de deskundige, vermeld in paragraaf 1."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d26ecd875ff5f64e32748647","versionStart":"2015-06-01","quote":"§3. De inkuiping is bestand tegen de inwerking van de opgeslagen vloeistoffen en is vloeistofdicht. De inkuiping heeft een voldoende sterkte om te weerstaan aan de vloeistofmassa die bij breuk uit de grootste in de inkuiping geplaatste houder kan ontsnappen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0fe4741f6beef2e9033e15ad","versionStart":"2015-06-01","quote":"§4. In geval de inkuiping wordt gemaakt van aarden afdammingen bestaan deze afdammingen uit zeer kleiachtige, vaste en stevig verdichte aarde, waarvan de hellingen maximaal 4/4 en de dikte op de bovenkant minstens 50 cm bedragen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0fe4741f6beef2e9033e15ad","versionStart":"2015-06-01","quote":"De dammen worden met gras bezaaid. Aan de basis mogen evenwel zorgvuldig berekende steunmuren van maximum 1 m hoogte, opgetrokken worden."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33ad535767c2693419686cef","versionStart":"2015-06-01","quote":"§5. Het doorvoeren van leidingen doorheen de inkuiping is alleen toegelaten als de dichtheid van de inkuiping verzekerd blijft."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4b858bd3d792b75befebdbd","versionStart":"2015-06-01","quote":"§6. Als de inkuiping breder is dan 30 meter worden de reddingsladders of -trappen zo geplaatst dat een persoon die vlucht geen grotere afstand moet afleggen dan de halve breedte van de inkuiping plus 15 meter om een reddingsladder of -trap te bereiken."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-406a8c8321bf296eb0375225","versionStart":"2015-06-01","quote":"De vaste houders worden gebouwd volgens bijlage 5.17.2."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7092161ec63f90199ddea7d5","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.6. (vanaf 2015-06-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e14","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"1° ongeacht de eisen in de constructiecode wordt de houder uitgerust met ten minste één mangat per compartiment en twee mangaten zodra de mantellengte van het compartiment meer dan 10 meter bedraagt;"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"6° de supplementaire eisen zijn van toepassing op houders gebouwd vanaf 1 januari 2025."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"}],"actor":{"text":"The operator of a classified above-ground storage of flammable liquids, and the supervising architect or engineer for the certificate and the stability study. The building rules are worded in the passive and name no builder; a contractor building the bund or foundation carries them out in practice.","evidenceIds":["e1","e2","e11"]},"action":{"text":"Builds fixed tanks to annex 5.17.2 and the bund and foundation to a code of good practice under expert supervision, with a liquid-tight bund, a sufficient support and, where required, a certificate and a stability study.","evidenceIds":["e1","e3","e5","e10"]},"conditions":[{"text":"Expert supervision applies to bunds and foundations of fixed tanks with an individual capacity of 10,000 l or more; the expert's certificate is required for class 1 or 2 stores.","evidenceIds":["e1","e2"]},{"text":"Earthen dam rules apply where the bund is made of earthen dams; escape-ladder rule where the bund is wider than 30 m.","evidenceIds":["e6","e9"]},{"text":"Pipes may cross the bund only if its tightness is preserved.","evidenceIds":["e8"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels labelled GHS02 are classified under rubric 17.3 instead (diesel, gas oil, light heating oil and similar liquids with a flash point of 55 °C or more under rubric 17.3.2.1.1).","evidenceIds":["e14","e15","e16"]},{"text":"Annex 5.17.2 (version from 1 January 2025): fixed tanks for flammable and dangerous liquids are built, and their construction checked or type-tested, under the applicable Belgian or European standards or another code of good practice accepted by an expert; tanks built from 1 January 2025 also have at least one manhole per compartment, and two once the compartment shell is longer than 10 m.","evidenceIds":["e18","e19","e20","e21"]}],"exceptions":[{"text":"Carefully calculated retaining walls of at most 1 m high are allowed at the base of earthen dams.","evidenceIds":["e7"]}],"quantities":[{"text":"Thresholds: 10,000 l (expert supervision), 50,000 l (stability study); earthen dams: slope at most 4/4, crest at least 50 cm, retaining walls at most 1 m; escape distance at most half the bund width plus 15 m for bunds wider than 30 m.","evidenceIds":["e1","e4","e6","e7","e9"]},{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1. For comparison, rubric 17.3.2.1.1: 100 kg up to 20 tonnes class 3 (5 to 20 tonnes when serving a dwelling), more than 20 up to 500 tonnes class 2, more than 500 tonnes class 1.","evidenceIds":["e12","e13","e16","e17"]}],"limitations":["Research package rq-ebb1530eb4bac7ff75dc223fea48f096 (flemish-vlarem-ii-1995). Assigned passages p-7092161ec63f90199ddea7d5, p-e883cf182650ba895a87cf23, p-d14bc45906dd7746318d0fe8, p-0fe4741f6beef2e9033e15ad, p-b4b858bd3d792b75befebdbd; p-406a8c8321bf296eb0375225 (art. 5.6.1.3.2) belongs to package rq-3bbb36bcb5d1053d4266ad364c46e1cb of the same batch; context passages p-d26ecd875ff5f64e32748647, p-33ad535767c2693419686cef.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.3.2 (version from 1 June 2015) and art. 5.6.1.3.6 (version from 1 June 2015) as the current versions, with no later or announced future version. Annex 5.17.2 is cited in its version from 1 January 2025, also current in Codex on 9 December 2026. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Subsection 5.6.1.3 is headed 'Opslag van brandbare vloeistoffen in bovengrondse houders' in the archived table of contents. Afdeling 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, context passage p-3635f90ffdd36990cb507b64). Classification (phase-2 follow-up): annex 1 (classification list, version from 3 November 2026, Codex article versions 1553163 for rubrics 4-7.14 and 1553166 for rubrics 16-18.7, archived as readable per-rubric copies) is now quoted for rubrics 6.4 and 17.3.2.1.1; Codex shows no later or announced version of these parts on 9 December 2026. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point as stated on its label or safety data sheet, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of 'brandbare vloeistoffen' sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. The art. 1.1.2 versions of 11 and 12 December 2026 leave these definitions unchanged (compared word for word with the saved copies on 10 December 2026); the version from 12 December 2026 is quoted. A GHS02-labelled diesel, gas oil or heating oil stored in the same depot falls under rubric 17.3.2.1.1, for which chapter 5.17 has its own rules (for example lk-a8c8df04 on bund capacity).","Annex 5.17.2 (version from 1 January 2025) was read for its general construction rule and the manhole requirements; its example drawings are images that Codex serves separately and that were not archived, and its sections on the construction check and the identification plate were not claimed. Separation distances for above-ground storage (annex 5.6.1) are proposed in a concurrent batch (lk-4cd47314-13d8-4643-877e-f1afcc2f9432). Art. 3.2.3.3 (lk-3743e9a6) applies art. 5.6.1.3.6 §§ 3-6 to existing storage only from 1 June 2018.","For Flie: a construction company may be the contractor that builds a bund or tank foundation. The work order could hold the supervising expert, the certificate and the stability study as documents the office expects before handover; Flie must not decide that the threshold is met or that the work complies.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-f07b7ae9-ea5e-4081-af38-57023baa9704

- inputSha256: `065fddcbc33e7697660cfe935984318f1320b0eac5479aade9c9cbb09d801ef1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-375f99e3241d22a107c49115 (context), flemish-vlarem-ii-1995/p-529b6aa4abc469f1e8bb6584 (cited), flemish-vlarem-ii-1995/p-dee5b1d0e8aca36fd2252012 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f07b7ae9-ea5e-4081-af38-57023baa9704","kind":"obligation","title":"VLAREM II art. 4.1.6.1 (version from 23 February 2017): without prejudice to the rules for storing hazardous substances, waste is stored temporarily in suitable packaging or waste containers (not required for inert waste and non-tar asphalt); unless VLAREM II or the permit says otherwise, it is removed regularly from the installation for processing under art. 4.1.6.2, in a way that no waste can spread outside the installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-529b6aa4abc469f1e8bb6584","versionStart":"2017-02-23","quote":"Onverminderd de bepalingen die gelden voor de opslag van gevaarlijke stoffen, gebeurt de tijdelijke opslag van afvalstoffen, in aangepaste verpakkingen en/of afvalcontainers."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-529b6aa4abc469f1e8bb6584","versionStart":"2017-02-23","quote":"Deze bepaling is niet van toepassing op inerte afvalstoffen en niet-teerhoudend asfalt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-529b6aa4abc469f1e8bb6584","versionStart":"2017-02-23","quote":"Behoudens afwijkende bepaling in dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten deze afvalstoffen regelmatig uit de inrichting worden afgevoerd voor verwerking overeenkomstig art. 4.1.6.2.."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-529b6aa4abc469f1e8bb6584","versionStart":"2017-02-23","quote":"Het afvoeren van de afvalstoffen moet zodanig geschieden dat zich geen afval buiten de inrichting kan verspreiden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"}],"actor":{"text":"The operator of a classified installation or activity that stores waste temporarily.","evidenceIds":["e1","e5"]},"action":{"text":"Stores waste temporarily in suitable packaging or waste containers and removes it regularly for processing, without letting waste spread outside the installation.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The rules for storing hazardous substances apply in addition.","evidenceIds":["e1"]}],"exceptions":[{"text":"Inert waste and non-tar-containing asphalt need not be stored in packaging or containers.","evidenceIds":["e2"]},{"text":"VLAREM II or the environmental permit may provide otherwise on regular removal.","evidenceIds":["e3"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-529b6aa4abc469f1e8bb6584; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.6.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.6.1 and art. 3.1.1 (both from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.6.1 or art. 3.1.1. The version from 23 February 2017 of art. 4.1.6.1 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 199 (p-77d7fe6d916d1a66173fe26c) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit'; its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","'Regularly' is not quantified. Phase 2 (9 December 2026): the sorting duties of VLAREMA art. 4.3.2 (lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0) and the rubric 2 title exceptions for temporary storage and sorting at the place of production or operating seat (lk-d6c12e1c-9674-46c8-829e-599379e9cec3) were read; the definitions of inert and hazardous waste in the Materials Decree and VLAREMA were not.","Scope: applies to classified installations (art. 3.1.1 § 1), such as a company's yard or depot if classified; a construction site is not as such a classified installation, so this article is not the source of on-site sorting duties.","For Flie: a yard could record waste containers and pick-ups as the office enters them; Flie must not judge whether removal is 'regular'.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f614f379-7ba4-4fec-a9f3-a280855a309d

- inputSha256: `b432820897180e889441c02bd8610355ef48bd55823dbbbd6ef89b1ca65ecdaa`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6518232bcec7a36ed158dfcb (context), flemish-vlarem-ii-1995/p-c0690100b031bffcc5725bad (cited), flemish-vlarem-ii-1995/p-613c0deed116cd01a5462207 (cited), flemish-vlarem-ii-1995/p-c073426029fb4a785714986b (cited), flemish-vlarem-ii-1995/p-0029e68bef9e4282fe1655f4 (cited), flemish-vlarem-ii-1995/p-57b59c5a77873b7803c82c72 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f614f379-7ba4-4fec-a9f3-a280855a309d","kind":"obligation","title":"VLAREM II art. 4.1.7.2 (general conditions for classified installations, hazardous liquids): unless the regulation or permit provides otherwise, above-ground tanks or drums containing annex 2B liquids or CLP-hazardous liquids stand in a resistant containment bund; for tanks over 220 litres a clearance of half the tank height to the bund walls and a 1 m passage are kept; the bund capacity is equal to or greater than the values listed in § 2 (half the total capacity; the largest tank plus 25% of the others; for drums and cans under 220 litres it may be limited to 10%), the text not saying whether these apply together or as alternatives; a tank under repair is surrounded by a liquid-tight wall","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c0690100b031bffcc5725bad","versionStart":"2017-02-23","quote":"Gevaarlijke vloeistoffen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-613c0deed116cd01a5462207","versionStart":"2017-02-23","quote":"§ 1. Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten bovengrondse tanks of vaten, die vloeistoffen van bijlage 2B en gevaarlijke vloeistoffen volgens de CLP-verordening bevatten, in een inkuiping worden geplaatst, die voldoet aan de hierna vermelde voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-613c0deed116cd01a5462207","versionStart":"2017-02-23","quote":"1° de vloeren en wanden moeten bestand zijn tegen de inwerking van de opgeslagen vloeistoffen en moeten kunnen weerstaan aan de vloeistofmassa die bij lekkage uit de grootste in de inkuiping geplaatste tank of vat kan ontsnappen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-613c0deed116cd01a5462207","versionStart":"2017-02-23","quote":"Voor tanks en vaten met een waterinhoud van meer dan 220 liter moet bovendien:\n1° tussen deze en de binnenste onderkant van de wanden een minimumafstand, gelijk aan de helft van de hoogte van de tanks of vaten, worden gelaten;\n2° een doorgang van tenminste 1 meter breedte tussen de tanks, de vatenopslag en de wanden volledig worden vrijgelaten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073426029fb4a785714986b","versionStart":"2017-02-23","quote":"§ 2. De in § 1 bedoelde inkuiping moet een inhoudsvermogen hebben dat gelijk is aan of groter dan:\n1° de helft van het totaal inhoudsvermogen van de erin geplaatste tanks of vaten;\n2° het inhoudsvermogen van de grootste tank of vat, vermeerderd met 25 % van het totale inhoudsvermogen der andere in de inkuiping aangebrachte tanks of vaten;\n3° voor de opslag van vaten en bussen met een waterinhoud van minder dan 220 liter mag het inhoudsvermogen van de inkuiping worden beperkt tot 10 % van het totale inhoudsvermogen van de erin opgeslagen vaten of bussen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0029e68bef9e4282fe1655f4","versionStart":"2017-02-23","quote":"§ 3. In geval van herstelling van een der tanks die deel uitmaakt van een groep tanks of vaten opgesteld in éénzelfde inkuiping, moet deze tank gedurende de hele herstellingsperiode door een vloeistofdichte wand worden omringd, waarvan de hoogte gelijk is aan deze van de opstaande rand of muren die de hele groep omringt."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-613c0deed116cd01a5462207","versionStart":"2017-02-23","quote":"2° buizen of leidingen mogen slechts doorheen de wanden worden geleid mits toepassing van afdoende dichtingen.\n3° de wanden moeten tenminste alle 50 meter van reddingsladders of trappen worden voorzien."}],"actor":{"text":"The operator of a classified installation storing hazardous liquids above ground (part 4 sets general conditions for classified installations).","evidenceIds":["e1","e2"]},"action":{"text":"Place above-ground tanks or drums with annex 2B liquids or CLP-hazardous liquids in a containment bund that meets the stated conditions.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Bund floors and walls resist the stored liquids and the mass of liquid that can escape from the largest tank or drum.","evidenceIds":["e3"]},{"text":"Pipes pass through the bund walls only with adequate seals; the walls have escape ladders or stairs at least every 50 metres.","evidenceIds":["e7"]},{"text":"For tanks and drums over 220 litres: clearance of half the tank height to the inner foot of the walls and a free passage of at least 1 m.","evidenceIds":["e4"]},{"text":"During repair of one tank in a shared bund, that tank is surrounded by a liquid-tight wall as high as the bund edge.","evidenceIds":["e6"]}],"exceptions":[{"text":"Other provisions in the applicable regulation or in the environmental permit.","evidenceIds":["e2"]}],"quantities":[{"text":"Bund capacity: the stated minimum capacities (half the total; the largest tank plus 25% of the others; 10% for drums and cans under 220 litres).","evidenceIds":["e5"]}],"limitations":["Whether 'equal to or greater than' applies to the highest or any of the three listed capacities is ambiguous in the extracted text; read the original. Sectoral chapters (for example 5.6 for fuels and 5.17 for hazardous products) may set other rules that take precedence; diesel tanks on a contractor's yard fall under whatever rubric classifies them, not checked here. The source shows this version from 23 February 2017. Rubric 6.4 of the classification list in the same copy classes storage of flammable liquids from 200 litres (class 3), which is how a contractor's depot can become a classified installation; the rubrics for other hazardous liquids were not read.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-f6491bee-c879-4e17-a4c8-298de71c1978

- inputSha256: `8938fd882beaec1ff4c700d8929479e22c610f22af1e60d1ce588d8181a40c82`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cf269740a315d1ba46418cc0 (context), flemish-vlarem-ii-1995/p-b8f16aefaeada2b9395b98f4 (cited), flemish-vlarem-ii-1995/p-a430c144d87dbdee2cd50dd1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f6491bee-c879-4e17-a4c8-298de71c1978","kind":"obligation","title":"VLAREM II art. 6.5.5.4 (private heating-oil storage, version from 1 January 2025): the operator keeps the installation in good working order and maintenance, prevents environmental pollution and keeps the marking plate legible; on pollution or a found or suspected leak all measures to limit damage are taken without delay, and if further soil and groundwater pollution cannot be stopped at once the installation is taken out of use, the tank cleaned and emptied and the supervisor (and in water-catchment or protection zones the drinking-water company) warned immediately; after a professional repair the tank is reused only after a recognised technician's certificate, and directly buried tanks first pass a tightness test","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"ART. 6.5.5.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"De exploitant dient er zorg voor te dragen dat de opslaginstallatie steeds in goede staat van werking en onderhoud verkeert en in het bijzonder dat elke verontreiniging van het milieu wordt voorkomen. Hij draagt er zorg voor dat de merkplaat steeds leesbaar blijft."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"Indien zich een verontreiniging voordoet of lekkage vastgesteld of vermoed wordt, dienen onverwijld alle maatregelen genomen om de schade en verstoring van het milieu te beperken. Indien verdere verontreiniging van bodem en grondwater niet onmiddellijk tegengehouden kan worden, wordt de opslaginstallatie buiten gebruik gesteld en wordt de houder gereinigd en geledigd. In dit laatste geval wordt de toezichthouder, en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook de betrokken drinkwatermaatschappij, onmiddellijk verwittigd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest is afgeleverd door een erkende technicus. Rechtstreeks in de grond ingegraven houders dienen een geslaagde dichtheidsbeproeving als vermeld in artikel 6.5.5.1, §2, 8° te hebben ondergaan."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"Uit het attest moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit hoofdstuk."}],"actor":{"text":"Operator of a private heating-oil storage installation.","evidenceIds":["e2"]},"action":{"text":"Keeps the installation in good working order, prevents pollution, keeps the marking plate legible and, on pollution or a found or suspected leak, immediately takes all measures to limit damage.","evidenceIds":["e2","e3"]},"conditions":[{"text":"If further soil and groundwater pollution cannot be stopped immediately, the installation is taken out of use, the tank is cleaned and emptied, and the supervisor is warned immediately, as well as the drinking-water company for tanks in a water-catchment area or protection zone type I, II or III.","evidenceIds":["e3"]},{"text":"After professional repair the tank is reused only after a recognised technician's certificate showing unambiguously that tank and installation comply; directly buried tanks must first pass the tightness test of art. 6.5.5.1, § 2, 8°.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Measures without delay (onverwijld); warning immediately (onmiddellijk); article version from 1 January 2025.","evidenceIds":["e3","e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.5.5.4 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","A heating contractor discovering a leak on a client's tank is not named as the duty-holder; the operator (normally the occupant or owner) is. Soil Decree notification duties may apply separately and were not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-f765182f-6f7b-4930-b588-161199192f4a

- inputSha256: `c0b8884c3caa118b423ed00d0eeb8554ff3a4b8c6e81b89fef7d4653a1781305`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-331b2274535fbb4520fc2a3f (context), flemish-vlarem-ii-1995/p-42346bc451cc6d84066dafe1 (cited), flemish-vlarem-ii-1995/p-8b8d94daf02c3fa770fadd97 (cited), flemish-vlarem-ii-1995/p-fe7223c8d77071559d2b125a (cited), flemish-vlarem-ii-1995/p-604229024e4224915f19692b (cited), flemish-vlarem-ii-1995/p-a732b6a0e8dee6ec7d6c2189 (cited), flemish-vlarem-ii-1995/p-8a9c05863872fd03c8cd9894 (context), flemish-vlarem-ii-1995/p-98f4cfe41fe103718b5d4037 (context), flemish-vlarem-ii-1995/p-e34df77c3fc8ae915b09fe24 (cited), flemish-vlarem-ii-1995/p-ddf0de2f9790279597933031 (context), flemish-vlarem-ii-1995/p-fee501086fc19440841a13c0 (cited), flemish-vlarem-ii-1995/p-b0f51fcce82edca127be4d14 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f765182f-6f7b-4930-b588-161199192f4a","kind":"obligation","title":"Electrical installations at gas installations and stores (VLAREM II art. 5.16.1.5 §§ 1-3 and 5.17.3.1.5 § 2): electrical installations, appliances and lighting meet the Code of Well-being at Work and the AREI, in particular the articles on spaces where an explosive atmosphere can form; the installation meets the royal decree of 26 March 2003 on workers exposed to explosive atmospheres; with GHS02 gases, tanks, metal supports, flanged pipe sections and all metal parts are kept at the same electrical potential by effective conductors or an equivalent system accepted by an environmental expert; the operator keeps each electrical inspection certificate and any zoning plan until the certificate of the second following inspection is available","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42346bc451cc6d84066dafe1","versionStart":"2015-06-01","quote":"ART. 5.16.1.5. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8b8d94daf02c3fa770fadd97","versionStart":"2015-06-01","quote":"§ 1. De elektrische installaties, toestellen en verlichtingstoestellen moeten beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe7223c8d77071559d2b125a","versionStart":"2015-06-01","quote":"§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-604229024e4224915f19692b","versionStart":"2015-06-01","quote":"§ 3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening moeten de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal bevinden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-604229024e4224915f19692b","versionStart":"2015-06-01","quote":"Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a732b6a0e8dee6ec7d6c2189","versionStart":"2015-06-01","quote":"§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e34df77c3fc8ae915b09fe24","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.5. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fee501086fc19440841a13c0","versionStart":"2015-06-01","quote":"§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen."}],"actor":{"text":"The operator of a gas-handling installation (chapter 5.16) or a store of dangerous gases (section 5.17.3).","evidenceIds":["e1","e7"]},"action":{"text":"Makes electrical installations, appliances and lighting meet the Code of Well-being at Work and the AREI (in particular the rules on explosive atmospheres), and the installation meet the royal decree of 26 March 2003 on explosive atmospheres.","evidenceIds":["e2","e3","e8"]},"conditions":[{"text":"With gases marked GHS02: tanks, metal supports, flanged pipe sections and all metal parts are permanently at the same electrical potential, connected by effective conductors.","evidenceIds":["e4"]},{"text":"The operator keeps every inspection certificate of the electrical installation and, where applicable, the zoning plan available to the environmental expert and the inspector.","evidenceIds":["e6"]}],"exceptions":[{"text":"Other systems giving equivalent protection may be allowed by an environmental expert in the discipline of containers for gases or dangerous substances.","evidenceIds":["e5"]}],"timing":[{"text":"Certificates and the zoning plan are kept at least until the certificate of the second following similar inspection is available.","evidenceIds":["e6"]},{"text":"Article versions recorded as in force from 1 June 2015.","evidenceIds":["e1","e7"]}],"limitations":["Research packages rq-524b49bd205ec486db0d371458ea444f, rq-11ba9efd1e2caf6fe4afb1700dad08a3, rq-79be8929fe8c0dcc36e3318e1e4949e9 (flemish-vlarem-ii-1995). Assigned passages p-42346bc451cc6d84066dafe1, p-604229024e4224915f19692b, p-8b8d94daf02c3fa770fadd97, p-e34df77c3fc8ae915b09fe24, p-fe7223c8d77071559d2b125a, p-fee501086fc19440841a13c0; context passages p-a732b6a0e8dee6ec7d6c2189.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.16.1.5 and 5.17.3.1.5 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Art. 5.17.3.1.5 §§ 1, 3 and 4 (same wording as art. 5.16.1.5) were read but only § 2 is an assigned passage of this batch; § 4 is cited from art. 5.16.1.5 (context passage p-a732b6a0e8dee6ec7d6c2189). The AREI and the royal decree of 26 March 2003 themselves were not read here.","For Flie: the electrical inspection certificate and zoning plan could be stored as dated documents of the depot with a reminder before the next inspection; Flie must not judge AREI conformity.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3

- inputSha256: `5e351f26e1379841a98e0d3ae73c277393b79a96c4eef87bc85626084633e04e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (cited), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3","kind":"exception","title":"Noise rules and construction works (VLAREM II art. 4.5.1.1, wording from 26 November 2022): unless other provisions apply to certain categories of installations, the noise provisions of sections 4.5.2 to 4.5.5 apply except during the actual building, demolition or road works; the general duty of § 1 to limit noise at the source and its transmission remains","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b061f507b0a41faca9eaf0c","versionStart":"2022-11-26","quote":"De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken."}],"actor":{"text":"Operators of classified installations subject to chapter 4.5 (noise).","evidenceIds":["e1","e2"]},"action":{"text":"Take the necessary measures to limit noise production at the source and noise transmission to the surroundings, in compliance with chapter 4.5.","evidenceIds":["e2"]},"conditions":[{"text":"Sections 4.5.2, 4.5.3, 4.5.4 and 4.5.5 apply unless this decree contains other provisions for certain categories of installations.","evidenceIds":["e1"]}],"exceptions":[{"text":"Sections 4.5.2 to 4.5.5 do not apply during the actual building, demolition or road works ('eigenlijke bouw-, sloop- of wegenwerken').","evidenceIds":["e1"]}],"limitations":["The exception covers only sections 4.5.2-4.5.5 of chapter 4.5; noise from construction sites may be governed by other rules (mobile machinery, municipal police regulations, permit conditions, chapter 6.7 on music) that were not read here.","'Actual' building, demolition or road works is not defined in the passage; whether site installations such as a crusher, a concrete plant or a site transformer fall under it was not verified (art. 6.13.1.4 refers site transformers to section 4.5.5).","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-fd397969-82c9-488f-bb4d-cd337b32dc7b

- inputSha256: `b991f1135fc8644251592e6d8f6d67560394df4d1f676b7ac6461425d29cccdc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9e6f5f0d0737485fcb5bdd6c (context), flemish-vlarem-ii-1995/p-ab5c9999bcfb83604d2c17bd (cited), flemish-vlarem-ii-1995/p-475c7bf15ca2c448428309a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fd397969-82c9-488f-bb4d-cd337b32dc7b","kind":"exception","title":"VLAREM II annex 1, classification list, rubric 4.3 (mechanical, pneumatic or electrostatic application of coatings; version from 3 November 2026): application of coatings with a roller, spray can, brush, applying coatings to a building or other fixed construction, and applying road markings are excepted from the rubric","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"Art. Rubriek 4 tot 7.14. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"4. | Bedekkingsmiddelen (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"4.3. | inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken))"}],"actor":{"text":"A painting, coating or road-marking contractor that applies paints, varnishes or similar coatings.","evidenceIds":["e2","e3"]},"action":{"text":"Does not classify under rubric 4.3 the application of coatings with a roller, spray can, brush or similar brush, coating of a building or other fixed construction, or the application of road markings.","evidenceIds":["e3"]},"conditions":[{"text":"Rubric 4.3 otherwise covers installations for mechanical, pneumatic or electrostatic application of coatings (paints, varnishes, inks, enamels, metal powders and similar, strippers and stains, surface treatment), with thresholds by installed driving power and area.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Excepted: roller, spray can, brush; coatings applied to a building or other fixed construction; road markings; printing activities of rubric 11.","evidenceIds":["e3"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 4 tot 7.14. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","The class thresholds of rubric 4.3 (by kW of installed driving power and industrial or other area, and VOS content) continue in the next passage and were not claimed; a contractor's own spray booth at its workshop can still be classified. Solvent-emission rules for coatings (VOS) elsewhere in VLAREM II were not read.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-1e784e4c92e42ce37f2befa9 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504)

```text
ART 40. (vanaf 2026-12-11)
In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8e4e9c2364a21f1ef45e9a50 (cited by lk-0ef33276-41d0-40ab-91b7-fd31debe5504)

```text
ART 41. (vanaf 2026-12-11)
In artikel 1, 1° van Bijlage 3 bij het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt tussen de zinsnede “titel III” en de zinsnede “van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid” de zinsnede “titel IX” ingevoegd.
BIJLAGE 1 (vanaf 2026-12-11)
Vervanging van bijlage 2.5.3.1 bij het besluit van de Vlaamse Regering tot wijziging van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.1. Luchtkwaliteitsnormen
Afdeling 1. Grenswaarden voor de bescherming van de gezondheid van de mens
Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt
middelingstijd | grenswaarde
PM2,5
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden
kalenderjaar | 10 µg/m³
PM10
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden
kalenderjaar | 20 μg/m3
stikstofdioxide (NO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 200 μg/m3 overschreden
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 µg/m3 overschreden
kalenderjaar | 20 μg/m3
zwaveldioxide (SO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 350 μg/m3 overschreden
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-851fce94a7bf3246faa99108 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504)

```text
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 μg/m3 overschreden
kalenderjaar | 20 μg/m3
benzeen
kalenderjaar | 3,4 μg/m3
koolmonoxide (CO)
hoogste 8uurgemiddelde van een dag (1) | 10 mg/m3
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 4 mg/m3 overschreden
lood (Pb)
kalenderjaar | 0,5 μg/m3
arseen (As)
kalenderjaar | 6,0 ng/m³
cadmium (Cd)
kalenderjaar | 5,0 ng/m³
nikkel (Ni)
kalenderjaar | 20 ng/m³
benzo(a)pyreen
kalenderjaar | 1,0 ng/m³
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag.
Tabel 2. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt
middelingstijd | grenswaarde
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-0ef33276-41d0-40ab-91b7-fd31debe5504)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-44cf01f334723cc0a1f3bdcd (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§4. De beste beschikbare technieken worden toegepast om de emissies van waterstofsulfide en koolstofdisulfide maximaal te beperken en zo mogelijk te voorkomen.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-31c50edccae2c55576312163 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 5.17.4.5.1. (vanaf 2026-12-12)
Deze subafdeling is van toepassing op de opslagplaatsen, vermeld in rubriek 17 van de indelingslijst, als het bovengrondse vaste houders betreffen die organische vloeibare producten bevatten met een dampdruk van meer dan 13,3 kPa bij een temperatuur van 35 ° C.
Deze subafdeling is niet van toepassing op de activiteiten, vermeld in rubriek 59 van de indelingslijst, tenzij die activiteiten ook onder het toepassingsgebied vallen van hoofdstuk 3.9 van titel III van het VLAREM van 16 mei 2014.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-361bb8252512ec7a1e4332c5 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 5.17.4.5.2. (vanaf 2026-12-12)
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-4fe538d379aef43dee59aebb (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§1. Houders die periodiek of continu vloeistoffen die zijn ingedeeld als CMR 1A of 1B, bevatten, worden jaarlijks, zonder dat een periode van zestien maanden tussen twee opeenvolgende controles wordt overschreden, met behulp van een IR-camera conform EN 17628:2022 op emissies naar de atmosfeer gecontroleerd.
Houders met een volume kleiner dan 100 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-78b2d92763b274a0ed8410f6 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§2. Voor houders die andere vloeistoffen bevatten dan vermeld in paragraaf 1, geldt een tweejaarlijkse controle, zonder dat een periode van tweeëndertig maanden tussen twee opeenvolgende controles wordt overschreden.
Houders met een volume kleiner dan 500 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-9a69e4f2e07d5c8600ad83b8 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§3. De controle wordt uitgevoerd op het moment dat de houders producten bevatten met een damspanning van meer dan 13,3 kPa bij een temperatuur van 35° C.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-b0f2dcf605c4560975adf007 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§4. Horizontale en bolvormige houders die reeds periodiek gecontroleerd worden op lekken in uitvoering van het meet- en beheersprogramma zoals vermeld in afdeling 4.4.6, zijn vrijgesteld van de verplichtingen, vermeld in paragraaf 1 en 2.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-49a5b45774b735949ff6e5a8 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§5. ...
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-5da3f713d884227c0742285c (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§6. Voor houders die niet voorzien zijn van een vlottend dak en waarvan alle potentiële emissiebronnen bereikbaar zijn met een meettoestel, vermeld in methode EN 15446 :2008, kan deze methode gehanteerd worden in plaats van de methode, vermeld in paragraaf 1. In dat geval worden de metingen uitgevoerd door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b) van het VLAREL, of door de exploitant conform artikel 4.4.6.2.3, § 3. Exploitanten die opteren voor dit alternatief, maken hiervan melding bij de toezichthouder.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-d48999a4d8c028aed66f96f3 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 5.17.4.5.3. (vanaf 2026-12-12)
De metingen, vermeld in artikel 5.17.4.5.2, worden uitgevoerd door een erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-ff85aa410463a7a9e992127b (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 5.17.4.5.4. (vanaf 2026-12-12)
Van elke houder wordt door het erkende laboratorium een inspectierapport opgemaakt.
Daarnaast wordt van elke controle een video-opname bewaard waaruit duidelijk blijkt dat alle onderdelen van de houder zijn gecontroleerd op lekken.
De rapporten en video-opnames worden door de exploitant voor een periode van vijf jaar ter beschikking gehouden van de toezichthouder.
BIJLAGE 4.4.6. (vanaf 2026-12-12)
Productiestroom
HOOFDSTUK I
TOETSING DREMPEL MEET - EN BEHEERSPROGRAMMA
Voor de toetsing aan de drempelwaarde, vermeld in artikel 4.4.6.1.1 van afdeling 4.4.6 moet de jaarlijkse fugitieve VOS-emissie van de ingedeelde inrichting of activiteit als volgt ingeschat worden :
1° Bepaal per productstroom het aantal apparaten van elk type zoals weergegeven in tabel 1. Indien het aantal flenzen niet exact geteld wordt voor toetsing, mag dat aantal gelijkgesteld worden met viermaal het aantal overige apparaten. De overige apparaten moeten altijd exact geteld worden. (Apparaten als vermeld in artikel 4.4.6.1.3 hoeven niet meegerekend te worden.).
2° Bepaal voor elke productstroom het type : gasvormige productstromen (G) of vloeibare productstromen (LL):
a) gasvormige productstromen (G) die bestaan uit meer dan 10 vol% organische stoffen met een dampspanning groter dan 0,3 kPa bij 20 °C;
b) vloeibare productstromen die bestaan uit organische stoffen waarvan de som van de concentraties van de individuele componenten, met een dampdruk groter dan 0,3 kPa bij 20 °C groter of gelijk is aan 20 gew% (LL).
3° Bepaal voor elke productstroom van het type G of LL de gemiddelde fractie organische stoffen met een dampdruk groter dan 0,3 kPa bij 20 °C.
4° Bepaal per apparaat het jaarlijkse aantal werkingsuren.
Tabel 1
Productiestroom
Type apparaat (3) | | Emissiefactor (1) (2) EF VOS (kg/uur,apparaat) | FA (% VOS) | N | Werkingsduur (h/j) | E VOS (kg)
Klep | G | 0,55597/0,0268
LL | 0,00403/0,0109
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-31dfe82627b7fefc30920e7e (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
Pomp | LL | 0,0199/0,114
Compressor | G | 0,228/0,636
Veiligheidsklep | G LL | 0,104/0,16
Flens/ Schroefdraad-verbinding | G en LL | 0,00183/0,00025
Open eind | G en LL | 0,0017/0,0023
Monsternamepunt | G en LL | 0,0150/0,0150
(1) SOCMI-emissiefactoren volgens EPA4-53/R95-017; vaste emissiefactoren volgens VDI 2440 zijn eveneens toegestaan.
(2) De tweede waarde geldt voor inrichtingen als vermeld in de rubrieken 1 en 20.1.2. van de indelingslijst.
(3) Voor technische dichte apparaten geldt een emissiefactor van 0..
5° Bepaal de ingeschatte jaarlijkse fugitieve emissie van elke productstroom met behulp van onderstaande formule :
EVOS = FA x EFVOS x N x h/j
waarin :
EVOS = de jaarlijkse fugitieve VOS-emissie van alle apparaten in de productstroom voor een bepaald type apparaat (kg)
EFVOS = de emissiefactor : die moet in tabel 1 opgezocht worden en is afhankelijk van het type apparaat en de productstroom (kg/uur, apparaat)
FA = de gemiddelde fractie aan organische stoffen met een dampspanning groter dan 0,3 kPa bij 20 °C in de productstroom (gew%)
N = het aantal apparaten van een bepaald type in de productstroom.
6° De totale ingeschatte jaarlijkse fugitieve emissie van de ingedeelde inrichting of activiteit wordt verkregen door de totale emissies van de individuele productstromen samen te tellen.
HOOFDSTUK II
MEETMETHODE VOOR FUGITIEVE EMISSIES
Volgende meetmethoden kunnen gebruikt worden voor het meten van fugitieve emissies:
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-2c3e65ae9ba57aff55efb9b4 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§2. Elke meting wordt uitgevoerd volgens een van de meetmethoden, vermeld in hoofdstuk II van bijlage 4.4.6, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-5f69bcd8954496c12018462e (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§3. De metingen volgens EN 15446:2008 en de metingen met de IR-camera volgens EN 17628:2022 worden uitgevoerd door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010, dat erkend is voor die metingen.
De exploitant kan de metingen volgens EN 15446:2008 ook zelf uitvoeren als hij apparatuur en een code van goede praktijk hanteert die goedgekeurd zijn door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010, dat erkend is voor die meting. De goedkeuring wordt verleend volgens een code van goede praktijk en is maximaal drie jaar geldig.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-25e93d6b2942dda40cb7ad83 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§4. Het meetprogramma bestaat uit de volgende twee metingen:
1° een vijfjaarlijkse meting van alle bereikbare apparaten volgens EN 15446:2008;
2° een vijfjaarlijkse meting met een IR-camera van alle apparaten volgens EN 17628:2022.
De metingen, vermeld in het eerste lid, worden alternerend uitgevoerd zonder dat de periode tussen de aanvang van twee opeenvolgende metingen meer dan dertig maanden bedraagt.
De meting, vermeld in het eerste lid, 2°, kan volledig of gedeeltelijk vervangen worden door een meting conform EN 15446:2008 als alle apparaten met een van beide meetmethoden gemeten worden.
Bij een onafhankelijk opslagdepot kan de meting, vermeld in het eerste lid, 1°, volledig of gedeeltelijk vervangen worden door een meting met een IR-camera volgens EN 17628:2022.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-bbf277dc3dd5f04425977fbc (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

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

### flemish-vlarem-ii-1995-codex-2026-12-10 p-9f4657917077dc475d5f9452 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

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

### flemish-vlarem-ii-1995-codex-2026-12-10 p-68b767b36cde4fb694d033e9 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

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

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-1f71388a7e8ccff909ad58b2 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 100. (vanaf 2025-12-05)
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-435db22208bd8b80c6a8ab43 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-c3ae21bb0912d63254a90f05 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 101. (vanaf 2025-12-05)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-195f773dabbd0354dd393246 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 16. (vanaf 2026-12-12)
In artikel 5.17.4.5.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt het tweede lid vervangen door wat volgt:
“Deze subafdeling is niet van toepassing op de activiteiten, vermeld in rubriek 59 van de indelingslijst, tenzij die activiteiten ook onder het toepassingsgebied vallen van hoofdstuk 3.9 van titel III van het VLAREM van 16 mei 2014.”.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-0e83babd7ae53fbe751c715d (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 17. (vanaf 2026-12-12)
In artikel 5.17.4.5.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 maart 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die periodiek of continu vloeistoffen die zijn ingedeeld als CMR 1A of 1B, bevatten, worden jaarlijks, zonder dat een periode van zestien maanden tussen twee opeenvolgende controles wordt overschreden, met behulp van een IR-camera conform EN 17628:2022 op emissies naar de atmosfeer gecontroleerd.
Houders met een volume kleiner dan 100 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid.”;
2° in paragraaf 2 wordt het tweede lid vervangen door wat volgt:
“Houders met een volume kleiner dan 500 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid.”;
3° paragraaf 5 wordt opgeheven.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-ac39bb89dbeab29c65256242 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 18. (vanaf 2026-12-12)
```

### flemish-vlarem-ii-1995 p-3345515c47d45ce2666b30a7 (context by lk-ed48f3df-2489-4fbc-9cb6-2043bab37615)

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

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (cited by lk-ed48f3df-2489-4fbc-9cb6-2043bab37615)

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

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (context by lk-ed48f3df-2489-4fbc-9cb6-2043bab37615)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-7092161ec63f90199ddea7d5 (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

```text
ART. 5.6.1.3.6. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-e883cf182650ba895a87cf23 (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

```text
§1. De inkuiping en de fundering voor vaste houders met een individueel waterinhoudsvermogen vanaf 10.000 l worden gebouwd volgens een code van goede praktijk onder het toezicht en volgens de richtlijnen van een architect, een burgerlijk ingenieur architect, een burgerlijk bouwkundig ingenieur of een industrieel ingenieur in de bouwkunde.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Voor in klasse 1 of 2 ingedeelde opslagplaatsen bevestigt voormelde deskundige in een attest dat hij de aangewende code van goede praktijk aanvaardt en dat deze werd nageleefd.
```

### flemish-vlarem-ii-1995 p-d14bc45906dd7746318d0fe8 (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

```text
§2. Vaste houders dienen op een steunblok of -vlak van voldoende afmetingen geplaatst te worden om te beletten dat de belasting ongelijke inzakkingen veroorzaakt, waaruit een gevaar voor kanteling of voor breuk zou kunnen ontstaan. Voor de opstelling van houders met een individueel waterinhoudsvermogen vanaf 50.000 l wordt een stabiliteitsstudie gemaakt door de deskundige, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-d26ecd875ff5f64e32748647 (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

```text
§3. De inkuiping is bestand tegen de inwerking van de opgeslagen vloeistoffen en is vloeistofdicht. De inkuiping heeft een voldoende sterkte om te weerstaan aan de vloeistofmassa die bij breuk uit de grootste in de inkuiping geplaatste houder kan ontsnappen.
De vloer is zodanig aangelegd dat de verspreiding van de lekvloeistoffen minimaal blijft en dat de lekvloeistoffen gemakkelijk kunnen worden verwijderd.
```

### flemish-vlarem-ii-1995 p-0fe4741f6beef2e9033e15ad (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

```text
§4. In geval de inkuiping wordt gemaakt van aarden afdammingen bestaan deze afdammingen uit zeer kleiachtige, vaste en stevig verdichte aarde, waarvan de hellingen maximaal 4/4 en de dikte op de bovenkant minstens 50 cm bedragen. De vloer mag uit dezelfde materialen worden vervaardigd. De dammen worden met gras bezaaid. Aan de basis mogen evenwel zorgvuldig berekende steunmuren van maximum 1 m hoogte, opgetrokken worden.
```

### flemish-vlarem-ii-1995 p-33ad535767c2693419686cef (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

```text
§5. Het doorvoeren van leidingen doorheen de inkuiping is alleen toegelaten als de dichtheid van de inkuiping verzekerd blijft.
```

### flemish-vlarem-ii-1995 p-b4b858bd3d792b75befebdbd (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

```text
§6. Als de inkuiping breder is dan 30 meter worden de reddingsladders of -trappen zo geplaatst dat een persoon die vlucht geen grotere afstand moet afleggen dan de halve breedte van de inkuiping plus 15 meter om een reddingsladder of -trap te bereiken.
```

### flemish-vlarem-ii-1995 p-9e61a5bce0b1ccc30e76113a (context by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

```text
ART. 5.6.1.3.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-494c4c0c513b9ebdd58bcef6 (context by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

```text
§2. Paragraaf 1 is niet van toepassing op de ontluchtingsleidingen behorende bij opslagplaatsen van brandbare vloeistoffen die geen deel uitmaken van een brandstofverdeelinstallatie voor motorvoertuigen. Voor deze opslagplaatsen wordt er voor gezorgd dat door de plaatsing en de hoogte waarop de ontluchtingsleidingen uitmonden de buurt niet overdreven gehinderd wordt, meer in het bijzonder ten gevolge van het vullen van de houders.
```

### flemish-vlarem-ii-1995 p-406a8c8321bf296eb0375225 (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

```text
ART. 5.6.1.3.2. (vanaf 2015-06-01)
De vaste houders worden gebouwd volgens bijlage 5.17.2.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (cited by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-1995 p-898beabcb97888fa6bf65810 (context by lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42)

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

### flemish-vlarem-ii-1995 p-375f99e3241d22a107c49115 (context by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
ART. 4.1.5.5. (vanaf 2017-02-23)
De exploitant bezorgt op verzoek van de instanties die belast zijn met het uitvoeren van een evaluatie, vermeld in artikel 1.4.4.1, alle gegevens die met toepassing van artikel 1.4.5.1.1, § 1, tweede lid, worden gevraagd.
```

### flemish-vlarem-ii-1995 p-529b6aa4abc469f1e8bb6584 (cited by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
ART. 4.1.6.1. (vanaf 2017-02-23)
Onverminderd de bepalingen die gelden voor de opslag van gevaarlijke stoffen, gebeurt de tijdelijke opslag van afvalstoffen, in aangepaste verpakkingen en/of afvalcontainers. Deze bepaling is niet van toepassing op inerte afvalstoffen en niet-teerhoudend asfalt. Behoudens afwijkende bepaling in dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten deze afvalstoffen regelmatig uit de inrichting worden afgevoerd voor verwerking overeenkomstig art. 4.1.6.2.. Het afvoeren van de afvalstoffen moet zodanig geschieden dat zich geen afval buiten de inrichting kan verspreiden.
```

### flemish-vlarem-ii-1995 p-dee5b1d0e8aca36fd2252012 (context by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
ART. 4.1.6.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-6518232bcec7a36ed158dfcb (context by lk-f614f379-7ba4-4fec-a9f3-a280855a309d)

```text
° een voorstel tot financiële zekerheid overeenkomstig de bepalingen van deze afdeling.
Uiterlijk 16 juli 2002 wordt dit aanpassingsplan in 4 exemplaren ingediend bij de Bestendige Deputatie van de provincie tot wiens ambtsgebied de percelen van de stortplaats behoren.
De vergunningverlenende overheid maakt één exemplaar van het aanpassingsplan over aan de Openbare Vlaamse Afvalstoffenmaatschappij en de afdeling Milieu, bevoegd voor de omgevingsvergunning met de vraag om advies en aan de afdeling, bevoegd voor milieuhandhaving met de vraag om een verslag. De adviezen en het verslag worden binnen de 2 maanden uitgebracht.
Op basis van het aanpassingsplan beslist de vergunningverlenende overheid of de exloitatie al dan niet mag worden voortgezet. Op basis van het goedgekeurde aanpassingsplan voor de stortplaats geeft de vergunningverlenende overheid toestemming voor de noodzakelijke werkzaamheden en bepaalt zij een overgangsperiode voor de uitvoering van het plan. Deze overgangsperiode kan uiterlijk tot 16 juli 2009 lopen. Het door de vergunningverlenende overheid goedgekeurde aanpassingsplan geldt als aanpassing van de lopende vergunning met behoud van de looptijd van de vergunning.
De stortplaatsen waarvoor geen vergunning tot voortzetting van de exploitatie wordt verleend moeten zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten overeenkomstig de bepalingen van de eerdere vergunning inzake sluiting en nazorgprocedure.
Indien de exploitant niet tijdig een aanpassingsplan indient, moet de stortplaats zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten. De stortplaats moet in dat geval worden afgewerkt overeenkomstig de in de vergunning opgelegde voorwaarden.
3. Overgangsbepalingen met betrekking tot subafdeling 5.2.4.1 in het kader van de implementatie van de Europese beschikking 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen.
a) Overeenkomstig artikel 7 van de Europese beschikking 2003/33/EG heeft de subafdeling 5.2.4.1 en de bijlage 5.2.4.1 uitwerking met ingang van 16 juli 2004, met uitzondering van de criteria van punt B die van kracht worden op 16 juli 2005.
b) Voor de op 16 juli 2005 bestaande en vergunde stortplaatsen waarvoor een toelating tot verdere uitbating is verleend met toepassing van de overgangsbepalingen van punt 2 van onderhavig artikel, gelden de volgende overgangsbepalingen :
1) de stortplaatsen die onder de vroegere subrubriek 2.3.6, a) als categorie 3-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning als dusdanig vergund onder de nieuwe subrubriek 2.3.6, a) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 3 zijn hierop van toepassing;
2) de bestaande en vergunde stortplaatsen voor asbestcementafval die als categorie 3-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning vergund, opgesplitst in enerzijds onder de nieuwe subrubriek 2.3.6.c).3) als monostortplaats voor asbesthoudend bouwmateriaal waarin asbest in gebonden vorm aanwezig is en anderzijds onder de nieuwe subrubriek 2.3.6.a).1) als stortplaats voor inerte afvalstoffen;
3) de stortplaatsen die onder de vroegere subrubriek 2.3.6, b) als categorie 2-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning als dusdanig vergund onder de nieuwe subrubriek 2.3.6, b) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 2 zijn hierop van toepassing;
4) de stortplaatsen die onder de vroegere subrubriek 2.3.6, c) als categorie 1-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning vergund als opgesplitst in enerzijds een categorie 1-stortplaats en anderzijds een categorie 2-stortplaats onder de nieuwe subrubriek 2.3.6, b) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 1 respectievelijk stortplaatsen categorie 2 zijn hierop van toepassing;
5) voor alle bestaande vergunde stortplaatsen geldt dat enkel die afvalstoffen of groepen van afvalstoffen mogen worden aanvaard waarvoor in de milieuvergunning expliciet vergunning is verleend;
6) de exploitant van een stortplaats als bedoeld in punt 3) of 4) is er toe gehouden uiterlijk voor 1 december 2006 bij wijze van mededeling kleine verandering aan de vergunning verlenende overheid kenbaar te maken onder welke subcategorieën van categorie 2 en/of van categorie 1 de bestaande stortplaats valt.
```

### flemish-vlarem-ii-1995 p-c0690100b031bffcc5725bad (cited by lk-f614f379-7ba4-4fec-a9f3-a280855a309d)

```text
ART. 4.1.7.2. (vanaf 2017-02-23)
Gevaarlijke vloeistoffen
```

### flemish-vlarem-ii-1995 p-613c0deed116cd01a5462207 (cited by lk-f614f379-7ba4-4fec-a9f3-a280855a309d)

```text
§ 1. Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten bovengrondse tanks of vaten, die vloeistoffen van bijlage 2B en gevaarlijke vloeistoffen volgens de CLP-verordening bevatten, in een inkuiping worden geplaatst, die voldoet aan de hierna vermelde voorwaarden:
1° de vloeren en wanden moeten bestand zijn tegen de inwerking van de opgeslagen vloeistoffen en moeten kunnen weerstaan aan de vloeistofmassa die bij lekkage uit de grootste in de inkuiping geplaatste tank of vat kan ontsnappen.
2° buizen of leidingen mogen slechts doorheen de wanden worden geleid mits toepassing van afdoende dichtingen.
3° de wanden moeten tenminste alle 50 meter van reddingsladders of trappen worden voorzien.
Voor tanks en vaten met een waterinhoud van meer dan 220 liter moet bovendien:
1° tussen deze en de binnenste onderkant van de wanden een minimumafstand, gelijk aan de helft van de hoogte van de tanks of vaten, worden gelaten;
2° een doorgang van tenminste 1 meter breedte tussen de tanks, de vatenopslag en de wanden volledig worden vrijgelaten.
```

### flemish-vlarem-ii-1995 p-c073426029fb4a785714986b (cited by lk-f614f379-7ba4-4fec-a9f3-a280855a309d)

```text
§ 2. De in § 1 bedoelde inkuiping moet een inhoudsvermogen hebben dat gelijk is aan of groter dan:
1° de helft van het totaal inhoudsvermogen van de erin geplaatste tanks of vaten;
2° het inhoudsvermogen van de grootste tank of vat, vermeerderd met 25 % van het totale inhoudsvermogen der andere in de inkuiping aangebrachte tanks of vaten;
3° voor de opslag van vaten en bussen met een waterinhoud van minder dan 220 liter mag het inhoudsvermogen van de inkuiping worden beperkt tot 10 % van het totale inhoudsvermogen van de erin opgeslagen vaten of bussen.
```

### flemish-vlarem-ii-1995 p-0029e68bef9e4282fe1655f4 (cited by lk-f614f379-7ba4-4fec-a9f3-a280855a309d)

```text
§ 3. In geval van herstelling van een der tanks die deel uitmaakt van een groep tanks of vaten opgesteld in éénzelfde inkuiping, moet deze tank gedurende de hele herstellingsperiode door een vloeistofdichte wand worden omringd, waarvan de hoogte gelijk is aan deze van de opstaande rand of muren die de hele groep omringt.
```

### flemish-vlarem-ii-1995 p-57b59c5a77873b7803c82c72 (context by lk-f614f379-7ba4-4fec-a9f3-a280855a309d)

```text
§ 4. In éénzelfde inkuiping mogen enkel vloeistoffen worden opgeslagen die bij vermenging hetzij geen, hetzij uitsluitend een chemische reactie kunnen doen ontstaan waarbij de vorming van andersoortige gevaarlijke stoffen dan deze die binnen de bak zijn opgeslagen, is uitgesloten.
```

### flemish-vlarem-ii-1995 p-cf269740a315d1ba46418cc0 (context by lk-f6491bee-c879-4e17-a4c8-298de71c1978)

```text
ART. 6.5.5.3. (vanaf 2025-01-01)
...
```

### flemish-vlarem-ii-1995 p-b8f16aefaeada2b9395b98f4 (cited by lk-f6491bee-c879-4e17-a4c8-298de71c1978)

```text
ART. 6.5.5.4. (vanaf 2025-01-01)
De exploitant dient er zorg voor te dragen dat de opslaginstallatie steeds in goede staat van werking en onderhoud verkeert en in het bijzonder dat elke verontreiniging van het milieu wordt voorkomen. Hij draagt er zorg voor dat de merkplaat steeds leesbaar blijft.
Indien zich een verontreiniging voordoet of lekkage vastgesteld of vermoed wordt, dienen onverwijld alle maatregelen genomen om de schade en verstoring van het milieu te beperken. Indien verdere verontreiniging van bodem en grondwater niet onmiddellijk tegengehouden kan worden, wordt de opslaginstallatie buiten gebruik gesteld en wordt de houder gereinigd en geledigd. In dit laatste geval wordt de toezichthouder, en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook de betrokken drinkwatermaatschappij, onmiddellijk verwittigd.
Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest is afgeleverd door een erkende technicus. Rechtstreeks in de grond ingegraven houders dienen een geslaagde dichtheidsbeproeving als vermeld in artikel 6.5.5.1, §2, 8° te hebben ondergaan.
Uit het attest moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-a430c144d87dbdee2cd50dd1 (context by lk-f6491bee-c879-4e17-a4c8-298de71c1978)

```text
ART. 6.5.5.5. (vanaf 2025-01-01)
Met behoud van de toepassing van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen worden de houders van een opslaginstallatie die de eigenaar definitief buiten gebruik stelt, binnen 36 maanden na de buitengebruikstelling, geledigd en gereinigd.
Als de bovengrondse houder ook wordt verwijderd, stelt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vanaf 1 oktober 2019 een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling is uitgevoerd volgens de regels van het vak. Dat attest vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
Rechtstreeks in de grond ingegraven houders worden verwijderd. Als het onmogelijk is om de houder te verwijderen, wordt in overleg met een erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de houder gevuld met zand, schuim of een ander inert materiaal. Alle nodige maatregelen worden genomen om milieuverontreiniging te voorkomen.
Naar aanleiding van de buitengebruikstelling van de rechtstreeks in de grond ingegraven houder stelt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vanaf 1 maart 2009 een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling is uitgevoerd volgens de regels van het vak. Als de houder wordt opgevuld, motiveert de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op het attest waarom de houder niet kan worden verwijderd. Het attest vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-331b2274535fbb4520fc2a3f (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 3. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening van een veiligheidsklep naar de openlucht geëvacueerd worden zijn onderstaande regels op de uitmonding van toepassing :
1° indien er zich binnen een straal van 5 m van de uitmonding een ventilatie- en/of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding moet ten minste 1 m zijn verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding moet zich bevinden op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

### flemish-vlarem-ii-1995 p-42346bc451cc6d84066dafe1 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
ART. 5.16.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-8b8d94daf02c3fa770fadd97 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 1. De elektrische installaties, toestellen en verlichtingstoestellen moeten beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
```

### flemish-vlarem-ii-1995 p-fe7223c8d77071559d2b125a (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-vlarem-ii-1995 p-604229024e4224915f19692b (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening moeten de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal bevinden. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-a732b6a0e8dee6ec7d6c2189 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-8a9c05863872fd03c8cd9894 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
ART. 5.16.1.6. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-98f4cfe41fe103718b5d4037 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§3. Als gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) van een veiligheidsklep naar de openlucht geëvacueerd worden, zijn onderstaande regels op de uitmonding van toepassing:
1° als er zich binnen een straal van 5 m van de uitmonding een ventilatie- of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding is ten minste 1 m verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding bevindt zich op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

### flemish-vlarem-ii-1995 p-e34df77c3fc8ae915b09fe24 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
ART. 5.17.3.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-ddf0de2f9790279597933031 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§1. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties, in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-fee501086fc19440841a13c0 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-vlarem-ii-1995 p-b0f51fcce82edca127be4d14 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) bevinden de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-0b061f507b0a41faca9eaf0c (cited by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
§ 1. De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken. Naargelang van de omstandigheden en op basis van de technologisch verantwoorde mogelijkheden volgens de beste beschikbare tech-nieken wordt hierbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie en/of -absorptie en/of -afscherming.
```

### flemish-vlarem-ii-1995 p-6d9444f521eefa692a5278f7 (cited by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.
```

### flemish-vlarem-ii-1995 p-45297ed4abecc1046b30513c (context by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
ART 4.5.7.0.1. (vanaf 2022-11-26)
Deze afdeling is van toepassing op de laad- en losverrichtingen met vrachtwagens bij inrichtingen die cumulatief aan de volgende voorwaarden voldoen :
1° de inrichting valt onder categorie 47.11 van het referentiekader voor de productie en de verspreiding van statistieken met betrekking tot economische activiteiten in Europa (NACE 2008). Deze categorie wordt omschreven als detailhandel in niet-gespecialiseerde winkels waarbij voedings- en genotsmiddelen overheersen;
2° de inrichting omvat een activiteit als vermeld in rubriek 16.3.2 van de indelingslijst;
3° de inrichting is uitgerust met een bedrijfseigen laad- en losplaats. Een bedrijfseigen laad- en losplaats is een specifieke plaats binnen de perceelsgrenzen van de inrichting die ingericht is voor het laden en lossen van goederen.
```

### flemish-vlarem-ii-1995 p-22a96af34aa7779253a26a02 (context by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
ART. 4.5.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-9e6f5f0d0737485fcb5bdd6c (context by lk-fd397969-82c9-488f-bb4d-cd337b32dc7b)

```text
2° | van meer dan 2 m3/h tot en met 100 m3/h | 2 | M,T
3° | van meer dan 100 m3/h | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | 3
2. | […]
3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
1° | tot en met 5 m3/h:
a) | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | 3
b) | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | 2 | M,T
2° | van meer dan 5 m3/h tot en met 50 m3/h | 2 | M,T | | | A
3° | van meer dan 50 m3/h | 1 | M | A | M2 | B
4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
1° | […]
2° | van meer dan 20 tot 500 inwonerequivalenten | 2 | M,T
3° | met een capaciteit van 500 tot 100.000 inwonerequivalenten | 1 | M | A | M2 | O
4° | met een capaciteit van 100.000 inwonerequivalenten of meer | 1 | M | A | M1 | A
5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | 3
6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | 1 | M,X | A | M1 | A,S
3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:
```

### flemish-vlarem-ii-1995 p-ab5c9999bcfb83604d2c17bd (cited by lk-fd397969-82c9-488f-bb4d-cd337b32dc7b)

```text
1° | tot en met 2 m3/h | 3
2° | van meer dan 2 m3/h tot 100 m3/h | 2 | M
3° | van meer dan 100 m3/h | 1 | M
3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m³ per dag
| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | 3
| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | 2 | M, T
| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | 1 | M, T
Art. Rubriek 4 tot 7.14. (vanaf 2026-11-03)
4. | Bedekkingsmiddelen (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
| Opmerking: onder afbijtmiddelen vallen hier niet de beitsmiddelen, die vallen onder rubriek 29.5.7, die gebruikt worden voor het verwijderen van anorganische verontreinigingen van een metallisch substraat.
4.1. | inrichtingen voor de productie van lak, verf, drukinkten of pigmenten, alsook voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
1° | 5 kW tot en met 10 kW | 3
2° | meer dan 10 kW tot en met 200 kW | 2 | T | | | B
3° | meer dan 200 kW | 1 | M,T | A | M2 | B
4.2. | inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling | 2 | | | | B
4.3. | inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken)) Opmerking
a) | inrichtingen, voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsook inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied ander dan het industriegebied, vermeld in i) | 3 | | | | A
```

### flemish-vlarem-ii-1995 p-475c7bf15ca2c448428309a1 (context by lk-fd397969-82c9-488f-bb4d-cd337b32dc7b)

```text
2° | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
3° | meer dan 200 kW | 2 | T,G | B | | A
b) | inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG, bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen (voetnoot zie achteraan bijlage 1), met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 3 | | | | A
2° | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
3° | | meer dan 200 kW | 2 | T,G | B | | A
c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 3 | | | | A
2° | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T | | | A
3° | | meer dan 200 kW | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
a) meer dan 150 kg organisch oplosmiddel per uur | 1 | G,M,T,X | A | M1 | B,S
b) meer dan 200 ton per jaar | 1 | G,M,T,X | A | M1 | B,S
```

