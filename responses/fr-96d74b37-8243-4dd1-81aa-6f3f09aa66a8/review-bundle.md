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
  "seconds": 14.4,
  "detail": "run by the remote factory executor at e521f059922a6b845ccb90e8ddfcf14d31ac8333"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at e521f059922a6b845ccb90e8ddfcf14d31ac8333"
 }
]
```

## lk-336df6da-d3b8-490f-9396-6f829a7cb066

- inputSha256: `e96045590ac622df75f7f9048c5c9c2802ca99075378bb9f36991830ba7b5d7e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2c9047916b07c128dbfefba0 (context), flemish-vlarem-ii-1995/p-0ab6e9ae32706fd01536c7e4 (cited), flemish-vlarem-ii-1995/p-d6bd304a5dc71b13e1501ae1 (cited), flemish-vlarem-ii-1995/p-eb3537e571214dd8a41c2adb (context), flemish-vlarem-ii-1995/p-d5d3a29ff1094f57c352f361 (context), flemish-vlarem-ii-1995/p-23a7cb43c440f50a1fb0f521 (cited), flemish-vlarem-ii-1995/p-e470ba957c0325a64d136143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-e96adc33059c2333115452c6 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-652395a368d8d4b270640c81 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-985cfa78e3af15632b0a623a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-beedfee72dbd1deae376dcfc (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9ce7dac0055dd3b12c54a413 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-336df6da-d3b8-490f-9396-6f829a7cb066","kind":"threshold","title":"VLAREM II art. 4.1.8.1, § 1, second subparagraph, 2° (version from 3 November 2026): section 4.1.8 on the annual environmental report, whose report is filed every year under art. 4.1.8.2, § 1, also applies to a classified installation or activity whose total emission of at least one relevant pollutant in the year exceeds the thresholds in the overview table of the 'air emissions' and 'water emissions' forms of the integrated annual environmental report; for waste-water discharges, whether or not treated in an external plant, only from a permitted or actual flow of more than 1 m³ per hour, 10 m³ per day and/or 250 m³ per month, an actual flow below that minimum with a permitted flow above it to be proven by flow measurements; where the total emission is known only within an uncertainty margin, the maximum within the margin is compared with the thresholds","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ab6e9ae32706fd01536c7e4","versionStart":"2026-11-03","quote":"ART. 4.1.8.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","versionStart":"2026-11-03","passageId":"p-d6bd304a5dc71b13e1501ae1","quote":"De bepalingen van deze afdelingen zijn van toepassing op :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6bd304a5dc71b13e1501ae1","versionStart":"2026-11-03","quote":"2° een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten voor ten minste één relevante verontreinigende stof in het beschouwde jaar groter is dan de drempelwaarden, vermeld in de overzichtstabel van verontreinigende stoffen in de deelformulieren «Luchtemissies » en « Wateremissies » van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag. Voor de lozing van afvalwater, ongeacht of dat wordt afgevoerd voor zuivering in externe afvalwaterzuiveringsinstallaties, geldt de verplichting pas vanaf een vergund of werkelijk geloosd debiet van meer dan 1 m3 per uur, 10 m3 per dag en/of 250 m3 per maand. Ingeval het werkelijk geloosde debiet maar niet het vergunde debiet onder dit minimumdrempel ligt, moet het werkelijk geloosde debiet gestaafd worden aan de hand van debietmetingen. Als de totale emissie alleen met een bepaalde onzekerheidsmarge bekend is, moet het maximum binnen de onzekerheidsmarge vergeleken worden met die drempelwaarden om uit te maken of de bepalingen van deze afdeling van toepassing zijn op de inrichting;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","versionStart":"2026-11-03","passageId":"p-23a7cb43c440f50a1fb0f521","quote":"§1. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, vult jaarlijks in het jaar dat volgt op het kalenderjaar waarop het jaarverslag betrekking heeft, het milieujaarverslag in via de digitale rapporteringstoepassing."},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-652395a368d8d4b270640c81","versionStart":"2026-11-03","quote":"vervangen door de woorden “een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten”;"},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-beedfee72dbd1deae376dcfc","versionStart":"2026-11-03","quote":"Artikel 4.1.8.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 2 april 2004, wordt vervangen door wat volgt:"}],"actor":{"text":"The operator of a classified installation or activity whose total emissions exceed a threshold of the integrated annual environmental report.","evidenceIds":["e3","e4"]},"action":{"text":"Falls under section 4.1.8 and so files the annual environmental report every year, in the year after the reporting year, through the digital reporting application.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The total emission from the installations or activities of at least one relevant pollutant in the year concerned exceeds the thresholds in the overview table of pollutants of the 'air emissions' and 'water emissions' forms of the integrated annual environmental report (annex I to the decree of 2 April 2004).","evidenceIds":["e3"]},{"text":"Where the total emission is known only within an uncertainty margin, the maximum within the margin is compared with the thresholds.","evidenceIds":["e3"]}],"exceptions":[{"text":"For the discharge of waste water, whether or not it is sent to an external treatment plant, the duty applies only from a permitted or actual flow of more than 1 m³ per hour, 10 m³ per day and/or 250 m³ per month; where the actual flow but not the permitted flow is below that minimum, the actual flow must be proven by flow measurements.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Waste-water minimum: more than 1 m³ per hour, 10 m³ per day and/or 250 m³ per month (permitted or actual flow).","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 4.1.8.1 and 4.1.8.2 are shown in the version 'vanaf 2026-11-03'. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both articles as (03/11/2026 - ...) in its table of contents, with no later or future version. The amending decree of 1 October 2026 and the scope of § 1, 1° and 4° and the yearly filing are stated in lk-481aff2f-35b0-4baa-b000-c1a54146f908. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","The emission thresholds themselves are in the overview table of annex I to the Flemish government decree of 2 April 2004 introducing the integrated annual environmental report, which is not archived and was not read; they stay unknown here.","Read as context and not claimed: art. 4.1.8.1, § 3 (the supervising authority may ask the operator to show whether or not the installation falls under the section). The three-year continuation after a threshold is exceeded (§ 2) is stated in lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8 and the forms for waste water sent to an external treatment plant (§ 5, 3°) in lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b.","Whether a construction company's site discharges (for example dewatering water) are 'waste water' for this threshold was not established; dewatering water is defined separately from industrial waste water.","LR5 improvement 2026-12-24: split from the compound record lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined four rules with different triggers (art. 4.1.8.1 § 1, second subparagraph, 2°; § 2; § 5, 3°; and art. 4.1.8.2 § 2, already stated in lk-481aff2f-35b0-4baa-b000-c1a54146f908); this record states the emission-threshold scope of § 1, second subparagraph, 2°, with the waste-water minimum flow and the uncertainty-margin rule. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92","evidenceIds":["e3"],"note":"Atomic successor: the emission-threshold scope of art. 4.1.8.1, § 1, second subparagraph, 2°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e5","e6"],"note":"Arts. 13 and 14 of the decree of 1 October 2026 gave arts. 4.1.8.1, § 1, 2° and 4.1.8.2, § 1 of VLAREM II their present wording from 3 November 2026. The emission-threshold rule is older: art. 13 only reworded which installations it covers (before: every classified installation, whether or not part of an environmental technical unit). The earlier filing rule of art. 4.1.8.2 is not quoted here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Codex version; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-3de436d9-ae59-44c1-addb-1d98f3d1807e

- inputSha256: `2a0e58577cf727103780e89d86a987a7c1cfa4dae0295d6699867a45df4597c9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-d4941f6aa4c446ddd06c07f0 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-4c596267cc4290e44a28ea3f (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-78be6ac89135b335565689c5 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-93d2ceca003cca510455e79b (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-fcbe6f59923423abe1330ee8 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-dbd2328fd6fc529c4b04fea7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3de436d9-ae59-44c1-addb-1d98f3d1807e","kind":"obligation","title":"VLAREM II art. 6.5.1.1, second paragraph (private heating-oil storage installations under 5,000 kg for dwellings, version from 1 January 2025): the storage installation and its parts are built, transported, placed and connected under annex 5.17.2 and the applicable codes of good practice; under art. 6.5.7.1 the chapter's provisions on construction and installation methods do not apply to existing tanks, first filled before 1 August 1995, but a replacement tank meets the chapter except for the prohibition and distance rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"ART. 6.5.1.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."},{"id":"e11","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-4c596267cc4290e44a28ea3f","versionStart":"2025-01-01","quote":"2° in het tweede lid wordt tussen het woord “volgens” en de woorden “de toepasselijke codes” de zinsnede “bijlage 5.17.2 en” ingevoegd."},{"id":"e12","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-fcbe6f59923423abe1330ee8","versionStart":"2025-01-01","quote":"wordt het tweede lid opgeheven."}],"actor":{"text":"Owner or user of a private storage installation with a fuel-oil tank of less than 5,000 kg heating a building used mainly as a dwelling, and the installer placing it.","evidenceIds":["e2","e3"]},"action":{"text":"Builds, transports, places and connects the storage installation and its parts under annex 5.17.2 and the applicable codes of good practice.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and that serve to heat a building used mainly as a dwelling.","evidenceIds":["e2"]}],"exceptions":[{"text":"Existing tanks, that is tanks first filled before 1 August 1995, are not subject to the provisions of chapter 6.5 on prohibition and distance rules and on construction and installation methods, without prejudice to the other provisions of the chapter.","evidenceIds":["e8","e9"]},{"text":"When an existing tank is replaced, the new tank meets the provisions of chapter 6.5 except the prohibition and distance rules.","evidenceIds":["e10"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Less than 5,000 kg fuel-oil tank.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 6.5.1.1, 6.5.1.3 and 6.5.7.1 are shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 6.5.1.1, 6.5.1.3 and 6.5.7.1 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Annex 5.17.2 itself (construction and control of fixed tanks) is not restated here; its point 6 transitional rules are stated in separate records.","For a heating installer, these are installation checklist items; Flie could offer them as a configurable office checklist, not as a compliance statement.","LR5 improvement 2026-12-24 (split from lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee): this record states art. 6.5.1.1, second paragraph only, now with the art. 6.5.7.1 existing-tank exception and replacement rule (e8 to e10); the tank equipment of art. 6.5.1.3 is stated in lk-65119e66-11d6-49bb-9543-b1b63f0428a5.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee","evidenceIds":["e3"],"note":"Atomic successor: art. 6.5.1.1, second paragraph (construction and placement under annex 5.17.2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e3","e8","e11","e12"],"note":"Art. 51 of the decree of 6 September 2024 added the reference to annex 5.17.2 to art. 6.5.1.1, second paragraph, of VLAREM II from 1 January 2025. Before that date the paragraph named only the codes of good practice. Art. 6.5.7.1 on existing tanks also has its present form since that day (art. 66 of the same decree). The archived passages do not say how tanks placed before 2025 are treated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Codex version; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5280a753-5a7d-4ad3-89f5-a24605298174

- inputSha256: `51fe1db091f59989cf77373f2ea4c77697a21cc33be43291d13ec8a8086e193b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8b7ae6217e86f24e31c9bb9a (context), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (cited), flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (context), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context), flemish-vlarem-amendment-2022-06-24/p-a51737cea60c3406fef77dd8 (context), flemish-vlarem-amendment-2022-06-24/p-2d63a39ac981aad94f38ef89 (cited), flemish-vlarem-amendment-2022-06-24/p-7a84a274c8b607ff1e5ae404 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5280a753-5a7d-4ad3-89f5-a24605298174","kind":"exception","title":"VLAREM II art. 4.5.1.1 § 2 (chapter 4.5, noise; version from 26 November 2022): unless this decree contains other provisions for certain categories of installations, the provisions of sections 4.5.2, 4.5.3, 4.5.4 and 4.5.5 apply, except during the actual building, demolition or road works","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22a96af34aa7779253a26a02","versionStart":"2022-11-26","quote":"ART. 4.5.1.1. (vanaf 2022-11-26)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."},{"id":"e3","sourceId":"flemish-vlarem-amendment-2022-06-24","passageId":"p-2d63a39ac981aad94f38ef89","quote":"In artikel 4.5.1.1, § 2, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 10 februari 2017, wordt de zinsnede \"en 4.5.4\" vervangen door de zinsnede \", 4.5.4 en 4.5.5\"."}],"actor":{"text":"Operators of classified installations subject to chapter 4.5 (noise).","evidenceIds":["e2"]},"action":{"text":"Sections 4.5.2, 4.5.3, 4.5.4 and 4.5.5 are not applied during the actual building, demolition or road works ('eigenlijke bouw-, sloop- of wegenwerken').","evidenceIds":["e2"]},"conditions":[{"text":"The rule applies unless this decree contains other provisions for certain categories of installations.","evidenceIds":["e2"]}],"timing":[{"text":"During the actual works only; article version from 26 November 2022.","evidenceIds":["e2","e1"]}],"limitations":["The exception covers only sections 4.5.2 to 4.5.5 of chapter 4.5; it does not name § 1 of this article (stated in lk-8c0c6658-07a0-4680-8eb0-39532428a2df). Noise from construction sites may be governed by other rules (mobile machinery, municipal police regulations, permit conditions) that were not read here.","'Actual' building, demolition or road works is not defined in the passage; whether site installations such as a crusher or a concrete plant fall under it was not verified. Art. 6.13.1.4 (version from 12 December 2022) makes section 4.5.5 applicable to the installations of art. 6.13.1.1, which include mobile transformers on a building site for actual building, demolition or road works; how it combines with this exception is left open in lk-248e436c-62af-413f-951b-9d93ac05ef40.","Art. 4.5.1.1 has two paragraphs: § 1 is stated in lk-8c0c6658-07a0-4680-8eb0-39532428a2df, § 2 in lk-5280a753-5a7d-4ad3-89f5-a24605298174.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2022-11-26 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists art. 4.5.1.1 (26/11/2022 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3 after blind Opus initial reviews (claude-w25-rev-a SPLIT, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) found that it stated the § 1 duty in its action and the § 2 carve-out as its exception, so that the § 1 duty could read as lapsing during construction works; this record states § 2 only, as a scope exception for sections 4.5.2 to 4.5.5. Quotations re-checked against the archived text of art. 4.5.1.1 (version from 26 November 2022).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3","evidenceIds":["e2"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e1","e3"],"note":"Art. 4.5.1.1, § 2 VLAREM II, version from 26 November 2022. Art. 10 of the Flemish decree of 24 June 2022 then added section 4.5.5 to the list of sections that do not apply during the actual works. Before that date § 2 named only sections 4.5.2, 4.5.3 and 4.5.4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82

- inputSha256: `1e14e92e5c506568c06c2e7b8c4464d35adbfbe2f8d6afc1a7813f1362aaf79d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cf269740a315d1ba46418cc0 (context), flemish-vlarem-ii-1995/p-b8f16aefaeada2b9395b98f4 (cited), flemish-vlarem-ii-1995/p-a430c144d87dbdee2cd50dd1 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-78498d83e9de3a3fd789bb48 (context), flemish-vlarem-ii-1995/p-48ead7d927e1c88ddc1ddafc (cited), flemish-vlarem-ii-1995/p-a783767d004529cb8cfae335 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-59c07e5d54f14ca5e0d77278 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-bc56fe7802fbeb11062cfd4a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-1c3c24829532e6fa3be268a8 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82","kind":"prohibition","title":"VLAREM II art. 6.5.5.4, third and fourth paragraphs (chapter 6.5, private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling; version from 1 January 2025): after professional repair the tank may be put back into use only after a recognised technician has issued a certificate that shows unambiguously that the tank and the installation meet the rules of chapter 6.5; tanks buried directly in the ground must have passed the tightness test referred to in art. 6.5.5.1, § 2, 8°","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"ART. 6.5.5.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest is afgeleverd door een erkende technicus. Rechtstreeks in de grond ingegraven houders dienen een geslaagde dichtheidsbeproeving als vermeld in artikel 6.5.5.1, §2, 8° te hebben ondergaan."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"Uit het attest moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit hoofdstuk."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48ead7d927e1c88ddc1ddafc","versionStart":"2025-01-01","quote":"8° de uitvoering van een dichtheidsbeproeving op rechtstreeks in de grond ingegraven houders die niet zijn uitgerust met een permanent lekdetectiesysteem en de niet-toegankelijke enkelwandige leidingen"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"De exploitant dient er zorg voor te dragen dat de opslaginstallatie steeds in goede staat van werking en onderhoud verkeert"},{"id":"e8","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-bc56fe7802fbeb11062cfd4a","versionStart":"2025-01-01","quote":"In artikel 6.5.5.4 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, worden de volgende wijzigingen aangebracht:"},{"id":"e9","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-bc56fe7802fbeb11062cfd4a","versionStart":"2025-01-01","quote":"3° in het bestaande vierde lid, dat het derde lid wordt, wordt de zinsnede “als vermeld in artikel 6.5.5.3” vervangen door de zinsnede “als vermeld in artikel 6.5.5.1, §2, 8°”."},{"id":"e10","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"The operator of a private heating-oil storage installation under chapter 6.5 who puts a repaired tank back into use (the paragraph is written in the passive; the first paragraph of the article names the operator).","evidenceIds":["e7","e4","e2","e3"]},"action":{"text":"Does not put the tank back into use after professional repair before a recognised technician has issued a certificate showing unambiguously that the tank and the installation meet the rules of chapter 6.5.","evidenceIds":["e4","e5"]},"conditions":[{"text":"Trigger: a professional repair of the tank ('na vakkundige herstelling').","evidenceIds":["e4"]},{"text":"Tanks buried directly in the ground must also have passed the tightness test referred to in art. 6.5.5.1, § 2, 8°.","evidenceIds":["e4","e6"]}],"timing":[{"text":"Before reuse; article version from 1 January 2025.","evidenceIds":["e4","e1"]}],"limitations":["Art. 6.5.5.1, § 2, 8° describes the tightness test for tanks buried directly in the ground that have no permanent leak-detection system (and for inaccessible single-walled pipes); art. 6.5.5.4 requires the test for directly buried tanks without that qualification. Whether a buried tank with a permanent leak-detection system needs the test before reuse is not settled by these texts and stays unknown. The recognition of technicians (VLAREL) was not read.","Other paragraphs of art. 6.5.5.4 are in separate records: upkeep and marking plate (lk-d2a01470-0c92-4018-870b-32f6f757d15f), pollution or leak response (lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f) and reuse after repair (lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82).","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and that serve to heat a building used mainly as a dwelling (art. 6.5.1.1); whether a given installation falls under chapter 6.5 or a classified regime was not checked. A heating contractor or installer working on a client's tank is not named as the duty-holder.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2025-01-01 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists arts. 6.5.5.4 and 6.5.1.1 (01/01/2025 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-f6491bee-c879-4e17-a4c8-298de71c1978 after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) found that it joined three duties of art. 6.5.5.4 with different triggers; this record states the third and fourth paragraphs only. Quotations re-checked against the archived text of arts. 6.5.5.4 and 6.5.1.1 (version from 1 January 2025).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f6491bee-c879-4e17-a4c8-298de71c1978","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e8","e9","e10"],"note":"Art. 6.5.5.4, third and fourth paragraphs VLAREM II, version from 1 January 2025. Art. 63 of the Flemish decree of 6 September 2024 renumbered the paragraphs and made the tightness test refer to art. 6.5.5.1, § 2, 8°. A similar duty with a reference to art. 6.5.5.3 applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-594059e4-3e46-4f47-a442-169ed56ec68f

- inputSha256: `98bd35380f66dc61f8866bd2dda6f1ddc8670587db743c966fc5b822ccd70bba`
- dependencyDigests: `{"lk-a89dab3c-4541-4595-8624-7d51518c6f44": "482e97c3ef08b5e2ff52986f2a27948c87fb3a8970247b418f4f0ac06c38519a"}`
- passages: flemish-vlarem-ii-1995/p-6518232bcec7a36ed158dfcb (context), flemish-vlarem-ii-1995/p-c0690100b031bffcc5725bad (cited), flemish-vlarem-ii-1995/p-613c0deed116cd01a5462207 (context), flemish-vlarem-ii-1995/p-c073426029fb4a785714986b (cited), flemish-vlarem-ii-1995/p-0029e68bef9e4282fe1655f4 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-47c23c7fdf7a9dc103e3fcb0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7839e6c3a8d64656cae2c86f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-801afa35ca5e8496ebf6e99e (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-7c713d65709f70a733fbbbe7 (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-aedfcbde5aa31129adfea2b9 (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-97a102b3863ca2a53e76d23a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-594059e4-3e46-4f47-a442-169ed56ec68f","kind":"threshold","title":"VLAREM II art. 4.1.7.2 § 2 (general conditions for classified installations, hazardous liquids; version from 23 February 2017): the containment bund referred to in § 1 has a capacity equal to or greater than half the total capacity of the tanks or drums placed in it and the capacity of the largest tank or drum plus 25% of the total capacity of the other tanks or drums in it (the text lists the two values with neither 'and' nor 'or'; read as a list of minimums the bund meets both, so the larger governs, but the text does not say so expressly); for the storage of drums and cans with a water capacity of less than 220 litres the bund capacity may be limited to 10% of their total capacity","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c0690100b031bffcc5725bad","versionStart":"2017-02-23","quote":"ART. 4.1.7.2. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073426029fb4a785714986b","versionStart":"2017-02-23","quote":"§ 2. De in § 1 bedoelde inkuiping moet een inhoudsvermogen hebben dat gelijk is aan of groter dan:\n1° de helft van het totaal inhoudsvermogen van de erin geplaatste tanks of vaten;\n2° het inhoudsvermogen van de grootste tank of vat, vermeerderd met 25 % van het totale inhoudsvermogen der andere in de inkuiping aangebrachte tanks of vaten;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073426029fb4a785714986b","versionStart":"2017-02-23","quote":"3° voor de opslag van vaten en bussen met een waterinhoud van minder dan 220 liter mag het inhoudsvermogen van de inkuiping worden beperkt tot 10 % van het totale inhoudsvermogen van de erin opgeslagen vaten of bussen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2"},{"id":"e5","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7839e6c3a8d64656cae2c86f","quote":"Vanaf 1 juni 2015 worden in artikel 4.1.7.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 19 januari 1999, de volgende wijzigingen aangebracht:"},{"id":"e6","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7839e6c3a8d64656cae2c86f","quote":"2° de bepaling “en/of” wordt telkens vervangen door het woord “of”;"},{"id":"e7","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-aedfcbde5aa31129adfea2b9","versionStart":"2017-02-23","quote":"In artikel 4.1.7.2, § 1, eerste lid, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."}],"actor":{"text":"The operator of a classified installation (part 4 sets general conditions for classified installations) whose above-ground tanks or drums must stand in the bund of § 1.","evidenceIds":["e1","e2"]},"action":{"text":"Gives the bund referred to in § 1 a capacity at least equal to the values of § 2.","evidenceIds":["e2"]},"exceptions":[{"text":"For the storage of drums and cans with a water capacity of less than 220 litres the bund capacity may be limited to 10% of the total capacity of the drums or cans stored in it (a permitted reduction, not a third minimum).","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 23 February 2017.","evidenceIds":["e1"]},{"text":"Transitional rule (art. 3.2.3.3): where running conditions were less strict, existing storage of dangerous products and flammable liquids had to meet art. 4.1.7.2 §§ 1 and 2 from 1 June 2018; that date has passed (see lk-529e9ceb-240d-444e-a6df-5309e187cd00).","evidenceIds":["e4"]}],"quantities":[{"text":"Capacity equal to or greater than half the total capacity of the tanks or drums placed in the bund (§ 2, 1°).","evidenceIds":["e2"]},{"text":"Capacity equal to or greater than the capacity of the largest tank or drum plus 25% of the total capacity of the other tanks or drums in the bund (§ 2, 2°).","evidenceIds":["e2"]}],"limitations":["How 1° and 2° combine: the text introduces both with 'gelijk is aan of groter dan' and joins them with neither 'en' nor 'of'. Read literally as a list of minimums the capacity must reach both values (the larger governs); the text does not say so expressly and no other archived source settling the point was found, so the alternative reading (either value suffices) is not excluded. Read the original.","The 'unless otherwise provided in the applicable regulation or the permit' reservation is written in § 1; § 2 governs the bund 'referred to in § 1', but the text does not say expressly whether the reservation also covers the capacity rule.","Other paragraphs of art. 4.1.7.2 are in separate records: § 1 bund placement and construction (lk-a89dab3c-4541-4595-8624-7d51518c6f44), § 2 bund capacity (lk-594059e4-3e46-4f47-a442-169ed56ec68f), § 3 liquid-tight wall during repair (lk-c31d4114-cce0-466c-b7dd-a759c315cf58) and § 4 liquids allowed in one bund (lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1).","Sectoral conditions (for example chapter 5.6 on flammable liquids or chapter 5.17 on dangerous products) may provide otherwise; they were not read for this record. Which storage is a classified installation (VLAREM I classification list) was not checked here.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2017-02-23 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists art. 4.1.7.2 (23/02/2017 - ...) and art. 3.2.3.3 (05/09/2016 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-f614f379-7ba4-4fec-a9f3-a280855a309d after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) and a GPT-6.2 review found that it joined separately applicable paragraphs of art. 4.1.7.2 and omitted § 4; this record states § 2 only; the literal cumulative reading of 1° and 2° is now stated with its uncertainty and 3° as a permitted reduction. Quotations re-checked against the archived text of art. 4.1.7.2 (version from 23 February 2017).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f614f379-7ba4-4fec-a9f3-a280855a309d","evidenceIds":["e2"],"note":"Atomic successor of the compound original, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-a89dab3c-4541-4595-8624-7d51518c6f44","evidenceIds":["e2"],"note":"§ 2 sets the capacity of the bund 'referred to in § 1' ('De in § 1 bedoelde inkuiping')."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e5","e6","e7"],"note":"Art. 4.1.7.2, § 2 VLAREM II. Art. 64 of the Flemish decree of 16 May 2014 last changed the wording from 1 June 2015 (\"en/of\" became \"of\"); the version from 23 February 2017 changed only the permit name in § 1. Existing storage with less strict conditions had to meet §§ 1 and 2 only from 1 June 2018 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-65119e66-11d6-49bb-9543-b1b63f0428a5

- inputSha256: `1d8ebd426845a64b630556a30c87169fceae3642beb65a64a065a212e65a3513`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (cited), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-78be6ac89135b335565689c5 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-058bed500e60119901e2fe51 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a4a015efef1ef8be8ae6efef (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65119e66-11d6-49bb-9543-b1b63f0428a5","kind":"obligation","title":"VLAREM II art. 6.5.1.3 (private heating-oil storage installations under 5,000 kg for dwellings, version from 1 January 2025): the tank has an overfill system under annex 5.17.7 (an audible warning at 95% that the supplier can hear, or automatic shut-off at no more than 98%; an alarm whistle on a tank placed before 1 January 2025 suffices until 31 December 2035), a vent ending where nuisance to neighbours is as limited as possible with measures against water entering, and a level-measuring facility","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"ART. 6.5.1.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"ART. 6.5.1.3. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"De houder is uitgerust met:\n1° een van de volgende systemen conform bijlage 5.17.7:\na) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;\nb) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"3° een mogelijkheid tot peilmeting."},{"id":"e8","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-058bed500e60119901e2fe51","versionStart":"2025-01-01","quote":"Artikel 6.5.1.3 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt vervangen door wat volgt:"},{"id":"e9","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"Owner or user of a private storage installation with a fuel-oil tank of less than 5,000 kg heating a building used mainly as a dwelling, and the installer placing it.","evidenceIds":["e2","e5"]},"action":{"text":"Equips the tank with an overfill system, a vent and a level-measuring facility.","evidenceIds":["e5","e6","e7"]},"conditions":[{"text":"Applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and that serve to heat a building used mainly as a dwelling.","evidenceIds":["e2"]},{"text":"Overfill system under annex 5.17.7: an audible warning when the tank is 95% full that the supplier can hear, or automatic shut-off at no more than 98% (mechanical or electronic).","evidenceIds":["e5"]},{"text":"The vent ends where possible nuisance to the neighbourhood is as limited as possible, with all necessary measures against water infiltration through it.","evidenceIds":["e6"]}],"exceptions":[{"text":"A tank placed before 1 January 2025 with only an alarm whistle as warning system complies until 31 December 2035.","evidenceIds":["e5"]}],"timing":[{"text":"Alarm-whistle transition until 31 December 2035; article version from 1 January 2025.","evidenceIds":["e5","e4","e1"]}],"quantities":[{"text":"Less than 5,000 kg fuel-oil tank; 95% warning; at most 98% shut-off.","evidenceIds":["e2","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 6.5.1.1, 6.5.1.3 and 6.5.7.1 are shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 6.5.1.1, 6.5.1.3 and 6.5.7.1 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Art. 6.5.7.1 makes the chapter's provisions on prohibition and distance rules and on construction and installation methods inapplicable to existing tanks (first filled before 1 August 1995); whether that also covers the equipment required by art. 6.5.1.3 is not settled by the text and stays open. Annex 5.17.7 has a parallel private-tank alarm-whistle transition to 31 December 2035 for tanks built ('gebouwd') before 1 January 2025, where art. 6.5.1.3 speaks of a tank placed ('geplaatst') before that date; how the two dates relate for a given tank is not settled here (lk-33c517bf-b7f5-48bc-90d9-55b274939d26 covers annex 5.17.7, point 1).","For a heating installer, these are installation checklist items; Flie could offer them as a configurable office checklist, not as a compliance statement.","LR5 improvement 2026-12-24 (split from lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee): this record states art. 6.5.1.3 only; the construction rule of art. 6.5.1.1, second paragraph, is stated in lk-3de436d9-ae59-44c1-addb-1d98f3d1807e.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee","evidenceIds":["e5","e6","e7"],"note":"Atomic successor: art. 6.5.1.3 (overfill system, vent and level measurement, with the alarm-whistle transition)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e4","e8","e9"],"note":"Art. 6.5.1.3 VLAREM II was replaced as a whole from 1 January 2025 by the Flemish decree of 6 September 2024. For a tank placed before that date with only an alarm whistle, the article itself accepts the whistle up to and including 31 December 2035; the rest of the rule has no end date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1

- inputSha256: `b9bc78fe377f60052bab03b4803bec02519bab02222dd25af903a0a8ca3a8c70`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6518232bcec7a36ed158dfcb (context), flemish-vlarem-ii-1995/p-c0690100b031bffcc5725bad (cited), flemish-vlarem-ii-1995/p-613c0deed116cd01a5462207 (context), flemish-vlarem-ii-1995/p-0029e68bef9e4282fe1655f4 (context), flemish-vlarem-ii-1995/p-57b59c5a77873b7803c82c72 (cited), flemish-vlarem-ii-1995/p-b2a950ba16ae24629b769fde (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-47c23c7fdf7a9dc103e3fcb0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7839e6c3a8d64656cae2c86f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-801afa35ca5e8496ebf6e99e (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-7c713d65709f70a733fbbbe7 (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-aedfcbde5aa31129adfea2b9 (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-97a102b3863ca2a53e76d23a (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1","kind":"prohibition","title":"VLAREM II art. 4.1.7.2 § 4 (general conditions for classified installations, hazardous liquids; version from 23 February 2017): only liquids that on mixing cause either no chemical reaction or only a chemical reaction that excludes the formation of dangerous substances of another kind than those stored in the bund may be stored in the same containment bund","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c0690100b031bffcc5725bad","versionStart":"2017-02-23","quote":"ART. 4.1.7.2. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57b59c5a77873b7803c82c72","versionStart":"2017-02-23","quote":"§ 4. In éénzelfde inkuiping mogen enkel vloeistoffen worden opgeslagen die bij vermenging hetzij geen, hetzij uitsluitend een chemische reactie kunnen doen ontstaan waarbij de vorming van andersoortige gevaarlijke stoffen dan deze die binnen de bak zijn opgeslagen, is uitgesloten."},{"id":"e3","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7839e6c3a8d64656cae2c86f","quote":"Vanaf 1 juni 2015 worden in artikel 4.1.7.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 19 januari 1999, de volgende wijzigingen aangebracht:"},{"id":"e4","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-aedfcbde5aa31129adfea2b9","versionStart":"2017-02-23","quote":"In artikel 4.1.7.2, § 1, eerste lid, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"}],"actor":{"text":"The operator of a classified installation (part 4 sets general conditions for classified installations) that stores hazardous liquids in containment bunds.","evidenceIds":["e1","e2"]},"action":{"text":"Stores in one bund only liquids that on mixing cause no chemical reaction, or only a reaction that excludes the formation of dangerous substances of another kind than those stored in the bund.","evidenceIds":["e2"]},"timing":[{"text":"Article version from 23 February 2017.","evidenceIds":["e1"]}],"limitations":["The 'unless otherwise provided in the applicable regulation or the permit' reservation is written in § 1; the text does not say whether it also covers § 4. Art. 3.2.3.3 (transitional rule for existing storage) names §§ 1 and 2 of this article, not § 4; its effect on § 4 was not assessed. Which liquids react dangerously is not listed in the article; it depends on the liquids stored.","Other paragraphs of art. 4.1.7.2 are in separate records: § 1 bund placement and construction (lk-a89dab3c-4541-4595-8624-7d51518c6f44), § 2 bund capacity (lk-594059e4-3e46-4f47-a442-169ed56ec68f), § 3 liquid-tight wall during repair (lk-c31d4114-cce0-466c-b7dd-a759c315cf58) and § 4 liquids allowed in one bund (lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1).","Sectoral conditions (for example chapter 5.6 on flammable liquids or chapter 5.17 on dangerous products) may provide otherwise; they were not read for this record. Which storage is a classified installation (VLAREM I classification list) was not checked here.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2017-02-23 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists art. 4.1.7.2 (23/02/2017 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-f614f379-7ba4-4fec-a9f3-a280855a309d after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) and a GPT-6.2 review found that it joined separately applicable paragraphs of art. 4.1.7.2 and omitted § 4; this record states § 4, which the original omitted. Quotations re-checked against the archived text of art. 4.1.7.2 (version from 23 February 2017).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f614f379-7ba4-4fec-a9f3-a280855a309d","evidenceIds":["e2"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e3","e4","e5"],"note":"Art. 4.1.7.2, § 4 VLAREM II. The last amendment that could affect this paragraph is art. 64 of the Flemish decree of 16 May 2014, from 1 June 2015; the version from 23 February 2017 changed only the first paragraph of § 1. The rule on mixing liquids may well be older, but no earlier full text is archived. For storage that already existed, stricter CLP-related rules applied only from 1 June 2016 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-74675622-f358-4efd-92bc-bdebc885f8f4

- inputSha256: `8e28a670619eed99e78791d95a1ca21b2ebb0e954dde10a5faca4095471d4bd2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (context), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (cited), flemish-vlarem-ii-1995/p-e8581e719ec0d3b64d2748f7 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-bf2d92c5df417c7026d81ebf (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a409a5d28c7dd1055dfab81f (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a950e93601835f29e927ff57 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-74675622-f358-4efd-92bc-bdebc885f8f4","kind":"deadline","title":"VLAREM II annex 5.17.2, point 6, fifth paragraph (version from 1 January 2025): the annex applies to new prototype inspections carried out from 1 January 2025; running prototype inspections are adapted to the requirements of the annex by 1 January 2026 at the latest","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5bef836f6ddc9fc88b4faa5","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk 1 januari 2026."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model."},{"id":"e10","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-a409a5d28c7dd1055dfab81f","versionStart":"2025-01-01","quote":"Bijlage 5.17.2 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 juni 1996"},{"id":"e11","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"Builders of series-built tanks and the experts who carry out prototype inspections under annex 5.17.2 (the text is worded in the passive and names no addressee).","evidenceIds":["e7","e9"]},"action":{"text":"Apply the annex to new prototype inspections carried out from 1 January 2025 and adapt running prototype inspections to its requirements by 1 January 2026.","evidenceIds":["e7"]},"conditions":[{"text":"Construction control of series-built tanks may be limited to one prototype per model (point 1).","evidenceIds":["e9"]}],"timing":[{"text":"New prototype inspections from 1 January 2025; running ones adapted by 1 January 2026 at the latest.","evidenceIds":["e7","e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists annex 5.17.2 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","The annex's general part and supplementary manhole requirements are covered by lk-deb5acad-1ee4-4256-906a-17370f0b9c32, lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42 and lk-910f502f-5d67-4930-a03c-85dcdc6a481b. Points 2-5 (construction files, prototype inspection, technical file, identification plate and the declaration-of-conformity model) were read and not turned into propositions because they address builders and experts.","LR5 improvement 2026-12-24 (split from lk-d5855840-ce1c-4a09-8096-9120c0e0c765): this record states the prototype-inspection transition only.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d5855840-ce1c-4a09-8096-9120c0e0c765","evidenceIds":["e7"],"note":"Atomic successor: prototype-inspection transition of annex 5.17.2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10","e11"],"note":"Annex 5.17.2 VLAREM II was replaced from 1 January 2025 by art. 68 of the Flemish decree of 6 September 2024, and point 6 itself names 1 January 2025 for new prototype inspections. Running prototype inspections had until 1 January 2026 at the latest; that adaptation period is over."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8c0c6658-07a0-4680-8eb0-39532428a2df

- inputSha256: `84e12b1824b8dc85358e795934629830f4cd7f1bcde4a2b12d971553f6e99e4b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8b7ae6217e86f24e31c9bb9a (context), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (cited), flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (cited), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-4ef0d29e748837a39c610a2c (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-508f6b4595fb33da7d04b83c (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-110d90c4f0db2bec88998a8d (context), flemish-vlarem-amendment-2022-06-24/p-a51737cea60c3406fef77dd8 (context), flemish-vlarem-amendment-2022-06-24/p-2d63a39ac981aad94f38ef89 (cited), flemish-vlarem-amendment-2022-06-24/p-7a84a274c8b607ff1e5ae404 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c0c6658-07a0-4680-8eb0-39532428a2df","kind":"obligation","title":"VLAREM II art. 4.5.1.1 § 1 (chapter 4.5, noise; version from 26 November 2022): to comply with the provisions of chapter 4.5 the operator takes the necessary measures to limit noise production at the source and noise transmission to the surroundings, using, depending on the circumstances and on the technologically justified possibilities under the best available techniques, a judicious (re)arrangement of the noise sources, low-noise installations and appliances, sound insulation and/or absorption and/or screening","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22a96af34aa7779253a26a02","versionStart":"2022-11-26","quote":"ART. 4.5.1.1. (vanaf 2022-11-26)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b061f507b0a41faca9eaf0c","versionStart":"2022-11-26","quote":"De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b061f507b0a41faca9eaf0c","versionStart":"2022-11-26","quote":"Naargelang van de omstandigheden en op basis van de technologisch verantwoorde mogelijkheden volgens de beste beschikbare tech-nieken wordt hierbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie en/of -absorptie en/of -afscherming."},{"id":"e4","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-508f6b4595fb33da7d04b83c","versionStart":"2017-02-23","quote":"In artikel 4.5.1.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 januari 1999, wordt paragraaf 2 vervangen door wat volgt :"},{"id":"e5","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-508f6b4595fb33da7d04b83c","versionStart":"2017-02-23","quote":"ART 20. (vanaf 2017-02-23)"},{"id":"e6","sourceId":"flemish-vlarem-amendment-2022-06-24","passageId":"p-2d63a39ac981aad94f38ef89","quote":"In artikel 4.5.1.1, § 2, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 10 februari 2017, wordt de zinsnede \"en 4.5.4\" vervangen door de zinsnede \", 4.5.4 en 4.5.5\"."}],"actor":{"text":"The operator of a classified installation subject to chapter 4.5 (noise).","evidenceIds":["e2"]},"action":{"text":"Takes the necessary measures to limit noise production at the source and noise transmission to the surroundings, in order to comply with chapter 4.5.","evidenceIds":["e2"]},"conditions":[{"text":"Means, depending on the circumstances and the technologically justified possibilities under the best available techniques: judicious (re)arrangement of noise sources, low-noise installations and appliances, sound insulation and/or absorption and/or screening.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 26 November 2022.","evidenceIds":["e1"]}],"limitations":["§ 2 of the same article excludes sections 4.5.2, 4.5.3, 4.5.4 and 4.5.5 during the actual building, demolition or road works; it does not name § 1 (section 4.5.1). That § 1 therefore keeps applying during those works is a reading of the wording, not stated expressly in the text.","Art. 4.5.1.1 has two paragraphs: § 1 is stated in lk-8c0c6658-07a0-4680-8eb0-39532428a2df, § 2 in lk-5280a753-5a7d-4ad3-89f5-a24605298174.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2022-11-26 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists art. 4.5.1.1 (26/11/2022 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3 after blind Opus initial reviews (claude-w25-rev-a SPLIT, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) found that it stated the § 1 duty in its action and the § 2 carve-out as its exception, so that the § 1 duty could read as lapsing during construction works; this record states § 1 only. Quotations re-checked against the archived text of art. 4.5.1.1 (version from 26 November 2022).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3","evidenceIds":["e2"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e4","e5","e6"],"note":"Art. 4.5.1.1, § 1 VLAREM II. Art. 20 of the Flemish decree of 10 February 2017 (from 23 February 2017) and art. 10 of the decree of 24 June 2022 changed only § 2, so § 1 has read the same at least since 23 February 2017. The wording probably goes back to the decree of 19 January 1999, which replaced the article but is not archived; an earlier start is therefore likely but not proven."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-968f587f-38f2-4304-9bf1-ee3089524766

- inputSha256: `a1368ccb97fe74c96dfff4dd37d761f605543c174ca0abc566683ffa15c9c0c7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-331b2274535fbb4520fc2a3f (context), flemish-vlarem-ii-1995/p-42346bc451cc6d84066dafe1 (cited), flemish-vlarem-ii-1995/p-8b8d94daf02c3fa770fadd97 (context), flemish-vlarem-ii-1995/p-98f4cfe41fe103718b5d4037 (context), flemish-vlarem-ii-1995/p-e34df77c3fc8ae915b09fe24 (cited), flemish-vlarem-ii-1995/p-ddf0de2f9790279597933031 (context), flemish-vlarem-ii-1995/p-b9ff6bea8141a2cec9e1897e (context), flemish-vlarem-ii-1995/p-25899327a8da70b915a15994 (cited), flemish-vlarem-ii-1995/p-0ac84703a9f7f2fadcf00d22 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (context), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-604229024e4224915f19692b (context), flemish-vlarem-ii-1995/p-a732b6a0e8dee6ec7d6c2189 (cited), flemish-vlarem-ii-1995/p-8a9c05863872fd03c8cd9894 (context), flemish-vlarem-ii-1995/p-b0f51fcce82edca127be4d14 (context), flemish-vlarem-ii-1995/p-099eb7ec7d377d3a1f246522 (cited), flemish-vlarem-ii-1995/p-243232e6ddf8b41cee082a2c (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-8b3b83f33bb7ade4862129ec (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-f9348f975666dc8470e1bffb (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9f2189250844e6fd68bdcd7d (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-d1d37c7650e4102fa1a6380d (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7f064424e5966952ac4cea4f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-39e78bdde8c12fe84522ebdc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-968f587f-38f2-4304-9bf1-ee3089524766","kind":"obligation","title":"VLAREM II art. 5.16.1.5 § 4 (chapter 5.16, installations for gases of rubric 16) and art. 5.17.3.1.5 § 4 (section 5.17.3, stores of dangerous gases of rubric 17.1.2), both in the version from 1 June 2015: the operator keeps every inspection certificate of the electrical installation and, where applicable, the zoning plan available for inspection by the environmental expert in the discipline of containers for gases or dangerous substances and by the supervisor, at least until the certificate of the second following similar examination is available","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42346bc451cc6d84066dafe1","versionStart":"2015-06-01","quote":"ART. 5.16.1.5. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e34df77c3fc8ae915b09fe24","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.5. (vanaf 2015-06-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-25899327a8da70b915a15994","versionStart":"2015-06-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a732b6a0e8dee6ec7d6c2189","versionStart":"2015-06-01","quote":"§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-099eb7ec7d377d3a1f246522","versionStart":"2015-06-01","quote":"§4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing het zoneringsplan, ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is."},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-f9348f975666dc8470e1bffb","quote":"5° in paragraaf 4 worden tussen de woorden “de elektrische installatie” en de woorden “ter inzage” de woorden “en, indien van toepassing, het zoneringsplan” ingevoegd;"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e9","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7f064424e5966952ac4cea4f","quote":"§4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing het zoneringsplan, ter inzage van de milieudeskundige"}],"actor":{"text":"The operator of an installation of rubric 16 of the classification list (chapter 5.16, installations for gases) or of rubric 17.1.2 (section 5.17.3, stores of dangerous gases).","evidenceIds":["e3","e4"]},"action":{"text":"Keeps every inspection certificate of the electrical installation and, where applicable, the zoning plan available for inspection by the environmental expert in the discipline of containers for gases or dangerous substances and by the supervisor.","evidenceIds":["e5","e6"]},"timing":[{"text":"At least until the certificate of the second following similar examination is available; article versions from 1 June 2015.","evidenceIds":["e5","e6","e1","e2"]}],"limitations":["The articles do not set the inspection interval or say who inspects the electrical installation; that was not read for this record.","For Flie: the electrical inspection certificate and zoning plan could be stored as dated documents of the depot with a reminder before the next inspection; Flie must not judge AREI conformity.","Other paragraphs of arts. 5.16.1.5 and 5.17.3.1.5 are in separate records: § 1 electrical conformity with the Code of Well-being at Work and the AREI (lk-f51d4aae-173d-469a-9f58-68b2b561dcc1), § 2 conformity with the royal decree of 26 March 2003 (lk-a20e0bcc-f28f-4382-961a-133198557bbd), § 3 equipotential bonding with GHS02 gases (lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246) and § 4 keeping the inspection certificates and zoning plan (lk-968f587f-38f2-4304-9bf1-ee3089524766).","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2015-06-01 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists arts. 5.16.1.5, 5.17.3.1.5, 5.16.1.1 and 5.17.3.1.1 (01/06/2015 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-f765182f-6f7b-4930-b588-161199192f4a after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) found that it joined four separately amendable duties of two articles; this record states § 4 only for both articles, each cited directly. Quotations re-checked against the archived text of arts. 5.16.1.5, 5.17.3.1.5, 5.16.1.1 and 5.17.3.1.1 (version from 1 June 2015).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f765182f-6f7b-4930-b588-161199192f4a","evidenceIds":["e5","e6"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e2","e7","e8","e9"],"note":"Art. 5.16.1.5, § 4 and art. 5.17.3.1.5, § 4 VLAREM II, both in their versions from 1 June 2015. Art. 201 of the Flemish decree of 16 May 2014 added the zoning plan to the first article, possibly some months earlier than 1 June 2015; the second article was new from 1 June 2015 (art. 265). The later start is used for both."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a20e0bcc-f28f-4382-961a-133198557bbd

- inputSha256: `5554f9a1da74699b59360e1d3b93c6ebb23c97347425ba881875678997235ec9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-331b2274535fbb4520fc2a3f (context), flemish-vlarem-ii-1995/p-42346bc451cc6d84066dafe1 (cited), flemish-vlarem-ii-1995/p-8b8d94daf02c3fa770fadd97 (context), flemish-vlarem-ii-1995/p-98f4cfe41fe103718b5d4037 (context), flemish-vlarem-ii-1995/p-e34df77c3fc8ae915b09fe24 (cited), flemish-vlarem-ii-1995/p-ddf0de2f9790279597933031 (context), flemish-vlarem-ii-1995/p-b9ff6bea8141a2cec9e1897e (context), flemish-vlarem-ii-1995/p-25899327a8da70b915a15994 (cited), flemish-vlarem-ii-1995/p-0ac84703a9f7f2fadcf00d22 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (context), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-fe7223c8d77071559d2b125a (cited), flemish-vlarem-ii-1995/p-604229024e4224915f19692b (context), flemish-vlarem-ii-1995/p-fee501086fc19440841a13c0 (cited), flemish-vlarem-ii-1995/p-b0f51fcce82edca127be4d14 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-8b3b83f33bb7ade4862129ec (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-f9348f975666dc8470e1bffb (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9f2189250844e6fd68bdcd7d (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6bb01cb5461e3845f654b35d (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-b611617a9da70294d6519552 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-d1d37c7650e4102fa1a6380d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a20e0bcc-f28f-4382-961a-133198557bbd","kind":"obligation","title":"VLAREM II art. 5.16.1.5 § 2 (chapter 5.16, installations for gases of rubric 16) and art. 5.17.3.1.5 § 2 (section 5.17.3, stores of dangerous gases of rubric 17.1.2), both in the version from 1 June 2015: the installation meets the rules of the royal decree of 26 March 2003 on the well-being of workers who may be endangered by explosive atmospheres","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42346bc451cc6d84066dafe1","versionStart":"2015-06-01","quote":"ART. 5.16.1.5. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e34df77c3fc8ae915b09fe24","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.5. (vanaf 2015-06-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-25899327a8da70b915a15994","versionStart":"2015-06-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe7223c8d77071559d2b125a","versionStart":"2015-06-01","quote":"§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fee501086fc19440841a13c0","versionStart":"2015-06-01","quote":"§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen."},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-f9348f975666dc8470e1bffb","quote":"“§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.”;"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e9","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-b611617a9da70294d6519552","quote":"§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003"}],"actor":{"text":"The operator of an installation of rubric 16 of the classification list (chapter 5.16, installations for gases) or of rubric 17.1.2 (section 5.17.3, stores of dangerous gases).","evidenceIds":["e3","e4"]},"action":{"text":"Makes the installation meet the rules of the royal decree of 26 March 2003 on the well-being of workers who may be endangered by explosive atmospheres.","evidenceIds":["e5","e6"]},"timing":[{"text":"Article versions from 1 June 2015.","evidenceIds":["e1","e2"]}],"limitations":["The royal decree of 26 March 2003 is not archived and was not read. Whether it is still in force, or has been replaced, is not established from the archived texts and stays unknown. The archived Justel text of the Code of Well-being at Work of 28 April 2017 (wellbeing-at-work-code-2017) contains Book III, title 4, on spaces with a risk of an explosive atmosphere, which by art. III.4-1 applies in spaces where workers may be at risk from explosive atmospheres; whether that title replaced the royal decree, and how the VLAREM reference is to be read today, was not verified and must not be presumed.","Other paragraphs of arts. 5.16.1.5 and 5.17.3.1.5 are in separate records: § 1 electrical conformity with the Code of Well-being at Work and the AREI (lk-f51d4aae-173d-469a-9f58-68b2b561dcc1), § 2 conformity with the royal decree of 26 March 2003 (lk-a20e0bcc-f28f-4382-961a-133198557bbd), § 3 equipotential bonding with GHS02 gases (lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246) and § 4 keeping the inspection certificates and zoning plan (lk-968f587f-38f2-4304-9bf1-ee3089524766).","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2015-06-01 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists arts. 5.16.1.5, 5.17.3.1.5, 5.16.1.1 and 5.17.3.1.1 (01/06/2015 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-f765182f-6f7b-4930-b588-161199192f4a after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) found that it joined four separately amendable duties of two articles; this record states § 2 only for both articles, each cited directly. Quotations re-checked against the archived text of arts. 5.16.1.5, 5.17.3.1.5, 5.16.1.1 and 5.17.3.1.1 (version from 1 June 2015).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f765182f-6f7b-4930-b588-161199192f4a","evidenceIds":["e5"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e2","e7","e8","e9"],"note":"Art. 5.16.1.5, § 2 and art. 5.17.3.1.5, § 2 VLAREM II, both in their versions from 1 June 2015, written by arts. 201 and 265 of the Flemish decree of 16 May 2014; § 2 of the first article may have applied some months earlier. The date concerns the VLAREM reference only: whether the royal decree of 26 March 2003 is still in force is not established in the archive."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a89dab3c-4541-4595-8624-7d51518c6f44

- inputSha256: `482e97c3ef08b5e2ff52986f2a27948c87fb3a8970247b418f4f0ac06c38519a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6518232bcec7a36ed158dfcb (context), flemish-vlarem-ii-1995/p-c0690100b031bffcc5725bad (cited), flemish-vlarem-ii-1995/p-613c0deed116cd01a5462207 (cited), flemish-vlarem-ii-1995/p-c073426029fb4a785714986b (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-7c713d65709f70a733fbbbe7 (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-aedfcbde5aa31129adfea2b9 (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-97a102b3863ca2a53e76d23a (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-47c23c7fdf7a9dc103e3fcb0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7839e6c3a8d64656cae2c86f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-801afa35ca5e8496ebf6e99e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a89dab3c-4541-4595-8624-7d51518c6f44","kind":"obligation","title":"VLAREM II art. 4.1.7.2 § 1 (general conditions for classified installations, hazardous liquids; version from 23 February 2017): unless the applicable regulation or the environmental permit provides otherwise, above-ground tanks or drums containing annex 2B liquids and CLP-hazardous liquids are placed in a containment bund whose floors and walls resist the stored liquids and the mass of liquid that can escape from the largest tank or drum, through whose walls pipes pass only with adequate seals and whose walls have escape ladders or stairs at least every 50 metres; for tanks and drums holding more than 220 litres of water a clearance of half the tank height to the inner foot of the walls and a free passage of at least 1 metre are kept","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c0690100b031bffcc5725bad","versionStart":"2017-02-23","quote":"ART. 4.1.7.2. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-613c0deed116cd01a5462207","versionStart":"2017-02-23","quote":"§ 1. Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten bovengrondse tanks of vaten, die vloeistoffen van bijlage 2B en gevaarlijke vloeistoffen volgens de CLP-verordening bevatten, in een inkuiping worden geplaatst, die voldoet aan de hierna vermelde voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-613c0deed116cd01a5462207","versionStart":"2017-02-23","quote":"1° de vloeren en wanden moeten bestand zijn tegen de inwerking van de opgeslagen vloeistoffen en moeten kunnen weerstaan aan de vloeistofmassa die bij lekkage uit de grootste in de inkuiping geplaatste tank of vat kan ontsnappen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-613c0deed116cd01a5462207","versionStart":"2017-02-23","quote":"2° buizen of leidingen mogen slechts doorheen de wanden worden geleid mits toepassing van afdoende dichtingen.\n3° de wanden moeten tenminste alle 50 meter van reddingsladders of trappen worden voorzien."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-613c0deed116cd01a5462207","versionStart":"2017-02-23","quote":"Voor tanks en vaten met een waterinhoud van meer dan 220 liter moet bovendien:\n1° tussen deze en de binnenste onderkant van de wanden een minimumafstand, gelijk aan de helft van de hoogte van de tanks of vaten, worden gelaten;\n2° een doorgang van tenminste 1 meter breedte tussen de tanks, de vatenopslag en de wanden volledig worden vrijgelaten."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2"},{"id":"e7","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-aedfcbde5aa31129adfea2b9","versionStart":"2017-02-23","quote":"In artikel 4.1.7.2, § 1, eerste lid, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7839e6c3a8d64656cae2c86f","quote":"Vanaf 1 juni 2015 worden in artikel 4.1.7.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 19 januari 1999, de volgende wijzigingen aangebracht:"}],"actor":{"text":"The operator of a classified installation (part 4 sets general conditions for classified installations) where above-ground tanks or drums hold annex 2B liquids and CLP-hazardous liquids.","evidenceIds":["e1","e2"]},"action":{"text":"Places those tanks or drums in a containment bund that meets the conditions of § 1.","evidenceIds":["e2"]},"conditions":[{"text":"Bund floors and walls resist the action of the stored liquids and can withstand the mass of liquid that can escape on leakage from the largest tank or drum in the bund.","evidenceIds":["e3"]},{"text":"Pipes or lines pass through the bund walls only with adequate seals; the walls have escape ladders or stairs at least every 50 metres.","evidenceIds":["e4"]},{"text":"For tanks and drums with a water capacity of more than 220 litres, in addition: a minimum distance equal to half the height of the tanks or drums between them and the inner foot of the walls, and a fully free passage at least 1 metre wide between the tanks, the drum storage and the walls.","evidenceIds":["e5"]}],"exceptions":[{"text":"Unless otherwise provided in the applicable regulation or in the environmental permit for the operation of the classified installation or activity.","evidenceIds":["e2"]}],"timing":[{"text":"Article version from 23 February 2017.","evidenceIds":["e1"]},{"text":"Transitional rule (art. 3.2.3.3, version from 5 September 2016): where running conditions under art. 3.2.3.2 were less strict than the provisions adapted to the CLP Regulation, existing storage of dangerous products and flammable liquids had to meet art. 4.1.7.2 §§ 1 and 2 from 1 June 2018; that date has passed. The transitional rule itself is stated in lk-529e9ceb-240d-444e-a6df-5309e187cd00.","evidenceIds":["e6"]}],"limitations":["Other paragraphs of art. 4.1.7.2 are in separate records: § 1 bund placement and construction (lk-a89dab3c-4541-4595-8624-7d51518c6f44), § 2 bund capacity (lk-594059e4-3e46-4f47-a442-169ed56ec68f), § 3 liquid-tight wall during repair (lk-c31d4114-cce0-466c-b7dd-a759c315cf58) and § 4 liquids allowed in one bund (lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1).","Sectoral conditions (for example chapter 5.6 on flammable liquids or chapter 5.17 on dangerous products) may provide otherwise; they were not read for this record. Which storage is a classified installation (VLAREM I classification list) was not checked here.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2017-02-23 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists art. 4.1.7.2 (23/02/2017 - ...) and art. 3.2.3.3 (05/09/2016 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-f614f379-7ba4-4fec-a9f3-a280855a309d after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) and a GPT-6.2 review found that it joined separately applicable paragraphs of art. 4.1.7.2 and omitted § 4; this record states § 1 only, with the art. 3.2.3.3 transition. Quotations re-checked against the archived text of art. 4.1.7.2 (version from 23 February 2017).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f614f379-7ba4-4fec-a9f3-a280855a309d","evidenceIds":["e2"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e7","e8"],"note":"Art. 4.1.7.2, § 1 VLAREM II, version from 23 February 2017, when art. 12 of the Flemish decree of 10 February 2017 put the environmental permit in the place of the \"milieuvergunning\" in the exception. With the old permit name the same rule, including the reference to the CLP Regulation, applied from 1 June 2015. Existing storage with less strict conditions had to meet § 1 only from 1 June 2018 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8

- inputSha256: `2d28cd0e159551293bf47df6e9766e422b17b47b521ebc24b12a3d3c7a6aa68e`
- dependencyDigests: `{"lk-336df6da-d3b8-490f-9396-6f829a7cb066": "e96045590ac622df75f7f9048c5c9c2802ca99075378bb9f36991830ba7b5d7e"}`
- passages: flemish-vlarem-ii-1995/p-2c9047916b07c128dbfefba0 (context), flemish-vlarem-ii-1995/p-0ab6e9ae32706fd01536c7e4 (cited), flemish-vlarem-ii-1995/p-d6bd304a5dc71b13e1501ae1 (context), flemish-vlarem-ii-1995/p-eb3537e571214dd8a41c2adb (cited), flemish-vlarem-ii-1995/p-d1f185c01fc22afd4de66555 (context), flemish-industrial-emissions-decree-2026-10-01/p-57dc7480cc266a05956efa14 (context), flemish-industrial-emissions-decree-2026-10-01/p-dcd1062d42c0ce1370720f92 (cited), flemish-industrial-emissions-decree-2026-10-01/p-49d53191dccdae7fa7027151 (context), flemish-industrial-emissions-decree-2026-10-01/p-95dd417bfc112566aac2abbb (context), flemish-industrial-emissions-decree-2026-10-01/p-0b38ace441c1329b577b77a9 (cited), flemish-industrial-emissions-decree-2026-10-01/p-4570b75ce20a367b3bf6f4f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8","kind":"deadline","title":"VLAREM II art. 4.1.8.1, § 2 (version from 3 November 2026): once a classified installation or activity exceeds, for at least one parameter, a threshold of the annex to the decree of 2 April 2004 under § 1, second subparagraph, 2°, section 4.1.8 on the annual environmental report keeps applying for the three following years, unless the reduction of the emissions below the thresholds results from a permanent remediation measure; the operator must be able to prove this to the supervising authority, which can shorten the period to two years at most","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ab6e9ae32706fd01536c7e4","versionStart":"2026-11-03","quote":"ART. 4.1.8.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eb3537e571214dd8a41c2adb","versionStart":"2026-11-03","quote":"§ 2. Als een ingedeelde inrichting of activiteit overeenkomstig §1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel. De exploitant moet daarvan het bewijs kunnen leveren aan de toezicht­houdende overheid die de termijn maximaal kan ver­korten tot 2 jaar."},{"id":"e3","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-dcd1062d42c0ce1370720f92","quote":"7° in paragraaf 2 wordt de zin \"Indien, overeenkomstig § 1, 2° de drempelwaarde voor ten minste één parameter overschreden is"},{"id":"e4","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-0b38ace441c1329b577b77a9","quote":"Art. 76. De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e5","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-0b38ace441c1329b577b77a9","quote":"2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64."}],"actor":{"text":"The operator of a classified installation or activity that exceeded an emission threshold under art. 4.1.8.1, § 1, second subparagraph, 2°.","evidenceIds":["e2"]},"action":{"text":"Remains subject to section 4.1.8 (annual environmental report) during the three following years ('gedurende de drie daaropvolgende jaren').","evidenceIds":["e2"]},"conditions":[{"text":"Triggered by an exceedance, for at least one parameter, of a threshold of the annex to the decree of 2 April 2004 under § 1, second subparagraph, 2°.","evidenceIds":["e2"]}],"exceptions":[{"text":"The continuation does not apply if the reduction of the emissions below the thresholds results from a permanent remediation measure; the operator must be able to prove this to the supervising authority.","evidenceIds":["e2"]},{"text":"The supervising authority can shorten the three-year period, but to no less than two years ('maximaal verkorten tot 2 jaar').","evidenceIds":["e2"]}],"timing":[{"text":"The three following years.","evidenceIds":["e2"]},{"text":"Article version from 3 November 2026.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 4.1.8.1 and 4.1.8.2 are shown in the version 'vanaf 2026-11-03'. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both articles as (03/11/2026 - ...) in its table of contents, with no later or future version. The amending decree of 1 October 2026 and the scope of § 1, 1° and 4° and the yearly filing are stated in lk-481aff2f-35b0-4baa-b000-c1a54146f908. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","The emission thresholds themselves are in the overview table of annex I to the Flemish government decree of 2 April 2004 introducing the integrated annual environmental report, which is not archived and was not read; they stay unknown here.","The text does not say from when the three following years are counted (calendar year or reporting year); that stays unknown. The scope rule of § 1, second subparagraph, 2° is stated in lk-336df6da-d3b8-490f-9396-6f829a7cb066.","LR5 improvement 2026-12-24: split from the compound record lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined four rules with different triggers (art. 4.1.8.1 § 1, second subparagraph, 2°; § 2; § 5, 3°; and art. 4.1.8.2 § 2, already stated in lk-481aff2f-35b0-4baa-b000-c1a54146f908); this record states the three-year continuation of § 2 with its permanent-remediation exception and the authority's power to shorten it to two years. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92","evidenceIds":["e2"],"note":"Atomic successor: the three-year continuation of art. 4.1.8.1, § 2."},{"type":"DEPENDS_ON","target":"lk-336df6da-d3b8-490f-9396-6f829a7cb066","evidenceIds":["e2"],"note":"§ 2 applies to an installation that exceeds a threshold 'overeenkomstig §1, tweede lid, 2°', the scope rule stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e3","e4","e5"],"note":"Art. 4.1.8.1, § 2 VLAREM II, version from 3 November 2026. Art. 13, 7° of the Flemish decree of 1 October 2026 replaced its first sentence; art. 76 sets the start. The earlier sentence had the same three-year rule but applied it to the installation and the environmental-technical unit concerned."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-aca556d1-07ca-47a9-8593-559e4cec323b

- inputSha256: `4d0b9a165ca99b17d6afb96070bcbb0f627a3deb9ec19a2a4fe805be8cd7c854`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (cited), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (context), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (cited), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (cited), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (cited), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (context), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (cited), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (cited), flemish-vlarem-ii-1995/p-3b4c56c273ebedf1806dface (context), flemish-vlarem-ii-1995/p-d015b3353cb10402ca09004f (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-5172b14949b8179cf9cb36f8 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-0598643e2fc05bc42a234921 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-170185db9c0f66f99c3d6776 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-41ff509fc2d988a58e80a725 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-4a2bd3c2131939975fa419b6 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-053957c6891e92c60c67b777 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aca556d1-07ca-47a9-8593-559e4cec323b","kind":"deadline","title":"VLAREM II arts. 5.6.1.2.8 § 2 and 5.17.4.2.8 § 2 (underground tanks for flammable and dangerous liquids, versions from 1 January 2025): except for reinforced thermosetting plastic tanks, the installation undergoes a general inspection at least every ten years for tanks inside water-catchment areas and protection zones and every fifteen years elsewhere; for all tanks built from 1 January 2025, in derogation, at least every ten or fifteen years and at least every period of 50% of the calculated or expected service life under annex 5.17.2 (art. 5.6.1.2.8: the shortest of these periods); the general inspection includes the limited inspection of § 1 and, among other elements, a tightness test on directly buried single-walled tanks and non-accessible single-walled pipes","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid wordt de installatie onderworpen aan een algemeen onderzoek tijdens de kortste van de volgende de periodes voor alle houders die gebouwd zijn vanaf 1 januari 2025:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen;\n3° ten minste om een periode van 50% van de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:\n1° het beperkte onderzoek, vermeld in paragraaf 1;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fcef8027ca7ba6b9d12538aa","versionStart":"2025-01-01","quote":"§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fcef8027ca7ba6b9d12538aa","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid wordt de installatie binnen de volgende periodes onderworpen aan een algemeen onderzoek voor alle houders die gebouwd zijn vanaf 1 januari 2025:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen;\n3° ten minste om de periode die 50% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","versionStart":"2025-01-01","passageId":"p-b6ab68ec5b9a37883d709caf","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","versionStart":"2025-01-01","passageId":"p-04520f92d1dcb01a7a7d1822","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank."},{"id":"e11","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-0598643e2fc05bc42a234921","versionStart":"2025-01-01","quote":"In artikel 5.6.1.2.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 3 mei 2019, worden de volgende wijzigingen aangebracht:"},{"id":"e12","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-0598643e2fc05bc42a234921","versionStart":"2025-01-01","quote":"6° paragraaf 2 wordt vervangen door wat volgt:"},{"id":"e13","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-4a2bd3c2131939975fa419b6","versionStart":"2025-01-01","quote":"In artikel 5.17.4.2.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 3 mei 2019, worden de volgende wijzigingen aangebracht:"},{"id":"e14","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-4a2bd3c2131939975fa419b6","versionStart":"2025-01-01","quote":"5° paragraaf 2 wordt vervangen door wat volgt:"},{"id":"e15","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"Operator of a classified underground tank installation for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4); the paragraph is worded in the passive and names no addressee.","evidenceIds":["e2","e7"]},"action":{"text":"Has the installation undergo a general inspection at the stated interval.","evidenceIds":["e2","e3","e7","e8"]},"conditions":[{"text":"The general inspection includes the limited inspection of § 1 and, among other elements, a tightness test on directly buried single-walled tanks and non-accessible single-walled pipes, aimed at finding leaking tanks or determining their quality state and remaining minimum service life, carried out under a code of good practice accepted by the Environment department competent for the environmental permit.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Reinforced thermosetting plastic tanks are excluded from the general inspection of the first subparagraph of § 2 (the ten- and fifteen-year rule).","evidenceIds":["e2","e7"]},{"text":"Outside water-catchment areas and protection zones the periods of §§ 1 and 2 may be departed from when a control method is used that allows the tank's quality state and remaining minimum service life to be estimated (§ 3, first subparagraph of both articles, with the recognition by the Environment department stated in lk-e27b644b-d2d5-48c6-ab60-229cafd9633e).","evidenceIds":["e9","e10"]}],"timing":[{"text":"At least every ten years for tanks inside water-catchment areas or protection zones, every fifteen years for tanks in other areas.","evidenceIds":["e2","e7"]},{"text":"Tanks built from 1 January 2025: at least every ten or fifteen years (depending on location) and at least every period of 50% of the calculated or expected service life of the tank under annex 5.17.2; art. 5.6.1.2.8 says the shortest of these periods applies, art. 5.17.4.2.8 lists the same periods without the word 'shortest'.","evidenceIds":["e3","e8"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.8 and 5.17.4.2.8 are shown in the version 'vanaf 2025-01-01'. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both articles as (01/01/2025 - ...) in its table of contents, with no later or future version. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","Not settled by the text: the second subparagraph of § 2 applies 'in derogation from the first subparagraph' to 'all tanks' built from 1 January 2025 and does not repeat the exclusion of reinforced thermosetting plastic tanks, so whether plastic tanks built from that date need a general inspection is open and needs a human reading. In art. 5.17.4.2.8 the 'shortest period' wording of art. 5.6.1.2.8 is missing; reading the three periods there as cumulative minimum frequencies gives the same result, but that is an interpretation.","The limited inspection of § 1 is stated in lk-f27039f0-5b21-4326-aae1-00713850c28e. The further elements of the general inspection (inner wall where much water or sludge is found, outer coating, corrosion detection in the case of art. 5.6.1.2.4 § 3 or 5.17.4.2.4 § 3, an additional control method determining quality state and remaining minimum service life) were read and not quoted. The first general inspection of existing tanks is stated in lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1. Annex 5.17.2 (service life) was not read.","Paragraph 4 of both articles (inspections by an environmental expert, a competent expert or, for heating storage, a recognised fuel-oil technician; corrosion checks with a soil-corrosion expert; p-3b4c56c273ebedf1806dface, p-d015b3353cb10402ca09004f) was read as context and not quoted. The end of service life and its extension (§ 3, second and third subparagraphs) are stated in lk-1644167d-c14d-4d52-9ea0-b28ba0344edd.","For Flie: an asset record could hold the last general inspection date, the construction date and the zone status entered by the office and show when the next general inspection falls; it must not determine the zone, the service life or certify the tank.","LR5 improvement 2026-12-24: split from the compound record lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined the limited inspection of § 1 and the general inspection of § 2; this record states the general inspection of § 2 of both articles, kept together as in the corpus records on § 3, with the plastic-tank exclusion, the service-life period for tanks built from 1 January 2025 and the § 3 departure outside water-catchment areas and protection zones as an exception. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be","evidenceIds":["e2","e7"],"note":"Atomic successor: the general inspection of § 2 of arts. 5.6.1.2.8 and 5.17.4.2.8."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e11","e12","e13","e14","e15"],"note":"Art. 5.6.1.2.8, § 2 and art. 5.17.4.2.8, § 2 VLAREM II were both replaced from 1 January 2025 by arts. 12 and 37 of the Flemish decree of 6 September 2024. The interval based on 50% of the service life exists only for tanks built from that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b

- inputSha256: `83401c6bd52247f9957b2d3fae3e697fa417355cbf211f26d6df1e258d383470`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2c9047916b07c128dbfefba0 (context), flemish-vlarem-ii-1995/p-0ab6e9ae32706fd01536c7e4 (cited), flemish-vlarem-ii-1995/p-d6bd304a5dc71b13e1501ae1 (context), flemish-vlarem-ii-1995/p-02a2c95adbcd34c91222fc88 (context), flemish-vlarem-ii-1995/p-f9d0b6f5515eaa5a645745eb (cited), flemish-vlarem-ii-1995/p-bc62252a70c9bd2a5f12ad17 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b","kind":"obligation","title":"VLAREM II art. 4.1.8.1, § 5, 3° (version from 3 November 2026): for waste water sent for treatment to an external waste-water treatment plant, the annual environmental report is submitted with the forms 'identification data' (Identificatiegegevens) and 'water emissions' (Wateremissies) of the integrated annual environmental report (model in annex I to the decree of 2 April 2004)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ab6e9ae32706fd01536c7e4","versionStart":"2026-11-03","quote":"ART. 4.1.8.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","versionStart":"2026-11-03","passageId":"p-f9d0b6f5515eaa5a645745eb","quote":"§ 5. Het milieujaarverslag wordt ingediend door middel van de volgende deelformulieren van het integrale milieujaarverslag waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, is gevoegd:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9d0b6f5515eaa5a645745eb","versionStart":"2026-11-03","quote":"3° afvalwater afgevoerd voor zuivering in een externe afvalwaterzuiveringsinstallatie : het deelformulier « Identificatiegegevens » en het deelformulier « Wateremissies »;"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64."}],"actor":{"text":"The operator of a classified installation or activity under section 4.1.8 whose waste water is sent for treatment to an external waste-water treatment plant.","evidenceIds":["e2","e3"]},"action":{"text":"Submits the annual environmental report for that waste water with the 'identification data' form and the 'water emissions' form.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies to waste water sent for treatment to an external waste-water treatment plant.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 3 November 2026.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 4.1.8.1 and 4.1.8.2 are shown in the version 'vanaf 2026-11-03'. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both articles as (03/11/2026 - ...) in its table of contents, with no later or future version. The amending decree of 1 October 2026 and the scope of § 1, 1° and 4° and the yearly filing are stated in lk-481aff2f-35b0-4baa-b000-c1a54146f908. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Not settled by the text: § 5 lists the forms by case (1° installations of § 1, 2°, 4° and 5°; 2° those of § 1, 3°; 3° waste water sent to an external treatment plant; 4° production volumes for § 1, 4°), and it does not say how 3° combines with 1° or 2° for one installation, or whether it reaches an installation that falls under the section only through § 1, 1°. Whether a construction company's site discharges are 'waste water' for this purpose was not established.","The model forms of annex I to the decree of 2 April 2004 are not archived and were not read.","LR5 improvement 2026-12-24: split from the compound record lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined four rules with different triggers (art. 4.1.8.1 § 1, second subparagraph, 2°; § 2; § 5, 3°; and art. 4.1.8.2 § 2, already stated in lk-481aff2f-35b0-4baa-b000-c1a54146f908); this record states the forms of § 5, 3° for waste water sent to an external treatment plant. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92","evidenceIds":["e3"],"note":"Atomic successor: the forms of art. 4.1.8.1, § 5, 3°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e4","e5"],"note":"VLAREM II art. 4.1.8.1 is archived in the version from 3 November 2026, the day on which the Flemish Government decree of 1 October 2026 entered into force (art. 76, 2°). Art. 13 of that decree changed §§ 1 to 4 of the article, which decide who must report, but not § 5, 3°, so the choice of forms for waste water sent to an external plant probably applied earlier. The archive does not say from which reporting year the changed scope counts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c31d4114-cce0-466c-b7dd-a759c315cf58

- inputSha256: `6acea605eb474dc4c84f3c6cf2f5232dae1f903cfa71cb88464a2383fb70ceb2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6518232bcec7a36ed158dfcb (context), flemish-vlarem-ii-1995/p-c0690100b031bffcc5725bad (cited), flemish-vlarem-ii-1995/p-613c0deed116cd01a5462207 (context), flemish-vlarem-ii-1995/p-c073426029fb4a785714986b (context), flemish-vlarem-ii-1995/p-0029e68bef9e4282fe1655f4 (cited), flemish-vlarem-ii-1995/p-57b59c5a77873b7803c82c72 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-47c23c7fdf7a9dc103e3fcb0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7839e6c3a8d64656cae2c86f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-801afa35ca5e8496ebf6e99e (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-7c713d65709f70a733fbbbe7 (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-aedfcbde5aa31129adfea2b9 (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-97a102b3863ca2a53e76d23a (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c31d4114-cce0-466c-b7dd-a759c315cf58","kind":"obligation","title":"VLAREM II art. 4.1.7.2 § 3 (general conditions for classified installations, hazardous liquids; version from 23 February 2017): when one of the tanks that forms part of a group of tanks or drums standing in the same containment bund is repaired, that tank is surrounded throughout the repair period by a liquid-tight wall as high as the raised edge or walls surrounding the whole group","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c0690100b031bffcc5725bad","versionStart":"2017-02-23","quote":"ART. 4.1.7.2. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0029e68bef9e4282fe1655f4","versionStart":"2017-02-23","quote":"§ 3. In geval van herstelling van een der tanks die deel uitmaakt van een groep tanks of vaten opgesteld in éénzelfde inkuiping, moet deze tank gedurende de hele herstellingsperiode door een vloeistofdichte wand worden omringd, waarvan de hoogte gelijk is aan deze van de opstaande rand of muren die de hele groep omringt."},{"id":"e3","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7839e6c3a8d64656cae2c86f","quote":"Vanaf 1 juni 2015 worden in artikel 4.1.7.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 19 januari 1999, de volgende wijzigingen aangebracht:"},{"id":"e4","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7839e6c3a8d64656cae2c86f","quote":"2° de bepaling “en/of” wordt telkens vervangen door het woord “of”;"},{"id":"e5","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-aedfcbde5aa31129adfea2b9","versionStart":"2017-02-23","quote":"In artikel 4.1.7.2, § 1, eerste lid, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"}],"actor":{"text":"The operator of a classified installation (part 4 sets general conditions for classified installations) with a group of tanks or drums of hazardous liquids in one containment bund.","evidenceIds":["e1","e2"]},"action":{"text":"Surrounds the tank under repair with a liquid-tight wall as high as the raised edge or walls around the whole group.","evidenceIds":["e2"]},"conditions":[{"text":"A tank that forms part of a group of tanks or drums placed in the same bund is being repaired.","evidenceIds":["e2"]}],"timing":[{"text":"Throughout the whole repair period; article version from 23 February 2017.","evidenceIds":["e2","e1"]}],"limitations":["The 'unless otherwise provided in the applicable regulation or the permit' reservation is written in § 1; the text does not say whether it also covers § 3. Art. 3.2.3.3 (transitional rule for existing storage) names §§ 1 and 2 of this article, not § 3; its effect on § 3 was not assessed.","The text does not say who carries out the repair; the duty is read as the operator's because part 4 sets conditions for the operation of classified installations.","Other paragraphs of art. 4.1.7.2 are in separate records: § 1 bund placement and construction (lk-a89dab3c-4541-4595-8624-7d51518c6f44), § 2 bund capacity (lk-594059e4-3e46-4f47-a442-169ed56ec68f), § 3 liquid-tight wall during repair (lk-c31d4114-cce0-466c-b7dd-a759c315cf58) and § 4 liquids allowed in one bund (lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1).","Sectoral conditions (for example chapter 5.6 on flammable liquids or chapter 5.17 on dangerous products) may provide otherwise; they were not read for this record. Which storage is a classified installation (VLAREM I classification list) was not checked here.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2017-02-23 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists art. 4.1.7.2 (23/02/2017 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-f614f379-7ba4-4fec-a9f3-a280855a309d after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) and a GPT-6.2 review found that it joined separately applicable paragraphs of art. 4.1.7.2 and omitted § 4; this record states § 3 only. Quotations re-checked against the archived text of art. 4.1.7.2 (version from 23 February 2017).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f614f379-7ba4-4fec-a9f3-a280855a309d","evidenceIds":["e2"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e3","e4","e5","e6"],"note":"Art. 4.1.7.2, § 3 VLAREM II. Art. 64 of the Flemish decree of 16 May 2014 replaced \"en/of\" by \"of\" throughout the article from 1 June 2015; the version from 23 February 2017 changed only the first paragraph of § 1. The repair rule may be older, but no earlier full text is archived. For storage that already existed, stricter CLP-related rules applied only from 1 June 2016 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa

- inputSha256: `855933f0b5c36641d9e53946565f05db7e950cebc2734cd60fe2f8748250c4a4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cd95106dffec1588818dde70 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (cited), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-permit-government-decree-2015/p-b9baf9979fff845ff76d7256 (context), flemish-permit-government-decree-2015/p-4c98356f99a2da63cb233fcc (cited), flemish-permit-government-decree-2015/p-77474c0f6836562cba0875e5 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-9573e999aacb4266bb4b7893 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-d231159b672c06a6c6ab57cd (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-1d140083a3bf72959ba7b67e (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa","kind":"obligation","title":"VLAREM II art. 5.17.3.3.16: a store of dangerous gases in fixed tanks in the scope of subsection 5.17.3.3 (not a store existing on 1 May 1999) may not be put into service before the operator holds a report of an environmental expert in the discipline of containers for gases or dangerous substances showing that it meets the decree and the permit conditions; the operator keeps the tank's approval certificate and the examination report available to the mayor and the supervising authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e6c12d37dc06a8a44cb0ee7","versionStart":"2017-02-23","quote":"De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e6c12d37dc06a8a44cb0ee7","versionStart":"2017-02-23","quote":"De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e6c12d37dc06a8a44cb0ee7","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.16. (vanaf 2017-02-23)"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c98356f99a2da63cb233fcc","versionId":"1284035","versionStart":"2017-02-23","quote":"In artikel 5.17.3.3.16, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-d231159b672c06a6c6ab57cd","quote":"waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de milieuvergunning."},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"}],"actor":{"text":"Operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2) in the scope of subsection 5.17.3.3, that is, not a store existing on 1 May 1999.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Hold the expert's compliance report before putting the store into service, and keep the tank approval certificate and the examination report available to the mayor and the supervising authority.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Subsection 5.17.3.3 applies without prejudice to the royal decree of 21 October 1968 on stores of liquefied commercial propane, commercial butane or their mixtures in fixed unrefrigerated tanks, as amended by later royal decrees.","evidenceIds":["e7"]}],"exceptions":[{"text":"Stores existing on 1 May 1999 are outside subsection 5.17.3.3 except as provided in art. 5.17.3.3.17, whose list of applicable provisions does not include art. 5.17.3.3.16; for those stores art. 5.17.3.3.17, 4° separately requires the operator to keep any approval certificate of the tank and the examination report available to the mayor and the supervising authority.","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Before the store is put into service.","evidenceIds":["e1"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.17.3.3.16 with the version '23/02/2017 - ...'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.17.3.3.16 and art. 5.17.3.3.17 in its table of contents only with the version '23/02/2017 - ...' and art. 5.17.3.3.1 with the version '04/10/2014 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Applies to the stores in scope of subsection 5.17.3.3 (art. 5.17.3.3.1, listed with the version '04/10/2014 - ...'); stores existing on 1 May 1999 follow only the provisions listed in art. 5.17.3.3.17 and its own requirements 1° to 4°, which are not claimed here beyond the exception stated. How long the report and certificate must be kept is not stated in this article.","The federal royal decree of 21 October 1968 on stores of liquefied commercial propane, commercial butane or their mixtures in fixed unrefrigerated tanks, which art. 5.17.3.3.1 § 1 preserves, is archived as a Justel copy (propane-butane-stores-royal-decree-1968, text updated to 28 July 2005). Its publisher note says that it was repealed for the Flemish Community by a Flemish executive decree of 7 January 1992 (art. 813, 5°, from 1 January 1993) and that this decree was annulled by Council of State judgment no. 52.260 of 16 March 1995, not published in the Official Gazette. Its art. 14.2 also requires the operator to keep the approval certificates and examination reports available to the mayor and the competent technical official. Its current force in the Flemish Region and how it relates to art. 5.17.3.3.16 are not settled here.","LR5 improvement 2026-12-24: the exclusion of stores existing on 1 May 1999 (art. 5.17.3.3.1 § 2, e4) is now stated in the actor and as an exception with the art. 5.17.3.3.17 list and its 4° (e5, e6), and the § 1 reservation of the royal decree of 21 October 1968 as a condition (e7); the force statement now cites the 13 December 2026 consolidation.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e8","e9","e10","e11"],"note":"Art. 5.17.3.3.16 VLAREM II, version from 23 February 2017, when the report had to show compliance with the environmental permit in the place of the \"milieuvergunning\" (Flemish decree of 27 November 2015). The same rule with the old permit name applied from 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f

- inputSha256: `a95394412aff8ea2a4cb3e8daa4f26d08d0f143a2280e0026736868b4cc50c28`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cf269740a315d1ba46418cc0 (context), flemish-vlarem-ii-1995/p-b8f16aefaeada2b9395b98f4 (cited), flemish-vlarem-ii-1995/p-a430c144d87dbdee2cd50dd1 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-59c07e5d54f14ca5e0d77278 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-bc56fe7802fbeb11062cfd4a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-1c3c24829532e6fa3be268a8 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f","kind":"obligation","title":"VLAREM II art. 6.5.5.4, second paragraph (chapter 6.5, private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling; version from 1 January 2025): if pollution occurs or a leak is found or suspected, all measures to limit the damage and disturbance to the environment are taken without delay; if further pollution of soil and groundwater cannot be stopped immediately, the storage installation is taken out of use and the tank is cleaned and emptied, and in that case the supervisor is warned immediately and, for tanks in a water-catchment area or a protection zone of type I, II or III of groundwater extractions intended for public water supply, also the drinking-water company concerned","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"ART. 6.5.5.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"Indien zich een verontreiniging voordoet of lekkage vastgesteld of vermoed wordt, dienen onverwijld alle maatregelen genomen om de schade en verstoring van het milieu te beperken."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"Indien verdere verontreiniging van bodem en grondwater niet onmiddellijk tegengehouden kan worden, wordt de opslaginstallatie buiten gebruik gesteld en wordt de houder gereinigd en geledigd. In dit laatste geval wordt de toezichthouder, en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook de betrokken drinkwatermaatschappij, onmiddellijk verwittigd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"De exploitant dient er zorg voor te dragen dat de opslaginstallatie steeds in goede staat van werking en onderhoud verkeert"},{"id":"e7","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-bc56fe7802fbeb11062cfd4a","versionStart":"2025-01-01","quote":"In artikel 6.5.5.4 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, worden de volgende wijzigingen aangebracht:"},{"id":"e8","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-bc56fe7802fbeb11062cfd4a","versionStart":"2025-01-01","quote":"1° in het tweede lid worden tussen de woorden “de houder” en het woord “geledigd” de woorden “gereinigd en” ingevoegd"},{"id":"e9","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"The operator of a private heating-oil storage installation under chapter 6.5 (the second paragraph is written in the passive; the first paragraph of the article names the operator, 'de exploitant').","evidenceIds":["e6","e4","e2","e3"]},"action":{"text":"Takes without delay all measures to limit the damage and disturbance to the environment.","evidenceIds":["e4"]},"conditions":[{"text":"Trigger: pollution occurs, or a leak is found or suspected.","evidenceIds":["e4"]},{"text":"If further pollution of soil and groundwater cannot be stopped immediately: the storage installation is taken out of use and the tank is cleaned and emptied, and the supervisor ('toezichthouder') is warned immediately.","evidenceIds":["e5"]},{"text":"In that last case, for tanks in a water-catchment area or a protection zone of type I, II or III of groundwater extractions intended for public water supply, the drinking-water company concerned is also warned immediately.","evidenceIds":["e5"]}],"timing":[{"text":"Measures without delay ('onverwijld'); warnings immediately ('onmiddellijk'); article version from 1 January 2025.","evidenceIds":["e4","e5","e1"]}],"limitations":["The paragraph does not name the duty-holder; it is read as the operator's because the article's first paragraph names the operator. Notification or remediation duties under the Soil Decree may apply separately and were not checked. Which zones are water-catchment areas or protection zones is not defined in this article and was not checked.","Other paragraphs of art. 6.5.5.4 are in separate records: upkeep and marking plate (lk-d2a01470-0c92-4018-870b-32f6f757d15f), pollution or leak response (lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f) and reuse after repair (lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82).","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and that serve to heat a building used mainly as a dwelling (art. 6.5.1.1); whether a given installation falls under chapter 6.5 or a classified regime was not checked. A heating contractor or installer working on a client's tank is not named as the duty-holder.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2025-01-01 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists arts. 6.5.5.4 and 6.5.1.1 (01/01/2025 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-f6491bee-c879-4e17-a4c8-298de71c1978 after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) found that it joined three duties of art. 6.5.5.4 with different triggers; this record states the second paragraph only, now with the qualifier that the protection zones are those of groundwater extractions intended for public water supply. Quotations re-checked against the archived text of arts. 6.5.5.4 and 6.5.1.1 (version from 1 January 2025).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f6491bee-c879-4e17-a4c8-298de71c1978","evidenceIds":["e4","e5"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e7","e8","e9"],"note":"Art. 6.5.5.4, second paragraph VLAREM II, version from 1 January 2025. Art. 63, 1° of the Flemish decree of 6 September 2024 added the cleaning of the tank and the warning to the drinking-water company. The other measures applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-da869569-47a9-4349-a4ba-d0e85838fd20

- inputSha256: `31c4f9e6aa7a67d66ae4c2fb811493d10028bfe1f17991aa5cc7966ad6e3e89f`
- dependencyDigests: `{"lk-b380981e-24ca-42cd-a683-95e77faaf170": "9fc9117c7229ee2c07eef530c2a886dec22efb13d4ae544a44ce39e48839adc3", "lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5": "272ddab096122686430517e4cccf096e6774bd89aeb83664cfd64e760376a3e2"}`
- passages: flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-38d0ed5c817b306df9cbf997 (context), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (cited), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (context), flemish-vlarem-ii-1995/p-f49ea190a66ab053235f03ab (context), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (cited), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-e05dee7b198202cc361d4e65 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-b676a91dc5a6ee89cc2251b3 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-3c27fd37ca4567bcf068f208 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-d662304ef38718d482b98013 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-8da3ef28a6ed45f73dcf409a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-ff341806cdbf251482f1705d (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-8e1d8b37645c63ceb22ed5d2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-49efa7a1972290509f95e658 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-563800b3cfc8e5b3ae735a3b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da869569-47a9-4349-a4ba-d0e85838fd20","kind":"exception","title":"VLAREM II art. 5.6.1.2.11 § 5 and art. 5.17.4.2.11 § 6 (existing underground tanks, versions from 1 January 2025): a leak-detection system is not compulsory for an existing tank inside a water-catchment area or protection zone with an individual water capacity below 5,000 l (for dangerous liquids: group 2 only), nor outside such zones below 10,000 l for flammable liquids and group 2 dangerous liquids or below 5,000 l for group 1 dangerous liquids","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21b3ce47e643b0f82c0add35","versionStart":"2025-01-01","quote":"§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21b3ce47e643b0f82c0add35","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-435c3cb5be66d57deba089f5","versionStart":"2025-01-01","quote":"§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-435c3cb5be66d57deba089f5","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:\n1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;\n2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e15","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-b676a91dc5a6ee89cc2251b3","versionStart":"2025-01-01","quote":"3° in paragraaf 5, eerste lid, wordt het woord “lekdetectie” vervangen door het woord “lekdetectiesysteem”;"},{"id":"e16","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-8da3ef28a6ed45f73dcf409a","versionStart":"2025-01-01","quote":"3° in paragraaf 6, eerste lid, wordt het woord “lekdetectie” vervangen door het woord “lekdetectiesysteem”;"},{"id":"e17","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."},{"id":"e18","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-49efa7a1972290509f95e658","quote":"is het niet verplicht om de houder uit te rusten met een lekdetectie."}],"actor":{"text":"Operator of an existing underground tank for flammable liquids (art. 5.6.1.2.11) or for dangerous liquids of group 1 or 2 (art. 5.17.4.2.11), existing in the sense of § 1 of those articles.","evidenceIds":["e2","e8"]},"action":{"text":"Need not equip the existing tank with a leak-detection system when it falls below the capacity thresholds.","evidenceIds":["e2","e3","e8","e9"]},"conditions":[{"text":"Inside a water-catchment area or protection zone: individual water capacity below 5,000 l (for dangerous liquids, only group 2 liquids).","evidenceIds":["e2","e8"]},{"text":"Outside such zones: below 10,000 l for flammable liquids and group 2 dangerous liquids; below 5,000 l for group 1 dangerous liquids.","evidenceIds":["e3","e9"]}],"exceptions":[{"text":"When an existing tank is replaced, the new tank meets all rules of the decree except the separation distances (art. 5.6.1.2.11 § 6, art. 5.17.4.2.11 § 7); the exemption is written for existing tanks.","evidenceIds":["e13","e14"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e7"]}],"quantities":[{"text":"Thresholds of 5,000 l and 10,000 l individual water capacity.","evidenceIds":["e2","e3","e8","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.11 and 5.17.4.2.11 are shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.6.1.2.11 and 5.17.4.2.11 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","The leak-detection exemptions for underground tanks first classified on 1 June 2015 (art. 5.6.1.2.12 § 3 and art. 5.17.4.2.12 § 3) are stated in lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca and lk-d940895f-b24d-49ae-ba12-21b6525e7737, not here. Art. 5.17.4.2.11 § 6 has no exemption for group 3 dangerous liquids, and no exemption for group 1 inside the zones. Whether a tank is an existing tank depends on permit history Flie cannot verify.","LR5 improvement 2026-12-24: narrowed to the existing-tank exemptions of art. 5.6.1.2.11 § 5 and art. 5.17.4.2.11 § 6, because the art. 5.6.1.2.12 § 3 and 5.17.4.2.12 § 3 exemptions (former evidence e4-e6 and e10-e12) are held by the active records named above; the replacement rule (e13, e14) and typed edges to the retrofit duty (lk-b380981e-24ca-42cd-a683-95e77faaf170) and the existing-tank definition (lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5) were added.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"EXCEPTION_TO","target":"lk-b380981e-24ca-42cd-a683-95e77faaf170","evidenceIds":["e2","e8"],"note":"Exempts small existing tanks from the leak-detection part of the existing-tank retrofit duty of art. 5.6.1.2.11 § 4 and art. 5.17.4.2.11 § 5."},{"type":"DEPENDS_ON","target":"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5","evidenceIds":["e2","e8"],"note":"Which tanks are existing tanks is defined in § 1 (and for group 3 § 2) of the same articles."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e15","e16","e17","e18"],"note":"Art. 5.6.1.2.11, § 5 and art. 5.17.4.2.11, § 6 VLAREM II, versions from 1 January 2025, when arts. 15 and 40 of the Flemish decree of 6 September 2024 replaced \"lekdetectie\" by \"lekdetectiesysteem\". The exemption was the same in substance from 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e402136b-c00f-49e4-83a6-37285d059bd8

- inputSha256: `58da01c445c3a6ffd81851b03d50ae0ca75b785be8701594addc9df505d88c38`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e402136b-c00f-49e4-83a6-37285d059bd8","kind":"obligation","title":"Besluit Vlaamse Codex Wonen art. 5.189 § 2, fourth and fifth paragraphs (version from 1 January 2026): where replacing exterior joinery with glazing or placing solid exterior doors (category 3°, a) and b)) needs no permit or notification and the joinery is placed in a living room, bedroom, study, playroom or similar room, the works must meet either the air-supply requirements of annex IX of the Energiebesluit for those rooms or the minimum ventilation provisions of part IX.2 of annex 18/4 of the ministerial decree of 28 December 2018; the minister sets the proof","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:\n1° aan de luchttoevoereisen vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;\n2° aan de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat aan de eisen vermeld in het vierde lid is voldaan."}],"actor":{"text":"Applicant for the allowance; the joinery installer provides the ventilation that makes the works eligible.","evidenceIds":["e1","e2"]},"action":{"text":"Window or door replacement in habitable rooms without a permit or notification counts only if air supply or minimum ventilation requirements are met.","evidenceIds":["e1"]},"conditions":[{"text":"Only for category 3°, a) and b) works that need no permit and no notification under the VCRO, placed in a living room, bedroom, study, playroom or analogous room.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.189 is shown in its version from 1 January 2026 (version ID 1535853). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","Annex IX of the Energiebesluit, annex 18/4 of the ministerial decree of 28 December 2018 and the ministerial rule on proof were not read; the technical content of the requirements is unknown here.","Flie may show the office that ventilation evidence may be needed for such a job; it must not decide that the requirement is met.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.189 of the Flemish Housing Code Decree of 11 September 2020, which holds both quoted paragraphs of § 2. The amending decree is not archived, so it is not verified whether the ventilation condition stood in an earlier wording or which text covers earlier applications."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f27039f0-5b21-4326-aae1-00713850c28e

- inputSha256: `17fc12dff673d9b6b67339d8f3859f18ff59f0ce17620f7ffdb16b69e41914a5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (cited), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (cited), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (context), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (cited), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (cited), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (context), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (cited), flemish-vlarem-ii-1995/p-3b4c56c273ebedf1806dface (context), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (cited), flemish-vlarem-ii-1995/p-d015b3353cb10402ca09004f (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-5172b14949b8179cf9cb36f8 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-0598643e2fc05bc42a234921 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-170185db9c0f66f99c3d6776 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-41ff509fc2d988a58e80a725 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-4a2bd3c2131939975fa419b6 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-053957c6891e92c60c67b777 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-62961c6daaf1df21c416b9ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-9adf76b5dc313fce34c0366f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-4a1e5a49ccc6cfbf73debdcf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f27039f0-5b21-4326-aae1-00713850c28e","kind":"deadline","title":"VLAREM II arts. 5.6.1.2.8 § 1 and 5.17.4.2.8 § 1 (underground tanks for flammable and dangerous liquids, versions from 1 January 2025): the installation undergoes a limited inspection at least every year for tanks inside water-catchment areas and protection zones and every two years for tanks elsewhere, covering where relevant the listed elements (documents, overfill system, water and sludge, visible contamination, visible parts, cathodic protection, leak detection, a tightness test for the tanks named in art. 5.6.1.2.11 § 5 or 5.17.4.2.11 § 6, the hydrocarbon separator and, for dangerous liquids, vapour recovery)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0b761213e52dbe9459354ca","versionStart":"2025-01-01","quote":"§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden, wordt de installatie onderworpen aan een beperkt onderzoek. Dat beperkte onderzoek omvat de volgende elementen als die relevant zijn:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0b761213e52dbe9459354ca","versionStart":"2025-01-01","quote":"1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;\n2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;\n3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, conform artikel 5.6.1.2.8, §2, 5°, uitgevoerd;\n4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4);\n5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;\n6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;\n7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;\n8° een dichtheidsbeproeving conform punt 5° van paragraaf 2 van dit artikel op de houders, vermeld in artikel 5.6.1.2.11, §5.\n9° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f944a07956ca007ccff8f119","versionStart":"2025-01-01","quote":"§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden wordt de installatie onderworpen aan een beperkt onderzoek, omvattende indien relevant:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f944a07956ca007ccff8f119","versionStart":"2025-01-01","quote":"8° de controle op de doeltreffendheid van de voorzieningen ten behoeve van damprecuperatie;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","versionStart":"2025-01-01","passageId":"p-b6ab68ec5b9a37883d709caf","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","versionStart":"2025-01-01","passageId":"p-04520f92d1dcb01a7a7d1822","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank."},{"id":"e9","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-0598643e2fc05bc42a234921","versionStart":"2025-01-01","quote":"In artikel 5.6.1.2.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 3 mei 2019, worden de volgende wijzigingen aangebracht:"},{"id":"e10","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-0598643e2fc05bc42a234921","versionStart":"2025-01-01","quote":"2° in paragraaf 1, 1°, worden tussen het woord “conformiteit” en de zinsnede “, in het attest” de woorden “of het verslag van de controle op de bouw” ingevoegd;"},{"id":"e11","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-4a2bd3c2131939975fa419b6","versionStart":"2025-01-01","quote":"In artikel 5.17.4.2.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 3 mei 2019, worden de volgende wijzigingen aangebracht:"},{"id":"e12","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-4a2bd3c2131939975fa419b6","versionStart":"2025-01-01","quote":"“2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;”;"},{"id":"e13","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-9adf76b5dc313fce34c0366f","quote":"Art. 5.6.1.2.8. §1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden"}],"actor":{"text":"Operator of a classified underground tank installation for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4); the paragraph is worded in the passive and names the operator only for giving access to the documents.","evidenceIds":["e2","e3","e5"]},"action":{"text":"Has the installation undergo a limited inspection at the stated interval and gives access to the documents to be inspected.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"Art. 5.6.1.2.8 § 1: the limited inspection covers, where relevant, inspection of the environmental permit or acknowledgement, the declaration of conformity or construction-check report, the placement-check certificate and the previous periodic inspection report (the operator gives access); the overfill system; water and sludge in a single-walled liquid-fuel tank where possible without uncovering it, otherwise a tightness test under § 2, 5°; visible or organoleptic contamination at the surface outside the tank; the state of the visible external parts; any cathodic protection or corrosion monitoring; the leak-detection system; a tightness test under § 2, 5° on the tanks named in art. 5.6.1.2.11, § 5; and the hydrocarbon separator.","evidenceIds":["e3"]},{"text":"Art. 5.17.4.2.8 § 1 has the same wording for the interval and adds, as 8°, the check of the vapour-recovery provisions; its tightness test (9°) concerns the tanks named in art. 5.17.4.2.11, § 6, and the separator is 10°.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Outside water-catchment areas and protection zones the periods of §§ 1 and 2 may be departed from when a control method is used that allows the tank's quality state and remaining minimum service life to be estimated (§ 3, first subparagraph of both articles, with the recognition by the Environment department stated in lk-e27b644b-d2d5-48c6-ab60-229cafd9633e).","evidenceIds":["e7","e8"]}],"timing":[{"text":"At least every year for tanks inside water-catchment areas and protection zones, every two years for tanks in other areas.","evidenceIds":["e2","e5"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.8 and 5.17.4.2.8 are shown in the version 'vanaf 2025-01-01'. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both articles as (01/01/2025 - ...) in its table of contents, with no later or future version. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","The general inspection of § 2, which includes this limited inspection, is stated in lk-aca556d1-07ca-47a9-8593-559e4cec323b. The quoted list of art. 5.17.4.2.8 § 1 is stated by its differences from art. 5.6.1.2.8 § 1; only the opening sentence and 8° of art. 5.17.4.2.8 § 1 are quoted.","Paragraph 4 of both articles (inspections by an environmental expert, a competent expert or, for heating storage, a recognised fuel-oil technician; corrosion checks with a soil-corrosion expert; p-3b4c56c273ebedf1806dface, p-d015b3353cb10402ca09004f) was read as context and not quoted. The end of service life and its extension (§ 3, second and third subparagraphs) are stated in lk-1644167d-c14d-4d52-9ea0-b28ba0344edd.","For Flie: an asset record could hold the last inspection date and the zone status entered by the office and show when the next limited inspection falls; it must not determine the zone or certify the tank.","LR5 improvement 2026-12-24: split from the compound record lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined the limited inspection of § 1 and the general inspection of § 2; this record states the limited inspection of § 1 of both articles, kept together as in the corpus records on § 3, with their differences stated, and the § 3 departure outside water-catchment areas and protection zones as an exception. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be","evidenceIds":["e2","e5"],"note":"Atomic successor: the limited inspection of § 1 of arts. 5.6.1.2.8 and 5.17.4.2.8."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e9","e10","e11","e12","e13","e14"],"note":"Art. 5.6.1.2.8, § 1 and art. 5.17.4.2.8, § 1 VLAREM II, versions from 1 January 2025. Arts. 12 and 37 of the Flemish decree of 6 September 2024 changed the list of items to inspect (construction-check report, working of the overfill system). The interval of one or two years already applied from 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f51d4aae-173d-469a-9f58-68b2b561dcc1

- inputSha256: `aae272e22befa14b5d90fb5a3edf3e3a73b34b654d012b6a570f6be7dddb66a6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-331b2274535fbb4520fc2a3f (context), flemish-vlarem-ii-1995/p-42346bc451cc6d84066dafe1 (cited), flemish-vlarem-ii-1995/p-8b8d94daf02c3fa770fadd97 (cited), flemish-vlarem-ii-1995/p-98f4cfe41fe103718b5d4037 (context), flemish-vlarem-ii-1995/p-e34df77c3fc8ae915b09fe24 (cited), flemish-vlarem-ii-1995/p-ddf0de2f9790279597933031 (cited), flemish-vlarem-ii-1995/p-b9ff6bea8141a2cec9e1897e (context), flemish-vlarem-ii-1995/p-25899327a8da70b915a15994 (cited), flemish-vlarem-ii-1995/p-0ac84703a9f7f2fadcf00d22 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (context), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-fe7223c8d77071559d2b125a (context), flemish-vlarem-ii-1995/p-fee501086fc19440841a13c0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-e68e09d700907e83e0c0fe3a (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6bb01cb5461e3845f654b35d (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-b611617a9da70294d6519552 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f51d4aae-173d-469a-9f58-68b2b561dcc1","kind":"obligation","title":"VLAREM II art. 5.16.1.5 § 1 (chapter 5.16, installations for gases of rubric 16) and art. 5.17.3.1.5 § 1 (section 5.17.3, stores of dangerous gases of rubric 17.1.2), both in the version from 1 June 2015: the electrical installations, appliances and lighting appliances meet the rules of the Code of Well-being at Work and of the AREI (General Regulation on Electrical Installations), in particular the articles on spaces where an explosive atmosphere can form","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42346bc451cc6d84066dafe1","versionStart":"2015-06-01","quote":"ART. 5.16.1.5. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e34df77c3fc8ae915b09fe24","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.5. (vanaf 2015-06-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-25899327a8da70b915a15994","versionStart":"2015-06-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8b8d94daf02c3fa770fadd97","versionStart":"2015-06-01","quote":"§ 1. De elektrische installaties, toestellen en verlichtingstoestellen moeten beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ddf0de2f9790279597933031","versionStart":"2015-06-01","quote":"§1. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties, in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan."},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-6bb01cb5461e3845f654b35d","quote":"Art. 5.17.3.1.5. §1. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties"}],"actor":{"text":"The operator of an installation of rubric 16 of the classification list (chapter 5.16, installations for gases) or of rubric 17.1.2 (section 5.17.3, stores of dangerous gases).","evidenceIds":["e3","e4"]},"action":{"text":"Makes the electrical installations, appliances and lighting appliances meet the Code of Well-being at Work and the AREI, in particular their articles on spaces where an explosive atmosphere can form.","evidenceIds":["e5","e6"]},"timing":[{"text":"Article versions from 1 June 2015.","evidenceIds":["e1","e2"]}],"limitations":["The Code of Well-being at Work and the AREI are referred to, not restated; their content was not read for this record, and Flie must not judge AREI conformity.","Other paragraphs of arts. 5.16.1.5 and 5.17.3.1.5 are in separate records: § 1 electrical conformity with the Code of Well-being at Work and the AREI (lk-f51d4aae-173d-469a-9f58-68b2b561dcc1), § 2 conformity with the royal decree of 26 March 2003 (lk-a20e0bcc-f28f-4382-961a-133198557bbd), § 3 equipotential bonding with GHS02 gases (lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246) and § 4 keeping the inspection certificates and zoning plan (lk-968f587f-38f2-4304-9bf1-ee3089524766).","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2015-06-01 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists arts. 5.16.1.5, 5.17.3.1.5, 5.16.1.1 and 5.17.3.1.1 (01/06/2015 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-f765182f-6f7b-4930-b588-161199192f4a after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) found that it joined four separately amendable duties of two articles; this record states § 1 only for both articles, each cited directly. Quotations re-checked against the archived text of arts. 5.16.1.5, 5.17.3.1.5, 5.16.1.1 and 5.17.3.1.1 (version from 1 June 2015).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f765182f-6f7b-4930-b588-161199192f4a","evidenceIds":["e5"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e2","e7","e8"],"note":"Art. 5.16.1.5, § 1 and art. 5.17.3.1.5, § 1 VLAREM II, both in their versions from 1 June 2015. Art. 5.17.3.1.5 was new from that date (art. 265 of the Flemish decree of 16 May 2014). Art. 201 of the same decree did not change § 1 of art. 5.16.1.5, so for gas installations of rubric 16 the rule may be older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-2c9047916b07c128dbfefba0 (context by lk-336df6da-d3b8-490f-9396-6f829a7cb066, lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8, lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
§ 3. In geval van schending van een milieuvoorwaarde inzake geïntegreerde preventie en bestrijding van verontreiniging, inzake voorkoming of beperking van emissies in lucht, water en bodem of inzake voorkoming van het ontstaan van afvalstoffen, brengt de exploitant van een inrichting die onder het toepassingsgebied valt van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies en emissies uit de veehouderij (geïntegreerde preventie en bestrijding van verontreiniging), de toezichthouder daarvan onmiddellijk op de hoogte en treft de exploitant onmiddellijk de nodige maatregelen om ervoor te zorgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.
Als de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien, als die bij de exploitant bekend is, onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de mens en het milieu af te wenden of te herstellen.
Als de schending van een milieuvoorwaarde, vermeld in het eerste lid, een direct gevaar voor de menselijke gezondheid oplevert of als ze onmiddellijke en aanzienlijk nadelige gevolgen voor het milieu dreigt te hebben, stopt de exploitant de exploitatie van de inrichting, vermeld in het eerste lid, of het deel ervan onmiddellijk, tenzij de door de exploitant genomen maatregelen vermeld in het eerste lid en de eventuele aanvullende door de toezichthouder opgelegde maatregelen waarborgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.
```

### flemish-vlarem-ii-1995 p-0ab6e9ae32706fd01536c7e4 (cited by lk-336df6da-d3b8-490f-9396-6f829a7cb066, lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8, lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
ART. 4.1.8.1. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-d6bd304a5dc71b13e1501ae1 (cited by lk-336df6da-d3b8-490f-9396-6f829a7cb066, lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8, lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
§ 1. De bepalingen van deze afdeling zijn getroffen ter gedeeltelijke uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
De bepalingen van deze afdelingen zijn van toepassing op :
1° een ingedeelde inrichting of activiteit, ingedeeld in de eerste klasse waarvoor verplichtingen inzake zelfcontrole gelden die voortkomen uit de omgevingsvergunning;
2° een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten voor ten minste één relevante verontreinigende stof in het beschouwde jaar groter is dan de drempelwaarden, vermeld in de overzichtstabel van verontreinigende stoffen in de deelformulieren «Luchtemissies » en « Wateremissies » van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag. Voor de lozing van afvalwater, ongeacht of dat wordt afgevoerd voor zuivering in externe afvalwaterzuiveringsinstallaties, geldt de verplichting pas vanaf een vergund of werkelijk geloosd debiet van meer dan 1 m3 per uur, 10 m3 per dag en/of 250 m3 per maand. Ingeval het werkelijk geloosde debiet maar niet het vergunde debiet onder dit minimumdrempel ligt, moet het werkelijk geloosde debiet gestaafd worden aan de hand van debietmetingen. Als de totale emissie alleen met een bepaalde onzekerheidsmarge bekend is, moet het maximum binnen de onzekerheidsmarge vergeleken worden met die drempelwaarden om uit te maken of de bepalingen van deze afdeling van toepassing zijn op de inrichting;
3° een ingedeelde inrichting of activiteit met een totaal finaal energiegebruik van tenminste 0,1 petajoule per jaar;
4° een ingedeelde inrichting of activiteit waarvan een of meer inrichtingen of activiteiten aangeduid zijn met een M1 of M2 in de zesde kolom van de indelingslijst;
5° een ingedeelde inrichting of activiteit met een opslagcapaciteit voor stuivende stoffen van meer dan 50.000 m2 grondoppervlakte, inrichtingen met een gemiddelde overslaghoeveelheid van stuivende stoffen over de drie voorgaande kalenderjaren van meer dan 700 000 ton per jaar en inrichtingen met een verwachte overslaghoeveelheid van stuivende stoffen van meer dan 700 000 ton per jaar.
```

### flemish-vlarem-ii-1995 p-eb3537e571214dd8a41c2adb (cited by lk-336df6da-d3b8-490f-9396-6f829a7cb066, lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
§ 2. Als een ingedeelde inrichting of activiteit overeenkomstig §1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel. De exploitant moet daarvan het bewijs kunnen leveren aan de toezicht­houdende overheid die de termijn maximaal kan ver­korten tot 2 jaar.
```

### flemish-vlarem-ii-1995 p-d5d3a29ff1094f57c352f361 (context by lk-336df6da-d3b8-490f-9396-6f829a7cb066)

```text
ART. 4.1.8.2. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-23a7cb43c440f50a1fb0f521 (cited by lk-336df6da-d3b8-490f-9396-6f829a7cb066)

```text
§1. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, vult jaarlijks in het jaar dat volgt op het kalenderjaar waarop het jaarverslag betrekking heeft, het milieujaarverslag in via de digitale rapporteringstoepassing.
```

### flemish-vlarem-ii-1995 p-e470ba957c0325a64d136143 (context by lk-336df6da-d3b8-490f-9396-6f829a7cb066)

```text
§2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, §1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, §1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-e96adc33059c2333115452c6 (context by lk-336df6da-d3b8-490f-9396-6f829a7cb066)

```text
ART 12. (vanaf 2026-11-03)
In artikel 4.1.5.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 1 wordt een tweede lid toegevoegd, dat luidt als volgt:
“Monitoringresultaten worden op zodanige wijze geregistreerd, verwerkt en gepresenteerd dat de bevoegde autoriteit de naleving van de vergunningsvoorwaarden eenvoudig kan controleren.”;
2° paragraaf 3 wordt vervangen door wat volgt:
“§3. In geval van schending van een milieuvoorwaarde inzake geïntegreerde preventie en bestrijding van verontreiniging, inzake voorkoming of beperking van emissies in lucht, water en bodem of inzake voorkoming van het ontstaan van afvalstoffen, brengt de exploitant van een inrichting die onder het toepassingsgebied valt van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies en emissies uit de veehouderij (geïntegreerde preventie en bestrijding van verontreiniging), de toezichthouder daarvan onmiddellijk op de hoogte en treft de exploitant onmiddellijk de nodige maatregelen om ervoor te zorgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.
Als de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien, als die bij de exploitant bekend is, onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de mens en het milieu af te wenden of te herstellen.
Als de schending van een milieuvoorwaarde, vermeld in het eerste lid, een direct gevaar voor de menselijke gezondheid oplevert of als ze onmiddellijke en aanzienlijk nadelige gevolgen voor het milieu dreigt te hebben, stopt de exploitant de exploitatie van de inrichting, vermeld in het eerste lid, of het deel ervan onmiddellijk, tenzij de door de exploitant genomen maatregelen vermeld in het eerste lid en de eventuele aanvullende door de toezichthouder opgelegde maatregelen waarborgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-652395a368d8d4b270640c81 (cited by lk-336df6da-d3b8-490f-9396-6f829a7cb066)

```text
ART 13. (vanaf 2026-11-03)
In artikel 4.1.8.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 26 juni 1996 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 juni 2023, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt in het eerste lid tussen de woorden “getroffen ter” en de zinsnede “uitvoering van titel III van het decreet van 5 april 1995” het woord “gedeeltelijke” ingevoegd;
2° in paragraaf 1, tweede lid, wordt punt 1° opnieuw opgenomen in de volgende lezing:
“1° een ingedeelde inrichting of activiteit, ingedeeld in de eerste klasse waarvoor verplichtingen inzake zelfcontrole gelden die voortkomen uit de omgevingsvergunning;”;
3° in paragraaf 1, tweede lid, wordt in punt 2° de zinsnede “elke ingedeelde inrichting of activiteit, die al dan niet deel uitmaakt van een milieutechnische eenheid, waarvan de totale emissie, afkomstig van de inrichtingen of activiteiten” vervangen door de woorden “een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten”;
4° in paragraaf 1, tweede lid, worden in punt 3° de woorden “alle inrichtingen” vervangen door de woorden “een ingedeelde inrichting of activiteit”;
5° in paragraaf 1, tweede lid, wordt punt 4° vervangen door wat volgt:
“4° een ingedeelde inrichting of activiteit waarvan een of meer inrichtingen of activiteiten aangeduid zijn met een M1 of M2 in de zesde kolom van de indelingslijst;”;
6° in paragraaf 1, tweede lid, wordt in punt 5° het woord “ inrichtingen” vervangen door de woorden “een ingedeelde inrichting of activiteit”;
7° in paragraaf 2 wordt de zin “Indien, overeenkomstig § 1, 2° de drem-pelwaarde voor ten minste één parameter overschreden is, dan blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing op de inrichting en op de betrokken milieutechnische eenheid tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerk-stelligd door een permanente saneringsmaatregel.” vervangen door de zin “Als een ingedeelde inrichting of activiteit overeenkomstig §1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente sane-ringsmaatregel.”;
8° paragraaf 3 wordt vervangen door wat volgt:
“§3. De toezichthoudende overheid kan een exploitant verzoeken om aan te tonen dat de ingedeelde inrichting of activiteit al of niet onder de toepassing van deze afdeling valt.”;
9° paragraaf 3bis wordt opgeheven;
10° in paragraaf 4 wordt de zinsnede “van het deelformulier «Luchtemissies » en het deelformulier « Wateremissies »” opgeheven;
11° in paragraaf 4 worden de woorden “moet er optimaal gebruik worden gemaakt” vervangen door de woorden “wordt er optimaal gebruikgemaakt”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-985cfa78e3af15632b0a623a (context by lk-336df6da-d3b8-490f-9396-6f829a7cb066)

```text
ART 14. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-beedfee72dbd1deae376dcfc (cited by lk-336df6da-d3b8-490f-9396-6f829a7cb066)

```text
Artikel 4.1.8.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 2 april 2004, wordt vervangen door wat volgt:
“Art. 4.1.8.2. §1. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, vult jaarlijks in het jaar dat volgt op het kalenderjaar waarop het jaarverslag betrekking heeft, het milieujaarverslag in via de digitale rapporteringstoepassing.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-9ce7dac0055dd3b12c54a413 (context by lk-336df6da-d3b8-490f-9396-6f829a7cb066)

```text
§2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, §1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, §1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in.”.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e, lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82, lk-65119e66-11d6-49bb-9543-b1b63f0428a5, lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e, lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82, lk-65119e66-11d6-49bb-9543-b1b63f0428a5, lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (cited by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e, lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82, lk-65119e66-11d6-49bb-9543-b1b63f0428a5, lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e, lk-74675622-f358-4efd-92bc-bdebc885f8f4)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e, lk-74675622-f358-4efd-92bc-bdebc885f8f4)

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

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-d4941f6aa4c446ddd06c07f0 (context by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e)

```text
ART 50. (vanaf 2025-01-01)
Aan artikel 5.17.4.3.21, §3, derde lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de volgende zin toegevoegd:
“De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-4c596267cc4290e44a28ea3f (cited by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e)

```text
ART 51. (vanaf 2025-01-01)
In artikel 6.5.1.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 18 maart 2016, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden “waarschuwings- of beveiligingssysteem” vervangen door de woorden “het systeem tegen overvulling”;
2° in het tweede lid wordt tussen het woord “volgens” en de woorden “de toepasselijke codes” de zinsnede “bijlage 5.17.2 en” ingevoegd.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-78be6ac89135b335565689c5 (context by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e, lk-65119e66-11d6-49bb-9543-b1b63f0428a5)

```text
ART 52. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-93d2ceca003cca510455e79b (context by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e)

```text
ART 65. (vanaf 2025-01-01)
In artikel 6.5.6.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 1 maart 2013, wordt het woord “certificaat” vervangen door het woord “attest”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-fcbe6f59923423abe1330ee8 (cited by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e)

```text
ART 66. (vanaf 2025-01-01)
In artikel 6.5.7.1 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 19 september 2008, wordt het tweede lid opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-dbd2328fd6fc529c4b04fea7 (context by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e)

```text
ART 67. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-8b7ae6217e86f24e31c9bb9a (context by lk-5280a753-5a7d-4ad3-89f5-a24605298174, lk-8c0c6658-07a0-4680-8eb0-39532428a2df)

```text
§ 3. De in de §§ 1 en 2 bedoelde milieu­audit vindt plaats op kosten van de exploi­tant. (ing. B.V.R. 26 juni 1996, art. 9, I: 3 juli 1996)]
```

### flemish-vlarem-ii-1995 p-22a96af34aa7779253a26a02 (cited by lk-5280a753-5a7d-4ad3-89f5-a24605298174, lk-8c0c6658-07a0-4680-8eb0-39532428a2df)

```text
ART. 4.5.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-0b061f507b0a41faca9eaf0c (cited by lk-5280a753-5a7d-4ad3-89f5-a24605298174, lk-8c0c6658-07a0-4680-8eb0-39532428a2df)

```text
§ 1. De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken. Naargelang van de omstandigheden en op basis van de technologisch verantwoorde mogelijkheden volgens de beste beschikbare tech-nieken wordt hierbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie en/of -absorptie en/of -afscherming.
```

### flemish-vlarem-ii-1995 p-6d9444f521eefa692a5278f7 (cited by lk-5280a753-5a7d-4ad3-89f5-a24605298174, lk-8c0c6658-07a0-4680-8eb0-39532428a2df)

```text
§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.
```

### flemish-vlarem-ii-1995 p-45297ed4abecc1046b30513c (context by lk-5280a753-5a7d-4ad3-89f5-a24605298174)

```text
ART 4.5.7.0.1. (vanaf 2022-11-26)
Deze afdeling is van toepassing op de laad- en losverrichtingen met vrachtwagens bij inrichtingen die cumulatief aan de volgende voorwaarden voldoen :
1° de inrichting valt onder categorie 47.11 van het referentiekader voor de productie en de verspreiding van statistieken met betrekking tot economische activiteiten in Europa (NACE 2008). Deze categorie wordt omschreven als detailhandel in niet-gespecialiseerde winkels waarbij voedings- en genotsmiddelen overheersen;
2° de inrichting omvat een activiteit als vermeld in rubriek 16.3.2 van de indelingslijst;
3° de inrichting is uitgerust met een bedrijfseigen laad- en losplaats. Een bedrijfseigen laad- en losplaats is een specifieke plaats binnen de perceelsgrenzen van de inrichting die ingericht is voor het laden en lossen van goederen.
```

### flemish-vlarem-amendment-2022-06-24 p-a51737cea60c3406fef77dd8 (context by lk-5280a753-5a7d-4ad3-89f5-a24605298174, lk-8c0c6658-07a0-4680-8eb0-39532428a2df)

```text
Artikel 9. ( 26/11/2022 - ... )
In artikel 4.1.9.2.4, § 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 juni 1996, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt het woord "inrichtingen" telkens vervangen door de woorden "inrichtingen of activiteiten";
2° in het eerste lid, 2°, wordt het woord "rubriek" vervangen door het woord "indelingsrubriek";
3° in het tweede lid wordt het woord "Inrichtingen" vervangen door de woorden "Ingedeelde inrichtingen of activiteiten".
```

### flemish-vlarem-amendment-2022-06-24 p-2d63a39ac981aad94f38ef89 (cited by lk-5280a753-5a7d-4ad3-89f5-a24605298174, lk-8c0c6658-07a0-4680-8eb0-39532428a2df)

```text
Artikel 10. ( 26/11/2022 - ... )
In artikel 4.5.1.1, § 2, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 10 februari 2017, wordt de zinsnede "en 4.5.4" vervangen door de zinsnede ", 4.5.4 en 4.5.5".
```

### flemish-vlarem-amendment-2022-06-24 p-7a84a274c8b607ff1e5ae404 (context by lk-5280a753-5a7d-4ad3-89f5-a24605298174, lk-8c0c6658-07a0-4680-8eb0-39532428a2df)

```text
Artikel 11. ( 26/11/2022 - ... )
In deel 4, hoofdstuk 4.5, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt in het opschrift van afdeling 4.5.7 de zinsnede "16.3.1" vervangen door de zinsnede "16.3.2 van de indelingslijst".
```

### flemish-vlarem-ii-1995 p-cf269740a315d1ba46418cc0 (context by lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82, lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f)

```text
ART. 6.5.5.3. (vanaf 2025-01-01)
...
```

### flemish-vlarem-ii-1995 p-b8f16aefaeada2b9395b98f4 (cited by lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82, lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f)

```text
ART. 6.5.5.4. (vanaf 2025-01-01)
De exploitant dient er zorg voor te dragen dat de opslaginstallatie steeds in goede staat van werking en onderhoud verkeert en in het bijzonder dat elke verontreiniging van het milieu wordt voorkomen. Hij draagt er zorg voor dat de merkplaat steeds leesbaar blijft.
Indien zich een verontreiniging voordoet of lekkage vastgesteld of vermoed wordt, dienen onverwijld alle maatregelen genomen om de schade en verstoring van het milieu te beperken. Indien verdere verontreiniging van bodem en grondwater niet onmiddellijk tegengehouden kan worden, wordt de opslaginstallatie buiten gebruik gesteld en wordt de houder gereinigd en geledigd. In dit laatste geval wordt de toezichthouder, en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook de betrokken drinkwatermaatschappij, onmiddellijk verwittigd.
Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest is afgeleverd door een erkende technicus. Rechtstreeks in de grond ingegraven houders dienen een geslaagde dichtheidsbeproeving als vermeld in artikel 6.5.5.1, §2, 8° te hebben ondergaan.
Uit het attest moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-a430c144d87dbdee2cd50dd1 (context by lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82, lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f)

```text
ART. 6.5.5.5. (vanaf 2025-01-01)
Met behoud van de toepassing van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen worden de houders van een opslaginstallatie die de eigenaar definitief buiten gebruik stelt, binnen 36 maanden na de buitengebruikstelling, geledigd en gereinigd.
Als de bovengrondse houder ook wordt verwijderd, stelt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vanaf 1 oktober 2019 een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling is uitgevoerd volgens de regels van het vak. Dat attest vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
Rechtstreeks in de grond ingegraven houders worden verwijderd. Als het onmogelijk is om de houder te verwijderen, wordt in overleg met een erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de houder gevuld met zand, schuim of een ander inert materiaal. Alle nodige maatregelen worden genomen om milieuverontreiniging te voorkomen.
Naar aanleiding van de buitengebruikstelling van de rechtstreeks in de grond ingegraven houder stelt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vanaf 1 maart 2009 een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling is uitgevoerd volgens de regels van het vak. Als de houder wordt opgevuld, motiveert de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op het attest waarom de houder niet kan worden verwijderd. Het attest vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-78498d83e9de3a3fd789bb48 (context by lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82)

```text
§1. Opslaginstallaties met ondergrondse houders worden vanaf de datum van de plaatsing vijfjaarlijks onderworpen aan een periodieke controle.
De periodieke controle, vermeld in het eerste lid, wordt uitgevoerd door een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-48ead7d927e1c88ddc1ddafc (cited by lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82)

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

### flemish-vlarem-ii-1995 p-a783767d004529cb8cfae335 (context by lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82)

```text
ART. 6.5.5.2. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-59c07e5d54f14ca5e0d77278 (context by lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82, lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f)

```text
Artikel 6.5.5.3 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, wordt opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-bc56fe7802fbeb11062cfd4a (cited by lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82, lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f)

```text
ART 63. (vanaf 2025-01-01)
In artikel 6.5.5.4 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, worden de volgende wijzigingen aangebracht:
1° in het tweede lid worden tussen de woorden “de houder” en het woord “geledigd” de woorden “gereinigd en” ingevoegd, en wordt tussen het woord “toezichthouder” en het woord “onmiddellijk” de zinsnede “, en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook de betrokken drinkwatermaatschappij,” ingevoegd;
2° het derde lid wordt opgeheven;
3° in het bestaande vierde lid, dat het derde lid wordt, wordt de zinsnede “als vermeld in artikel 6.5.5.3” vervangen door de zinsnede “als vermeld in artikel 6.5.5.1, §2, 8°”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-1c3c24829532e6fa3be268a8 (context by lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82, lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f)

```text
ART 64. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a75eb364186f783cfa3ba105 (context by lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82, lk-65119e66-11d6-49bb-9543-b1b63f0428a5, lk-74675622-f358-4efd-92bc-bdebc885f8f4, lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f, lk-da869569-47a9-4349-a4ba-d0e85838fd20, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
ART 71. (vanaf 2024-12-31)
In artikel 90 van het besluit van de Vlaamse Regering van 24 juni 2022 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, het besluit van de Vlaamse Regering van 19 juli 2013 tot regeling van de informatie-, preventie-, inperkings- en herstelplicht inzake milieuschade, het verzoek om maatregelen en de beroepsprocedure, het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, het besluit van de Vlaamse Regering van 3 mei 2019 tot wijziging van diverse besluiten inzake leefmilieu en landbouw wordt het jaartal “2025” vervangen door het jaartal “2027”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9277940993c007a797e02c9a (cited by lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82, lk-65119e66-11d6-49bb-9543-b1b63f0428a5, lk-74675622-f358-4efd-92bc-bdebc885f8f4, lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f, lk-da869569-47a9-4349-a4ba-d0e85838fd20, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
ART 72. (vanaf 2025-01-01)
Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9c6e9421f3b3d5a7d74a6f7e (context by lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82, lk-65119e66-11d6-49bb-9543-b1b63f0428a5, lk-74675622-f358-4efd-92bc-bdebc885f8f4, lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f, lk-da869569-47a9-4349-a4ba-d0e85838fd20, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
ART 73. (vanaf 2025-01-01)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
BIJLAGE 1 (vanaf 2025-01-01)
Vervanging van bijlage 5.17.2 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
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

### flemish-vlarem-ii-1995 p-6518232bcec7a36ed158dfcb (context by lk-594059e4-3e46-4f47-a442-169ed56ec68f, lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1, lk-a89dab3c-4541-4595-8624-7d51518c6f44, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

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

### flemish-vlarem-ii-1995 p-c0690100b031bffcc5725bad (cited by lk-594059e4-3e46-4f47-a442-169ed56ec68f, lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1, lk-a89dab3c-4541-4595-8624-7d51518c6f44, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

```text
ART. 4.1.7.2. (vanaf 2017-02-23)
Gevaarlijke vloeistoffen
```

### flemish-vlarem-ii-1995 p-613c0deed116cd01a5462207 (cited by lk-594059e4-3e46-4f47-a442-169ed56ec68f, lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1, lk-a89dab3c-4541-4595-8624-7d51518c6f44, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

```text
§ 1. Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten bovengrondse tanks of vaten, die vloeistoffen van bijlage 2B en gevaarlijke vloeistoffen volgens de CLP-verordening bevatten, in een inkuiping worden geplaatst, die voldoet aan de hierna vermelde voorwaarden:
1° de vloeren en wanden moeten bestand zijn tegen de inwerking van de opgeslagen vloeistoffen en moeten kunnen weerstaan aan de vloeistofmassa die bij lekkage uit de grootste in de inkuiping geplaatste tank of vat kan ontsnappen.
2° buizen of leidingen mogen slechts doorheen de wanden worden geleid mits toepassing van afdoende dichtingen.
3° de wanden moeten tenminste alle 50 meter van reddingsladders of trappen worden voorzien.
Voor tanks en vaten met een waterinhoud van meer dan 220 liter moet bovendien:
1° tussen deze en de binnenste onderkant van de wanden een minimumafstand, gelijk aan de helft van de hoogte van de tanks of vaten, worden gelaten;
2° een doorgang van tenminste 1 meter breedte tussen de tanks, de vatenopslag en de wanden volledig worden vrijgelaten.
```

### flemish-vlarem-ii-1995 p-c073426029fb4a785714986b (cited by lk-594059e4-3e46-4f47-a442-169ed56ec68f, lk-a89dab3c-4541-4595-8624-7d51518c6f44, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

```text
§ 2. De in § 1 bedoelde inkuiping moet een inhoudsvermogen hebben dat gelijk is aan of groter dan:
1° de helft van het totaal inhoudsvermogen van de erin geplaatste tanks of vaten;
2° het inhoudsvermogen van de grootste tank of vat, vermeerderd met 25 % van het totale inhoudsvermogen der andere in de inkuiping aangebrachte tanks of vaten;
3° voor de opslag van vaten en bussen met een waterinhoud van minder dan 220 liter mag het inhoudsvermogen van de inkuiping worden beperkt tot 10 % van het totale inhoudsvermogen van de erin opgeslagen vaten of bussen.
```

### flemish-vlarem-ii-1995 p-0029e68bef9e4282fe1655f4 (cited by lk-594059e4-3e46-4f47-a442-169ed56ec68f, lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

```text
§ 3. In geval van herstelling van een der tanks die deel uitmaakt van een groep tanks of vaten opgesteld in éénzelfde inkuiping, moet deze tank gedurende de hele herstellingsperiode door een vloeistofdichte wand worden omringd, waarvan de hoogte gelijk is aan deze van de opstaande rand of muren die de hele groep omringt.
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-594059e4-3e46-4f47-a442-169ed56ec68f, lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1, lk-a89dab3c-4541-4595-8624-7d51518c6f44, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-594059e4-3e46-4f47-a442-169ed56ec68f, lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1, lk-a89dab3c-4541-4595-8624-7d51518c6f44, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-594059e4-3e46-4f47-a442-169ed56ec68f, lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1, lk-a89dab3c-4541-4595-8624-7d51518c6f44, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-47c23c7fdf7a9dc103e3fcb0 (context by lk-594059e4-3e46-4f47-a442-169ed56ec68f, lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1, lk-a89dab3c-4541-4595-8624-7d51518c6f44, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

```text
ART. 63. (vanaf )
Vanaf 1 juni 2015 wordt in artikel 4.1.7.1 van hetzelfde besluit, de woorden “van bijlage 7 van titel I van het VLAREM” vervangen door de woorden “gevaarlijke stoffen volgens de CLP-verordening”. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7839e6c3a8d64656cae2c86f (cited by lk-594059e4-3e46-4f47-a442-169ed56ec68f, lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1, lk-a89dab3c-4541-4595-8624-7d51518c6f44, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

```text
ART. 64. (vanaf )
Vanaf 1 juni 2015 worden in artikel 4.1.7.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 19 januari 1999, de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de woorden “van bijlage 7 van titel I van het VLAREM” vervangen door de woorden “gevaarlijke vloeistoffen volgens de CLP-verordening”.;
2° de bepaling “en/of” wordt telkens vervangen door het woord “of”;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-801afa35ca5e8496ebf6e99e (context by lk-594059e4-3e46-4f47-a442-169ed56ec68f, lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1, lk-a89dab3c-4541-4595-8624-7d51518c6f44, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

```text
ART. 65. (vanaf )
In artikel 4.1.9.1.3, §3, tweede lid, van hetzelfde besluit worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de zin “Het eerste jaarverslag voor de op 4 juli 1996 bestaande inrichtingen wordt bezorgd vóór 1 april 1997 en betreft het kalenderjaar 1996.” wordt opgeheven;
2° de zin “Voor inrichtingen die in bedrijf worden genomen, na 4 juli 1996 dient het eerste verslag te worden bezorgd vóór 1 april van het jaar volgend op het eerste volledige kalenderjaar van bedrijvigheid.” wordt vervangen door de zin “Voor inrichtingen die in bedrijf worden genomen, wordt het eerste verslag bezorgd voor 1 april van het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid.”.
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-7c713d65709f70a733fbbbe7 (context by lk-594059e4-3e46-4f47-a442-169ed56ec68f, lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1, lk-a89dab3c-4541-4595-8624-7d51518c6f44, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

```text
ART 11. (vanaf 2017-02-23)
In artikel 3.3.0.3, 2°, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de woorden "of gelijkwaardige technische maatregelen" vervangen door de woorden "of gelijkwaardige technische maatregelen die een gelijkwaardig niveau van milieubescherming garanderen".
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-aedfcbde5aa31129adfea2b9 (cited by lk-594059e4-3e46-4f47-a442-169ed56ec68f, lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1, lk-a89dab3c-4541-4595-8624-7d51518c6f44, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

```text
ART 12. (vanaf 2017-02-23)
In artikel 4.1.7.2, § 1, eerste lid, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-97a102b3863ca2a53e76d23a (context by lk-594059e4-3e46-4f47-a442-169ed56ec68f, lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1, lk-a89dab3c-4541-4595-8624-7d51518c6f44, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

```text
ART 13. (vanaf 2017-02-23)
In artikel 4.1.8.1, § 4, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 26 juni 1996 en gewijzigd bij het besluit van de Vlaamse Regering van 27 januari 2006, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-vlarem-ii-1995 p-c2725fe15e6d8116eaf96dcb (context by lk-65119e66-11d6-49bb-9543-b1b63f0428a5)

```text
ART. 6.5.1.5. (vanaf 2025-01-01)
De houder mag alleen gevuld zijn met die brandstoffen waarvoor hij gebouwd is. De nodige maatregelen dienen genomen om het morsen van brandstof tijdens het vullen te voorkomen. Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder.
Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-058bed500e60119901e2fe51 (cited by lk-65119e66-11d6-49bb-9543-b1b63f0428a5)

```text
Artikel 6.5.1.3 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt vervangen door wat volgt:
“Art. 6.5.1.3. De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a4a015efef1ef8be8ae6efef (context by lk-65119e66-11d6-49bb-9543-b1b63f0428a5)

```text
ART 53. (vanaf 2025-01-01)
In artikel 6.5.1.5 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008, worden de volgende wijzigingen aangebracht:
1° de volgende zin wordt toegevoegd:
“Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder.”;
2° er wordt een tweede lid toegevoegd, dat luidt als volgt:
“Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd.”.
```

### flemish-vlarem-ii-1995 p-57b59c5a77873b7803c82c72 (cited by lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1, lk-c31d4114-cce0-466c-b7dd-a759c315cf58)

```text
§ 4. In éénzelfde inkuiping mogen enkel vloeistoffen worden opgeslagen die bij vermenging hetzij geen, hetzij uitsluitend een chemische reactie kunnen doen ontstaan waarbij de vorming van andersoortige gevaarlijke stoffen dan deze die binnen de bak zijn opgeslagen, is uitgesloten.
```

### flemish-vlarem-ii-1995 p-b2a950ba16ae24629b769fde (context by lk-65b5844b-7e18-45c1-96d5-7c91dc3fe2c1)

```text
ART. 5.2.4.6.3. (vanaf 2017-02-23)
Bescherming van het grondwater
```

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (context by lk-74675622-f358-4efd-92bc-bdebc885f8f4)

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

### flemish-vlarem-ii-1995 p-f23226341a3f3e74ef99d384 (context by lk-74675622-f358-4efd-92bc-bdebc885f8f4)

```text
geldigheidsgebied van de verlenging:
datum uitbreiding van … tot
geldigheidsgebied van de uitbreiding:
datum wijziging van … tot
geldigheidsgebied van de wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat de houder, gebouwd en onderzocht in de werkplaats in …, conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- afdeling 5.17.4;
- hoofdstuk 6.5;
- bijlage 5.17.2.
( *Schrap wat niet van toepassing is.)
De constructeur, (handtekening) De deskundige, (handtekening)
Bijlagen:
- een overzichtslijst met de uitrusting en beveiligingen (lekdetectie ...) met hun verklaringen van conformiteit (als dat van toepassing is);
- een instructiehandleiding voor transport, plaatsing, onderhoud en montage.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025.
In afwijking van het vorige lid voldoen dubbelwandige houders die vóór 1 januari 2025 gebouwd zijn, vanaf het eerstvolgende algemene onderzoek na 1 januari 2026 aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau. Als alternatief voor het bewaakt uitvoeren van doorboringen onder het vloeistofniveau kan in een inkuiping voorzien worden.
Particuliere stookolietanks met een inhoud van minder dan 5000 kilogram hoeven niet te voldoen aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau.
```

### flemish-vlarem-ii-1995 p-f5bef836f6ddc9fc88b4faa5 (cited by lk-74675622-f358-4efd-92bc-bdebc885f8f4)

```text
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk 1 januari 2026.
BIJLAGE 5.17.3. (vanaf 2025-01-01)
Bijlage 5.17.3. Bouw en controle van een permanent lekdetectiesysteem
1. Algemeen
Om de aangerichte schade door en het verlies van opgeslagen product te beperken, moet een lek zo vlug mogelijk worden ontdekt en is een permanente lekcontrole noodzakelijk.
Een permanent lekdetectiesysteem is een systeem dat de houder op continue basis bewaakt en een signaal geeft zodra er een lek ontstaat in de houder. Het leksignaal van lekdetectiesystemen moet akoestisch én visueel zijn en is waarneembaar op een plaats waar personen aanwezig zijn of toezicht is verzekerd.
Een kijkglas en gelijkaardige systemen (zoals vlotters en expansievaten) worden per definitie niet beschouwd als een systeem voor permanente lekdetectie.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw of prototypekeuring van alle lekdetectiesystemen voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, wordt verwezen naar punt 1 van bijlage 5.17.2 en de daar aangegeven te gebruiken volgorde.
Het verkrijgen van een prototypekeuring ontslaat de constructeur niet van andere wettelijke verplichtingen.
Gezien het brand- en ontploffingsgevaar moet het lekdetectiesysteem voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
Naast het bestendige toezicht door de exploitanten of hun aangestelden maakt het onderzoek van de goede werking van het lekdetectiesysteem deel uit van het verplichte periodieke onderzoek door de controlerende deskundigen. Bij het onderzoek kunnen ze steunen op de verder toegelichte richtlijnen voor de verschillende systemen.
Het is de taak van de constructeur en de installateur om de dikwijls moeilijk bereikbare systemen zo te ontwerpen en te bouwen dat het initiële en periodieke onderzoek op een snelle, betrouwbare en veilige manier kan verlopen zonder dat de functionaliteit ervan geschaad wordt.
Lekdetectiesystemen geven geen informatie over de staat van onderhoud van de houder of van de leidingen en sluiten de vereiste aanwezigheid van andere beveiligingen zoals de overvulbeveiliging, de kathodische bescherming, de niveaumetingen alsook een goed onderhoud niet uit.
Een lekdetectiesysteem op basis van een vloeistof, een fluïdum, in de dubbele wand van de houder is alleen toegelaten onder de volgende voorwaarden:
1° het fluïdum, waarvan de aard afhangt van het lekdetectiesysteem, mag het staal niet aantasten en mag niet stollen, zelfs niet bij de laagst mogelijke voorziene wintertemperatuur, rekening houdend met de eventuele ingraafdiepte en de plaats van het reservoir en het detectiesysteem;
2° het fluïdum is een vloeistof die door titel II van het VLAREM als niet gevaarlijk wordt beschouwd en die bodem en grondwater niet verontreinigt;
3° het fluïdum mag niet reageren met de opgeslagen vloeistof.
Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van een lekdetectiesysteem met batterijen. In een dergelijk geval zal het lekdetectiesysteem uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery).
```

### flemish-vlarem-ii-1995 p-e8581e719ec0d3b64d2748f7 (context by lk-74675622-f358-4efd-92bc-bdebc885f8f4)

```text
2. Controle op de bouw van een permanent lekdetectiesysteem
2.1. De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem
2.1.1. Voorafgaand onderzoek van het uitvoeringsdossier van een afzonderlijk gebouwd lekdetectiesysteem
Het uitvoeringsdossier bevat ten minste:
1° de naam en het adres van de constructielocatie;
2° de gebruikte constructiecode of de code van goede praktijk;
3° het beschrijvende document van alle onderdelen;
4° de constructieschets van het systeem;
5° de informatie over de chemische resistentie van de onderdelen, de temperaturen waarbij het systeem ingezet wordt, de drukken die het systeem kan weerstaan, de verwachte of berekende economische levensduur;
6° de inzetbaarheid van het systeem;
7° de resultaten van een risicoanalyse waaruit buiten de geschiktheid ook de veiligheid en de potentiële functionele afwijkingen moeten blijken;
8° een standaardgebruikshandleiding, waarin op overzichtelijke wijze de inbouw-, de gebruiks-en de onderhoudsvoorschriften zijn weergegeven;
9° de omschrijving van de methode (testprocedure) waarop door de deskundige de goede werking van het systeem initieel en periodiek onderzocht moet kunnen worden, zoals vereist in deze wetgeving;
10° eventuele technische rapporten, opgesteld door daartoe bestaande Europese instellingen, kunnen het ingediende dossier mee ondersteunen.
Het uitvoeringsdossier wordt door de deskundige geëvalueerd. De evaluatie kan supplementaire eisen bevatten.
2.1.2. Controle op de bouw
Na de goedkeuring van het uitvoeringsdossier gaat de deskundige op de plaats van de constructie over tot een controle op de bouw volgens het voorgelegde dossier.
De controle op de bouw omvat ten minste de volgende controles:
1° de controle ter plaatse van de conformiteit van het lekdetectiesysteem met het ingediende dossier;
2° de controle van de goede werking van het lekdetectiesysteem.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-bf2d92c5df417c7026d81ebf (context by lk-74675622-f358-4efd-92bc-bdebc885f8f4)

```text
Artikel 6.5.7.2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 24 april 2009 en 18 maart 2016, wordt vervangen door wat volgt:
“Art. 6.5.7.2. Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a409a5d28c7dd1055dfab81f (cited by lk-74675622-f358-4efd-92bc-bdebc885f8f4)

```text
ART 68. (vanaf 2025-01-01)
Bijlage 5.17.2 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 juni 1996, vervangen bij het besluit van de Vlaamse Regering van 19 januari 1999 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a950e93601835f29e927ff57 (context by lk-74675622-f358-4efd-92bc-bdebc885f8f4)

```text
ART 69. (vanaf 2025-01-01)
Bijlage 5.17.3 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt vervangen door de bijlage die als bijlage 2 bij dit besluit is gevoegd.
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-4ef0d29e748837a39c610a2c (context by lk-8c0c6658-07a0-4680-8eb0-39532428a2df)

```text
ART 19. (vanaf 2017-02-23)
In artikel 4.4.7.2.10, § 2, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 januari 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-508f6b4595fb33da7d04b83c (cited by lk-8c0c6658-07a0-4680-8eb0-39532428a2df)

```text
ART 20. (vanaf 2017-02-23)
In artikel 4.5.1.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 januari 1999, wordt paragraaf 2 vervangen door wat volgt :
" § 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3 en 4.5.4 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.".
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-110d90c4f0db2bec88998a8d (context by lk-8c0c6658-07a0-4680-8eb0-39532428a2df)

```text
ART 21. (vanaf 2017-02-23)
In artikel 5.2.2.8.6, § 3, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 7 maart 2008, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-vlarem-ii-1995 p-331b2274535fbb4520fc2a3f (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
§ 3. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening van een veiligheidsklep naar de openlucht geëvacueerd worden zijn onderstaande regels op de uitmonding van toepassing :
1° indien er zich binnen een straal van 5 m van de uitmonding een ventilatie- en/of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding moet ten minste 1 m zijn verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding moet zich bevinden op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

### flemish-vlarem-ii-1995 p-42346bc451cc6d84066dafe1 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
ART. 5.16.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-8b8d94daf02c3fa770fadd97 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
§ 1. De elektrische installaties, toestellen en verlichtingstoestellen moeten beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
```

### flemish-vlarem-ii-1995 p-98f4cfe41fe103718b5d4037 (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
§3. Als gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) van een veiligheidsklep naar de openlucht geëvacueerd worden, zijn onderstaande regels op de uitmonding van toepassing:
1° als er zich binnen een straal van 5 m van de uitmonding een ventilatie- of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding is ten minste 1 m verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding bevindt zich op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

### flemish-vlarem-ii-1995 p-e34df77c3fc8ae915b09fe24 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
ART. 5.17.3.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-ddf0de2f9790279597933031 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
§1. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties, in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-b9ff6bea8141a2cec9e1897e (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
ART. 5.16.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-25899327a8da70b915a15994 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-0ac84703a9f7f2fadcf00d22 (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
§ 2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3 als vermeld in paragraaf 4:
1° de vaste reservoirs op de in de melding of vergunningsaanvraag aangeduide plaats.
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-45e2fe72ece4511d2dad4896 (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
ART. 5.17.3.1.1 (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b460ef8515fb95841eac9c23 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-24498dd82d79576fcd226467 (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
§2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen, gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3, vermeld in paragraaf 4:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de vaste reservoirs op de plaats, aangeduid in de melding of vergunningsaanvraag;
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-604229024e4224915f19692b (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd)

```text
§ 3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening moeten de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal bevinden. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-a732b6a0e8dee6ec7d6c2189 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766)

```text
§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-8a9c05863872fd03c8cd9894 (context by lk-968f587f-38f2-4304-9bf1-ee3089524766)

```text
ART. 5.16.1.6. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b0f51fcce82edca127be4d14 (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd)

```text
§3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) bevinden de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-099eb7ec7d377d3a1f246522 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766)

```text
§4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing het zoneringsplan, ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-243232e6ddf8b41cee082a2c (context by lk-968f587f-38f2-4304-9bf1-ee3089524766)

```text
ART. 5.17.3.1.6. (vanaf 2015-06-01)
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8b3b83f33bb7ade4862129ec (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd)

```text
ART. 200. (vanaf )
In artikel 5.16.1.4, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de woorden “milieudeskundige erkend in de discipline « houders voor gassen of gevaarlijke stoffen »” worden vervangen door de woorden “milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen”;
2° vanaf 1 juni 2015 worden de woorden “van groep 1a), 1b) en/of 1c)” vervangen door de woorden “gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f9348f975666dc8470e1bffb (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd)

```text
ART. 201. (vanaf )
In artikel 5.16.1.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° paragraaf 2 wordt vervangen door wat volgt:
“§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.”;
2° in paragraaf 3 wordt het eerste lid opgeheven;
3° in paragraaf 3 worden vanaf 1 juni 2015 de woorden “ontvlambare gassen” vervangen door de woorden “gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening” en worden de woorden “Te dien einde” vervangen door het woord “Daartoe”;
4° in paragraaf 3 en 4 worden de woorden “milieudeskundige erkend in de discipline « houders voor gassen of gevaarlijke stoffen »” telkens vervangen door de woorden “milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen”;
5° in paragraaf 4 worden tussen de woorden “de elektrische installatie” en de woorden “ter inzage” de woorden “en, indien van toepassing, het zoneringsplan” ingevoegd;
6° in paragraaf 4 worden de woorden “de toezichthoudende overheden” vervangen door woorden “de toezichthouder”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9f2189250844e6fd68bdcd7d (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd)

```text
ART. 202. (vanaf )
In artikel 5.16.1.6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008, worden de de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de woorden “milieudeskundige erkend in de discipline « houder voor gassen of gevaarlijke stoffen »” worden telkens vervangen door de woorden “milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen”;
2° in paragraaf 1, punt 2°, wordt punt a) vervangen door wat volgt:
“.a) voor de elementen in contact met niet ontspannen gassen (vloeibare fase en/of gasvormige fase), met uitzondering voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan, is de maximaal toelaatbare werkdruk ten minste gelijk aan de maximale werkdruk van het aangesloten reservoir, vermeerderd met de overdruk veroorzaakt door de eventuele compressoren en pompen;”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-57aff57559f73a3e2e3e0faf (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
ART. 264. (vanaf )
In artikel 5.17.2.12 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008, 17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° paragraaf 2 wordt vervangen door wat volgt:
“§2. Na een vakkundige herstelling mag de houder pas opnieuw in gebruik worden genomen als die een geslaagde dichtheidsbeproeving als vermeld in artikel 5.17.2.8, heeft ondergaan en er een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of een bevoegd deskundige, of, voor de opslag van P3- of P4-producten die bestemd zijn voor de verwarming van gebouwen door een erkend stookolietechnicus. Daaruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen te worden.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bcd0a58f981c3076044fcd07 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
ART. 265. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:
“Afdeling 5.17.3. Opslagplaatsen voor gevaarlijke gassen
Subafdeling 5.17.3.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-be6b66204a952020300ca1ab (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
Art. 5.17.3.1.1. §1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d1d37c7650e4102fa1a6380d (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-a20e0bcc-f28f-4382-961a-133198557bbd)

```text
§3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) bevinden de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7f064424e5966952ac4cea4f (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766)

```text
§4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing het zoneringsplan, ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-39e78bdde8c12fe84522ebdc (context by lk-968f587f-38f2-4304-9bf1-ee3089524766)

```text
Art. 5.17.3.1.6. §1. Voor de installatieleidingen voor gevaarlijke gassen gelden de volgende voorschriften:
1° de pijpen en hun koppelingen zijn vervaardigd uit buizen met eigenschappen die verenigbaar zijn met de druk- en temperatuursvoorwaarden en het vervoerde fluïdum; voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan dienen zij van staal te zijn met hoge lasbaarheid conform een norm bedoeld voor gassen onder druk; een ander materiaal dat de vermelde hoedanigheden evenveel waarborgt, mag eveneens worden gebruikt;
2° voor de vaste leidingen is de maximale werkdruk als volgt te bepalen:
a) voor de elementen in contact met niet ontspannen gassen (vloeibare fase of gasvormige fase):
1) voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan is de maximale werkdruk de in bijlage 5.16.4 aangeduide waarde verhoogd met de grootste overdruk die door eventuele compressoren of pompen kan worden veroorzaakt;
2) voor de overige gassen is de maximaal toelaatbare werkdruk ten minste gelijk aan de maximale werkdruk van het aangesloten reservoir, vermeerderd met de overdruk veroorzaakt door de eventuele compressoren en pompen;
b) voor de elementen in contact met het ontspannen gas: de maximumdruk die na die ontspanner kan voorkomen;
3° eisen van maximaal toelaatbare druk (PS) en vervangtermijn voor buigbare vaste hydraulische slangen, voorzien van hun koppelingen:
a) ofwel zijn ze zo ontworpen en vervaardigd dat ze kunnen weerstaan aan een druk van:
1) 4 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) kleiner is dan 65;
2) 3 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) gelijk is aan of groter is dan 65;
dergelijke slangen worden ten minste vijf jaar na indienstneming vervangen door nieuwe;
b) ofwel mogen ze zijn ontworpen en vervaardigd voor een kleinere druk als ze sneller vervangen worden, of als ze na een bepaald aantal draaiuren automatisch buiten dienst gesteld worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;
c) ofwel mag hieromtrent de gebruiksaanwijzing van de fabrikant strikt gevolgd worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de gebruiksaanwijzing, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;
d) ofwel mag tenslotte een code van goede praktijk gevolgd worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de code van goede praktijk, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt.
4° de slangen voorzien van hun koppelingen en de vaste leidingen, worden, na het monteren, onderworpen aan een proefdruk gelijk aan 1,4 maal de maximale werkdruk met een minimum van 300 kPa; deze proef wordt zo uitgevoerd dat de dichtheid en ook de afwezigheid van vervormingen en van eventuele fouten die de veiligheid zouden kunnen schaden zo nauwkeurig mogelijk nagegaan worden;
mits akkoord van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, kunnen de hydrostatische druktesten vervangen worden door proeven met gas onder een druk van 1,2 maal de maximale werkdruk indien de pijpen bij de constructeur hydrostatisch werden getest op een druk van ten minste 1,5 maal de maximale werkdruk; Voor de aftapslangen voorzien van hun koppelingen aangesloten op de vloeibare fase is deze proef ten minste ieder jaar te hernieuwen; ze heeft plaats aan de maximale werkdruk;
5° de nodige maatregelen zijn getroffen om te voorkomen dat in de leidingen van de vloeibare fase een druk zou kunnen ontstaan die de druk PS van de leiding met meer dan 20 % overtreft;
De milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen kan andere maatregelen toestaan om te beletten dat overdrukken een onveilige toestand veroorzaken.
```

### flemish-vlarem-ii-1995 p-fe7223c8d77071559d2b125a (cited by lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-vlarem-ii-1995 p-fee501086fc19440841a13c0 (cited by lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-6bb01cb5461e3845f654b35d (cited by lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
Art. 5.17.3.1.5. §1. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties, in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-b611617a9da70294d6519552 (cited by lk-a20e0bcc-f28f-4382-961a-133198557bbd, lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-vlarem-ii-1995 p-d1f185c01fc22afd4de66555 (context by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
§ 3. De toezichthoudende over­heid kan een exploitant verzoeken om aan te tonen dat de ingedeelde inrich­ting of activiteit al of niet onder de toepassing van deze afdeling valt.
```

### flemish-industrial-emissions-decree-2026-10-01 p-57dc7480cc266a05956efa14 (context by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
Art. 12. In artikel 4.1.5.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 1 wordt een tweede lid toegevoegd, dat luidt als volgt:
"Monitoringresultaten worden op zodanige wijze geregistreerd, verwerkt en gepresenteerd dat de bevoegde autoriteit de naleving van de vergunningsvoorwaarden eenvoudig kan controleren.";
2° paragraaf 3 wordt vervangen door wat volgt:
" § 3. In geval van schending van een milieuvoorwaarde inzake geïntegreerde preventie en bestrijding van verontreiniging, inzake voorkoming of beperking van emissies in lucht, water en bodem of inzake voorkoming van het ontstaan van afvalstoffen, brengt de exploitant van een inrichting die onder het toepassingsgebied valt van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies en emissies uit de veehouderij (geïntegreerde preventie en bestrijding van verontreiniging), de toezichthouder daarvan onmiddellijk op de hoogte en treft de exploitant onmiddellijk de nodige maatregelen om ervoor te zorgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.
Als de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien, als die bij de exploitant bekend is, onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de mens en het milieu af te wenden of te herstellen.
Als de schending van een milieuvoorwaarde, vermeld in het eerste lid, een direct gevaar voor de menselijke gezondheid oplevert of als ze onmiddellijke en aanzienlijk nadelige gevolgen voor het milieu dreigt te hebben, stopt de exploitant de exploitatie van de inrichting, vermeld in het eerste lid, of het deel ervan onmiddellijk, tenzij de door de exploitant genomen maatregelen vermeld in het eerste lid en de eventuele aanvullende door de toezichthouder opgelegde maatregelen waarborgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.".
```

### flemish-industrial-emissions-decree-2026-10-01 p-dcd1062d42c0ce1370720f92 (cited by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
Art. 13. In artikel 4.1.8.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 26 juni 1996 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 juni 2023, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt in het eerste lid tussen de woorden "getroffen ter" en de zinsnede "uitvoering van titel III van het decreet van 5 april 1995" het woord "gedeeltelijke" ingevoegd;
2° in paragraaf 1, tweede lid, wordt punt 1° opnieuw opgenomen in de volgende lezing:
"1° een ingedeelde inrichting of activiteit, ingedeeld in de eerste klasse waarvoor verplichtingen inzake zelfcontrole gelden die voortkomen uit de omgevingsvergunning;";
3° in paragraaf 1, tweede lid, wordt in punt 2° de zinsnede "elke ingedeelde inrichting of activiteit, die al dan niet deel uitmaakt van een milieutechnische eenheid, waarvan de totale emissie, afkomstig van de inrichtingen of activiteiten" vervangen door de woorden "een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten";
4° in paragraaf 1, tweede lid, worden in punt 3° de woorden "alle inrichtingen" vervangen door de woorden "een ingedeelde inrichting of activiteit";
5° in paragraaf 1, tweede lid, wordt punt 4° vervangen door wat volgt:
"4° een ingedeelde inrichting of activiteit waarvan een of meer inrichtingen of activiteiten aangeduid zijn met een M1 of M2 in de zesde kolom van de indelingslijst;";
6° in paragraaf 1, tweede lid, wordt in punt 5° het woord " inrichtingen" vervangen door de woorden "een ingedeelde inrichting of activiteit";
7° in paragraaf 2 wordt de zin "Indien, overeenkomstig § 1, 2° de drempelwaarde voor ten minste één parameter overschreden is, dan blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing op de inrichting en op de betrokken milieutechnische eenheid tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel." vervangen door de zin "Als een ingedeelde inrichting of activiteit overeenkomstig § 1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel.";
8° paragraaf 3 wordt vervangen door wat volgt:
" § 3. De toezichthoudende overheid kan een exploitant verzoeken om aan te tonen dat de ingedeelde inrichting of activiteit al of niet onder de toepassing van deze afdeling valt.";
9° paragraaf 3bis wordt opgeheven;
10° in paragraaf 4 wordt de zinsnede "van het deelformulier " Luchtemissies " en het deelformulier " Wateremissies "" opgeheven;
11° in paragraaf 4 worden de woorden "moet er optimaal gebruik worden gemaakt" vervangen door de woorden "wordt er optimaal gebruikgemaakt".
```

### flemish-industrial-emissions-decree-2026-10-01 p-49d53191dccdae7fa7027151 (context by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
Art. 14. Artikel 4.1.8.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 2 april 2004, wordt vervangen door wat volgt:
"Art. 4.1.8.2. § 1. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, vult jaarlijks in het jaar dat volgt op het kalenderjaar waarop het jaarverslag betrekking heeft, het milieujaarverslag in via de digitale rapporteringstoepassing.
§ 2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, § 1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, § 1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in.";
```

### flemish-industrial-emissions-decree-2026-10-01 p-95dd417bfc112566aac2abbb (context by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
Art. 75. Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-industrial-emissions-decree-2026-10-01 p-0b38ace441c1329b577b77a9 (cited by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
Art. 76. De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-industrial-emissions-decree-2026-10-01 p-4570b75ce20a367b3bf6f4f7 (context by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
Art. 77. De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Bijlage 1 bij het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake leefmilieu wat betreft de omzetting van richtlijn 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen
Bijlage 4.1.9.2.2 bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 4.1.9.2.2: Studierichtingen zoals bedoeld in artikel 4.1.9.2.2, § 2 en § 3 van dit besluit en artikel 42, 2° van het VLAREL van 19 november 2010
Masteropleidingen:
- opleidingen die verbonden zijn aan de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen;
- de afstudeerrichting master of science in het milieu- en preventiemanagement verbonden aan het studiegebied Sociale Gezondheidswetenschappen;
- manama-opleidingen met als toelatingsvoorwaarden opleidingen uit de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen.
Bacheloropleidingen:
-voor de professionele bachelor:
o opleidingen die verbonden zijn aan de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie;
o de afstudeerrichting "Milieu- en Duurzaamheidsmanagement", behorend tot de opleiding Bedrijfsmanagement, verbonden aan het studiegebied Handelswetenschappen en Bedrijfskunde;
o De afstudeerrichting "Integrale Veiligheid", behorend tot de opleiding Integrale Veiligheid, verbonden aan het studiegebied Industrie en Omgeving;
-voor de academische bachelor:
o opleidingen die verbonden zijn aan de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen;
o de afstudeerrichting bachelor of science in het milieu- en preventiemanagement verbonden aan het studiegebied Sociale Gezondheidswetenschappen;
-voor de banaba:
o opleidingen met als toelatingsvoorwaarden opleidingen uit de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie.
Graduaatsopleidingen:
- opleidingen die verbonden zijn aan de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie.
```

### flemish-vlarem-ii-1995 p-5de6622e78f87d177e2373dd (context by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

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

### flemish-vlarem-ii-1995 p-20c18d93c7eb9423bb9dad51 (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
ART. 5.6.1.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d0b761213e52dbe9459354ca (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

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

### flemish-vlarem-ii-1995 p-a212a2242eb578072d9cc995 (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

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

### flemish-vlarem-ii-1995 p-b6ab68ec5b9a37883d709caf (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13.
```

### flemish-vlarem-ii-1995 p-a13f0d5d316d3e7889767ba3 (context by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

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

### flemish-vlarem-ii-1995 p-be34f758add79b8a9acbefd7 (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
ART. 5.17.4.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f944a07956ca007ccff8f119 (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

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

### flemish-vlarem-ii-1995 p-fcef8027ca7ba6b9d12538aa (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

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

### flemish-vlarem-ii-1995 p-04520f92d1dcb01a7a7d1822 (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13.
```

### flemish-vlarem-ii-1995 p-3b4c56c273ebedf1806dface (context by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van brandbare vloeistoffen, bestemd voor de verwarming van gebouwen, door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-d015b3353cb10402ca09004f (context by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-5172b14949b8179cf9cb36f8 (context by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
ART 11. (vanaf 2025-01-01)
In artikel 5.6.1.2.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt vervangen door wat volgt:
“Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.”;
2° tussen het tweede en derde lid worden twee leden ingevoegd, die luiden als volgt:
“Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.6.1.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-0598643e2fc05bc42a234921 (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
ART 12. (vanaf 2025-01-01)
In artikel 5.6.1.2.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt de zinsnede “, omvattende indien relevant:” vervangen door de volgende inleidende zin:
“Dat beperkte onderzoek omvat de volgende elementen als die relevant zijn:”;
2° in paragraaf 1, 1°, worden tussen het woord “conformiteit” en de zinsnede “, in het attest” de woorden “of het verslag van de controle op de bouw” ingevoegd;
3° in paragraaf 1, 2°, worden de woorden “goede staat van de overvulbeveiliging” vervangen door de woorden “doeltreffendheid en de goede werking van het systeem tegen overvulling”;
4° in paragraaf 1, 7°, worden tussen de woorden “de doeltreffendheid” en de zinsnede “van het lekdetectiesysteem;” de woorden “en de goede werking” ingevoegd;
5° in paragraaf 1, 9°, worden de woorden “op de goede staat” vervangen door de woorden “naar de doeltreffendheid en de goede werking”;
6° paragraaf 2 wordt vervangen door wat volgt:
“§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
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
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-170185db9c0f66f99c3d6776 (context by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
4° in geval van de situatie, vermeld in artikel 5.6.1.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.”;
7° in paragraaf 3 worden de woorden “kwaliteit en de levensduur” vervangen door de woorden “kwaliteitstoestand en de resterende minimale levensduur”;
8° aan paragraaf 3 worden een tweede en een derde lid toegevoegd, die luiden als volgt:
“Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-41ff509fc2d988a58e80a725 (context by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
ART 36. (vanaf 2025-01-01)
In artikel 5.17.4.2.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt vervangen door wat volgt:
“Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.”;
2° er worden een vierde en een vijfde lid toegevoegd, die luiden als volgt:
“Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.17.4.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-4a2bd3c2131939975fa419b6 (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
ART 37. (vanaf 2025-01-01)
In artikel 5.17.4.2.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, 1°, worden tussen het woord ”conformiteit” en de zinsnede “, in het attest” de woorden “of het verslag van de controle op de bouw” ingevoegd;
2° in paragraaf 1 wordt punt 2° vervangen door wat volgt:
“2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;”;
3° in paragraaf 1, 7°, wordt het woord “doeltreffendheid” vervangen door de woorden “doeltreffendheid en de goede werking”;
4° in paragraaf 1, 10°, worden de woorden “van de goede staat van” vervangen door de woorden “naar de doeltreffendheid en de goede werking van”;
5° paragraaf 2 wordt vervangen door wat volgt:
“§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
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
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-053957c6891e92c60c67b777 (context by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet-toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk, die aanvaard is door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat om de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.”;
6° in paragraaf 3 worden de woorden “kwaliteit en de levensduur” vervangen door de woorden “kwaliteitstoestand en de resterende minimale levensduur”;
7° aan paragraaf 3 worden een tweede en een derde lid toegevoegd, die luiden als volgt:
“Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13.”.
```

### flemish-vlarem-ii-1995 p-02a2c95adbcd34c91222fc88 (context by lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
§ 4. Bij de opmaak van het milieujaarver­slag wordt er optimaal gebruikgemaakt van de resultaten van emis­siemetingen die aan de ex­ploitant zijn opgelegd door dit reglement, door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en/of in het kader van de afvalwaterheffingen.
```

### flemish-vlarem-ii-1995 p-f9d0b6f5515eaa5a645745eb (cited by lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
§ 5. Het milieujaarverslag wordt ingediend door middel van de volgende deelformulieren van het integrale milieujaarverslag waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, is gevoegd:
1° inrichtingen als 'vermeld in § 1, 2°, 4° en 5° : het deelformulier « Identificatiegegevens », het deelformulier «Luchtemissies », het relevante gedeelte van het deelformulier « Energiegegevens » , deelformulier « Wateremissies » en deelformulier « Bodememissies, verontreinigende stoffen uit afval »;
2° inrichtingen als vermeld in artikel 4.1.8.1, § 1, 3° : het deelformulier « Identificatiegegevens » en het relevante gedeelte van het deelformulier « Energiegegevens ».
3° afvalwater afgevoerd voor zuivering in een externe afvalwaterzuiveringsinstallatie : het deelformulier « Identificatiegegevens » en het deelformulier « Wateremissies »;
4° inrichtingen als vermeld in paragraaf 1, tweede lid, 4°, die het deelformulier “Luchtemissies”, “Wateremissies” of “Afvalproducent” moeten indienen: het deelformulier “Productievolumes".
```

### flemish-vlarem-ii-1995 p-bc62252a70c9bd2a5f12ad17 (context by lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
§ 6. ...
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (context by lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (cited by lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7e3265b63f4315364c58ce53 (context by lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
ART 77. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-cd95106dffec1588818dde70 (context by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
§8. Het aanbrengen van iedere wijziging aan de houder en het lassen van bijhorigheden op de houder moeten aan de voorafgaande toestemming van een erkende milieudeskundige onderworpen worden.
```

### flemish-vlarem-ii-1995 p-5e6c12d37dc06a8a44cb0ee7 (cited by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
ART. 5.17.3.3.16. (vanaf 2017-02-23)
Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-5aaf83faa9b0096411424869 (cited by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
ART. 5.17.3.3.17. (vanaf 2017-02-23)
Bestaande opslagplaatsen
De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:
1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige; deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht, tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;
2° het onderzoek, vermeld in punt 1°, omvat:
a) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
b) het nazien van de veiligheidstoestellen;
c) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;
3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden; hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;
4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (context by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (cited by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (context by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-a1634b1c944b114de6e20a7b (context by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
ART. 5.17.4.1.4. (vanaf 2017-02-23)
```

### flemish-permit-government-decree-2015 p-b9baf9979fff845ff76d7256 (context by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
In artikel 5.17.3.3.12, § 3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zinsnede "afdeling, bevoegd voor milieuvergunningen" vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning".
```

### flemish-permit-government-decree-2015 p-4c98356f99a2da63cb233fcc (cited by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
In artikel 5.17.3.3.16, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-77474c0f6836562cba0875e5 (context by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
In artikel 5.17.3.3.17, 2°, a), van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9573e999aacb4266bb4b7893 (context by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
Art. 5.17.3.3.15. Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d231159b672c06a6c6ab57cd (cited by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
Art. 5.17.3.3.16. Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de milieuvergunning.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-1d140083a3bf72959ba7b67e (context by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
Art. 5.17.3.3.17. Bestaande opslagplaatsen
De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:
1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige; deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht, tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;
2° het onderzoek, vermeld in punt 1°, omvat:
a) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de milieuvergunning;
b) het nazien van de veiligheidstoestellen;
c) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;
3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden; hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;
4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.”.
```

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-38d0ed5c817b306df9cbf997 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan deze afdeling ;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Brandbare vloeistoffen | 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-21b3ce47e643b0f82c0add35 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-f49ea190a66ab053235f03ab (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§5. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan dit hoofdstuk;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1999 | 1 augustus 2001
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
```

### flemish-vlarem-ii-1995 p-435c3cb5be66d57deba089f5 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-e05dee7b198202cc361d4e65 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 14. (vanaf 2025-01-01)
In artikel 5.6.1.2.10 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 18 maart 2016 en 21 mei 2021, worden de volgende wijzigingen aangebracht:
1° in het vijfde lid worden de woorden “de exploitant of op zijn verzoek” opgeheven;
2° in het vijfde lid worden de woorden “de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering” vervangen door de zinsnede “de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-b676a91dc5a6ee89cc2251b3 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 15. (vanaf 2025-01-01)
In artikel 5.6.1.2.11 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° in paragraaf 4, 1°, worden de woorden “waarschuwings- of beveiligingssysteem tegen overvulling” vervangen door de woorden “overvulwaarschuwings- of overvulbeveiligingssysteem”;
2° in paragraaf 4, 2°, worden de woorden “lekdetectie die” vervangen door de woorden “lekdetectiesysteem dat”;
3° in paragraaf 5, eerste lid, wordt het woord “lekdetectie” vervangen door het woord “lekdetectiesysteem”;
4° in paragraaf 5, tweede lid, worden de woorden “De lekdetectie” vervangen door de woorden “Het lekdetectiesysteem”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-3c27fd37ca4567bcf068f208 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 16. (vanaf 2025-01-01)
In artikel 5.6.1.2.12 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 10 februari 2017, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, 1°, worden de woorden “het waarschuwings- of beveiligingssysteem tegen overvulling” vervangen door de woorden “een overvulwaarschuwings- of overvulbeveiligingssysteem”;
2° in paragraaf 2, 2°, worden de woorden ”de lekdetectie die” vervangen door de woorden “een lekdetectiesysteem dat”;
3° in paragraaf 3, eerste lid, wordt het woord ”lekdetectie” vervangen door het woord “lekdetectiesysteem”;
4° in paragraaf 3, tweede lid, worden de woorden ”De lekdetectie” vervangen door de woorden “Het lekdetectiesysteem”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-d662304ef38718d482b98013 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 39. (vanaf 2025-01-01)
In artikel 5.17.4.2.10, vierde lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 21 mei 2021, worden de volgende wijzigingen aangebracht:
1° de woorden “de exploitant of op zijn verzoek” worden opgeheven;
2° de woorden “de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering” worden vervangen door de zinsnede “de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-8da3ef28a6ed45f73dcf409a (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 40. (vanaf 2025-01-01)
In artikel 5.17.4.2.11 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° in paragraaf 5, 1°, worden de woorden “waarschuwings- of beveiligingssysteem tegen overvulling” vervangen door de woorden “overvulwaarschuwings- of overvulbeveiligingssysteem”;
2° in paragraaf 5, 2°, worden de woorden “lekdetectie die” vervangen door de woorden “lekdetectiesysteem dat”;
3° in paragraaf 6, eerste lid, wordt het woord “lekdetectie” vervangen door het woord “lekdetectiesysteem”;
4° in paragraaf 6, tweede lid, worden de woorden “De lekdetectie” vervangen door de woorden “Het lekdetectiesysteem”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-ff341806cdbf251482f1705d (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 41. (vanaf 2025-01-01)
In artikel 5.17.4.2.12 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° In paragraaf 2, 1°, worden de woorden “het waarschuwings- of beveiligingssysteem tegen overvulling” vervangen door de woorden “een overvulwaarschuwings- of overvulbeveiligingssysteem”;
2° In paragraaf 2, 2°, worden de woorden “de lekdetectie die” vervangen door de woorden “een lekdetectiesysteem dat”;
3° in paragraaf 3, eerste lid, word het woord “lekdetectie” vervangen door het woord “lekdetectieysteem”;
4° in paragraaf 3, tweede lid, worden de woorden “De lekdetectie” vervangen door de woorden “Het lekdetectiesysteem”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8e1d8b37645c63ceb22ed5d2 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die in de milieuvergunning zijn opgelegd, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een waarschuwings- of beveiligingssysteem tegen overvulling dat voldoet aan bijlage 5.17.7;
2° een lekdetectie die voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan deze afdeling ;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Brandbare vloeistoffen | 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-49efa7a1972290509f95e658 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectie.
De lekdetectie is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-563800b3cfc8e5b3ae735a3b (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de afstandsregels.
```

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (context by lk-e402136b-c00f-49e4-83a6-37285d059bd8)

```text
3° renovatie van buitenschrijnwerk:
a) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010;
b) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;
c) de afbraak van borstweringen of balustrades bij lage ramen en de plaatsing van nieuwe borstweringen of balustrades bij lage ramen;
d) de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010 in het bestaande buitenschrijnwerk;
4° renovatie van vloeren en funderingen:
a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010;
b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a);
c) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt a);
d) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;
e) ...;
f) ....
5° voorbereiding in functie van isolatie:
a) de behandeling van muren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met de producten die de muur waterdicht maken;
b) de behandeling van muren tegen kelder- of huiszwam;
c) de behandeling van draagvloeren tegen zwammen en insecten;
d) de behandeling van ondergrondse muren tegen insijpelend vocht;
6° voorbereidingswerken in functie van elektriciteit en sanitair:
a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;
b) het vervangen van de leidingen van de centrale verwarming waaronder ook vloer- of wandverwarming;
```

### flemish-housing-code-government-decree-2021 p-1459c0367d2506cff31218ce (cited by lk-e402136b-c00f-49e4-83a6-37285d059bd8)

```text
c) sanitaire uitrusting: het vernieuwen van leidingen en afvoeren;
7° sanitaire toestellen:
a) de vernieuwing van de bestaande sanitaire toestellen of de plaatsing van maximaal één douche, één ligbad, twee wastafels en één wc, als die nog niet aanwezig zijn in de woning;
b) het plaatsen en vervangen van een regenwaterinstallatie;
8° binnenrenovatie:
a) de afbraak van binnenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien;
b) de afbraak en opbouw van draagkrachtige vloerelementen en dekvloeren tussen de woonverdiepingen;
c) de natte of droge bepleistering op de binnenmuren, de binnenkant van de buitenmuren met gips-, kalk- en leembepleistering, de onderkant van draagvloeren en de onderkant van de dakstructuren;
d) het plaatsen van vaste trappen in de woning zodat de verbinding tussen de verdiepingen veilig beloopbaar is, met inbegrip van het plaatsen van leuningen en borstweringen.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°.
Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:
1° aan de luchttoevoereisen vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
2° aan de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat aan de eisen vermeld in het vierde lid is voldaan.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het eerste lid, moeten voldoen.
```

### flemish-housing-code-government-decree-2021 p-9bce90d1d83e76fdcab6ad29 (context by lk-e402136b-c00f-49e4-83a6-37285d059bd8)

```text
§3. De werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en met g), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als:
1° ze samen worden uitgevoerd met de dakisolatie, vermeld in paragraaf 2, eerste lid 1°, a) en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, worden uitgevoerd aan hetzelfde constructieonderdeel van de premiewoning zodat dit constructieonderdeel voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010;
2° ze samen worden uitgevoerd met de zoldervloerisolatie, vermeld in paragraaf 2, eerste lid, 1°, a), en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en g), betrekking hebben op het constructieonderdeel dat de geïsoleerde zoldervloer die voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010, omhult.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 3°, c), komen alleen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 1, eerste lid, 3°, a) of d).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a).
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-62961c6daaf1df21c416b9ac (context by lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
Art. 5.6.1.2.7. Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder, wordt gecontroleerd of de houder, de leidingen en de toebehoren, het waarschuwings- of beveiligingssysteem tegen overvulling, het lekdetectiesysteem en, in voorkomend geval, de kathodische bescherming en de aanwezige voorzieningen ten behoeve van damprecuperatie, voldoen aan de voorschriften van dit besluit.
Voormelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag brandbare vloeistoffen, bestemd voor de verwarming van gebouwen van een erkend technicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9adf76b5dc313fce34c0366f (cited by lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
Art. 5.6.1.2.8. §1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden, wordt de installatie onderworpen aan een beperkt onderzoek, omvattende indien relevant:
1° de inzage van het vorig rapport of attest;
2° de controle op de goede staat van de overvulbeveiliging;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, conform artikel 5.6.1.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid van het lekdetectiesysteem;
8° een dichtheidsbeproeving conform punt 5° van paragraaf 2 van dit artikel op de houders, vermeld in artikel 5.6.1.2.11, §4.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-4a1e5a49ccc6cfbf73debdcf (context by lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt ten minste om de tien jaar, voor de houders gelegen in de waterwingebieden en de beschermingszones, en om de vijftien jaar voor de houders gelegen in de andere gebieden, de installatie onderworpen aan een algemeen onderzoek, omvattende:
1° het beperkt onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib; als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd; voor zover technisch mogelijk, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt waar nodig een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, voor zover technisch mogelijk en zonder dat de houder daarvoor dient blootgelegd;
4° in voorkomend geval, met name de situatie als vermeld in artikel 5.6.1.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders bij een overdruk van minstens 30 kPa gedurende minimum 1 uur of bij een onderdruk van hoogstens 30 kPa; beproeving bij een overdruk van meer dan 30 kPa mag enkel geschieden indien de houders daartoe volledig worden gevuld met water; niet toegankelijke enkelwandige leidingen worden beproefd bij een overdruk van tenminste 30 kPa gedurende 1 uur of bij een onderdruk van ten hoogste 30 kPa; een gelijkwaardige beproeving, waarbij maximaal gezocht wordt naar het detecteren van niet-dichte tanks of het classificeren van tanks naargelang de kwaliteitstoestand, uitgevoerd overeenkomstig een code van goede praktijk, die aanvaard is door de afdeling, bevoegd voor milieuvergunningen, is eveneens toegelaten.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-e68e09d700907e83e0c0fe3a (context by lk-f51d4aae-173d-469a-9f58-68b2b561dcc1)

```text
§3. Als gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) van een veiligheidsklep naar de openlucht geëvacueerd worden, zijn onderstaande regels op de uitmonding van toepassing:
1° als er zich binnen een straal van 5 m van de uitmonding een ventilatie- of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding is ten minste 1 m verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding bevindt zich op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

