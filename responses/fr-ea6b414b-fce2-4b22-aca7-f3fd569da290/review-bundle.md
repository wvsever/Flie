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
  "seconds": 13.7,
  "detail": "run by the remote factory executor at be6efde4e6906af6590863556d500dfc65443519"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.7,
  "detail": "run by the remote factory executor at be6efde4e6906af6590863556d500dfc65443519"
 }
]
```

## lk-37e7279f-d1f8-4723-b71b-e666aec9fba3

- inputSha256: `9d4d29e8b59e69b16643d6b2d7f25f5a690a1b4c8ca0c3ba60c4bd591161e8f3`
- dependencyDigests: `{"lk-fa710dd1-de81-4f31-94ea-a18eec06d186": "ca0ab2cc68ce04c0cff40273c2bacd6ea7f728d7a9464b8b7f75bf838301a174"}`
- passages: flemish-energy-decree-2010/p-699d0fa4901312a54e95c50f (context), flemish-energy-decree-2010/p-5c69255d59a4c361b4c4bcc3 (cited), flemish-energy-decree-2010/p-b8eba2b4a4bbfa5b893cef2d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37e7279f-d1f8-4723-b71b-e666aec9fba3","kind":"exception","title":"Energiebesluit art. 9.2.6/2, third and fourth paragraphs (version from 7 September 2023): a large non-residential unit demolished as a whole need not hold the continuous valid non-residential EPC required from 1 January 2024, 2025 or 2026 if a permit covering demolition has been granted, VEKA is notified at the latest one month before the duty takes effect (or before the EPC must be renewed) and the end of the demolition works is proved within five years after the permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"Alle grote niet-residentiële eenheden beschikken continu over een geldig energieprestatiecertificaat voor niet-residentiële gebouwen en dit vanaf de hierna volgende data:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"de politiezones; de hulpverleningszones en de overheidsbedrijven: 1 januari 2024;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"2° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m2: 1 januari 2025;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"3° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte kleiner dan 1000 m2: 1 januari 2026."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"De melding, vermeld in het derde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"1° de publieke gebouwen en de gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid"}],"actor":{"text":"The owner, holder of a real right, long leaseholder (erfpachter) or building-right holder (opstalhouder) of the large non-residential unit.","evidenceIds":["e7","e9"]},"action":{"text":"Is exempt from the duty to hold continuously a valid non-residential EPC (first paragraph) for a large non-residential unit that is demolished as a whole, if all conditions below are met cumulatively.","evidenceIds":["e1","e5"]},"conditions":[{"text":"An environmental permit including the aspect demolition (VCRO art. 4.2.1, 1°, c)) has been granted for the demolition of the large non-residential unit.","evidenceIds":["e5","e6"]},{"text":"The notice to VEKA contains at least a copy of the granted permit, the location and the details of the owner, real-right holder, erfpachter or opstalhouder; the minister may set further rules on its form and content (none archived here).","evidenceIds":["e9","e10"]}],"timing":[{"text":"Notify VEKA at the latest one month before the first-paragraph duty takes effect for the unit or, where applicable, one month before the EPC must be renewed. The duty takes effect on 1 January 2024 for public buildings and buildings used by the listed public authorities, 1 January 2025 for other large units of at least 1000 m² useful floor area and 1 January 2026 for other large units below 1000 m².","evidenceIds":["e7","e1","e2","e3","e4","e11"]},{"text":"Prove the end of the demolition works at the latest within five years after the environmental permit was granted.","evidenceIds":["e8"]}],"limitations":["Split in LR5 from lk-c8fc7cc6-3b58-4232-8088-fde52a529511; passage: p-5c69255d59a4c361b4c4bcc3.","flemish-nonresidential-energy-guidance and flemish-nonresidential-renovation-obligation are text-only snapshots of Vlaanderen.be pages (authority INSTRUCTION): government guidance, not legal instruments, cited as context only. The renovation-obligation page gives six years for the proof of demolition; the article gives five years after the permit. The EPC page adds that the exemption does not apply on a transfer and that every notarial transfer needs an EPC; the article does not address transfers, whose certificate duties are separate provisions (among them art. 9.2.8, § 1, for a notarial transfer in full ownership) not stated here. Art. 9.3.2 (demolition within six years after a transfer exempts from the renovation obligation of art. 9.3.1) is a different exemption. The guidance and art. 9.3.2 wording is quoted in the original record lk-c8fc7cc6-3b58-4232-8088-fde52a529511 (e1, e2, e5, e12).","Art. 9.2.6/2 in its version from 7 September 2023 (version ID 1483079, no end date in the archived copy); the first-paragraph duty itself is stated in lk-fa710dd1-de81-4f31-94ea-a18eec06d186, to which this record is linked as EXCEPTION_TO; that record also restates this exemption in its exceptions and there still names the split original lk-c8fc7cc6-3b58-4232-8088-fde52a529511 as its holder. The derogation in the fifth paragraph (use of a valid EPC at construction) is not stated here. What counts as 'demolished as a whole' and the consequence of missing the five-year proof are not settled by the text.","LR5 improvement 2026-12-25: after the blind Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-ca9abe762a6e7c92173b5dbb): replaced the false statement that no record states the art. 9.2.6/2 duty and added the EXCEPTION_TO edge to the ACTIVE duty record lk-fa710dd1-de81-4f31-94ea-a18eec06d186 (MAJOR GRAPH finding of both reviews). Legal content unchanged; re-checked against art. 9.2.6/2, third and fourth paragraphs, which read the same in the Codex consolidation valid on 7 January 2027.","LR5 improvement 2026-12-24: split from the compound record lk-c8fc7cc6-3b58-4232-8088-fde52a529511, which the blind Opus initial review claude-w25-rev-a (package lp-133af7c10493d811b8c6162c) found joined three demolition exemptions attached to three duties with different start dates; this record states the art. 9.2.6/2 exemption. Quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c8fc7cc6-3b58-4232-8088-fde52a529511","evidenceIds":["e5"],"note":"Atomic successor: art. 9.2.6/2 demolition exemption (continuous EPC duty for large units)."},{"type":"EXCEPTION_TO","target":"lk-fa710dd1-de81-4f31-94ea-a18eec06d186","evidenceIds":["e5"],"note":"Art. 9.2.6/2, third paragraph, derogates from the first-paragraph duty to hold a valid non-residential EPC continuously, stated in lk-fa710dd1."}]}
```

## lk-5280a753-5a7d-4ad3-89f5-a24605298174

- inputSha256: `1fe85f7fc2b59b9433369e9dc20d7cbdd0f2dc53471138bf01d0553017802b9b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8b7ae6217e86f24e31c9bb9a (context), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (cited), flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (context), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5280a753-5a7d-4ad3-89f5-a24605298174","kind":"exception","title":"VLAREM II art. 4.5.1.1 § 2 (chapter 4.5, noise; version from 26 November 2022): unless this decree contains other provisions for certain categories of installations, the provisions of sections 4.5.2, 4.5.3, 4.5.4 and 4.5.5 apply, except during the actual building, demolition or road works","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22a96af34aa7779253a26a02","versionStart":"2022-11-26","quote":"ART. 4.5.1.1. (vanaf 2022-11-26)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."}],"actor":{"text":"Operators of classified installations subject to chapter 4.5 (noise).","evidenceIds":["e2"]},"action":{"text":"Sections 4.5.2, 4.5.3, 4.5.4 and 4.5.5 are not applied during the actual building, demolition or road works ('eigenlijke bouw-, sloop- of wegenwerken').","evidenceIds":["e2"]},"conditions":[{"text":"The rule applies unless this decree contains other provisions for certain categories of installations.","evidenceIds":["e2"]}],"timing":[{"text":"During the actual works only; article version from 26 November 2022.","evidenceIds":["e2","e1"]}],"limitations":["The exception covers only sections 4.5.2 to 4.5.5 of chapter 4.5; it does not name § 1 of this article (stated in lk-8c0c6658-07a0-4680-8eb0-39532428a2df). Noise from construction sites may be governed by other rules (mobile machinery, municipal police regulations, permit conditions) that were not read here.","'Actual' building, demolition or road works is not defined in the passage; whether site installations such as a crusher or a concrete plant fall under it was not verified. Art. 6.13.1.4 (version from 12 December 2022) makes section 4.5.5 applicable to the installations of art. 6.13.1.1, which include mobile transformers on a building site for actual building, demolition or road works; how it combines with this exception is left open in lk-248e436c-62af-413f-951b-9d93ac05ef40.","Art. 4.5.1.1 has two paragraphs: § 1 is stated in lk-8c0c6658-07a0-4680-8eb0-39532428a2df, § 2 in lk-5280a753-5a7d-4ad3-89f5-a24605298174.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2022-11-26 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists art. 4.5.1.1 (26/11/2022 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3 after blind Opus initial reviews (claude-w25-rev-a SPLIT, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) found that it stated the § 1 duty in its action and the § 2 carve-out as its exception, so that the § 1 duty could read as lapsing during construction works; this record states § 2 only, as a scope exception for sections 4.5.2 to 4.5.5. Quotations re-checked against the archived text of art. 4.5.1.1 (version from 26 November 2022).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3","evidenceIds":["e2"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-8c0c6658-07a0-4680-8eb0-39532428a2df

- inputSha256: `79ff4d44da0f5bd992348c48bda22691dd553a89f5f3837f89ee85763488dd39`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8b7ae6217e86f24e31c9bb9a (context), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (cited), flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (cited), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c0c6658-07a0-4680-8eb0-39532428a2df","kind":"obligation","title":"VLAREM II art. 4.5.1.1 § 1 (chapter 4.5, noise; version from 26 November 2022): to comply with the provisions of chapter 4.5 the operator takes the necessary measures to limit noise production at the source and noise transmission to the surroundings, using, depending on the circumstances and on the technologically justified possibilities under the best available techniques, a judicious (re)arrangement of the noise sources, low-noise installations and appliances, sound insulation and/or absorption and/or screening","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22a96af34aa7779253a26a02","versionStart":"2022-11-26","quote":"ART. 4.5.1.1. (vanaf 2022-11-26)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b061f507b0a41faca9eaf0c","versionStart":"2022-11-26","quote":"De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b061f507b0a41faca9eaf0c","versionStart":"2022-11-26","quote":"Naargelang van de omstandigheden en op basis van de technologisch verantwoorde mogelijkheden volgens de beste beschikbare tech-nieken wordt hierbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie en/of -absorptie en/of -afscherming."}],"actor":{"text":"The operator of a classified installation subject to chapter 4.5 (noise).","evidenceIds":["e2"]},"action":{"text":"Takes the necessary measures to limit noise production at the source and noise transmission to the surroundings, in order to comply with chapter 4.5.","evidenceIds":["e2"]},"conditions":[{"text":"Means, depending on the circumstances and the technologically justified possibilities under the best available techniques: judicious (re)arrangement of noise sources, low-noise installations and appliances, sound insulation and/or absorption and/or screening.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 26 November 2022.","evidenceIds":["e1"]}],"limitations":["§ 2 of the same article excludes sections 4.5.2, 4.5.3, 4.5.4 and 4.5.5 during the actual building, demolition or road works; it does not name § 1 (section 4.5.1). That § 1 therefore keeps applying during those works is a reading of the wording, not stated expressly in the text.","Art. 4.5.1.1 has two paragraphs: § 1 is stated in lk-8c0c6658-07a0-4680-8eb0-39532428a2df, § 2 in lk-5280a753-5a7d-4ad3-89f5-a24605298174.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2022-11-26 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists art. 4.5.1.1 (26/11/2022 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3 after blind Opus initial reviews (claude-w25-rev-a SPLIT, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) found that it stated the § 1 duty in its action and the § 2 carve-out as its exception, so that the § 1 duty could read as lapsing during construction works; this record states § 1 only. Quotations re-checked against the archived text of art. 4.5.1.1 (version from 26 November 2022).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3","evidenceIds":["e2"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-968f587f-38f2-4304-9bf1-ee3089524766

- inputSha256: `9a701ac9c06905674cf2014f524e7bfc9ff06923f3206cee390a1eff801ce4b9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-331b2274535fbb4520fc2a3f (context), flemish-vlarem-ii-1995/p-42346bc451cc6d84066dafe1 (cited), flemish-vlarem-ii-1995/p-8b8d94daf02c3fa770fadd97 (context), flemish-vlarem-ii-1995/p-98f4cfe41fe103718b5d4037 (context), flemish-vlarem-ii-1995/p-e34df77c3fc8ae915b09fe24 (cited), flemish-vlarem-ii-1995/p-ddf0de2f9790279597933031 (context), flemish-vlarem-ii-1995/p-b9ff6bea8141a2cec9e1897e (context), flemish-vlarem-ii-1995/p-25899327a8da70b915a15994 (cited), flemish-vlarem-ii-1995/p-0ac84703a9f7f2fadcf00d22 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (context), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-604229024e4224915f19692b (context), flemish-vlarem-ii-1995/p-a732b6a0e8dee6ec7d6c2189 (cited), flemish-vlarem-ii-1995/p-8a9c05863872fd03c8cd9894 (context), flemish-vlarem-ii-1995/p-b0f51fcce82edca127be4d14 (context), flemish-vlarem-ii-1995/p-099eb7ec7d377d3a1f246522 (cited), flemish-vlarem-ii-1995/p-243232e6ddf8b41cee082a2c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-968f587f-38f2-4304-9bf1-ee3089524766","kind":"obligation","title":"VLAREM II art. 5.16.1.5 § 4 (chapter 5.16, installations for gases of rubric 16) and art. 5.17.3.1.5 § 4 (section 5.17.3, stores of dangerous gases of rubric 17.1.2), both in the version from 1 June 2015: the operator keeps every inspection certificate of the electrical installation and, where applicable, the zoning plan available for inspection by the environmental expert in the discipline of containers for gases or dangerous substances and by the supervisor, at least until the certificate of the second following similar examination is available","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42346bc451cc6d84066dafe1","versionStart":"2015-06-01","quote":"ART. 5.16.1.5. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e34df77c3fc8ae915b09fe24","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.5. (vanaf 2015-06-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-25899327a8da70b915a15994","versionStart":"2015-06-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a732b6a0e8dee6ec7d6c2189","versionStart":"2015-06-01","quote":"§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-099eb7ec7d377d3a1f246522","versionStart":"2015-06-01","quote":"§4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing het zoneringsplan, ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is."}],"actor":{"text":"The operator of an installation of rubric 16 of the classification list (chapter 5.16, installations for gases) or of rubric 17.1.2 (section 5.17.3, stores of dangerous gases).","evidenceIds":["e3","e4"]},"action":{"text":"Keeps every inspection certificate of the electrical installation and, where applicable, the zoning plan available for inspection by the environmental expert in the discipline of containers for gases or dangerous substances and by the supervisor.","evidenceIds":["e5","e6"]},"timing":[{"text":"At least until the certificate of the second following similar examination is available; article versions from 1 June 2015.","evidenceIds":["e5","e6","e1","e2"]}],"limitations":["The articles do not set the inspection interval or say who inspects the electrical installation; that was not read for this record.","For Flie: the electrical inspection certificate and zoning plan could be stored as dated documents of the depot with a reminder before the next inspection; Flie must not judge AREI conformity.","Other paragraphs of arts. 5.16.1.5 and 5.17.3.1.5 are in separate records: § 1 electrical conformity with the Code of Well-being at Work and the AREI (lk-f51d4aae-173d-469a-9f58-68b2b561dcc1), § 2 conformity with the royal decree of 26 March 2003 (lk-a20e0bcc-f28f-4382-961a-133198557bbd), § 3 equipotential bonding with GHS02 gases (lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246) and § 4 keeping the inspection certificates and zoning plan (lk-968f587f-38f2-4304-9bf1-ee3089524766).","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2015-06-01 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists arts. 5.16.1.5, 5.17.3.1.5, 5.16.1.1 and 5.17.3.1.1 (01/06/2015 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-f765182f-6f7b-4930-b588-161199192f4a after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) found that it joined four separately amendable duties of two articles; this record states § 4 only for both articles, each cited directly. Quotations re-checked against the archived text of arts. 5.16.1.5, 5.17.3.1.5, 5.16.1.1 and 5.17.3.1.1 (version from 1 June 2015).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f765182f-6f7b-4930-b588-161199192f4a","evidenceIds":["e5","e6"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-992bb2c9-4ef6-432d-9849-4465359667d6

- inputSha256: `f340d170b36b64fb37b150ca1dbcc2bd2916b2939bc751b62bb1d033002a738b`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-30ed0be3a58bfa7ee522a6b0 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-e0d82d27d97c82f95c9bc70f (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-68bbcc3e8af818211a685ced (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-f17fbb8c135a9fc34ddc1a14 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-bacfb937ffb253147e8ab90c (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-caf03d8689a4368b86adcbd1 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (context), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (cited), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-992bb2c9-4ef6-432d-9849-4465359667d6","kind":"obligation","title":"Historical, only for premium applications made from 1 July 2025 to 28 February 2026: Ministerial decree of 26 June 2025 on energy-premium technical requirements, art. 2, 2° (cavity-wall insulation): the cavity is at least 50 mm wide and fully filled, the insulation lambda is at most 0.065 W/m.K and lambda values are determined under NBN B 62-002, an ETA or the product's CE marking and declaration of performance, only previously uninsulated cavity walls of (in)directly heated spaces qualify, shared walls of semi-detached or terraced buildings do not, materials, techniques and installers comply fully with the STS (STS 71-1 point 5.5 not applicable), and the application form, the contractor's signed attestation, invoices and evidence together state at least the date, material, cost, m² filled, thickness and lambda value, declarations on the lambda determination, STS conformity, a previously uninsulated cavity and (in)directly heated spaces, and, for a building other than a (new) premium dwelling, residential building or collective residential building, a floor plan marking the insulated surfaces","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"a) de spouw heeft een minimale breedte van 50 millimeter;\nb) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;\nc) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;\nf) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;\ng) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"Punt 5.5 van de STS71-1 is daarbij niet van toepassing;"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e5","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"4) het aantal opgevulde vierkante meter;\n5) de dikte van het gebruikte isolatiemateriaal;\n6) de lambdawaarde van het gebruikte isolatiemateriaal;"},{"id":"e6","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2"},{"id":"e7","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;"},{"id":"e8","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties."},{"id":"e9","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) de soort, het merk en het type van het isolatiemateriaal;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal opgevulde vierkante meter;"},{"id":"e10","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e11","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van NBN B62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e12","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;\n11) als de spouwmuurisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;"},{"id":"e13","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-caf03d8689a4368b86adcbd1","quote":"2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;\n3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid."},{"id":"e14","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e15","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."},{"id":"e16","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a4c2e1b8e259c7b110d8d88","versionId":"1539781","versionStart":"2026-03-01","quote":"Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven."},{"id":"e17","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."}],"actor":{"text":"Premium applicant and the cavity-wall insulation contractor who signs the attestation.","evidenceIds":["e4"]},"action":{"text":"Cavity-wall insulation meets the technical rules, and the application form, the contractor's completed and signed attestation, the invoices and other evidence together contain at least: the date of the works; kind, brand and type of insulation; cost of material and placing; m² filled; thickness; lambda value; a declaration that the lambda values are determined under NBN B 62-002, an ETA or the CE marking and declaration of performance; a declaration of conformity with the STS; declarations that the invoices concern only a previously uninsulated cavity wall and only directly or indirectly heated spaces; and, for a building other than a premium dwelling, residential building, collective residential building or their new counterparts, a floor plan of the building marking the surfaces concerned.","evidenceIds":["e4","e9","e5","e11","e6","e7","e12"]},"conditions":[{"text":"Cavity at least 50 mm and fully filled; lambda at most 0.065 W/m.K.","evidenceIds":["e1"]},{"text":"The lambda values used to calculate the Rd value are determined under the guidelines of NBN B 62-002 or an ETA (European Technical Approval), or appear on the product's CE marking and accompanying declaration of performance (DoP).","evidenceIds":["e10"]},{"text":"Only cavities without earlier insulation, of spaces that are directly or indirectly heated after insulation (art. 1, 2° and 3°: a directly heated space has a building-bound heat emitter; an indirectly heated space is not itself directly heated but shares at least one non-permanent opening with a directly heated space of the same building unit).","evidenceIds":["e2","e7","e12","e13"]},{"text":"Materials, placing techniques and installers comply fully with the STS referred to in art. 1, 1°, of the royal decree of 1 February 2018 on the statutes and procedure for establishing the Technical Specifications.","evidenceIds":["e8"]}],"exceptions":[{"text":"Shared walls of semi-detached or terraced buildings do not qualify.","evidenceIds":["e2"]},{"text":"Point 5.5 of STS 71-1 does not apply.","evidenceIds":["e3"]}],"timing":[{"text":"Applies only to premium applications made from 1 July 2025 to 28 February 2026: the decree of 26 June 2025 entered into force on 1 July 2025 (its art. 8) and its art. 7 keeps the ministerial decree of 20 May 2022 for applications made before 1 July 2025; the ministerial decree of 25 February 2026 repeals it (art. 7, version from 1 March 2026) and keeps it applicable only to premium applications made before 1 March 2026 (art. 8). Applications from 1 March 2026 follow the 2026 decree (cavity-wall rules in lk-243bac97-6d47-4970-8f25-32ddf403b652).","evidenceIds":["e14","e15","e16","e17"]}],"quantities":[{"text":"50 mm; 0.065 W/m.K.","evidenceIds":["e1"]}],"limitations":["Archived Belgian Official Gazette text of the ministerial decree of 26 June 2025 (SHA-256 c4f09bd4…), in force 1 July 2025 (art. 8); later amendments were not checked. The underlying premium articles 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energiebesluit (Flemish Government Energy Order) of 19 November 2010 (premium amounts, Rd or U minimums, who may apply, application deadlines) are not in this source and were not verified.","Added in the second-opinion review of 10 December 2026: the decree of 26 June 2025 is repealed from 1 March 2026 by art. 7 of the ministerial decree of 25 February 2026 (archived as mvp-technical-ministerial-decree-2026, passage p-5a4c2e1b8e259c7b110d8d88), and art. 8 of that decree (p-785b981678b3fbf508619d1c) keeps the 2025 rules only for premium applications made before 1 March 2026. The rules quoted here therefore govern applications made from 1 July 2025 to 28 February 2026; later applications follow the 2026 decree, which was not compared here.","The STS reference of art. 2, 2°, h) is quoted in full (e8); the royal decree of 1 February 2018 and the STS documents (including STS 71-1) are not archived and were not checked. The 'premiewoning', 'woongebouw' and 'collectief woongebouw' categories of item 11) are not defined in art. 1 of this decree and were not looked up. The attestation and evidence are those of art. 3, second paragraph, 7°, of the Flemish Government decree of 4 February 2022 (single desk), which was not read here.","LR5 improvement 2026-12-24: two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-80dfe7eff8baf20e25d0c296) found binding parts of art. 2, 2° missing. Added from the archived Gazette text: point d) (lambda determination) and items 7) (declaration on lambda determination), 10) (invoices only for directly or indirectly heated spaces) and 11) (floor plan for other buildings) of point i), with the art. 1, 2° and 3° definitions of directly and indirectly heated spaces. The duplicated note on a garbled STS reference is replaced: the archived extraction renders the full reference, now quoted.","LR5 improvement 2026-12-25: after the blind Opus final reviews claude-w25-rev-a (MAJOR CURRENCY) and claude-w25-rev-b (MINOR CURRENCY) of package lp-ca9abe762a6e7c92173b5dbb: the title now marks the record as historical with its application window, and a timing entry states that window with art. 7 and 8 of the decree of 26 June 2025 and arts. 7 and 8 of the ministerial decree of 25 February 2026 as evidence, with a pointer to lk-243bac97 for later applications. The record states the technical and evidence conditions for the premium; kind 'obligation' is kept as in the sibling premium records (lk-243bac97, lk-8751857c).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b

- inputSha256: `3579a3b6a416f27dbffcfb313a32a68ae82e57affbca2c871c7adbc7c14d50cd`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-9ac43d1d3c75426d279a6a0b (context), flemish-energy-decree-2010/p-4c699504935b8857f61e03d0 (cited), flemish-energy-decree-2010/p-981f9de02d8dd171f9b4b6a6 (cited), flemish-energy-decree-2010/p-bdb3ba48f2d6c801703815bc (cited), flemish-nonresidential-renovation-obligation/p-206f4c5b61a9c6a9f64ab63a (context), flemish-nonresidential-renovation-obligation/p-d0a5296982089445b01b5c63 (cited), flemish-nonresidential-renovation-obligation/p-a9214ca26b4ce482ab2913d6 (context), flemish-nonresidential-renovation-obligation/p-8631ffa049d7bd30de2feea5 (context), flemish-nonresidential-renovation-obligation/p-0b622a04a81e93b2c3818fe5 (cited), flemish-nonresidential-renovation-obligation/p-e8925d7d1da59dd9e835164c (context), flemish-renovation-obligation-circular-omg-veka-2022-1/p-883972d4fd90e42815fdae35 (cited), flemish-renovation-obligation-circular-omg-veka-2022-1/p-e5d0a6be45e5193416b10c54 (context), flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (context), flemish-energy-decree-2010/p-cd898b843bd279c5965ecddd (context), flemish-energy-decree-2010/p-d16733db86b5d91cd6bb3562 (cited), flemish-energy-decree-2010/p-2df7698c0dd533daccfc6c6a (context), flemish-energy-climate-various-provisions-2025-12-12/p-dce3c42c549af3d61ecabc89 (context), flemish-energy-climate-various-provisions-2025-12-12/p-0d360f98437f68fcd9fc93be (cited), flemish-energy-climate-various-provisions-2025-12-12/p-0690ae9181521b68213c38a2 (cited), flemish-energy-climate-various-provisions-2025-12-12/p-5b8a2485a6d51d8c7ff8fb74 (context), flemish-energy-climate-various-provisions-2025-12-12/p-d6c9fb9c84451909f2ffbd1f (context), flemish-energy-climate-various-provisions-2025-12-12/p-b151dc99fd85a1b9b88c7b0a (cited), flemish-energy-climate-various-provisions-2025-12-12/p-0ef0c185302b71c5bf0b43fa (context), flemish-energy-climate-amending-decree-2026-05-29/p-35d5671b6a04116606c941ff (context), flemish-energy-climate-amending-decree-2026-05-29/p-ef67659c7afa999ab347cb8f (cited), flemish-energy-climate-amending-decree-2026-05-29/p-6188843fe5e3c184305c0112 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b","kind":"threshold","title":"Energiebesluit art. 9.3.1, § 4 (version from 1 September 2026): large non-residential units that together form a non-residential building which is sold, exchanged, donated or contributed to a legal person as a whole, or on which a building right or long lease is created or transferred as a whole, with an authentic deed from 1 January 2023, reach within six years of the deed, in addition to the § 1 measures, a minimum renewable-energy share of 5%","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-4c699504935b8857f61e03d0","versionId":"1546003","versionStart":"2026-09-01","quote":"§4. Naast de verplichtingen vermeld in paragraaf 1 behalen grote niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht,"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-4c699504935b8857f61e03d0","versionId":"1546003","versionStart":"2026-09-01","quote":"of ingebracht in een rechtspersoon of waarop in totaliteit een recht van erfpacht of opstal wordt gevestigd of overgedragen"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-4c699504935b8857f61e03d0","versionId":"1546003","versionStart":"2026-09-01","quote":"het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023, bijkomend binnen zes jaar"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-4c699504935b8857f61e03d0","versionId":"1546003","versionStart":"2026-09-01","quote":"bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een minimaal aandeel hernieuwbare energie van 5%."},{"sourceId":"flemish-energy-decree-2010","passageId":"p-981f9de02d8dd171f9b4b6a6","versionId":"1546003","versionStart":"2026-09-01","quote":"op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is waaruit blijkt dat aan alle eisen, vermeld in paragraaf 1, eerste en tweede lid, paragraaf 2, en paragraaf 4, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt.","id":"e5"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-981f9de02d8dd171f9b4b6a6","versionId":"1546003","versionStart":"2026-09-01","quote":"alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.","id":"e6"},{"id":"e7","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-d0a5296982089445b01b5c63","quote":"Naast het minimale maatregelenpakket moet de gebouweenheid binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht, een minimaal aandeel hernieuwbare energie van 5% (of label E) behalen. Het label moet worden aangetoond met een energieprestatiecertificaat voor niet-residentiële gebouwen."},{"id":"e8","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-0b622a04a81e93b2c3818fe5","quote":"Als een individuele eenheid die deel uitmaakt van een groter gebouw overgedragen wordt, moet die niet voldoen aan het minimale energielabel C (voor kleine niet-residentiële gebouwen) maar wel minimaal energielabel D behalen binnen de 6 jaar na overdracht. Voor het minimumaandeel hernieuwbare energie van 5% (voor grote niet-residentiële gebouwen) geldt een volledige vrijstelling."},{"id":"e10","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-883972d4fd90e42815fdae35","versionId":"1462933","versionStart":"2023-01-01","quote":"Grote niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen waarbij de akte wordt verleden vanaf 1 januari 2023, moeten bijkomend voldoen aan een minimaal aandeel hernieuwbare energie van 5%."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-981f9de02d8dd171f9b4b6a6","versionId":"1546003","versionStart":"2026-09-01","quote":"Die eigenaar, opstalhouder of erfpachter van het niet-residentieel gebouw of de niet-residentiële eenheid in kwestie"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-d16733db86b5d91cd6bb3562","versionId":"1431031","versionStart":"2022-01-01","quote":"De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-d16733db86b5d91cd6bb3562","versionId":"1431031","versionStart":"2022-01-01","quote":"Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen."},{"id":"e17","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-0d360f98437f68fcd9fc93be","quote":"wordt het woord “vijf” telkens vervangen door het woord “zes”."},{"id":"e18","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-0690ae9181521b68213c38a2","quote":"1° in het eerste lid wordt het woord “vijf” vervangen door het woord “zes”;"},{"id":"e19","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-b151dc99fd85a1b9b88c7b0a","quote":"artikel 74, artikel 75, artikel 76, artikel 77, artikel 78 en artikel 84 tot en met 91 treden in werking op 1 januari 2026."},{"id":"e20","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-ef67659c7afa999ab347cb8f","quote":"de woorden \"notariële overdracht\" worden telkens vervangen door de zinsnede \"verkoop, ruil, schenking of inbreng in een rechtspersoon\";"},{"id":"e21","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 43 tot en met 47 treden in werking op 1 september 2026."},{"id":"e22","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-ef67659c7afa999ab347cb8f","quote":"in paragraaf 4 wordt het woord \"overgedragen\" vervangen door de zinsnede \"verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop in totaliteit een recht van erfpacht of opstal wordt gevestigd of overgedragen\"."}],"actor":{"text":"The owner, building-right holder (opstalhouder) or long leaseholder (erfpachter) of the large non-residential units after the qualifying transfer or creation of the right; where there are several owners, opstalhouders or erfpachters, the duty rests on each of them (art. 9.3.3).","evidenceIds":["e1","e9","e15","e16"]},"action":{"text":"Reach, in addition to the measures of § 1, a minimum share of renewable energy of 5% within six years from the date of the authentic deed.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Large non-residential units that together form a non-residential building, which is sold, exchanged, donated or contributed to a legal person as a whole, or on which a building right or long lease is created or transferred as a whole.","evidenceIds":["e1","e2"]},{"text":"The authentic deed of the sale, exchange, gift or contribution in full ownership, or of the creation or transfer of the building right or long lease, is executed from 1 January 2023.","evidenceIds":["e3"]},{"text":"The § 4 share also applies to a large non-residential building that is a protected monument, part of a protected townscape or listed in the established inventory of architectural heritage: the heritage exemption of art. 9.3.2, second paragraph, covers only art. 9.3.1, § 1 and § 2.","evidenceIds":["e12"]}],"exceptions":[{"text":"§ 5: no new energy performance certificate has to be drawn up within the six years if, when the deed is executed, a valid certificate already shows that all requirements of § 1, first and second paragraphs, § 2 and § 4 are met; the owner, opstalhouder or erfpachter may then change or replace the installations or constructions recorded in the certificate only where each change or replacement delivers at least the recorded performance.","evidenceIds":["e5","e6","e9"]},{"text":"Art. 9.3.2, first paragraph: non-residential buildings demolished within six years after the qualifying sale, exchange, gift or contribution to a legal person in full ownership, or after the creation or transfer of the long lease or building right, are exempt from the renovation obligation of art. 9.3.1 (six years since art. 75, 1°, of the decree of 12 December 2025, in force on 1 January 2026; the earlier text said five), including this § 4 share.","evidenceIds":["e11","e18","e19"]},{"text":"Art. 9.3.2, third paragraph: the creation or transfer of a building right or long lease on the roof of a non-residential building is exempt from the renovation obligation of art. 9.3.1.","evidenceIds":["e13"]},{"text":"Art. 9.3.2, fourth paragraph: the minister may exempt non-residential temporary movable constructions not permanently anchored to the ground from the renovation obligation; the ministerial exemption made under it is stated in lk-425dea07-2cdc-4e37-bb59-b524f500fe57 (ministerial decree of 28 December 2018, art. 93/1).","evidenceIds":["e14"]}],"timing":[{"text":"Within six years from the date of the authentic deed, as stated in art. 9.3.1, § 4 in its version from 1 September 2026. The six years date from art. 74 of the Flemish Government decree of 12 December 2025, which replaced 'vijf' (five) by 'zes' (six) throughout art. 9.3.1 with effect from 1 January 2026 (its art. 95); art. 43 of the decree of 29 May 2026 rewrote the transfer wording of the article (1°: 'notariële overdracht' replaced throughout art. 9.3.1; 15°: 'overgedragen' replaced in § 4) with effect from 1 September 2026 (its art. 69). Neither archived act contains a transitional rule for deeds executed earlier, so whether the six-year term applies to deeds executed before 1 January 2026 (for which the earlier text set five years) and whether the current trigger wording applies to deeds executed before 1 September 2026 is UNKNOWN; agency guidance saying the six years apply to all running transfers is not law.","evidenceIds":["e4","e17","e19","e20","e22","e21"]}],"quantities":[{"text":"Minimum renewable-energy share: 5%. Agency guidance adds 'or label E' and states a full exemption from the 5% share for a single unit of a larger building transferred on its own; § 4 as quoted states no label alternative, and its scope is limited to units forming a building transferred as a whole.","evidenceIds":["e4","e7","e8","e10"]}],"limitations":["Split in LR5 from lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2; passages: p-4c699504935b8857f61e03d0, p-981f9de02d8dd171f9b4b6a6.","flemish-nonresidential-renovation-obligation and flemish-renovation-obligation-circular-omg-veka-2022-1 are agency guidance (authority INSTRUCTION), not legal instruments; they are cited as context only and cannot change what the Energiebesluit requires. The snapshot date of the Vlaanderen.be page and whether it changed since were not verified.","Not settled by the archived text: how the 5% renewable share is calculated (no ministerial method archived), and the rules for merger or division of the building within the six years (§ 4/1) and for changes of use (art. 9.3.7), which are separate. Small non-residential units of § 2 may opt for this § 4 duty from 1 January 2023 (§ 3); that option is stated in lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7. Art. 9.3.1 in its version from 1 September 2026 (version ID 1546003, no end date in the archived copy); force on later dates was not verified beyond that copy.","Art. 9.3.2, second paragraph (heritage exemption: protected monument, part of a protected townscape or listed in the established inventory of architectural heritage) exempts only from art. 9.3.1, § 1 and § 2; it does not reach this § 4 share, so a protected large non-residential building transferred as a whole is not exempted from the 5% share by that paragraph. Art. 9.3.2 in its version from 1 September 2026 (version ID 1546004); its first paragraph said five years until art. 75, 1°, of the decree of 12 December 2025 (in force 1 January 2026), and its second paragraph was replaced by art. 75, 2°, of that decree with effect from the same date; the earlier wording of the second paragraph is not archived. The § 1 measures and these exemptions are also stated in lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4. The archived Codex consolidation valid on 7 January 2027 (flemish-energy-decree-2010-codex-2027-01-07) shows arts. 9.3.1, 9.3.2 and 9.3.3 with the same wording and start dates 1 September 2026, 1 September 2026 and 1 January 2022.","LR5 improvement 2026-12-24: split from the compound record lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-133af7c10493d811b8c6162c) found joined the § 4 renewable share and the § 2, second paragraph, b) label schedule; this record states the § 4 threshold with the § 5 exception. Quotations re-checked against the archived text.","LR5 improvement 2026-12-25: after the blind Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-ca9abe762a6e7c92173b5dbb): added the art. 9.3.2 exemptions that remove the § 4 duty (demolition within six years, roof building right or long lease, ministerial temporary-construction exemption with a pointer to lk-425dea07) and the boundary that the heritage exemption covers only §§ 1 and 2 (MAJOR EXCEPTIONS finding of both reviews); added the art. 9.3.3 rule that each of several holders is bound; limited the six-year term and trigger wording to the version from 1 September 2026 and marked deeds before 1 January 2026 and 1 September 2026 UNKNOWN as to the extension and new wording, citing art. 74 and 95 of the decree of 12 December 2025 and arts. 43 and 69 of the decree of 29 May 2026 (MAJOR TIME finding of claude-w25-rev-b).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2","evidenceIds":["e1","e4"],"note":"Atomic successor: art. 9.3.1, § 4 (5% renewable share for large units forming a building transferred as a whole)."}]}
```

## lk-b7fd46e5-82ff-4c3f-aad9-22749762f767

- inputSha256: `9884c2ac4749fa55e73dd207fbf7966812bc4274ebbb1e9561f48518b845830b`
- dependencyDigests: `{"lk-412d894f-cb25-4ef8-962b-2ed92f30262d": "5db1ea68a51e920bbe92495f8a13e432719d68fc7c267a5b3e8e46b41559fc51"}`
- passages: flemish-energy-ministerial-decision/p-15ef61010a63f2ed1f3f9182 (context), flemish-energy-ministerial-decision/p-503b44fc6324cf9e92905a5b (cited), flemish-energy-ministerial-decision/p-9fcdb1d390e4827c85426efc (cited), flemish-energy-ministerial-decision/p-801bc5ef002ea227b49da7af (cited), flemish-energy-ministerial-decision/p-b56a1f1f17216c9b1d595ca8 (cited), flemish-energy-ministerial-decision/p-a00565a6330a6f753b1e3658 (context), flemish-energy-ministerial-decision/p-e5522f5806fd40bcf597620a (cited), flemish-energy-ministerial-decision/p-f769ea18e0e9b6bf410e5858 (cited), flemish-energy-ministerial-decision/p-62726b0f7d7f5a94f9db1e6a (context), flemish-energy-ministerial-decision/p-e1cf240bbdbc69cf70923f55 (context), flemish-energy-ministerial-decision/p-58cdedbb6a1e4cc97a292646 (cited), flemish-energy-ministerial-decision/p-a9a95db33ddb36e0d082c828 (context), flemish-energy-ministerial-decision/p-b92cced5dc829154bafc7e07 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7fd46e5-82ff-4c3f-aad9-22749762f767","kind":"threshold","title":"Ministerial decree of 28 December 2018 on energy performance, arts. 58-60 (version from 1 January 2019): for new construction, renovation and heating-related change of use of buildings for energy-intensive production, storage or primary processing of plant products and of pig and poultry stables applied for or notified from 1 January 2015, roofs, ceilings and walls not in contact with the ground need a U-value of at most 0.40 W/m²K (in new construction all of them; in renovation and change of use new, renewed or post-insulated roofs and ceilings and new or renewed walls), and transparent parts, doors and gates follow annex VII and ventilation annex X of the Energy Decree, instead of the general EPB requirements; art. 53 exempts rooms where animals stay and rooms for energy-intensive storage or production of plant products from the annex X ventilation requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-503b44fc6324cf9e92905a5b","quote":"Artikel 58. ( 01/01/2019 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-503b44fc6324cf9e92905a5b","quote":"voldoen nieuw op te richten gebouwen voor energie-intensieve productie-, bewaring of primaire behandeling van plantaardige producten en varkens- en pluimveestallen waarvoor de stedenbouwkundige vergunning wordt aangevraagd of de melding wordt gedaan vanaf 1 januari 2015, aan de volgende eisen:"},{"id":"e3","sourceId":"flemish-energy-ministerial-decision","passageId":"p-503b44fc6324cf9e92905a5b","quote":"1° daken en plafonds, vermeld in punt 1.2.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;"},{"id":"e4","sourceId":"flemish-energy-ministerial-decision","passageId":"p-503b44fc6324cf9e92905a5b","quote":"2° muren niet in contact met de grond, vermeld in punt 1.2.2 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;"},{"id":"e5","sourceId":"flemish-energy-ministerial-decision","passageId":"p-503b44fc6324cf9e92905a5b","quote":"5° de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010."},{"id":"e6","sourceId":"flemish-energy-ministerial-decision","passageId":"p-9fcdb1d390e4827c85426efc","quote":"gelden bij de renovatie van gebouwen voor energie-intensieve productie-, bewaring of primaire behandeling van plantaardige producten en varkens- en pluimveestallen waarvoor de stedenbouwkundige vergunning wordt aangevraagd of de melding wordt gedaan vanaf 1 januari 2015, de volgende eisen:"},{"id":"e7","sourceId":"flemish-energy-ministerial-decision","passageId":"p-9fcdb1d390e4827c85426efc","quote":"2° de nageïsoleerde daken en plafonds, vermeld in punt 4.1.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;"},{"id":"e8","sourceId":"flemish-energy-ministerial-decision","passageId":"p-801bc5ef002ea227b49da7af","quote":"gelden bij een functiewijziging van gebouwen voor energie-intensieve productie-, bewaring of primaire behandeling van plantaardige producten en varkens- en pluimveestallen waarbij na de functiewijziging in tegenstelling tot voordien energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen"},{"id":"e9","sourceId":"flemish-energy-ministerial-decision","passageId":"p-801bc5ef002ea227b49da7af","quote":"4° de nieuwe en vernieuwde transparante scheidingsconstructies voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;"},{"id":"e10","sourceId":"flemish-energy-ministerial-decision","passageId":"p-503b44fc6324cf9e92905a5b","quote":"4° deuren en poorten voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;"},{"id":"e11","sourceId":"flemish-energy-ministerial-decision","passageId":"p-e5522f5806fd40bcf597620a","quote":"De volgende ruimtes worden vrijgesteld van de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010:"},{"id":"e12","sourceId":"flemish-energy-ministerial-decision","passageId":"p-e5522f5806fd40bcf597620a","quote":"1° verblijfsruimtes voor dieren;"},{"id":"e13","sourceId":"flemish-energy-ministerial-decision","passageId":"p-e5522f5806fd40bcf597620a","quote":"2° ruimtes voor energie-intensieve bewaring van plantaardige producten;"},{"id":"e14","sourceId":"flemish-energy-ministerial-decision","passageId":"p-e5522f5806fd40bcf597620a","quote":"3° ruimtes voor energie-intensieve productie van plantaardige producten."},{"id":"e15","sourceId":"flemish-energy-ministerial-decision","passageId":"p-e5522f5806fd40bcf597620a","quote":"Artikel 53. ( 01/01/2019 - ... )"},{"id":"e16","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f769ea18e0e9b6bf410e5858","quote":"Landbouwgebouwen met lage energiebehoefte zijn vrijgesteld van de geldende EPB-eisen, vermeld in het Energiebesluit van 19 november 2010."},{"id":"e17","sourceId":"flemish-energy-ministerial-decision","passageId":"p-503b44fc6324cf9e92905a5b","quote":"3° transparante scheidingsconstructies voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;"},{"id":"e18","sourceId":"flemish-energy-ministerial-decision","passageId":"p-9fcdb1d390e4827c85426efc","quote":"1° de nieuwe en vernieuwde daken en plafonds, vermeld in punt 1.2.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;"},{"id":"e19","sourceId":"flemish-energy-ministerial-decision","passageId":"p-9fcdb1d390e4827c85426efc","quote":"3° de nieuwe en vernieuwde muren niet in contact met de grond, vermeld in punt 1.2.2 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;"},{"id":"e20","sourceId":"flemish-energy-ministerial-decision","passageId":"p-9fcdb1d390e4827c85426efc","quote":"5° de nieuwe en vernieuwde deuren en poorten voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;"},{"id":"e21","sourceId":"flemish-energy-ministerial-decision","passageId":"p-801bc5ef002ea227b49da7af","quote":"2° de nageïsoleerde daken en plafonds, vermeld in punt 4.1.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;"},{"id":"e22","sourceId":"flemish-energy-ministerial-decision","passageId":"p-9fcdb1d390e4827c85426efc","quote":"6° de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010."},{"id":"e23","sourceId":"flemish-energy-ministerial-decision","passageId":"p-58cdedbb6a1e4cc97a292646","quote":"15° landbouwgebouw met lage energiebehoefte: elk gebouw of gebouwdeel van een landbouwbedrijf dat geen EPW-eenheid, EPN-eenheid, serre voor warme teelten, gebouw voor energie-intensieve productie-, bewaring en/of primaire behandeling van plantaardige producten, varkensstal of pluimveestal is;"},{"id":"e24","sourceId":"flemish-energy-ministerial-decision","passageId":"p-58cdedbb6a1e4cc97a292646","quote":"4° energie-intensieve bewaring van plantaardige producten: het bewaren van plantaardige producten zoals aardappelen, wortelen en ajuinen, waarvoor een constante temperatuur vereist is;"},{"id":"e25","sourceId":"flemish-energy-ministerial-decision","passageId":"p-58cdedbb6a1e4cc97a292646","quote":"5° energie-intensieve productie van plantaardige producten: het laten groeien of forceren van plantaardige producten zoals witloof en champignons, waarvoor een constante temperatuur vereist is;"},{"id":"e26","sourceId":"flemish-energy-ministerial-decision","passageId":"p-58cdedbb6a1e4cc97a292646","quote":"18° primaire behandeling van plantaardige producten: het wassen, snijden of inpakken van land- en tuinbouwproducten zoals witloof, champignons en groenten;"},{"id":"e27","sourceId":"flemish-energy-ministerial-decision","passageId":"p-58cdedbb6a1e4cc97a292646","quote":"Artikel 1. ( 01/01/2024 - ... )"},{"id":"e28","sourceId":"flemish-energy-ministerial-decision","passageId":"p-b56a1f1f17216c9b1d595ca8","quote":"De aangifteplichtige zal in de gevallen, vermeld in artikel 57 tot en met artikel 60 gebruik kunnen maken van de financiële ondersteuningsmaatregelen waarvoor hij voor de naleving van de EPB-eisen in aanmerking komt"}],"actor":{"text":"The declarant (aangifteplichtige) of the EPB file for the building. Arts. 58-60 set requirements for the buildings without naming a duty holder; art. 61 refers to the declarant in the cases of arts. 57-60. Contractors carry out the works but are not named in these articles.","evidenceIds":["e2","e6","e8","e28"]},"action":{"text":"Meet the specific requirements of arts. 58-60 instead of the general EPB requirements.","evidenceIds":["e2","e6","e8"]},"conditions":[{"text":"New construction (art. 58), renovation (art. 59), or change of use after which energy is used to reach a specific indoor temperature (art. 60).","evidenceIds":["e2","e6","e8"]},{"text":"Building categories as defined in art. 1 (version from 1 January 2024): energy-intensive storage of plant products is storing plant products such as potatoes, carrots and onions for which a constant temperature is required (4°); energy-intensive production of plant products is growing or forcing plant products such as chicory and mushrooms for which a constant temperature is required (5°); primary processing of plant products is washing, cutting or packing agricultural and horticultural products such as chicory, mushrooms and vegetables (18°). A building for storing or growing plant products that needs no constant temperature is not a building for energy-intensive storage or production under these definitions, so arts. 58-60 do not cover it on that ground. Pig and poultry stables are not defined in the passages read.","evidenceIds":["e24","e25","e26","e27","e2"]},{"text":"New construction (art. 58): roofs and ceilings (annex VII, point 1.2.1) and walls not in contact with the ground (point 1.2.2): U at most 0.40 W/m²K; transparent elements and doors and gates follow annex VII.","evidenceIds":["e3","e4","e17","e10"]},{"text":"Renovation and change of use (arts. 59 and 60): new and renewed roofs and ceilings (point 1.2.1), post-insulated roofs and ceilings (point 4.1.1) and new and renewed walls not in contact with the ground (point 1.2.2): U at most 0.40 W/m²K; new and renewed transparent elements and doors and gates follow annex VII.","evidenceIds":["e18","e7","e21","e19","e9","e20"]},{"text":"Ventilation follows the requirements of Energy Decree annex X (art. 58, 5°; arts. 59 and 60, 6°), except in the rooms exempted by art. 53.","evidenceIds":["e5","e22","e11"]},{"text":"The art. 54 exemption does not apply to these buildings: art. 54 (version from 1 January 2019) exempts agricultural buildings with a low energy need from the applicable EPB requirements, and art. 1, 15° (version from 1 January 2024) defines such a building as any building or building part of an agricultural business that is not, among others, a building for energy-intensive production, storage and/or primary processing of plant products, a pig stable or a poultry stable. Art. 54 is stated in lk-0cf09d12-dd58-4d4d-a426-fa0d67248010.","evidenceIds":["e16","e23","e27"]}],"exceptions":[{"text":"Art. 53 (version from 1 January 2019) exempts from the annex X ventilation requirements: rooms where animals stay (verblijfsruimtes voor dieren), rooms for energy-intensive storage of plant products and rooms for energy-intensive production of plant products. Rooms for primary processing of plant products are not in that list. The same exemption is held on its own in lk-412d894f-cb25-4ef8-962b-2ed92f30262d.","evidenceIds":["e11","e12","e13","e14","e15"]}],"timing":[{"text":"Applies where the planning permit is applied for or the notification made from 1 January 2015; article versions from 1 January 2019.","evidenceIds":["e1","e2","e6"]}],"quantities":[{"text":"U-value at most 0.40 W/m²K.","evidenceIds":["e3","e4","e7","e18","e19","e21"]}],"limitations":["Archived Codex Vlaanderen consolidation of the ministerial decree of 28 December 2018 on energy performance (SHA-256 c6b1c52a…); linked annex files were not acquired. Article start dates are those shown in the archive; whether the version is still in force on 9 December 2026 was not verified.","Annexes VII and X of the Energy Decree are not in this source; their values were not checked.","Arts. 56 (tent tennis halls) and 57 (greenhouses for warm crops) contain comparable specific regimes but were not converted (see the P1-106 report).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-24: two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-064b84e099103c11a888727f) found that the record stated the annex X ventilation requirement for these buildings without the art. 53 exemption for animal rooms and energy-intensive plant-product storage and production rooms, which is now added, with art. 54 as scope context; the covered elements are now given per trigger, since art. 58 covers all roofs, ceilings and walls not in contact with the ground and arts. 59-60 only new, renewed or post-insulated ones. Article versions as archived (all from 1 January 2019).","The art. 1 definitions are archived only in the version from 1 January 2024; the wording in force for files from 1 January 2015 to 31 December 2023 is not archived and stays unknown. Arts. 58-60 are archived only in the version from 1 January 2019; the rules for files from 1 January 2015 before that version, and any transitional rule choosing the applicable version, were not read and stay unknown.","Art. 1, 18° defines primary processing of plant products without a constant-temperature criterion; the passages read do not say whether 'energie-intensieve' in arts. 58-60 also qualifies primary processing.","LR5 improvement 2026-12-25: two Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-81b2c570b6510f9ca78d22e3) found that the record presented the art. 54 exemption as possibly applicable although art. 1, 15° excludes these buildings from the definition of an agricultural building with a low energy need, and that the art. 1, 4°, 5° and 18° definitions limiting the building categories were missing; art. 54 is now stated as not applicable, the definitions are added as a condition, the actor is the declarant named in art. 61 instead of contractors, the title no longer suggests post-insulated walls are covered in renovation, and a DEPENDS_ON edge to the art. 53 record is added."],"relationships":[{"type":"DEPENDS_ON","target":"lk-412d894f-cb25-4ef8-962b-2ed92f30262d","evidenceIds":["e11"],"note":"The annex X ventilation requirement of arts. 58-60 does not apply in the rooms exempted by art. 53 (animal rooms and rooms for energy-intensive storage or production of plant products), stated on its own in the target."}]}
```

## lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd

- inputSha256: `723b6c7c76e72cb88e605c03bf5b00fa095a9d228fe2e439daf8599e817eee0b`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-22bd2265465864ebf8c63819 (context), flemish-vlarema-2012/p-3111f2c840b02baaa6de3ca8 (cited), flemish-vlarema-2012/p-9542163719486bb27636377c (context), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context), flemish-vlarema-2012/p-aa31101884c11e8409b33408 (cited), flemish-vlarema-2012/p-36a3d93033e508f43fe5eac7 (context), flemish-vlarema-2012/p-0356f74ee647624047d716e0 (cited), flemish-vlarema-2012/p-77b86ac4a5256143eb42db1e (context), flemish-vlarema-2012/p-c8d54c48a933c041df3713af (context), flemish-vlarema-2012/p-c5b6bd54ce2227a44c9f78ec (cited), flemish-vlarema-2012/p-205b4fe2d1eedc4aa2055279 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd","kind":"obligation","title":"VLAREMA art. 5.2.8.4, § 1, 4° and 5° (version from 1 June 2012): the holder of PCB-containing devices ensures that used PCBs are removed and that PCB-containing devices are cleaned or removed as soon as possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"§ 1. De houder van pcb-houdende apparaten moet :"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-aa31101884c11e8409b33408","versionId":"1546414","versionStart":"2026-07-23","quote":"40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"4° ervoor zorgen dat gebruikte pcb's zo spoedig mogelijk worden verwijderd;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"5° ervoor zorgen dat pcb-houdende apparaten zo spoedig mogelijk worden gereinigd of verwijderd."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-0356f74ee647624047d716e0","versionId":"1546414","versionStart":"2026-07-23","quote":"63° pcb-houdend apparaat : elk toestel dat pcb's bevat of heeft bevat, zoals transformatoren, condensatoren, recipiënten die resthoeveelheden bevatten, en dat niet is gereinigd. Tenzij redelijkerwijs het tegendeel kan worden aangenomen, worden toestellen die mogelijk pcb's bevatten als pcb-houdende apparaten beschouwd;"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-c5b6bd54ce2227a44c9f78ec","versionId":"1191427","versionStart":"2012-06-01","quote":"Apparaten en onderdelen van toestellen die minder dan 1 liter pcb's bevatten, moeten worden verwijderd op het einde van hun gebruiksduur."}],"actor":{"text":"The holder of PCB-containing devices (houder van pcb-houdende apparaten): the natural or legal person that has PCBs or a PCB-containing device in its possession. A PCB-containing device is any device that contains or has contained PCBs, such as transformers, capacitors and receptacles containing residual quantities, and that has not been cleaned; unless the contrary can reasonably be assumed, devices that may contain PCBs are regarded as PCB-containing devices (art. 1.2.1, § 2, 63°).","evidenceIds":["e1","e2","e5"]},"action":{"text":"Ensures that used PCBs are removed and that PCB-containing devices are cleaned or removed.","evidenceIds":["e3","e4"]},"timing":[{"text":"As soon as possible (§ 1, 4° and 5°).","evidenceIds":["e3","e4"]},{"text":"Art. 5.2.8.11 (version from 1 June 2012) separately provides that devices and parts of devices containing less than 1 litre of PCBs must be removed at the end of their useful life. The archived text does not say how that rule relates to the duty of § 1, 5° to clean or remove PCB-containing devices as soon as possible, for example whether it sets the time for such small devices instead; this is left open, and § 1, 5° is not stated here as applying unqualified to them.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.4 is shown in a single version (Codex version 1191420, from 1 June 2012), with no end date and no later version recorded in the archive. Amendments made after the archived consolidation were not checked. The holder and device definitions are quoted from art. 1.2.1, § 2, 40° and 63°, in their version from 23 July 2026.","For devices that must be inventoried (more than 1 litre of PCBs, art. 5.2.8.1), art. 5.2.8.5, § 1 (version from 27 August 2021) requires immediate taking out of use and cleaning or disposal within at most six months, and § 3 makes the executor of demolition works collect devices freed during demolition separately and take them to a permitted installation; see lk-a12c5c98-b242-47b9-a639-ba164c465ab6. Not restated here.","A construction company is a holder only where it owns or keeps such devices (for example in its own premises); a contractor working near another holder's device does not take over the holder's duties under this article.","Annex 1, art. 24, to the Omgevingshandhavingsbesluit of 23 May 2025 (text from 23 July 2026) lists failing to meet art. 5.2.8.4, § 1, 1° to 3°, and § 2 as an infringement (inbreuk), as did annex VIII to the 2008 enforcement decree reproduced in the VLAREMA Codex item; § 1, 4° and 5° are in neither list. That listing is a rule of another instrument and is quoted in lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1, not turned into a claim here; the amount of a fine and who imposes it were not examined.","The other duties of the holder under art. 5.2.8.4 are in lk-815cb006-c17d-4baf-b8bb-92787a73684e (notification and changes) and lk-1d9be1b2-6f99-488f-800f-fcf7f7354251 (labelling).","LR5 improvement 2026-12-24: split from lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1, which a blind Opus review (claude-w25-rev-a) found joined five duties of the PCB holder with different triggers and deadlines and added the infringement listing of another instrument (another, claude-w25-rev-b, asked to move that listing out); this record states the removal and cleaning duties of § 1, 4° and 5°.","Devices and parts of devices containing less than 1 litre of PCBs, and the dismantling and street-lighting rules of arts. 5.2.8.12 and 5.2.8.13, are stated in lk-7b268826-51fe-4b74-b1d7-5428d26e8dcb.","LR5 improvement 2026-12-25: after a review by claude-w25-rev-b, added art. 5.2.8.11 (devices under 1 litre removed at the end of their useful life) with its unsettled relation to the 'as soon as possible' duty of § 1, 5°, added the presumption of art. 1.2.1, § 2, 63° to the holder, and corrected the currency note.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1","evidenceIds":["e3","e4"],"note":"Atomic successor (art. 5.2.8.4, § 1, 4°-5°, removal and cleaning) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e2"],"note":"Start of the archived Codex Vlaanderen version of VLAREMA art. 1.2.1, from which the definition of the holder is quoted: the latest version start among the quoted passages. Art. 5.2.8.4 is quoted from its version from 1 June 2012, so the rule itself probably applied earlier; the earlier text of the definition is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-dada9d71-3d6f-44c4-b0d1-019f076c135e

- inputSha256: `8d2597ca73bfcda63b1f52041a052bca927525e89fe94f8c4bc1d246541761ba`
- dependencyDigests: `{}`
- passages: flemish-nonresidential-energy-guidance/p-7a080dff007baf40de1a3cb0 (context), flemish-nonresidential-energy-guidance/p-0d44efd78f554f65197013ac (cited), flemish-nonresidential-energy-guidance/p-8371c6e7206c456ee5682a9b (context), flemish-energy-decree-2009/p-44a619b4a2c3fb9d46eefa4b (context), flemish-energy-decree-2009/p-919799b66148ab8069308a60 (cited), flemish-energy-decree-2009/p-447b7af81a86b2a8b60d5abe (context), flemish-energy-decree-2010/p-a3e79ad7243c52a2bbc1ad26 (context), flemish-energy-decree-2010/p-cb4d0d876dfbd7e6d42cfe18 (cited), flemish-energy-decree-2010/p-1c703115fa52a9af372800f9 (context), flemish-energy-climate-various-provisions-2025-12-12/p-aa5513ed399734a7878dad1e (context), flemish-energy-climate-various-provisions-2025-12-12/p-387e9b784799e5769207b266 (cited), flemish-energy-climate-various-provisions-2025-12-12/p-6822655290d21a123768b9a3 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d7dcb8c579bec0fb111fdd8d (context), flemish-energy-climate-amending-decree-2026-05-29/p-8ad35c8629c887f47aa568c6 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-a9aa2053e80ace1e9da399ee (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dada9d71-3d6f-44c4-b0d1-019f076c135e","kind":"deadline","title":"Energiedecreet art. 11.1/1.2 (archived version from 21 March 2026) with Energiebesluit art. 9.4.1 (inserted from 8 January 2026, completed from 10 July 2026): non-residential buildings with heating or air-conditioning systems (also combined with ventilation) of more than 290 kW nominal output have building automation and control systems by 31 December 2025 at the latest, and from 31 December 2029 the requirement applies above 70 kW; the Energiedecreet version in force on 31 December 2025 is not archived","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-0d44efd78f554f65197013ac","quote":"Niet-residentiële gebouwen met een verwarmingssysteem en/of een airconditioningsysteem van meer dan 290 kW, moeten uiterlijk op 31 december 2025 over een gebouwautomatisering en -controlesysteem beschikken."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan uitzonderingen bepalen voor gevallen waar het technisch of economisch niet haalbaar is om gebouwen van gebouwautomatisering en -controlesystemen te voorzien."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"De eisen, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, zijn niet van toepassing op gebouwen die beschikken over maar één van de volgende drie installaties:"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"1° ruimteverwarming;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"wordt bepaald als de som van nominale thermische vermogens van de opwekkers die hydraulisch of koeltechnisch verbonden zijn."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"De verplichtingen zoals vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009 worden opgelegd aan respectievelijk de eigenaar of de houder van het zakelijk recht van de verwarmingssystemen, gecombineerde ruimteverwarmings- en ventilatiesystemen, airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"Behoudens tegenbewijs wordt de eigenaar of de houder van het zakelijk recht van het gebouw, geacht de eigenaar van de systemen te zijn."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"De minister legt de berekeningswijze van het nominaal vermogen vast."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"2° ruimtekoeling;"},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"3° ventilatie."},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"de binnenmilieukwaliteit monitoren."},{"id":"e17","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-387e9b784799e5769207b266","quote":"Aan titel IX van hetzelfde besluit wordt een hoofdstuk IV, dat bestaat uit artikel 9.4.1 toegevoegd, dat luidt als volgt:"},{"id":"e18","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-8ad35c8629c887f47aa568c6","quote":"Art. 48. In artikel 9.4.1 van hetzelfde besluit, ingevoegd bij het besluit van 12 december 2025 worden een tweede tot en met vierde lid ingevoegd, die luiden als volgt:"},{"id":"e19","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e20","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-387e9b784799e5769207b266","quote":"Artikel 79. ( 08/01/2026 - ... )"}],"actor":{"text":"From 10 July 2026 (Energiebesluit art. 9.4.1, third paragraph, inserted by art. 48 of the Flemish Government decree of 29 May 2026): the owner or holder of the real right over the covered heating or air-conditioning system; the building owner or building real-right holder is presumed to own the systems unless proved otherwise. Energiedecreet art. 11.1/1.2 itself names no duty-bearer; who bore the duty before 10 July 2026 is not settled by the archived texts.","evidenceIds":["e8","e9","e18","e19"]},"action":{"text":"Have a building automation and control system capable at minimum of continuously monitoring, recording and analysing energy consumption and enabling adjustment; benchmarking building energy efficiency, detecting technical-system efficiency losses and informing the responsible manager; communicating with connected systems and being interoperable across technologies, devices and manufacturers; and monitoring indoor environmental quality.","evidenceIds":["e1","e2","e13","e14","e15","e16"]},"conditions":[{"text":"Non-residential building with a covered heating or cooling system (including combined ventilation) strictly exceeding the applicable nominal thermal power threshold. From 10 July 2026 the nominal power is the sum of the nominal thermal powers of generators hydraulically or refrigerant-technically connected, with the calculation method set by the minister (Energiebesluit art. 9.4.1, second paragraph, inserted by art. 48 of the decree of 29 May 2026).","evidenceIds":["e2","e3","e7","e10","e18","e19"]}],"exceptions":[{"text":"The Flemish Government has delegated power to set technical/economic feasibility exceptions; that power does not establish an automatic case-by-case exemption.","evidenceIds":["e4"]},{"text":"Energiebesluit art. 9.4.1, first paragraph: buildings having only one of space heating, space cooling and ventilation are exempt. This paragraph was inserted by art. 79 of the Flemish Government decree of 12 December 2025 (shown in the Codex consolidation from 8 January 2026); before that the Energiebesluit had no art. 9.4.1.","evidenceIds":["e5","e6","e11","e12","e17","e20"]}],"timing":[{"text":"The archived decree version, in force from 21 March 2026, sets 31 December 2025 as the latest date for systems above 290 kW. The versions of Energiedecreet art. 11.1/1.2 in force on or before 31 December 2025 are not archived, so whether and in what wording the duty applied on that date is unknown; do not assess past compliance from this record. Energiebesluit art. 9.4.1 did not exist on 31 December 2025: art. 79 of the decree of 12 December 2025 added it with only the single-installation exemption (Codex start 8 January 2026), and art. 48 of the decree of 29 May 2026, in force on its publication in the Belgian Official Gazette (art. 69; Codex version from 10 July 2026), added the summation of nominal powers, the ministerial calculation method, the duty-bearer with its presumption and the ministerial power to set system requirements. The Vlaanderen.be page states the same date but is guidance.","evidenceIds":["e2","e17","e20","e18","e19","e5","e1"]},{"text":"From 31 December 2029 the requirement applies to a nominal output of more than 70 kW.","evidenceIds":["e3"]}],"quantities":[{"text":"More than 290 kW nominal output; more than 70 kW from 31 December 2029.","evidenceIds":["e1","e2","e3"]}],"limitations":["flemish-nonresidential-energy-guidance is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.","Energiedecreet art. 11.1/1.2 (version from 21 March 2026) and Energiebesluit art. 9.4.1 (version from 10 July 2026) are the legal basis, not the guidance snapshot. The paragraphs of art. 9.4.1 added by art. 48 of the decree of 29 May 2026 (summation, duty-bearer and presumption) are in force from its publication (Codex version from 10 July 2026); the archived act provides no earlier application. The single-installation exemption is shown from 8 January 2026. Check ministerial calculation and technical requirements and any separate inspection exemption before making a technical compliance determination. Do not simply add unrelated heating and cooling capacities or infer the installer is liable; applicability to an HVAC contractor is conditional on its role.","Former formal review on the previous digest is preserved in git history; independent review of the revised digest is required. Empty arrays do not establish absence of other conditions or exceptions. Not legal advice and no executable rule.","The four statutory minimum capabilities are now explicit. Any delegated ministerial specifications, historical 2025 applicability, exemptions and current versions still require verification. A device described as automation is not sufficient by itself.","LR5 improvement 2026-12-24: the title now leads with the binding Energiedecreet art. 11.1/1.2 and Energiebesluit art. 9.4.1 instead of the Vlaanderen.be guidance (Opus reviews claude-w25-rev-a and -b f1), and the title, timing and exception state that only the versions from 21 March 2026 and 10 July 2026 are archived and that the law in force on 31 December 2025 is unknown (GPT-6.2 review chatgpt-p1-011-20261214-review f1).","LR5 improvement 2026-12-25: after the blind Opus final reviews claude-w25-rev-a (MAJOR CURRENCY) and claude-w25-rev-b (MINOR CURRENCY) of package lp-ca9abe762a6e7c92173b5dbb: replaced 'earlier wording not archived' for Energiebesluit art. 9.4.1 with its archived history (inserted by art. 79 of the decree of 12 December 2025 with the single-installation exemption only, Codex start 8 January 2026; second to fourth paragraphs added by art. 48 of the decree of 29 May 2026, in force on publication under its art. 69, Codex version from 10 July 2026) and dated the actor, the summation condition and the presumption from 10 July 2026; the pre-21 March 2026 versions of Energiedecreet art. 11.1/1.2 stay unknown."]}
```

## lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3

- inputSha256: `567b08886d723a2d9d27b1d7b69176b45e006cb602052f3886aa1e8bc74eb528`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (cited), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3","kind":"exception","title":"Noise rules and construction works (VLAREM II art. 4.5.1.1, wording from 26 November 2022): unless other provisions apply to certain categories of installations, the noise provisions of sections 4.5.2 to 4.5.5 apply except during the actual building, demolition or road works; the general duty of § 1 to limit noise at the source and its transmission remains","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b061f507b0a41faca9eaf0c","versionStart":"2022-11-26","quote":"De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken."}],"actor":{"text":"Operators of classified installations subject to chapter 4.5 (noise).","evidenceIds":["e1","e2"]},"action":{"text":"Take the necessary measures to limit noise production at the source and noise transmission to the surroundings, in compliance with chapter 4.5.","evidenceIds":["e2"]},"conditions":[{"text":"Sections 4.5.2, 4.5.3, 4.5.4 and 4.5.5 apply unless this decree contains other provisions for certain categories of installations.","evidenceIds":["e1"]}],"exceptions":[{"text":"Sections 4.5.2 to 4.5.5 do not apply during the actual building, demolition or road works ('eigenlijke bouw-, sloop- of wegenwerken').","evidenceIds":["e1"]}],"limitations":["The exception covers only sections 4.5.2-4.5.5 of chapter 4.5; noise from construction sites may be governed by other rules (mobile machinery, municipal police regulations, permit conditions, chapter 6.7 on music) that were not read here.","'Actual' building, demolition or road works is not defined in the passage; whether site installations such as a crusher, a concrete plant or a site transformer fall under it was not verified (art. 6.13.1.4 refers site transformers to section 4.5.5).","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked.","LR5 improvement 2026-12-25: split into lk-8c0c6658-07a0-4680-8eb0-39532428a2df, lk-5280a753-5a7d-4ad3-89f5-a24605298174 (§ 1 (general duty) and § 2 (scope exception for sections 4.5.2 to 4.5.5)) after the initial reviews of package lp-5fed78d81b16cb4a460c9bd2. The original text is kept for history."],"lifecycle":{"state":"SPLIT","reason":"Record typed as an exception that stated the general § 1 duty of art. 4.5.1.1 as its action and the § 2 carve-out of sections 4.5.2 to 4.5.5 as its exception; blind Opus initial review claude-w25-rev-a (SPLIT) asked for separate records and claude-w25-rev-b asked for the action to state the exception's effect. Original meaning and history are kept.","successorIds":["lk-8c0c6658-07a0-4680-8eb0-39532428a2df","lk-5280a753-5a7d-4ad3-89f5-a24605298174"]}}
```

## lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246

- inputSha256: `d07b4e8f5b778320337abc5d123d78d1d2b63e0d255854ee4d1297a123967105`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-331b2274535fbb4520fc2a3f (context), flemish-vlarem-ii-1995/p-42346bc451cc6d84066dafe1 (cited), flemish-vlarem-ii-1995/p-8b8d94daf02c3fa770fadd97 (context), flemish-vlarem-ii-1995/p-98f4cfe41fe103718b5d4037 (context), flemish-vlarem-ii-1995/p-e34df77c3fc8ae915b09fe24 (cited), flemish-vlarem-ii-1995/p-ddf0de2f9790279597933031 (context), flemish-vlarem-ii-1995/p-b9ff6bea8141a2cec9e1897e (context), flemish-vlarem-ii-1995/p-25899327a8da70b915a15994 (cited), flemish-vlarem-ii-1995/p-0ac84703a9f7f2fadcf00d22 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (context), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-fe7223c8d77071559d2b125a (context), flemish-vlarem-ii-1995/p-604229024e4224915f19692b (cited), flemish-vlarem-ii-1995/p-a732b6a0e8dee6ec7d6c2189 (context), flemish-vlarem-ii-1995/p-fee501086fc19440841a13c0 (context), flemish-vlarem-ii-1995/p-b0f51fcce82edca127be4d14 (cited), flemish-vlarem-ii-1995/p-099eb7ec7d377d3a1f246522 (context), flemish-vlarem-ii-1995/p-573066ce750d2ea496e6145b (context), flemish-vlarem-ii-1995/p-8a613ed7a2e04360c2a3b4c6 (cited), flemish-vlarem-ii-1995/p-7c85f0e9aabdb92f84780e21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246","kind":"obligation","title":"VLAREM II art. 5.16.1.5 § 3 (chapter 5.16, installations for gases of rubric 16) and art. 5.17.3.1.5 § 3 (section 5.17.3, stores of dangerous gases of rubric 17.1.2), both in the version from 1 June 2015: with gases marked by hazard pictogram GHS02 under the CLP Regulation (art. 5.17.3.1.5: GHS02, group 1), the tanks, the metal supports, the flanged sections of pipelines and all metal parts are permanently at the same electrical potential, connected for that purpose by a system of effective conductors; other systems giving equivalent protection may be allowed by an environmental expert in the discipline of containers for gases or dangerous substances","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42346bc451cc6d84066dafe1","versionStart":"2015-06-01","quote":"ART. 5.16.1.5. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e34df77c3fc8ae915b09fe24","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.5. (vanaf 2015-06-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-25899327a8da70b915a15994","versionStart":"2015-06-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-604229024e4224915f19692b","versionStart":"2015-06-01","quote":"§ 3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening moeten de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal bevinden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-604229024e4224915f19692b","versionStart":"2015-06-01","quote":"Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b0f51fcce82edca127be4d14","versionStart":"2015-06-01","quote":"§3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) bevinden de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b0f51fcce82edca127be4d14","versionStart":"2015-06-01","quote":"Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a613ed7a2e04360c2a3b4c6","versionStart":"2015-06-01","quote":"1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;"}],"actor":{"text":"The operator of an installation of rubric 16 of the classification list (chapter 5.16, installations for gases) or of rubric 17.1.2 (section 5.17.3, stores of dangerous gases).","evidenceIds":["e3","e4"]},"action":{"text":"Keeps the tanks, metal supports, flanged pipeline sections and all metal parts permanently at the same electrical potential by connecting them with a system of effective conductors.","evidenceIds":["e5","e6","e7","e8"]},"conditions":[{"text":"Installations with gases marked by hazard pictogram GHS02 under the CLP Regulation; art. 5.17.3.1.5 adds '(groep 1)', and art. 5.17.3.1.1 § 4 defines group 1 as gases marked by pictogram GHS02.","evidenceIds":["e5","e7","e9"]}],"exceptions":[{"text":"Other systems giving equivalent protection may be allowed by an environmental expert in the discipline of containers for gases or dangerous substances.","evidenceIds":["e6","e8"]}],"timing":[{"text":"Permanently ('voortdurend'); article versions from 1 June 2015.","evidenceIds":["e5","e7","e1","e2"]}],"limitations":["The article does not say how the expert's acceptance of another system is given or recorded; that was not read elsewhere.","Other paragraphs of arts. 5.16.1.5 and 5.17.3.1.5 are in separate records: § 1 electrical conformity with the Code of Well-being at Work and the AREI (lk-f51d4aae-173d-469a-9f58-68b2b561dcc1), § 2 conformity with the royal decree of 26 March 2003 (lk-a20e0bcc-f28f-4382-961a-133198557bbd), § 3 equipotential bonding with GHS02 gases (lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246) and § 4 keeping the inspection certificates and zoning plan (lk-968f587f-38f2-4304-9bf1-ee3089524766).","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2015-06-01 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists arts. 5.16.1.5, 5.17.3.1.5, 5.16.1.1 and 5.17.3.1.1 (01/06/2015 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-f765182f-6f7b-4930-b588-161199192f4a after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) found that it joined four separately amendable duties of two articles; this record states § 3 only, with its equivalence option as the exception for both articles, each cited directly. Quotations re-checked against the archived text of arts. 5.16.1.5, 5.17.3.1.5, 5.16.1.1 and 5.17.3.1.1 (version from 1 June 2015).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f765182f-6f7b-4930-b588-161199192f4a","evidenceIds":["e5","e7"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7

- inputSha256: `46f379575dbe0cb914489a9c6290984eb9fe4cdebee4c0aaf08b5ec23fa26924`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-5eb3bef47bdb76d4e93dd815 (cited), flemish-energy-decree-2010/p-2163353dacfe20a89d31ad49 (cited), flemish-energy-decree-2010/p-9ac43d1d3c75426d279a6a0b (cited), flemish-energy-decree-2010/p-ee957b3fdd557d6fbe00279c (context), flemish-energy-decree-2010/p-4c699504935b8857f61e03d0 (context), flemish-energy-decree-2010/p-981f9de02d8dd171f9b4b6a6 (cited), flemish-energy-decree-2010/p-bdb3ba48f2d6c801703815bc (cited), flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (context), flemish-energy-decree-2010/p-cd898b843bd279c5965ecddd (context), flemish-energy-decree-2010/p-d16733db86b5d91cd6bb3562 (cited), flemish-energy-decree-2010/p-2df7698c0dd533daccfc6c6a (context), flemish-energy-climate-various-provisions-2025-12-12/p-dce3c42c549af3d61ecabc89 (context), flemish-energy-climate-various-provisions-2025-12-12/p-0d360f98437f68fcd9fc93be (cited), flemish-energy-climate-various-provisions-2025-12-12/p-0690ae9181521b68213c38a2 (cited), flemish-energy-climate-various-provisions-2025-12-12/p-5b8a2485a6d51d8c7ff8fb74 (context), flemish-energy-climate-various-provisions-2025-12-12/p-d6c9fb9c84451909f2ffbd1f (context), flemish-energy-climate-various-provisions-2025-12-12/p-b151dc99fd85a1b9b88c7b0a (cited), flemish-energy-climate-various-provisions-2025-12-12/p-0ef0c185302b71c5bf0b43fa (context), flemish-energy-climate-amending-decree-2026-05-29/p-35d5671b6a04116606c941ff (context), flemish-energy-climate-amending-decree-2026-05-29/p-ef67659c7afa999ab347cb8f (cited), flemish-energy-climate-amending-decree-2026-05-29/p-6188843fe5e3c184305c0112 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7","kind":"threshold","title":"Energiebesluit art. 9.3.1, § 2, second paragraph, 1° to 5°, b) (version from 1 September 2026): a small non-residential unit in a building that is not transferred as a whole (or where a building right or long lease is not created or transferred on all units), or in a building that is not wholly non-residential, reaches after the transfer at least label D for deeds from 1 January 2023, label C from 2028 and from 2035, label B from 2040 and label A from 2045","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"In afwijking van het eerste lid behaalt elke kleine niet-residentiële eenheid het volgende minimaal energieprestatielabel:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"1° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023:"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"b) label D als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"2° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2028:"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"3° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2035:"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"4° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2040:"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"b) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"5° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2045:"},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"b) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"Niet-residentiële gebouwen en niet-residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat niet-residentiële gebouwen of een energieprestatiecertificaat bij de bouw, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"In geval het gaat over kleine niet-residentiële eenheden komt ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat residentiële gebouwen in aanmerking."},{"sourceId":"flemish-energy-decree-2010","passageId":"p-9ac43d1d3c75426d279a6a0b","versionId":"1546003","versionStart":"2026-09-01","quote":"kunnen kleine niet-residentiële eenheden als vermeld in paragraaf 2, er ook voor kiezen om vanaf 1 januari 2023 te voldoen aan de verplichting, vermeld in paragraaf 4, die wordt opgelegd aan grote niet-residentiële eenheden.","id":"e13"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-981f9de02d8dd171f9b4b6a6","versionId":"1546003","versionStart":"2026-09-01","quote":"op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is waaruit blijkt dat aan alle eisen, vermeld in paragraaf 1, eerste en tweede lid, paragraaf 2, en paragraaf 4, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt.","id":"e14"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-981f9de02d8dd171f9b4b6a6","versionId":"1546003","versionStart":"2026-09-01","quote":"alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.","id":"e15"},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-981f9de02d8dd171f9b4b6a6","versionId":"1546003","versionStart":"2026-09-01","quote":"Die eigenaar, opstalhouder of erfpachter van het niet-residentieel gebouw of de niet-residentiële eenheid in kwestie"},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-d16733db86b5d91cd6bb3562","versionId":"1431031","versionStart":"2022-01-01","quote":"De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-d16733db86b5d91cd6bb3562","versionId":"1431031","versionStart":"2022-01-01","quote":"Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen."},{"id":"e24","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-0d360f98437f68fcd9fc93be","quote":"wordt het woord “vijf” telkens vervangen door het woord “zes”."},{"id":"e25","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-0690ae9181521b68213c38a2","quote":"1° in het eerste lid wordt het woord “vijf” vervangen door het woord “zes”;"},{"id":"e26","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-b151dc99fd85a1b9b88c7b0a","quote":"artikel 74, artikel 75, artikel 76, artikel 77, artikel 78 en artikel 84 tot en met 91 treden in werking op 1 januari 2026."},{"id":"e27","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-ef67659c7afa999ab347cb8f","quote":"de woorden \"notariële overdracht\" worden telkens vervangen door de zinsnede \"verkoop, ruil, schenking of inbreng in een rechtspersoon\";"},{"id":"e28","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 43 tot en met 47 treden in werking op 1 september 2026."},{"id":"e29","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-ef67659c7afa999ab347cb8f","quote":"in paragraaf 2, eerste lid, wordt het woord \"overgedragen\" vervangen door de zinsnede \"verkocht, geruild, geschonken of ingebracht in een rechtspersoon\";"},{"id":"e30","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-ef67659c7afa999ab347cb8f","quote":"in paragraaf 2, tweede lid, punt 1°, b), wordt het woord \"overgedragen\" vervangen door de zinsnede \"verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen\";"}],"actor":{"text":"The owner, building-right holder (opstalhouder) or long leaseholder (erfpachter) of the small non-residential unit after the qualifying transfer or creation of the right; where there are several owners, opstalhouders or erfpachters, the duty rests on each of them (art. 9.3.3).","evidenceIds":["e1","e17","e22","e23"]},"action":{"text":"Reach the minimum energy performance label set for the date of the authentic deed, documented with an energy performance certificate; for small non-residential units a certificate for small non-residential buildings or for residential buildings also qualifies.","evidenceIds":["e1","e11","e12"]},"conditions":[{"text":"The small non-residential unit lies in a building that is not sold, exchanged, donated or contributed to a legal person as a whole, or in which a building right or long lease is not created or transferred on all units, or the building is not wholly non-residential (point b) of each band).","evidenceIds":["e3"]},{"text":"The band follows the date of the authentic deed of the sale, exchange, gift or contribution in full ownership, or of the creation or transfer of the building right or long lease.","evidenceIds":["e2","e4","e6","e7","e9"]}],"exceptions":[{"text":"§ 3: by derogation from § 2, small non-residential units of § 2 may instead choose to meet, from 1 January 2023, the § 4 duty imposed on large non-residential units (see lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b).","evidenceIds":["e13"]},{"text":"§ 5: no new energy performance certificate has to be drawn up within the six years if, when the deed is executed, a valid certificate already shows that all requirements of § 1, first and second paragraphs, § 2 and § 4 are met; recorded installations or constructions may then be changed or replaced only where each change delivers at least the recorded performance.","evidenceIds":["e14","e15","e17"]},{"text":"Art. 9.3.2, second paragraph: a non-residential building that is a protected monument, part of a protected townscape (stads- of dorpsgezicht) or listed in the established inventory of architectural heritage is exempt from the obligations of art. 9.3.1, § 1 and § 2, and so from this § 2 label schedule.","evidenceIds":["e19"]},{"text":"Art. 9.3.2, first paragraph: non-residential buildings demolished within six years after the qualifying sale, exchange, gift or contribution to a legal person in full ownership, or after the creation or transfer of the long lease or building right, are exempt from the renovation obligation of art. 9.3.1 (six years since art. 75, 1°, of the decree of 12 December 2025, in force on 1 January 2026; the earlier text said five).","evidenceIds":["e18","e25","e26"]},{"text":"Art. 9.3.2, third paragraph: the creation or transfer of a building right or long lease on the roof of a non-residential building is exempt from the renovation obligation of art. 9.3.1.","evidenceIds":["e20"]},{"text":"Art. 9.3.2, fourth paragraph: the minister may exempt non-residential temporary movable constructions not permanently anchored to the ground from the renovation obligation; the ministerial exemption made under it is stated in lk-425dea07-2cdc-4e37-bb59-b524f500fe57 (ministerial decree of 28 December 2018, art. 93/1).","evidenceIds":["e21"]}],"timing":[{"text":"§ 1 requires a new certificate within six years from the date of the authentic deed, and § 2, first paragraph, sets its label requirement within that six-year period; the second paragraph derogates from the first paragraph as to the label and does not restate the period. This is the version from 1 September 2026. The six years date from art. 74 of the Flemish Government decree of 12 December 2025, which replaced 'vijf' (five) by 'zes' (six) throughout art. 9.3.1 with effect from 1 January 2026 (its art. 95); art. 43 of the decree of 29 May 2026 rewrote the transfer wording of the article (1°: 'notariële overdracht' replaced throughout art. 9.3.1; 4° to 14°: 'overgedragen' replaced in § 2, including point b) of each band) with effect from 1 September 2026 (its art. 69). Neither archived act contains a transitional rule for deeds executed earlier, so whether the six-year term applies to deeds executed before 1 January 2026 (for which the earlier text set five years) and whether the current point b) wording applies to deeds executed before 1 September 2026 is UNKNOWN; agency guidance saying the six years apply to all running transfers is not law.","evidenceIds":["e11","e1","e24","e26","e27","e29","e30","e28"]}],"quantities":[{"text":"Point b) labels by deed date: from 1 January 2023 label D; from 1 January 2028 label C; from 1 January 2035 label C; from 1 January 2040 label B; from 1 January 2045 label A. Points a) of the same bands (units in a wholly non-residential building transferred as a whole: C, C, B, A, A) are a separate category not stated here.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Split in LR5 from lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2; passages: p-2163353dacfe20a89d31ad49, p-5eb3bef47bdb76d4e93dd815, p-9ac43d1d3c75426d279a6a0b, p-981f9de02d8dd171f9b4b6a6.","flemish-nonresidential-renovation-obligation and flemish-renovation-obligation-circular-omg-veka-2022-1 are agency guidance (authority INSTRUCTION), not legal instruments; they are cited as context only and cannot change what the Energiebesluit requires. The snapshot date of the Vlaanderen.be page and whether it changed since were not verified. The Vlaanderen.be page's statement that a single unit of a larger building reaches label D within six years (quoted as e3 in lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2) matches the 2023 band only and is guidance.","Not settled by this record: the § 1 measures (lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4), merger or division within the six years (§ 4/1) and changes of use (art. 9.3.7). Art. 9.3.1 in its version from 1 September 2026 (version ID 1546003, no end date in the archived copy); force on later dates was not verified beyond that copy.","Art. 9.3.2 in its version from 1 September 2026 (version ID 1546004); its first paragraph said five years until art. 75, 1°, of the decree of 12 December 2025 (in force 1 January 2026), and its second paragraph (heritage exemption) was replaced by art. 75, 2°, of that decree with effect from the same date; the earlier wording of the second paragraph is not archived, so for deeds before 1 January 2026 the scope of the heritage exemption is unknown. These exemptions are also stated in the § 1 record lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4. The archived Codex consolidation valid on 7 January 2027 (flemish-energy-decree-2010-codex-2027-01-07) shows arts. 9.3.1, 9.3.2 and 9.3.3 with the same wording and start dates 1 September 2026, 1 September 2026 and 1 January 2022.","LR5 improvement 2026-12-24: split from the compound record lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-133af7c10493d811b8c6162c) found joined the § 4 renewable share and the § 2, second paragraph, b) label schedule; this record states the b) schedule with the § 3 option and the § 5 exception. Quotations re-checked against the archived text.","LR5 improvement 2026-12-25: after the blind Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-ca9abe762a6e7c92173b5dbb): added the art. 9.3.2 exemptions (heritage exemption from §§ 1 and 2, demolition within six years, roof building right or long lease, ministerial temporary-construction exemption with a pointer to lk-425dea07) (MAJOR EXCEPTIONS finding of both reviews); added the art. 9.3.3 rule that each of several holders is bound; limited the six-year term and the point b) wording to the version from 1 September 2026 and marked deeds before 1 January 2026 and 1 September 2026 UNKNOWN as to the extension and new wording, citing arts. 74 and 95 of the decree of 12 December 2025 and arts. 43 and 69 of the decree of 29 May 2026 (MAJOR TIME finding of claude-w25-rev-b).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2","evidenceIds":["e1","e3"],"note":"Atomic successor: art. 9.3.1, § 2, second paragraph, b) (label schedule for small units in buildings not transferred as a whole or not wholly non-residential)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-699d0fa4901312a54e95c50f (context by lk-37e7279f-d1f8-4723-b71b-e666aec9fba3)

```text
De eigenaar, houder van een zakelijk recht of gebruiker van het gebouw of de niet-residentiële gebouweenheid houdt alle meetgegevens van nutsmeters, elektriciteitsmeters, gasmeters, warmtemeters en brandstofdebietmeters bij die nodig zijn om het energieprestatiecertificaat niet-residentiële gebouwen op te maken en stelt die gegevens en alle gegevens die nodig zijn voor de bepaling van de energiescore, ter beschikking van de energiedeskundige type D.
De meterstanden van nutsmeters, elektriciteitsmeters, gasmeters, warmtemeters en brandstofdebietmeters die nodig zijn om het hernieuwbare aandeel te bepalen, worden jaarlijks in een webapplicatie geregistreerd door de eigenaar, de houder van een zakelijk recht, de gebruiker of een energiedeskundige type D, aangesteld door de eigenaar, de houder van een zakelijk recht of gebruiker. De minister bepaalt op welke wijze de meterstanden opgenomen en geregistreerd moeten worden.
De minister kan nadere regels vaststellen over het gebruik van de meters in het kader van de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-5c69255d59a4c361b4c4bcc3 (cited by lk-37e7279f-d1f8-4723-b71b-e666aec9fba3)

```text
Alle grote niet-residentiële eenheden beschikken continu over een geldig energieprestatiecertificaat voor niet-residentiële gebouwen en dit vanaf de hierna volgende data:
1° de publieke gebouwen en de gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de O.C.M.W.'s, autonome gemeentebedrijven, de extern verzelfstandigde agentschappen en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones; de hulpverleningszones en de overheidsbedrijven: 1 januari 2024;
2° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m2: 1 januari 2025;
3° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte kleiner dan 1000 m2: 1 januari 2026.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het derde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste lid en met behoud van toepassing van het derde en vierde lid kan de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige grote niet-residentiële gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan verplichting, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-b8eba2b4a4bbfa5b893cef2d (context by lk-37e7279f-d1f8-4723-b71b-e666aec9fba3)

```text
§ 1. Een eigenaar die een opstalrecht of een erfpachtrecht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.".
De eigenaar moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid draagt de eigenaar aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat niet-residentiële gebouwen over.
```

### flemish-vlarem-ii-1995 p-8b7ae6217e86f24e31c9bb9a (context by lk-5280a753-5a7d-4ad3-89f5-a24605298174, lk-8c0c6658-07a0-4680-8eb0-39532428a2df)

```text
§ 3. De in de §§ 1 en 2 bedoelde milieu­audit vindt plaats op kosten van de exploi­tant. (ing. B.V.R. 26 juni 1996, art. 9, I: 3 juli 1996)]
```

### flemish-vlarem-ii-1995 p-22a96af34aa7779253a26a02 (cited by lk-5280a753-5a7d-4ad3-89f5-a24605298174, lk-8c0c6658-07a0-4680-8eb0-39532428a2df, lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
ART. 4.5.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-0b061f507b0a41faca9eaf0c (cited by lk-5280a753-5a7d-4ad3-89f5-a24605298174, lk-8c0c6658-07a0-4680-8eb0-39532428a2df, lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
§ 1. De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken. Naargelang van de omstandigheden en op basis van de technologisch verantwoorde mogelijkheden volgens de beste beschikbare tech-nieken wordt hierbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie en/of -absorptie en/of -afscherming.
```

### flemish-vlarem-ii-1995 p-6d9444f521eefa692a5278f7 (cited by lk-5280a753-5a7d-4ad3-89f5-a24605298174, lk-8c0c6658-07a0-4680-8eb0-39532428a2df, lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.
```

### flemish-vlarem-ii-1995 p-45297ed4abecc1046b30513c (context by lk-5280a753-5a7d-4ad3-89f5-a24605298174, lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
ART 4.5.7.0.1. (vanaf 2022-11-26)
Deze afdeling is van toepassing op de laad- en losverrichtingen met vrachtwagens bij inrichtingen die cumulatief aan de volgende voorwaarden voldoen :
1° de inrichting valt onder categorie 47.11 van het referentiekader voor de productie en de verspreiding van statistieken met betrekking tot economische activiteiten in Europa (NACE 2008). Deze categorie wordt omschreven als detailhandel in niet-gespecialiseerde winkels waarbij voedings- en genotsmiddelen overheersen;
2° de inrichting omvat een activiteit als vermeld in rubriek 16.3.2 van de indelingslijst;
3° de inrichting is uitgerust met een bedrijfseigen laad- en losplaats. Een bedrijfseigen laad- en losplaats is een specifieke plaats binnen de perceelsgrenzen van de inrichting die ingericht is voor het laden en lossen van goederen.
```

### flemish-vlarem-ii-1995 p-331b2274535fbb4520fc2a3f (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§ 3. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening van een veiligheidsklep naar de openlucht geëvacueerd worden zijn onderstaande regels op de uitmonding van toepassing :
1° indien er zich binnen een straal van 5 m van de uitmonding een ventilatie- en/of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding moet ten minste 1 m zijn verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding moet zich bevinden op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

### flemish-vlarem-ii-1995 p-42346bc451cc6d84066dafe1 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 5.16.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-8b8d94daf02c3fa770fadd97 (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§ 1. De elektrische installaties, toestellen en verlichtingstoestellen moeten beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
```

### flemish-vlarem-ii-1995 p-98f4cfe41fe103718b5d4037 (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§3. Als gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) van een veiligheidsklep naar de openlucht geëvacueerd worden, zijn onderstaande regels op de uitmonding van toepassing:
1° als er zich binnen een straal van 5 m van de uitmonding een ventilatie- of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding is ten minste 1 m verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding bevindt zich op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

### flemish-vlarem-ii-1995 p-e34df77c3fc8ae915b09fe24 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 5.17.3.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-ddf0de2f9790279597933031 (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§1. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties, in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-b9ff6bea8141a2cec9e1897e (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 5.16.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-25899327a8da70b915a15994 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-0ac84703a9f7f2fadcf00d22 (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§ 2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3 als vermeld in paragraaf 4:
1° de vaste reservoirs op de in de melding of vergunningsaanvraag aangeduide plaats.
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-45e2fe72ece4511d2dad4896 (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 5.17.3.1.1 (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b460ef8515fb95841eac9c23 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-24498dd82d79576fcd226467 (context by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen, gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3, vermeld in paragraaf 4:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de vaste reservoirs op de plaats, aangeduid in de melding of vergunningsaanvraag;
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-604229024e4224915f19692b (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§ 3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening moeten de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal bevinden. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-a732b6a0e8dee6ec7d6c2189 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-8a9c05863872fd03c8cd9894 (context by lk-968f587f-38f2-4304-9bf1-ee3089524766)

```text
ART. 5.16.1.6. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b0f51fcce82edca127be4d14 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) bevinden de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-099eb7ec7d377d3a1f246522 (cited by lk-968f587f-38f2-4304-9bf1-ee3089524766, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing het zoneringsplan, ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-243232e6ddf8b41cee082a2c (context by lk-968f587f-38f2-4304-9bf1-ee3089524766)

```text
ART. 5.17.3.1.6. (vanaf 2015-06-01)
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-30ed0be3a58bfa7ee522a6b0 (context by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Art. 2. De nadere regels en technische vereisten, vermeld in artikel 6.4.1/1, § 1, achtste lid en artikel 6.4.1/5 achtste lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, § 1, eerste lid, 1°, en in artikel 6.4.1/5, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-e0d82d27d97c82f95c9bc70f (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
13) als de dak- of zoldervloerisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, § 1, eerste lid, 2°, en in artikel 6.4.1/5, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal opgevulde vierkante meter;
5) de dikte van het gebruikte isolatiemateriaal;
6) de lambdawaarde van het gebruikte isolatiemateriaal;
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van NBN B62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-68bbcc3e8af818211a685ced (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
11) als de spouwmuurisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, § 1, eerste lid, 3°, en in artikel 6.4.1/5, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-f17fbb8c135a9fc34ddc1a14 (context by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
10) als de buitenmuurisolatie werd aangebracht aan de buitenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, § 1, eerste lid, 4°, en in artikel 6.4.1/5, eerste lid, 4°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
11) als de buitenmuurisolatie werd aangebracht aan de binnenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 6.4.1/1, § 1, eerste lid, 5°, en in artikel 6.4.1/5, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-bacfb937ffb253147e8ab90c (context by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Vlaamse overheid
26 JUNI 2025. - Ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010
Omgeving
Rechtsgronden
Dit besluit is gebaseerd op:
- het Energiedecreet van 8 mei 2009, artikel 7.5.1, het laatst gewijzigd bij het decreet van 19 april 2024, artikel 8.2.1, artikel 8.4.1, gewijzigd bij het decreet van 20 december 2013, artikel 8.7.1, gewijzigd bij het decreet van 4 juni 2021 en artikel 12.6.1, ingevoegd bij het decreet van 19 november 2021 en gewijzigd bij de decreten van 23 december 2022 en 19 april 2024;
- het Energiebesluit van 19 november 2010, artikel 6.4.1/1, § 1, achtste lid, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025, artikel 6.4.1/1/1, achtste lid, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025, artikel 6.4.1/5, achtste lid, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025 en artikel 6.4.1/5/1, zesde lid, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025;
- het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, artikel 3, tweede lid, 7°.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- de Inspectie van Financiën heeft advies gegeven op 21 mei 2025;
- de Raad van State heeft advies 77.803/1 gegeven op 19 juni 2025 met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
DE VLAAMSE MINISTER VAN WONEN, ENERGIE EN KLIMAAT, TOERISME EN JEUGD BESLUIT:
HOOFDSTUK 1. - Nadere regels en technische vereisten, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/1/4, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-caf03d8689a4368b86adcbd1 (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Artikel 1. In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14°, van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-366ffa492b817df8c66ea865 (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Art. 7. De bepalingen van het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-46afd83410b5a3d2fc87313c (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Art. 8. Dit besluit treedt in werking op 1 juli 2025.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
o Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-ac4ba102efbf7ce21290d173 (context by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Minimaal Europees productlabel voor ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch A++ A++ 150% <= Ns
2. Lucht/water A+ A+ 123% <= Ns
3. Lucht/lucht A+ 137% <= Ns 137% <= Ns
4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
* de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-56b1af6a0d609d6b5c4022f2 (context by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Art. 6. Het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven.
```

### mvp-technical-ministerial-decree-2026 p-513ce14a605cc44ec0284e2d (context by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
14) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
15) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
16) in voorkomend geval: het type beglazing dat werd vervangen;
17) een verklaring dat het glas niet werd geplaatst in een veranda;
18) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
20) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 5.189, §2, 1°, c), en 2°, e), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/6/1, tweede lid van het Energiebesluit van 19 november 2010:
d) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
e) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-technical-ministerial-decree-2026 p-5a4c2e1b8e259c7b110d8d88 (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven.
```

### mvp-technical-ministerial-decree-2026 p-785b981678b3fbf508619d1c (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-2c44e5eada698716c7a4b1b3 (context by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-energy-decree-2010 p-9ac43d1d3c75426d279a6a0b (cited by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
§3. In afwijking van paragraaf 2 kunnen kleine niet-residentiële eenheden als vermeld in paragraaf 2, er ook voor kiezen om vanaf 1 januari 2023 te voldoen aan de verplichting, vermeld in paragraaf 4, die wordt opgelegd aan grote niet-residentiële eenheden.
```

### flemish-energy-decree-2010 p-4c699504935b8857f61e03d0 (cited by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
§4. Naast de verplichtingen vermeld in paragraaf 1 behalen grote niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop in totaliteit een recht van erfpacht of opstal wordt gevestigd of overgedragen en waarbij de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023, bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een minimaal aandeel hernieuwbare energie van 5%.
§4/1. In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het samengevoegde gebouw of gebouweenheid, met behoud van de toepassing van de paragrafen 1, 2, 3, 4 en 5, artikel 9.3.2 en artikel 9.3.3, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle opgesplitste gebouwen of gebouweenheden, met behoud van de toepassing van paragrafen 1 tot en met 4 en paragraaf 5, de vooropgestelde eisen, vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
```

### flemish-energy-decree-2010 p-981f9de02d8dd171f9b4b6a6 (cited by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
§5. In afwijking van paragraaf 1, paragraaf 2 en paragraaf 4, moet, voor een niet-residentieel gebouw of een niet-residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is waaruit blijkt dat aan alle eisen, vermeld in paragraaf 1, eerste en tweede lid, paragraaf 2, en paragraaf 4, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het niet-residentieel gebouw of de niet-residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-bdb3ba48f2d6c801703815bc (cited by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2.
In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan nadere regels vaststellen over de wijze waarop aangetoond wordt dat het niet-residentiële gebouw onder de uitzonderingen, vermeld in het eerste tot en met vierde lid valt.
```

### flemish-nonresidential-renovation-obligation p-206f4c5b61a9c6a9f64ab63a (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b)

```text
Gedaan met laden. U bevindt zich op: Renovatieverplichting voor niet-residentiële gebouwen
Renovatieverplichting voor niet-residentiële gebouwen
De renovatieverplichting die sinds 1 januari 2022 geldt, is een eerste stap richting de langetermijndoelstelling (koolstofneutraliteit). Zo moet elke niet-residentiële gebouweenheid binnen de 6 jaar na verkoop en andere overdrachten verplicht aan een aantal energiebesparende maatregelen voldoen, en een minimaal energielabel behalen. Deze termijn van 6 jaar is ook van toepassing op alle lopende overdrachten sinds 1 januari 2022.
Eigenaars van kleine niet-residentiële gebouweenheden (vb. bakker, restaurant, B&B,...) kunnen kiezen voor een aangepast traject, met de renovatieverplichting voor kleine niet-residentiële gebouwen, het energieprestatiecertificaat voor kleine niet-residentiële gebouweenheden (kNR) en het langetermijnpad dat daarbij hoort. Dat traject is afgestemd op de typische eigenschappen en noden van deze eenheden.
De renovatieplicht bestaat uit twee onderdelen, en aan beide moet worden voldaan binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht:
een minimaal maatregelenpakket
een minimaal te behalen energielabel.
Uit het EPC NR kunt u afleiden welke aanpassingen nodig zijn om te voldoen aan de renovatieverplichting.
Minimaal maatregelenpakket
Dakisolatie
Als voor dakisolatie de minimale R-waarde van 0,75 m²K/W niet gehaald wordt, moet dakisolatie met een maximale U-waarde van 0,24 W/m²K geplaatst worden.
De keuze voor dakisolatie is geïnspireerd op de dakisolatienorm. Die norm geldt al langer voor woningen om een minimale woonkwaliteit te garanderen.
Beglazing
Als enkel glas aanwezig is, moet u dat vervangen door beglazing met een maximale U-waarde van 1 W/m²K.
De keuze voor isolerende beglazing is geïnspireerd op de dubbelglasnorm. Die norm geldt al langer voor woningen om een minimale woonkwaliteit te garanderen en de energievraag terug te dringen.
Verwarming
Alle centrale opwekkers voor ruimteverwarming die ouder zijn dan 15 jaar moeten vervangen worden, tenzij u kunt aantonen dat de installatie aan de minimale installatie-eisen voor renovatie voldoet.
Als er een aardgasnet aanwezig is in de straat, mag een stookolieketel niet vervangen worden door een nieuwe stookolieketel.
Met deze maatregelen verbeteren we de efficiëntie en verminderen we de CO2-uitstoot van de verwarmingsinstallatie.
Koeling
```

### flemish-nonresidential-renovation-obligation p-d0a5296982089445b01b5c63 (cited by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b)

```text
Alle koelinstallaties die ouder zijn dan 15 jaar en gebruik maken van koelmiddelen op basis van ozonafbrekende stoffen of koelmiddelen met een GWP-waarde van 2500 of hoger, moeten vervangen worden door koelinstallaties die geen gebruik maken van die schadelijke koelmiddelen.
Daarmee bouwen we verder op Europese regelgeving, namelijk het verbod op het gebruik van koelmiddelen op basis van ozonlaagafbrekende stoffen in nieuwe koelinstallaties sinds 2004. En het verbod op het vullen van koelinstallaties op basis van diezelfde stoffen sinds 2015.
Het minimale maatregelenpakket geldt enkel voor de individuele onderdelen van de gebouweenheid die overgedragen wordt. Onderdelen van gebouweenheden die niet overdragen worden of collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) moeten niet aangepakt worden.
Minimaal energielabel
Naast het minimale maatregelenpakket moet de gebouweenheid binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht, een minimaal aandeel hernieuwbare energie van 5% (of label E) behalen. Het label moet worden aangetoond met een energieprestatiecertificaat voor niet-residentiële gebouwen.
Als eigenaar kunt u zelf beslissen welke extra maatregelen u neemt om het energielabel te behalen. Op die manier bepaalt u zelf welke maatregelen het meest kostenefficiënt zijn of het best passen bij de energetische renovatie van uw pand. Niet-residentiële gebouwen hebben immers uiteenlopende kenmerken en verschillen sterk in gebruik: niet alle isolatiemaatregelen of installatietechnieken zijn even efficiënt voor elk gebouw.
De labelverplichting geldt enkel als de gebouweenheid deel uitmaakt van een niet-residentieel gebouw dat in totaliteit verkocht wordt.
Tijdlijn van verplichtingen
De verplichting om over een EPC NR te beschikken, zal stap voor stap verscherpen tot elke grote niet-residentiële gebouweenheid in 2026 over een EPC beschikt, ook zonder dat het overgedragen of verhuurd wordt.
De overheid en publieke organisaties hebben een voorbeeldfunctie en zet daarom enkele stappen al vroeger.
Stap 1/12023
EPC NR verplicht bij verkoop, bij erfpacht, bij opstalrecht en verhuur
Tussen 1 januari 2023 tot 30 april 2023 moest een niet-residentiële gebouweenheid bij verkoop, bij erfpacht, bij opstalrecht of bij het afsluiten van een nieuw huurcontract verplicht over een EPC NR beschikken.
Stap 1/52023
EPC NR verplicht bij alle verkoop, ruil, schenking of inbreng in een rechtspersoon en verhuur
Op het moment dat de gebouweenheid wordt aangeboden voor bijvoorbeeld verkoop of verhuur, moet het EPC NR beschikbaar zijn.
Op het moment van de overdracht (uiterlijk op de datum van het verlijden van de akte of het vestigen van het opstalrecht of de erfpacht), moet het EPC NR aan de nieuwe eigenaar of nieuwe huurder bezorgd zijn.
uitzonderingen gelden voor:
tijdelijke constructies (minder dan 2 jaar in gebruik)
kleine alleenstaande gebouweenheden met bruikbare vloeroppervlakte kleiner dan 50 m².
```

### flemish-nonresidential-renovation-obligation p-a9214ca26b4ce482ab2913d6 (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b)

```text
Stap 1/12024
EPC NR verplicht voor alle publieke en overheidsgebouwen
Sinds 1 januari 2024 moeten alle grote niet-residentiële gebouweenheden in publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen.
Het huidige EPC Publiek kan dus niet langer gebruikt worden om aan de verplichtingen voor publieke gebouwen te voldoen. Voor publieke gebouwen met een bruikbare vloeroppervlakte groter dan 250m² geldt bovendien een uithangplicht.
Uitzondering voor kleine niet-residentiële publieke gebouwen: om aan de uithangplicht te voldoen, kan tot uiterlijk 1 januari 2025 een EPC Publiek gebruikt worden, op voorwaarde dat de metingen opgestart zijn voor 1 januari 2023 en dat het EPC uiterlijk op 1 februari 2024 werd ingediend. Nadien kan enkel nog een EPC kNR of een EPC NR gebruikt worden.
Stap 1/12025
EPC NR verplicht voor alle grote niet-residentiële gebouweenheid (met een vloeroppervlakte groter dan 1000 m²)
Vanaf 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur.
Stap 1/12026
EPC NR verplicht voor alle grote niet-residentiële gebouwen
Vanaf 1 januari 2026 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte kleiner dan 1000 m² over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur.
Stap 1/12028
Minimaal label E voor publieke en overheidsgebouwen
Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Stap 1/12030
Minimaal Label E voor elke grote niet-residentiële gebouweenheid
Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Om te voorkomen dat gebouwen die gesloopt worden nog een EPC moeten laten opmaken, voorziet de Vlaamse overheid in een uitzondering op de algemene EPC-verplichting (bovenstaande puntjes 2024, 2025 en 2026, 2028 en 2030). Gebouwen waarvoor een sloopvergunning werd verleend, moeten niet voldoen aan de EPC-plicht. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen 6 jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht (bovenstaand puntje 2023). Bij elke verkoop, ruil, schenking of inbreng in een rechtspersoon blijft een EPC NR nodig.
Voorbeelden:
u verkoopt in 2024 een niet-residentieel gebouw: u zal op het moment dat het gebouw te koop wordt aangeboden een EPC NR moeten hebben en op het moment van overdracht zal het EPC NR aan de koper overhandigd moeten worden.
```

### flemish-nonresidential-renovation-obligation p-8631ffa049d7bd30de2feea5 (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b)

```text
verplichting
geldt niet
Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1 over het recht van opstal en erfpacht.
Inbreng of overdracht van
een bedrijfstak of algemeenheid
Renovatie-
verplichting
geldt wel
Volgens de principes die omschreven staan in Omzendbrief OMG/VEKA 2022/1, vallen deze overdrachtsvormen binnen het toepassingsgebied van de renovatieverplichting.
Erfenis Renovatie-
verplichting
geldt niet
Een erfenis valt niet onder een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom. De renovatieverplichting is dus niet van toepassing bij een erfenis.
Let wel, een erfenis zal er niet voor zorgen dat een lopende renovatieverplichting komt te vervallen. Vindt een erfenis plaats tijdens de 6-jarige looptijd van een renovatieverplichting, dan moet de erfgenaam of nieuwe eigenaar binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen.
Fusie of opslorping Renovatie-
verplichting
geldt niet Zowel bij fusie als bij opslorping is de renovatieverplichting niet van toepassing.
(Partiële) splitsing Renovatie-
verplichting
```

### flemish-nonresidential-renovation-obligation p-0b622a04a81e93b2c3818fe5 (cited by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b)

```text
geldt niet
Bij een splitsing is de renovatieverplichting niet van toepassing.
De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen (WVV) gelijkgesteld aan een splitsing. Dus ook bij een partiële splitsing geldt de renovatieverplichting niet.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1.
‘Share Deal’ Renovatie-
verplichting
geldt niet
Bij een share deal is er sprake van een overdracht of verkoop van aandelen.
Enkel het aandeelhouderschap van een vennootschap verandert. Het vastgoed van de vennootschap ondergaat geen transactie en blijft bij dezelfde rechtspersoon (namelijk de vennootschap in kwestie).
Bijzondere situaties
Wat als er slechts één niet-residentiële gebouweenheid in een gebouw verkocht wordt?
De renovatieverplichting blijft beperkt tot de onderdelen van de gebouweenheid (open definitie) die overgedragen worden.
Renovatiemaatregelen worden om praktische en bouwtechnische redenen echter eerder op gebouwniveau genomen dan op gebouweenheidsniveau. Bijvoorbeeld: het plaatsen van dakisolatie of het vervangen van een collectieve verwarmingsinstallatie.
Minimaal maatregelenpakket
Voor het minimale maatregelenpakket betekent dit dat de gebouweenheden die niet overgedragen worden en de collectieve delen (vb. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) niet aan de renovatieverplichting voor niet-residentiële gebouwen moeten voldoen.
Minimaal energielabel
Voor het minimale energielabel betekent dat:
Als een individuele eenheid die deel uitmaakt van een groter gebouw overgedragen wordt, moet die niet voldoen aan het minimale energielabel C (voor kleine niet-residentiële gebouwen) maar wel minimaal energielabel D behalen binnen de 6 jaar na overdracht. Voor het minimumaandeel hernieuwbare energie van 5% (voor grote niet-residentiële gebouwen) geldt een volledige vrijstelling.
Eenheden die samen een volledig niet-residentieel gebouw vormen én in totaliteit overgedragen worden, moeten aan het minimale energielabel of het minimale aandeel hernieuwbare energie voldoen.
Wat als er ook andere dan niet-residentiële gebouweenheden (vb. industrie) voorkomen?
```

### flemish-nonresidential-renovation-obligation p-e8925d7d1da59dd9e835164c (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b)

```text
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten.
De gebouweenheid valt onder het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen, als de gebouweenheid een niet-residentiële hoofdbestemming heeft.
Wanneer is de hoofdbestemming ‘niet-residentieel’?
Wat de hoofdbestemming is van een gebouweenheid, hangt af van de oppervlakte die de verschillende functies innemen binnen de gebouweenheid.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming van de gebouweenheid gelijkgesteld wordt aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel in de bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming van de gebouweenheid niet-residentieel.
Voorbeelden
Voorbeeld van gebouweenheid met als verdeling van de bruikbare vloeroppervlakte: Moet deze gebouweenheid voldoen aan de renovatieverplichting?
25% heeft de bestemming ‘niet-residentieel’
75% heeft de bestemming ‘industrie’ Nee.
De hoofdbestemming van de gebouweenheid is ‘industrie’, want meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid heeft een industriële bestemming.
55% heeft de bestemming ‘niet-residentieel’
45% heeft de bestemming ‘wonen’ Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële bestemming beslaat de grootste oppervlakte.
35% heeft de bestemming ‘niet-residentieel’
65% heeft de bestemming ‘industrie’
Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte.
50% heeft de bestemming ‘niet-residentieel’
50% heeft de bestemming ‘wonen’ Ja.
```

### flemish-renovation-obligation-circular-omg-veka-2022-1 p-883972d4fd90e42815fdae35 (cited by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b)

```text
1. Algemeen
Sinds 1 januari 2022 moeten alle niet-residentiële gebouwen en eenheden binnen de vijf jaar na het verlijden van de akte voor overdracht in volle eigendom, het vestigen of overdragen van een recht van opstal of van een erfpacht, voldoen aan vier energetische renovatiemaatregelen (i.e. dakisolatie, beglazing, centrale warmte-opwekkers voor ruimteverwarming en koelinstallaties). Bijkomend moet een minimale energieprestatie behaald worden binnen de vijf jaar na het verlijden van de authentieke akte. De invulling van deze verplichting verschilt voor kleine en grote niet-residentiële gebouw(eenheden). Kleine niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen met een akte verleden vanaf 1 januari 2022 moeten daarnaast ook een energieprestatielabel C halen. Kleine niet-residentiële eenheden in gebouwen die niet in totaliteit worden overgedragen vanaf 1 januari 2023, moeten binnen vijf jaar na overdracht minimaal energieprestatielabel D behalen. Grote niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen waarbij de akte wordt verleden vanaf 1 januari 2023, moeten bijkomend voldoen aan een minimaal aandeel hernieuwbare energie van 5%.
Bijkomend treedt vanaf 1 januari 2023 de renovatieverplichting voor residentiële gebouwen in werking. De residentiële gebouwen die notarieel worden overgedragen in volle eigendom of waarop een vestiging of overdracht gebeurt van een recht van opstal of van een erfpacht, moeten binnen de vijf jaar na het verlijden van de akte minimaal energieprestatielabel D behalen.
Deze omzendbrief geeft meer duiding bij de draagwijdte van het toepassingsgebied van de renovatieverplichting voor residentiële en niet-residentiële gebouwen. De renovatieverplichting voor residentiële gebouwen treedt vanaf 1 januari 2023 in werking. Vanaf die datum wordt Omzendbrief OMG/VEKA 2021/1 van 17 december 2021 opgeheven.
2. Toepassingsgebied
Deze omzendbrief is van toepassing op alle gebouwen en gebouweenheden die tot het toepassingsgebied van de renovatieverplichting voor residentiële en niet-residentiële gebouwen behoren.
Wat betreft de instanties behorende tot de Vlaamse overheid en instanties waarop de Vlaamse overheid controle uitoefent, kan het gaan om gebouwen of gebouweenheden van:
- De Vlaamse overheid
o Het Vlaams Parlement en autonome diensten onder toezicht van het Vlaams Parlement
o De Vlaamse Regering
o De Vlaamse administratie, zoals bepaald in artikel I.3, 2° van het Bestuursdecreet
o Provinciegouverneurs en arrondissementscommissarissen
o De Vlaamse openbare instellingen opgesomd in artikel I.3, 4° van het Bestuursdecreet
o De Vlaamse adviesorganen zoals bepaald in artikel I.3, 3° van het Bestuursdecreet
o De Vlaamse administratieve rechtscolleges
- De lokale overheden
o Gemeenten
o Districten
o Provincies
o Openbare centra voor maatschappelijk welzijn
```

### flemish-renovation-obligation-circular-omg-veka-2022-1 p-e5d0a6be45e5193416b10c54 (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b)

```text
o Samenwerkingsvormen
o Intergemeentelijke onderwijsverenigingen
o Welzijnsverenigingen
o Autonome verzorgingsinstellingen
o Verzelfstandigde agentschappen opgericht door een provincie of gemeente
o Polders en wateringen
o Besturen van erkende kerk- of geloofsgemeenschappen van erkende erediensten
- Andere instellingen met een publieke taak die voldoen aan al de kenmerken vermeld in artikel I.3, 6° van het Bestuursdecreet.
3. Onderwerp
In artikel 9.3.1 en artikel 9.3.4 van het Energiebesluit wordt het toepassingsgebied van de renovatieverplichtingen voor residentiële gebouwen en niet-residentiële gebouwen omschreven als “het verlijden van de authentieke akte bij een notariële overdracht in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht”. Deze Omzendbrief handelt over de draagwijdte van de begrippen ‘recht van opstal’ en ‘erfpacht’ binnen het toepassingsgebied van de renovatieverplichting voor residentiële gebouwen en niet-residentiële gebouwen. Daarnaast wordt ook meer duiding gegeven hoe omgegaan moet worden met de renovatieverplichting voor niet-residentiële gebouwen in geval van een ‘partiële splitsing’. Voor de ‘fusie’, ‘overneming’ en ‘splitsing’ wordt in het Energiedecreet al omschreven dat deze buiten het toepassingsgebied van de renovatieverplichting vallen.
3.1 Recht van opstal en erfpacht
Bij het nieuw vestigen van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid tussen verschillende partijen, valt het residentieel of niet-residentieel gebouw of de gebouweenheid binnen het toepassingsgebied van de renovatieverplichting.
Bij de overdracht van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid aan een derde partij, valt het residentieel of niet-residentieel gebouw of de gebouweenheid eveneens binnen het toepassingsgebied van de renovatieverplichting.
Wanneer een reeds bestaand(e) recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid louter wordt verlengd tussen dezelfde partijen, valt dit gebouw niet binnen het toepassingsgebied van de renovatieverplichting. Artikel 9.3.1 en 9.3.4 van het Energiebesluit bepalen namelijk dat bij het “vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht” het gebouw binnen het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen valt. Een verlenging van een bestaand(e) recht van opstal of erfpacht kan hierbij niet beschouwd worden als het “vestigen” van een recht van opstal of erfpacht. Op deze wijze wordt ook vermeden dat gebouwen die geen overgang van de zakelijke rechten van de ene partij naar de andere partij doormaken, onderworpen worden aan een renovatieverplichting.
3.2 Partiële splitsing
Een splitsing wordt door het Energiedecreet uitgesloten van het toepassingsgebied van de renovatieverplichting. De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen gelijkgesteld aan een splitsing. Hieruit volgt dat ook de partiële splitsing niet tot het toepassingsgebied van de renovatieverplichting behoort.
4. Inwerkingtreding
Deze omzendbrief heeft uitwerking met ingang van 1 januari 2023.
```

### flemish-energy-decree-2010 p-63ce7e93b188b2bc53636011 (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-cd898b843bd279c5965ecddd (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
...
```

### flemish-energy-decree-2010 p-d16733db86b5d91cd6bb3562 (cited by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-2df7698c0dd533daccfc6c6a (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt.
Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-dce3c42c549af3d61ecabc89 (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
Artikel 73. ( 08/01/2026 - ... )
In artikel 9.2.8, §4, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 20 mei 2011 en 8 juli 2022, worden de woorden “de afdeling” vervangen door de woorden “het federaal comité tot aankoop van onroerende goederen en de dienst”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-0d360f98437f68fcd9fc93be (cited by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
Artikel 74. ( 01/01/2026 - ... )
In artikel 9.3.1 van het hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 9 juli 2021 en gewijzigd bij de besluiten van de Vlaamse Regering van 4 februari 2022, 8 juli 2022, 16 juni 2023 en 3 mei 2024, wordt het woord “vijf” telkens vervangen door het woord “zes”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-0690ae9181521b68213c38a2 (cited by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
Artikel 75. ( 01/01/2026 - ... )
In artikel 9.3.2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 9 juli 2021 en gewijzigd bij de besluiten van de Vlaamse Regering van 8 juli 2022 en 16 juni 2023, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt het woord “vijf” vervangen door het woord “zes”;
2° het tweede lid wordt vervangen door wat volgt:
“In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2.”;
3° in het vijfde lid worden de woorden “het eerste eerste tot en met vierde lid” vervangen door de woorden “het eerste tot en met vierde lid”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-5b8a2485a6d51d8c7ff8fb74 (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
Artikel 76. ( 01/01/2026 - ... )
In artikel 9.3.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 juli 2022 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 juni 2023 en 3 mei 2024, wordt het woord “vijf” telkens vervangen door het woord “zes”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-d6c9fb9c84451909f2ffbd1f (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
Artikel 6.4.1/5/2, §3, van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2025, blijft van toepassing op premies die voor 1 januari 2026 worden geactiveerd in overeenstemming met artikel 6.4.1/5/2, §3, vijfde lid, van het Energiebesluit van 19 november 2010.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-b151dc99fd85a1b9b88c7b0a (cited by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
Artikel 3, artikel 4, artikel 7, artikel 8, artikel 39, artikel 40, artikel 42, artikel 57, artikel 58, artikel 59, artikel 60, artikel 74, artikel 75, artikel 76, artikel 77, artikel 78 en artikel 84 tot en met 91 treden in werking op 1 januari 2026.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-0ef0c185302b71c5bf0b43fa (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
Artikel 14, 3°, 4° en 6°, treedt in werking op 1 april 2026.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-35d5671b6a04116606c941ff (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
Art. 42. In artikel 9.2.11, § 4, tweede lid, 3°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 2 december 2022, wordt het getal "vijf" vervangen door het getal "zes".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-ef67659c7afa999ab347cb8f (cited by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
Art. 43. In artikel 9.3.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 9 juli 2021 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025, worden volgende wijzigingen aangebracht:
1° de woorden "notariële overdracht" worden telkens vervangen door de zinsnede "verkoop, ruil, schenking of inbreng in een rechtspersoon";
2° in paragraaf 1, tweede lid, worden de woorden "worden overgedragen" vervangen door de zinsnede "worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen";
3° in paragraaf 1, tweede lid, worden de woorden "wordt overgedragen" vervangen door de zinsnede "wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen";
4° in paragraaf 2, eerste lid, wordt het woord "overgedragen" vervangen door de zinsnede "verkocht, geruild, geschonken of ingebracht in een rechtspersoon";
5° in paragraaf 2, tweede lid, punt 1°, a), wordt het woord "overgedragen" vervangen door de zinsnede "verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen";
6° in paragraaf 2, tweede lid, punt 1°, b), wordt het woord "overgedragen" vervangen door de zinsnede "verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen";
7° in paragraaf 2, tweede lid, punt 2°, a), wordt het woord "overgedragen" vervangen door de zinsnede "verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen";
8° in paragraaf 2, tweede lid, punt 2°, b), wordt het woord "overgedragen" vervangen door de zinsnede "verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen";
9° in paragraaf 2, tweede lid, punt 3°, a), wordt het woord "overgedragen" vervangen door de zinsnede "verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen";
10° in paragraaf 2, tweede lid, punt 3°, b), wordt het woord "overgedragen" vervangen door de zinsnede "verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen";
11° in paragraaf 2, tweede lid, punt 4°, a), wordt het woord "overgedragen" vervangen door de zinsnede "verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen";
12° in paragraaf 2, tweede lid, punt 4°, b), wordt het woord "overgedragen" vervangen door de zinsnede "verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen";
13° in paragraaf 2, tweede lid, punt 5°, a), wordt het woord "overgedragen" vervangen door de zinsnede "verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen";
14° in paragraaf 2, tweede lid, punt 5°, b), wordt het woord "overgedragen" vervangen door de zinsnede "verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen";
15° in paragraaf 4 wordt het woord "overgedragen" vervangen door de zinsnede "verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop in totaliteit een recht van erfpacht of opstal wordt gevestigd of overgedragen".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-6188843fe5e3c184305c0112 (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
Art. 44. In artikel 9.3.2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 9 juli 2021 en gewijzigd bij de besluiten van 8 juli 2022, 16 juni 2023 en 12 december 2025 worden de woorden "notariële overdracht" vervangen door de zinsnede "verkoop, ruil, schenking of inbreng in een rechtspersoon".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-dada9d71-3d6f-44c4-b0d1-019f076c135e, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-dada9d71-3d6f-44c4-b0d1-019f076c135e, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-a9d363f1-98f7-4f42-b5a7-414d97c6654b, lk-dada9d71-3d6f-44c4-b0d1-019f076c135e, lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-ministerial-decision p-15ef61010a63f2ed1f3f9182 (context by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 57. ( 01/01/2019 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, gelden bij de nieuwbouw, renovatie en functiewijziging van serres voor warme teelten, waarbij na de functiewijziging in tegenstelling tot voordien energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen, de volgende eisen:
1° er is minimaal 1 energiescherm geïnstalleerd;
2° het binnenklimaat wordt automatisch geregeld voor minstens de parameters temperatuur en luchtvochtigheid.
```

### flemish-energy-ministerial-decision p-503b44fc6324cf9e92905a5b (cited by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 58. ( 01/01/2019 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, voldoen nieuw op te richten gebouwen voor energie-intensieve productie-, bewaring of primaire behandeling van plantaardige producten en varkens- en pluimveestallen waarvoor de stedenbouwkundige vergunning wordt aangevraagd of de melding wordt gedaan vanaf 1 januari 2015, aan de volgende eisen:
1° daken en plafonds, vermeld in punt 1.2.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
2° muren niet in contact met de grond, vermeld in punt 1.2.2 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
3° transparante scheidingsconstructies voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;
4° deuren en poorten voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;
5° de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010.
```

### flemish-energy-ministerial-decision p-9fcdb1d390e4827c85426efc (cited by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 59. ( 01/01/2019 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, gelden bij de renovatie van gebouwen voor energie-intensieve productie-, bewaring of primaire behandeling van plantaardige producten en varkens- en pluimveestallen waarvoor de stedenbouwkundige vergunning wordt aangevraagd of de melding wordt gedaan vanaf 1 januari 2015, de volgende eisen:
1° de nieuwe en vernieuwde daken en plafonds, vermeld in punt 1.2.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
2° de nageïsoleerde daken en plafonds, vermeld in punt 4.1.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
3° de nieuwe en vernieuwde muren niet in contact met de grond, vermeld in punt 1.2.2 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
4° de nieuwe en vernieuwde transparante scheidingsconstructies voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;
5° de nieuwe en vernieuwde deuren en poorten voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;
6° de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010.
```

### flemish-energy-ministerial-decision p-801bc5ef002ea227b49da7af (cited by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 60. ( 01/01/2019 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, gelden bij een functiewijziging van gebouwen voor energie-intensieve productie-, bewaring of primaire behandeling van plantaardige producten en varkens- en pluimveestallen waarbij na de functiewijziging in tegenstelling tot voordien energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen, en waarvoor de stedenbouwkundige vergunning wordt aangevraagd of de melding wordt gedaan vanaf 1 januari 2015, de volgende eisen:
1° de nieuwe en vernieuwde daken en plafonds, vermeld in punt 1.2.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
2° de nageïsoleerde daken en plafonds, vermeld in punt 4.1.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
3° de nieuwe en vernieuwde muren niet in contact met de grond, vermeld in punt 1.2.2 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
4° de nieuwe en vernieuwde transparante scheidingsconstructies voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;
5° de nieuwe en vernieuwde deuren en poorten voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;
6° de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010.
```

### flemish-energy-ministerial-decision p-b56a1f1f17216c9b1d595ca8 (cited by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 61. ( 01/01/2019 - ... )
De aangifteplichtige zal in de gevallen, vermeld in artikel 57 tot en met artikel 60 gebruik kunnen maken van de financiële ondersteuningsmaatregelen waarvoor hij voor de naleving van de EPB-eisen in aanmerking komt, in het bijzonder van de steunmaatregelen van het Vlaams Landbouwinvesteringsfonds, zoals voorzien in het Besluit van de Vlaamse Regering van 24 november 2000 betreffende steun aan de investeringen en aan de installatie in de landbouw.
```

### flemish-energy-ministerial-decision p-a00565a6330a6f753b1e3658 (context by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 52. ( 01/01/2022 - ... )
De nadere specificaties, zoals bedoeld in de bijlage V tot en met XIII van het Energiebesluit van 19 november 2010, worden vastgelegd in bijlage 4 tot en met 18/0 bij dit besluit.
Het hoofd van het VEKA kan technische richtsnoeren vastleggen met betrekking tot de praktische toepassing van deze nadere specificaties.
```

### flemish-energy-ministerial-decision p-e5522f5806fd40bcf597620a (cited by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 53. ( 01/01/2019 - ... )
De volgende ruimtes worden vrijgesteld van de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010:
1° verblijfsruimtes voor dieren;
2° ruimtes voor energie-intensieve bewaring van plantaardige producten;
3° ruimtes voor energie-intensieve productie van plantaardige producten.
```

### flemish-energy-ministerial-decision p-f769ea18e0e9b6bf410e5858 (cited by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 54. ( 01/01/2019 - ... )
Landbouwgebouwen met lage energiebehoefte zijn vrijgesteld van de geldende EPB-eisen, vermeld in het Energiebesluit van 19 november 2010.
```

### flemish-energy-ministerial-decision p-62726b0f7d7f5a94f9db1e6a (context by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 55. ( 19/12/2022 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, wordt in een algemene vrijstelling voorzien op het minimaal systeemrendement voor ruimteverwarming, vermeld in tabel 1 van hoofdstuk 5 van bijlage XII van het Energiebesluit van 19 november 2010, wanneer aan elk van onderstaande voorwaarden is voldaan:
1° het betreft een renovatie of functiewijziging waarbij de bestaande warmtepomp of ketel op gasvormige of vloeibare brandstof behouden blijft;
2° de warmtepomp of ketel op gasvormige of vloeibare brandstof is op het moment van de aanvraag tot stedenbouwkundige vergunning niet ouder dan 15 jaar;
3° de vloeroppervlakte die verwarmd wordt door de nieuwe/vernieuwde afgifte-elementen, bedraagt minder dan 25 % van de totale vloeroppervlakte.
```

### flemish-energy-ministerial-decision p-e1cf240bbdbc69cf70923f55 (context by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Titel 1. Algemene bepalingen (... - ...)
```

### flemish-energy-ministerial-decision p-58cdedbb6a1e4cc97a292646 (cited by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 1. ( 01/01/2024 - ... )
In dit besluit wordt verstaan onder:
1° alternatieve berekeningsmethode: methode die gebruikt wordt om de verbetering van de energieprestatie door het toepassen van een innovatief bouwconcept of technologie te bepalen.
2° ATG-E: Verslag van energetische karakterisering die is afgeleverd in het kader van de vzw Belgische Unie voor de technische goedkeuring in de Bouw (BUtgb);
3° Energiebesluit: het besluit van de Vlaamse Regering van 19 november 2010 houdende algemene bepalingen over het energiebeleid;
4° energie-intensieve bewaring van plantaardige producten: het bewaren van plantaardige producten zoals aardappelen, wortelen en ajuinen, waarvoor een constante temperatuur vereist is;
5° energie-intensieve productie van plantaardige producten: het laten groeien of forceren van plantaardige producten zoals witloof en champignons, waarvoor een constante temperatuur vereist is;
6° energiescherm: een beweegbare of vaste flexibele scheidingswand, al dan niet doorzichtig, die in serres de luchtbeweging tussen de teeltruimte en de ruimte onder het dak van de serre onderbreekt tijdens de koude periodes;
7° epb-file: het elektronisch bestand waarin door middel van de "EPB-software Vlaanderen" de thermische isolatie, de energieprestatie en de ventilatie van het gebouw werd berekend;
8° EPB-software 3 Gewesten: de software die door het VEKA ter beschikking wordt gesteld aan de verslaggevers en gebruikt wordt voor de opmaak en het indienen van de EPB-aangifte;
9° EPB-Software Vlaanderen: de software die door het VEKA ter beschikking wordt gesteld aan de verslaggevers en gebruikt wordt voor de opmaak en het indienen van de EPB-aangifte;
10° geldende berekeningsmethode: reglementaire berekeningsmethode van de energieprestatie, zoals bedoeld in de bijlage V en VI van het Energiebesluit;
11° groepswoningbouw: bouwproject waarbij de wooneenheden in het kader van hetzelfde lastenboek door dezelfde bouwheer werden gebouwd.
12° innovatief bouwconcept of technologie: technologie of concept zoals vermeld in artikel 9.1.29 van het Energiebesluit waarop de geldende berekeningsmethode niet kunnen worden toegepast of waarvoor in de geldende berekeningsmethode voorzien is dat een gelijkwaardigheid kan aangevraagd worden;
13° innovatief gebouw: gebouw waarin een innovatief bouwconcept of technologie wordt toegepast;
14° innovatief systeem: innovatief bouwconcept of technologie die beschikt over een ATG-E;
15° landbouwgebouw met lage energiebehoefte: elk gebouw of gebouwdeel van een landbouwbedrijf dat geen EPW-eenheid, EPN-eenheid, serre voor warme teelten, gebouw voor energie-intensieve productie-, bewaring en/of primaire behandeling van plantaardige producten, varkensstal of pluimveestal is;
16° minister: de Vlaamse minister, bevoegd voor het energiebeleid;
17° peb-file: het elektronisch bestand waarin door middel van de "EPB-software 3 Gewesten" de thermische isolatie, de energieprestatie en de ventilatie van het gebouw werd berekend.
18° primaire behandeling van plantaardige producten: het wassen, snijden of inpakken van land- en tuinbouwproducten zoals witloof, champignons en groenten;
```

### flemish-energy-ministerial-decision p-a9a95db33ddb36e0d082c828 (context by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
19° publieke website: de publieke website www.energiesparen.be;
20° stavingsnota: nota waarin de bijkomende primaire energiebesparing in een innovatief gebouw volgens de alternatieve berekeningsmethode berekend wordt en minstens volgende gegevens bevat:
a) de op het gebouw toegepaste algemene hypothesen. Indien de berekeningen betreffende het innovatieve bouwconcept of technologie het noodzakelijk maken om deze hypothesen aan te passen, zal een bewijsvoering van de aanpassingen bijgevoegd worden;
b) de naam van de gebruikte evaluatie-instrument(en);
c) de resultaten verkregen met de evaluatie-instrument(en) zonder gebruik van het innovatieve bouwconcept of technologie;
d) de resultaten verkregen met de evaluatie-instrument(en), met gebruik van het innovatieve bouwconcept of technologie;
e) de vergelijking van de resultaten met en zonder het gebruik van het innovatieve bouwconcept of technologie, en de primaire energiebesparing voor elk deel van het gebouw waarop het innovatieve bouwconcept of technologie van toepassing is.
21° warme teelten: teelten met een stooktemperatuur van minimum 12 ° C, ongeacht de teeltperiode. Het betreft voornamelijk de vruchtgroenten paprika, tomaat, komkommer en aubergine, warme kasplanten en snijbloemen.
```

### flemish-energy-ministerial-decision p-b92cced5dc829154bafc7e07 (context by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
HOOFDSTUK 2. Vaststelling van de gelijkwaardigheid van innovatieve systemen,bouwconcepten of technologieën in het kader van de energieprestatieregelgeving (... - ...)
```

### flemish-vlarema-2012 p-22bd2265465864ebf8c63819 (context by lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
Bedrijven die pcb's verwerken, delen de hoeveelheid, de oorsprong en de aard van de aan hen geleverde pcb's mee aan de OVAM. Ze houden die gegevens ook ter inzage van de lokale overheid en de bevolking.
```

### flemish-vlarema-2012 p-3111f2c840b02baaa6de3ca8 (cited by lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
§ 1. De houder van pcb-houdende apparaten moet :
1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM :
a) zijn naam en adres;
b) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten;
c) de hoeveelheden pcb's die hij in zijn bezit heeft;
d) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft;
e) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen.
Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving;
2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in1° ;
3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt. Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel. Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding "verontreinigd met pcb's < 0,05 %";
4° ervoor zorgen dat gebruikte pcb's zo spoedig mogelijk worden verwijderd;
5° ervoor zorgen dat pcb-houdende apparaten zo spoedig mogelijk worden gereinigd of verwijderd.
```

### flemish-vlarema-2012 p-9542163719486bb27636377c (context by lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
§ 2. Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld.
```

### flemish-vlarema-2012 p-873fb0821dd13c858368ac09 (context by lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
12° bouwstof: materiaal dat, naargelang de toepassing en voor zover beschikbaar, voldoet aan bouwtechnische geharmoniseerde Europese normen of standaarden, standaardbestekken, voorschriften van de Vlaamse overheid, gestandaardiseerde bouwtechnische specificaties of andere bouwtechnische voorschriften;
13° brandstofresten: afval van reguliere brandstoffen die zijn bestemd voor het aandrijven van motoren, al dan niet vermengd met afvalolie;
14° brekerzeefzand : zand dat afkomstig is van het zeven, voorafgaand aan het breken van puin met uitzondering van asfaltpuin en freesasfalt;
15° calorische waarde : stookwaarde bij constante druk of onderste verbrandingswaarde nat;
15/1° categorie 3-materiaal: categorie 3-materiaal als vermeld in artikel 10 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van verordening (EG) nr. 1774/2002;
15°/2 CMA: compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet als vermeld in het VLAREL
16° compost : het stabiele, gehygiëniseerde en humusrijke eindproduct van de compostering van selectief ingezameld organisch-biologisch afval en ander biologisch materiaal;
17° compostering : gecontroleerd proces waarbij in aanwezigheid van zuurstof, door natuurlijke opwarming als gevolg van microbiële afbraakprocessen, organisch-biologisch afval en organisch-biologisch materiaal onder gecontroleerde omstandigheden worden omgezet in een gehygiëniseerd, gestabiliseerd en gehomogeniseerd product dat als bodemverbeterend middel kan worden gebruikt. Het composteerproces kan voorafgegaan worden door een anaerobe vergistingsstap;
18° recyclagepark : een met toepassing van titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid vergunde inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde gesorteerde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
19° dierlijke en plantaardige vetten en oliën : alle eetbare dierlijke of plantaardige oliën en vetten, en een mengsel ervan, die geschikt zijn om aangewend te worden bij het frituren van voedingsmiddelen, als vermeld in het koninklijk besluit van 22 januari 1988 betreffende het gebruik van eetbare oliën en voedingsvetten bij het frituren van voedingsmiddelen, door huishoudens of professionele gebruikers;
20° digestaat : het eindproduct van de anaerobe vergisting van selectief ingezameld organisch-biologisch afval, eventueel samen met mest of energiegewassen, met inbegrip van de nabehandeling;
21° drukwerk : dagbladen, weekbladen, maandbladen, tijdschriften, periodieken, gratis regionale pers, gratis publicaties, telefoongidsen en reclamedrukwerk die verdeeld worden in het Vlaamse Gewest;
22° eindverkoper : iedere natuurlijke persoon of rechtspersoon die in het Vlaamse Gewest producten te koop aanbiedt aan de consument;
23° elektrische en elektronische apparatuur, afgekort EEA: apparaten die om naar behoren te werken, afhankelijk zijn van elektrische stromen of elektromagnetische velden en apparaten voor het opwekken, overbrengen en meten van die stromen en velden, die bedoeld zijn voor gebruik met een spanning van maximaal 1000 volt bij wisselstroom en 1500 volt bij gelijkstroom en die onderworpen zijn aan de aanvaardingsplicht, vermeld in artikel 3.4.4.1;
23° /1 elektronische melding: elke melding die voldoet aan de voorwaarden, vermeld in artikel 2281 van het Burgerlijk Wetboek, via de elektronische webloketten op de website van de OVAM;
24° EURAL-code : een code uit de lijst van afvalstoffen, vermeld in bijlage 2.1;
25° financieringsovereenkomst: een lenings-, lease-, huur- of afbetalingsovereenkomst of een regeling met betrekking tot enig product, ongeacht of volgens die overeenkomst of regeling, dan wel volgens een aanvullende overeenkomst of regeling, eigendomsoverdracht van het product zal of kan plaatsvinden;
25° /1 folies: folies die worden gebruikt als secundaire verpakking of tertiaire verpakking;
25°/2 gehalte gerecycleerde kunststoffen, uitgedrukt in procent: het gehalte aan gerecycleerde kunststoffen in een materiaal of product wordt bepaald als de verhouding van de massa gerecycleerde kunststoffen tot de totale massa kunststoffen in het materiaal of product, vermenigvuldigd met 100;
25°/3 gemengd bouw- en sloopafval: de fractie van het bouw- en sloopafval die niet gescheiden wordt aangeboden of ingezameld;
```

### flemish-vlarema-2012 p-aa31101884c11e8409b33408 (cited by lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
26° geneeskundige of diergeneeskundige behandeling : elke behandeling, met of zonder instrumenten, die erop gericht is de lichamelijke en de geestelijke gezondheid van de mens of van het dier te bevorderen of te controleren. Medisch onderzoek in laboratoria en alle behandelingen in mortuaria, in onderzoeksinrichtingen, in bloedtransfusiecentra en in instellingen voor forensische geneeskunde worden ook als een geneeskundige of diergeneeskundige behandeling beschouwd;
27° geneeskundige praktijk : elke praktijk of groepspraktijk van een arts, tandarts, dierenarts of van een andere zelfstandige beoefenaar van een geneeskundig beroep, waar geneeskundige of diergeneeskundige behandelingen worden verstrekt of die de basis vormt voor de niet-georganiseerde thuisverzorging, alsook alle organisaties voor thuisverzorging, alle dierenklinieken en alle instellingen voor verzorging, vermeld in 43°, en alle andere psychiatrische ziekenhuizen dan de psychiatrische ziekenhuizen, vermeld in 42° ;
28° gerecycleerde brokken : brokken die afkomstig zijn van afgebroken, al dan niet gewapende betonmassieven, of van herwonnen steen of herwonnen bewerkte breuksteen, of van afgebroken baksteenmassieven;
29° gerecycleerde granulaten : granulaten die ontstaan door mechanische behandeling van anorganisch materiaal dat afkomstig is van bouwkundige constructies, zoals betongranulaat, asfaltgranulaat, menggranulaat,
metselwerkgranulaat, gerecycleerde brokken, brekerzand van asfalt, brekerzeefzand, sorteerzeefgranulaat en sorteerzeefzand en die gecertificeerd zijn volgens het eenheidsreglement gerecycleerde granulaten;
30° gft-afval: het keuken- en tuinafval dat afkomstig is van het gescheiden ingezamelde organische deel van het huishoudelijk afval. Het omvat composteerbaar keukenafval en etensresten en het gedeelte van het tuinafval dat bestaat uit niet-houtig, fijn materiaal;
31° gratis publicaties : elk drukwerk dat gratis verspreid wordt en dat geen reclamedrukwerk of gratis regionale pers is;
32° gratis regionale pers : alle drukwerk met vast verschijningsritme dat gratis verspreid wordt, met uitsluiting van het drukwerk dat uitgaat van een adverteerder of een daartoe opgerichte groep van adverteerders, waarin op jaarbasis minimaal 30 % van de gedrukte oppervlakte besteed wordt aan artikelen met algemene informatie;
33° groenafval : het composteerbaar organisch afval dat onder meer vrijkomt in tuinen, plantsoenen, parken, oevers van waterlopen en wegbermen en natuurgebieden;
34° grofvuil : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding, en de vergelijkbare afvalstoffen die door hun omvang, hun aard of hun gewicht niet in de recipiënt voor huisvuilophaling kunnen worden geborgen en die huis aan huis worden ingezameld, alsook de restfractie die overblijft voor verbranden of storten na aanbieding in het recyclagepark;
35° grondstoffen : bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
36° grondstoffenproducent : elke natuurlijke persoon of rechtspersoon waarvan de activiteit bijproducten of materialen die het einde van de afvalfase hebben bereikt, voortbrengt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
37° grondstoffengebruiker : elke natuurlijke of rechtspersoon die bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het materialendecreet, inzet in zijn procesvoering;
38° ...;
39° ...;
40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;
40° /1 huishoudelijk restafval: de fractie van huishoudelijke afvalstoffen die niet selectief wordt aangeboden of ingezameld, inclusief niet-selectief ingezameld afval van straatvuilnisbakjes in beheer van de gemeenten of intergemeentelijke samenwerkingsverbanden, alsook het straat- en veegvuil en het afval van het opruimen van sluikstorten;
40° /2 in hoofdzaak residentiële gebouwen: gebouw of gebouwen waarvan de woonfunctie ten minste zesenzestig procent omvat van het totale betrokken bouwvolume; het betrokken bouwvolume is de som van de bouwvolumes van alle gebouwen opgenomen in dezelfde omgevingsvergunning;
41° ingedeelde inrichting : een inrichting waar een activiteit wordt uitgeoefend die is opgenomen in de indelingslijst, vermeld in 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
42° instelling voor geneeskunde : alle openbare en private ziekenhuizen, met uitzondering van de psychiatrische ziekenhuizen, alle poliklinieken, alle vaste of mobiele instellingen en eenheden of inrichtingen die geneeskundige behandelingen verstrekken aan ambulante of bedlegerige patiënten, alle psychiatrische ziekenhuizen op de campus van een ziekenhuis die behoren tot dezelfde inrichtende macht, alle rust- en verzorgingstehuizen op de campus van een ziekenhuis en die behoren tot dezelfde inrichtende macht en niet onder de erkenning van een rusthuis vallen, alle psychiatrische verzorgingstehuizen die gelegen zijn op de campus van een ziekenhuis en behoren tot dezelfde inrichtende macht, alle laboratoria en onderzoeksinrichtingen die, intern of extern aan een instelling verbonden, voor die instellingen en voor geneeskundige praktijken onderzoeken verrichten, alle laboratoria van de farmaceutische nijverheid, alle mobiele of vaste bloedtransfusiecentra, alle mortuaria waar lijkverzorging wordt uitgevoerd, en alle instellingen voor forensische geneeskunde;
```

### flemish-vlarema-2012 p-36a3d93033e508f43fe5eac7 (context by lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
43° instelling voor verzorging : alle andere rust- en verzorgingstehuizen dan de rust- en verzorgingstehuizen, vermeld in 42°, alle rusthuizen, al dan niet met rvt-woongelegenheid, alle dagverzorgingscentra en alle andere psychiatrische verzorgingstehuizen dan de psychiatrische verzorgingstehuizen, vermeld in 42° ;
44° inzamelaar : de natuurlijke persoon of rechtspersoon die overgaat tot de inzameling van afvalstoffen;
44° /1 keukenafval en etensresten: alle voedselresten, met inbegrip van afgewerkte bak- en braadolie afkomstig van restaurants, cateringfaciliteiten en keukens, met inbegrip van centrale keukens en keukens van huishoudens;
45° kga : klein gevaarlijk afval van huishoudelijke oorsprong en van vergelijkbare bedrijfsmatige oorsprong als vermeld in punt 54°;
46° kringloopcentrum : een door de OVAM erkende rechtspersoon die over een inzamelingsdienst, sortering en verkoopsruimte beschikt en die in een binnen zijn erkenning afgebakend verzorgingsgebied potentieel herbruikbare goederen inzamelt, opslaat, sorteert, herstelt en verkoopt met producthergebruik als doel;
47° kunststof: een polymeer in de zin van artikel 3, lid 5, van Verordening (EG) nr. 1907/2006 van 18 december 2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, waaraan additieven of andere stoffen kunnen zijn toegevoegd en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt;
48° landbouwfolie : kunststoffolie die wordt gebruikt in het kader van een landbouw, tuinbouw- of veeteeltactiviteit, met uitzondering van verpakkingen als vermeld in het samenwerkingsakkoord van 4 november 2008 betreffende de preventie en het beheer van verpakkingsafval;
49° ...;
50° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
50° /1 matrassen: producten die bestemd zijn om op te slapen en te rusten, die geschikt zijn voor het gebruik door de mens voor een lange periode, die bestaan uit een sterke hoes, gevuld met kernmaterialen, en die kunnen worden geplaatst op een bestaande ondersteunende bedstructuur, inclusief toppers. Een topper is een dunne matras die bovenop de normale matras wordt gelegd;
51° medisch afval : een bijzondere afvalstof die bestaat uit alle afvalstoffen, ongeacht de aard, het voorkomen of de samenstelling, die afkomstig zijn van geneeskundige of diergeneeskundige behandelingen;
52° menggranulaat : granulaat dat afkomstig is van het breken van metselwerk en beton, zodat het mengsel een minimaal gehalte aan beton bevat;
53° meststof of bodemverbeterend middel : elke stof waaraan een specifieke werking ter bevordering van de plantaardige productie wordt toegeschreven als vermeld in de federale wetgeving betreffende de handel in meststoffen en bodemverbeterende middelen en teeltsubstraten;
54° met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen : bedrijfsafvalstoffen van vergelijkbare aard, samenstelling en hoeveelheid als huishoudelijke afvalstoffen, die ontstaan ten gevolge van activiteiten die van dezelfde aard zijn als activiteiten van de normale werking van een particuliere huishouding;
55° metselwerkgranulaat : granulaat dat afkomstig is van het breken van metselwerk;
56° milieutechnische eenheid : de milieutechnische eenheid, vermeld in artikel 1.1.2 van titel II van het VLAREM;
57° decreet betreffende de omgevingsvergunning : het decreet van 25 april 2014 betreffende de omgevingsvergunning;
58° minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
59° niet-vormgegeven bouwstof : bouwstof die niet aan alle criteria van een vormgegeven bouwstof voldoet;
60° olie : alle soorten smeerolie of industriële olie, op minerale, synthetische, plantaardige of dierlijke basis, in het bijzonder olie voor verbrandingsmotoren, transmissiesystemen, alsook olie voor machines, turbines, warmteoverdracht en hydraulische systemen met uitzondering van pcb-oliën;
```

### flemish-vlarema-2012 p-0356f74ee647624047d716e0 (cited by lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
60° /1 onlinemarktplaats: een digitaal platform, portaal of een enig ander gelijkaardig elektronisch middel, applicatie of dienst, die een verkoper in staat stelt een overeenkomst op afstand, in de zin van artikel I.8, 15° van het Wetboek van economisch recht, af te sluiten met gebruikers van de onlinemarktplaats;
60° /2 opvulling: een handeling voor nuttige toepassing waarbij niet-gevaarlijk afval wordt gebruikt voor het herstel van uitgegraven terreinen of voor civieltechnische toepassingen bij de landschapsaanleg. Afval dat wordt gebruikt voor opvulling moet dienen ter vervanging van niet-afvalmaterialen, geschikt zijn voor de voornoemde doelen en worden beperkt tot de hoeveelheid die strikt noodzakelijk is om die doelen te bereiken;
61° organisch-biologische afvalstoffen : groenafval, gft-afval of organisch-biologische bedrijfsafvalstoffen;
61° /1 organisch-biologisch bedrijfsafval: het organisch-biologisch afval van bedrijven, met inbegrip van keukenafval en etensresten en levensmiddelenafval;
62° oude en vervallen geneesmiddelen : restanten van geneesmiddelen als vermeld in artikel 1 van de wet van 25 maart 1964 op de geneesmiddelen, met uitzondering van artikel 1bis van die wet, die farmaceutische specialiteiten zijn, en die aan een particulier werden verstrekt en waarvan hij zich ontdoet, wil ontdoen of moet ontdoen. Een specialiteit is elk vooraf bereid geneesmiddel dat onder een speciale benaming en in een bijzondere verpakking in de handel wordt gebracht;
63° pcb-houdend apparaat : elk toestel dat pcb's bevat of heeft bevat, zoals transformatoren, condensatoren, recipiënten die resthoeveelheden bevatten, en dat niet is gereinigd. Tenzij redelijkerwijs het tegendeel kan worden aangenomen, worden toestellen die mogelijk pcb's bevatten als pcb-houdende apparaten beschouwd;
64° pcb's : polychloorbifenylen, polychloorterfenylen, monomethyltetrachloordifenylmethaan, monomethyldichloordifenylmethaan, monomethyldibroomdifenylmethaan en alle mengsels waarvan het totale gehalte aan de bovenvermelde stoffen hoger is dan 0,005 gewichtsprocent;
65° percentage van hergebruik en recyclage : het percentage van het gewicht aan afvalstoffen, onderverdeeld per materiaalsoort als vermeld in artikel 3.4.4.5, die tot grondstof gerecycleerd worden, vermeerderd met de apparatuur, onderverdeeld per materiaalsoort, die wordt voorbereid voor hergebruik, ten opzichte van het totale gewicht van de overeenkomstige materiaalsoort van de afgedankte elektrische en elektronische apparatuur die werd ingezameld;
66° plastic: een polymeer in de zin van artikel 3, lid 5, van Verordening (EG) nr. 1907/2006 van 18 december 2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, waaraan additieven of andere stoffen kunnen zijn toegevoegd en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt;
67° pmd-afval: afval van alle plastic verpakkingen, metalen verpakkingen en drankkartons bestemd voor gebruik door huishoudens of vergelijkbaar bedrijfsmatig gebruik, met uitzondering van afval afkomstig van klein gevaarlijk afval, en geëxpandeerd polystyreen verpakkingen voor non-food toepassingen;
68° producent: elke natuurlijke persoon of rechtspersoon die ongeacht de gebruikte verkooptechniek, met inbegrip van verkoop op afstand overeenkomstig de bepalingen van artikel I.8, 15° van het Wetboek van economisch recht:
a) is gevestigd op het grondgebied en een product vervaardigt onder zijn eigen naam of merk, of laat een product ontwerpen of vervaardigen dat hij onder zijn naam of merk op het grondgebied verhandelt of bestemt voor eigen gebruik;
b) is gevestigd op het grondgebied en een product op het grondgebied wederverkoopt of bestemt voor eigen gebruik dat door andere leveranciers is geproduceerd onder zijn eigen naam of merk. Daarbij wordt de wederverkoper niet als producent van het product aangemerkt als het merkteken van de producent, vermeld in punt a), op het product zichtbaar is;
c) is gevestigd op het grondgebied en beroepsmatig een product op de markt brengt;
d) is gevestigd buiten het grondgebied en een product via verkoop op afstand, in de zin van artikel I.8, 15° van het Wetboek van economisch recht, rechtstreeks of door gebruik van een online marktplaats, aan particuliere huishoudens of andere gebruikers dan particuliere huishoudens op het grondgebied verkoopt.
Diegene die uitsluitend voorziet in financiering op grond van of in het kader van een financieringsovereenkomst, en die de voor- en nadelen verbonden aan de eigendom niet draagt, wordt niet als producent van het product aangemerkt, tenzij hij ook optreedt als producent als vermeld in punt a) tot en met d);
69° producent van drukwerk : de uitgever of de persoon die handelt in opdracht van een buitenlandse uitgever, die drukwerk verspreidt in het Vlaamse Gewest. De uitgever is de persoon die het drukwerk laat aanmaken en die verantwoordelijk is voor de vorm en de inhoud;
70° puin : steenachtige fractie uit bouw- en sloopafval;
71° reclamedrukwerk : al het drukwerk dat minder dan vijfmaal per week verschijnt en waarin minder dan 30 % van de gedrukte oppervlakte besteed wordt aan artikelen met algemene informatie met uitzondering van flyers ter promotie van activiteiten van lokale verenigingen;
72° recyclagevoet : het percentage van het gewicht aan gerecycleerd drukwerk ten opzichte van het totale gewicht aan drukwerk dat tijdens het voorgaande kalenderjaar door om het even welke producent van om het even welk drukwerk verspreid werd in het Vlaamse Gewest;
```

### flemish-vlarema-2012 p-77b86ac4a5256143eb42db1e (context by lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
73° regeneratie van afvalolie : iedere recyclingshandeling waardoor basisoliën kunnen worden geproduceerd door raffinage van afvalolie, in het bijzonder door uit die olie de verontreinigende stoffen, oxidatieproducten en additieven te verwijderen;
74° reiniging van pcb-houdende apparaten : het geheel van werkzaamheden waardoor een pcb-houdend apparaat opnieuw gebruikt, gerecycleerd of onder veilige omstandigheden verwijderd kan worden. De vervanging, namelijk de werkzaamheden waarbij pcb's worden vervangen door een passende vloeistof die geen pcb's bevat, wordt ook als reiniging beschouwd;
74° /1 risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie : alle risicohoudende medische afvalstoffen, behalve als ze zijn opgenomen in de lijst, vermeld in bijlage 5.2.3.C;
75° ruimingsspecie : ruimingsspecie als vermeld in artikel 2, 36°, van het Bodemdecreet;
76° ...;
77° ...;
77° /1 sorteerinrichting voor bouw- en sloopafval: een vergunde inrichting voor het uitsorteren van bouw- en sloopafval via een aparte installatie. De sortering is een aparte activiteit en vindt plaats voor het eventuele breekproces;
77° /2 sluikstorten: het bewust ontwijken van de huishoudelijke afvalophaling of bedrijfsafvalophaling door afvalstoffen achter te laten of te storten op niet-reglementaire plaatsen, tijdstippen of in de foute recipiënten;
78° sorteerzeefgranulaat: gerecycleerd granulaat met d ≥ 4mm en Dmax ≤ 80 mm dat verkregen is na het uitsorteren, afzeven en kalibreren van puin met fysische verontreiniging of met asbestverdachte materialen. Het sorteerzeefgranulaat is afkomstig van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78°/1 sorteerzeefpuin: afgezeefde grove inerte puinfractie met een korrelmaat groter dan 20 mm die verkregen is na het uitsorteren van puin met fysische verontreinigingen of asbestverdachte materialen, en die afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78/1/1° stalmest: mest als vermeld in artikel 3, §5, 19°, van het Mestdecreet;
79° sorteerzeefzand: gerecycleerd granulaat met Dmax = 20 mm dat verkregen is bij het uitsorteren van puin met fysische verontreinigingen en asbestverdachte materialen, en dat afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
79° /1 thuisverzorging: de geneeskundige of diergeneeskundige behandelingen in het huis van de belanghebbende, verstrekt door de beoefenaar van een geneeskundig beroep, al dan niet in georganiseerd verband;
80° ...;
81° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
82° tussenhandelaar : iedere natuurlijke persoon of rechtspersoon die producten verdeelt aan één of meer eindverkopers of andere tussenhandelaars in het Vlaamse Gewest;
83° vergisting : gecontroleerd afbraakproces door micro-organismen van organisch-biologisch afval en ander organisch-biologisch materiaal in afwezigheid van zuurstof waardoor biogas en een gehomogeniseerd product (het digestaat) worden gevormd;
83°/0 verordening (EU) 2023/1542: verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
83°/0/1 verordening (EU) 2024/1157: verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
83°/0/2 verordening (EU) 2019/1020: verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011.
```

### flemish-vlarema-2012 p-c8d54c48a933c041df3713af (context by lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
De OVAM stuurt aan de verschillende overheden die belast zijn met de bescherming van het leefmilieu, de bescherming van de veiligheid van de werknemers en van de bevolking, op verzoek, een afschrift of een gedeeltelijk afschrift van de inventarissen, vermeld in artikel 5.2.8.1, eerste lid. De verstrekte gegevens kunnen alleen worden aangewend voor het doel waarvoor ze werden aangevraagd.
```

### flemish-vlarema-2012 p-c5b6bd54ce2227a44c9f78ec (cited by lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
Apparaten en onderdelen van toestellen die minder dan 1 liter pcb's bevatten, moeten worden verwijderd op het einde van hun gebruiksduur.
```

### flemish-vlarema-2012 p-205b4fe2d1eedc4aa2055279 (context by lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd)

```text
Afgedankte elektrische en elektronische apparatuur en andere toestellen die pcb-houdende onderdelen kunnen bevatten moeten zo verwerkt worden dat de pcb-houdende onderdelen selectief worden gedemonteerd en voor verwerking worden afgevoerd naar een inrichting die overeenkomstig de toepasselijke milieuwetgeving dergelijke pcb-houdende afvalstoffen mag verwerken. Onderdelen die mogelijk pcb's bevatten, moeten worden beschouwd als pcb-houdende onderdelen.
```

### flemish-nonresidential-energy-guidance p-7a080dff007baf40de1a3cb0 (context by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
Gedaan met laden. U bevindt zich op: Regelgeving voor niet-residentiële gebouwen Wat is het EPC NR?
Regelgeving voor niet-residentiële gebouwen
Voor niet-residentiële gebouwen streeft Vlaanderen naar koolstofneutraliteit tegen 2050. Om dat doel te bereiken zijn verplichtingen ingevoerd die grondige renovaties noodzakelijk maken. De verplichtingen en maatregelen voor niet-residentiële gebouwen gelden per gebouweenheid.
Verplichtingen
Er gelden meerdere verplichtingen voor niet-residentiële gebouwen.
EPC-plicht
De EPC-plicht houdt in dat er een EPC NR aanwezig moet zijn. De verplichting geldt voor eigenaars van gebouweenheden die als hoofdbestemming ‘niet-residentieel’ hebben.
De verplichting zal stap voor stap verscherpen tot elke grote niet-residentiële gebouweenheid in 2026 over een EPC beschikt, ook zonder dat het overgedragen of verhuurd wordt.
De overheid en publieke organisaties hebben een voorbeeldfunctie en zet daarom enkele stappen al vroeger.
Stap 1/52023
EPC NR verplicht bij notariële overdrachten en verhuur
De aanwezigheid van een EPC NR is verplicht bij verhuur en bij alle vormen van notariële overdracht in volle eigendom (open definitie) (bijv. verkoop)
Bij het te koop en te huur stellen, moeten een aantal elementen uit het EPC vermeld worden in advertenties of bekendmakingen waarin de gebouweenheid te koop of te huur wordt aangeboden. De verplichte vermelding van EPC-gegevens in advertenties geldt voor eigenaars, maar evenzeer voor makelaars, notarissen…
Op het moment van de overdracht (uiterlijk op de datum van het verlijden van de akte of het vestigen van het opstalrecht of de erfpacht), moet het EPC NR aan de nieuwe eigenaar of nieuwe huurder bezorgd zijn.
Let op: deze verplichting geldt enkel als een volledige gebouweenheid wordt verkocht, overgedragen of verhuurd. Als slechts een deel van een gebouweenheid verhuurd wordt (bv. een kleine kantoorruimte in een kantoorgebouw) moet geen EPC NR worden opgemaakt.
Stap 1/12024
EPC NR verplicht voor alle publieke en overheidsgebouwen
Sinds 1 januari 2024 moeten alle gebouweenheden van publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen.
Het EPC Publiek kan dus niet langer gebruikt worden om aan de verplichtingen voor publieke gebouwen te voldoen. Voor publieke gebouwen met een bruikbare vloeroppervlakte groter dan 250m² geldt bovendien een uithangplicht.
Stap 1/12025
```

### flemish-nonresidential-energy-guidance p-0d44efd78f554f65197013ac (cited by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
EPC NR verplicht voor alle niet-residentiële gebouweenheden groter dan 1000m²
Sinds 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur.
Stap 1/12026
EPC NR verplicht voor alle grote niet-residentiële gebouweenheden
Sinds 1 januari 2026 moet elke grote niet-residentiële gebouweenheid over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur.
Minimale labelplicht
De minimale labelplicht houdt in dat gebouweenheden een minimaal energielabel moeten behalen en dat kunnen aantonen met een EPC NR.
Stap 1/12028
Minimaal label E voor publieke en overheidsgebouwen
Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Stap 1/12030
Minimaal label E voor elke grote niet-residentiële gebouweenheid
Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Renovatieverplichting
De renovatieverplichting die sinds 1 januari 2022 geldt, was een eerste stap richting de langetermijndoelstelling (koolstofneutraliteit). Zo moet elke niet-residentiële gebouweenheid binnen de 5 jaar na verkoop en andere overdrachten, en bij erfpacht en opstalrecht, verplicht aan een aantal energiebesparende maatregelen voldoen. De verplichting bestaat uit twee onderdelen: een minimaal maatregelenpakket en een minimaal te behalen energielabel. Aan beiden moet worden voldaan.
Uit het EPC NR kunt u afleiden welke aanpassingen nodig zijn om te voldoen aan de renovatieverplichting.
Gebouwautomatisering- en controlesysteem
Niet-residentiële gebouwen met een verwarmingssysteem en/of een airconditioningsysteem van meer dan 290 kW, moeten uiterlijk op 31 december 2025 over een gebouwautomatisering en -controlesysteem beschikken.
Uitzonderingen
Om te voorkomen dat gebouwen die gesloopt worden nog een EPC moeten laten opmaken, voorziet de Vlaamse overheid in een uitzondering op de algemene EPC-plicht (aanwezigheid EPC en minimaal label). Gebouwen waarvoor een sloopvergunning werd verleend, krijgen een vrijstelling van deze verplichtingen. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen vijf jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht. Bij alle notariële overdrachten blijft een EPC NR nodig.
```

### flemish-nonresidential-energy-guidance p-8371c6e7206c456ee5682a9b (context by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
Er is geen uitzondering voorzien op de algemene EPC-plicht voor beschermde gebouwen. Dus ook voor gebouwen die beschermd zijn (monument, stads- dorpsgezicht,...) moet een EPC NR worden opgemaakt.
Nieuwbouweenheden
Nieuwe eenheden met een geldig EPC Bouw kunnen dat EPC Bouw gebruiken om te voldoen aan de EPC-verplichting.
Merk op: een eenheid die voldoet aan de nieuwbouweisen, voldoet niet automatisch aan het minimale label voor het EPC NR. Dat laatste kan immers alleen aangetoond worden op basis van gebruiksgegevens, welke voor een nieuw gebouw niet bekend zijn.
Geldigheid
Een EPC van een niet-residentiële gebouweenheid is maximaal 5 jaar geldig.
Het EPC NR vervalt:
als de gebouweenheid van bestemming verandert (bijvoorbeeld van niet-residentieel naar wonen of industrie)
als een nieuw EPC wordt ingediend.
Regelgeving
Energiebesluit - Titel IX, Hoofdstuk II, Afdeling IIopent in nieuw venster
Energiebesluit - Titel IX, Hoofdstuk II, Afdeling II Energiebesluit - Titel IX, Hoofdstuk II, Afdeling II
Blijf op de hoogte
Schrijf u in op de EPC-nieuwsbrief
EPC-nieuwsbrieven
Info per energiedeskundige
Energiedeskundige type A
Energiedeskundige type D
Snel naar
EPC-regelgeving
```

### flemish-energy-decree-2009 p-44a619b4a2c3fb9d46eefa4b (context by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
§ 3. De verslaggever stelt vanaf zijn aanstelling tot bij de indiening van de EPB-aangifte een technisch EPB-dossier samen. Het technisch EPB-dossier geeft een overzicht van de tijdens de werken genomen maatregelen met de bijhorende bewijsstukken. Op basis van het technisch EPB-dossier stelt de verslaggever de uiteindelijke EPB-aangifte op.
Het technisch EPB-dossier kan volledig in elektronisch formaat zijn. Het wordt vijf jaar bewaard door de verslaggever en kan opgevraagd worden door het VEKA.
```

### flemish-energy-decree-2009 p-919799b66148ab8069308a60 (cited by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen. Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW.
De gebouwautomatisering en -controlesystemen, vermeld in het eerste lid, kunnen ten minste:
1° het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;
2° de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;
3° communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;
4° de binnenmilieukwaliteit monitoren.
De Vlaamse Regering kan uitzonderingen bepalen voor gevallen waar het technisch of economisch niet haalbaar is om gebouwen van gebouwautomatisering en -controlesystemen te voorzien.
De Vlaamse Regering kan voor bepaalde gebouwen die voldoen aan de voorwaarden, vermeld in het eerste en tweede lid, vrijstellingen bepalen met betrekking tot verplichtingen aangaande regelmatige keuringen van:
1° de toegankelijke delen van verwarmingssystemen of van gecombineerde ruimteverwarmings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW;
2° de toegankelijke delen van airconditioningsystemen of gecombineerde airconditionings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW.
De Vlaamse Regering kan bepalen hoe het nominaal vermogen berekend wordt en kan nadere vereisten bepalen voor een systeem voor gebouwautomatisering en -controle.
De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw of installatie opleggen dat het gebouw over een systeem voor gebouwautomatisering en -controle beschikt.
```

### flemish-energy-decree-2009 p-447b7af81a86b2a8b60d5abe (context by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken. De Vlaamse Regering kan een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
Het energieprestatiecertificaat bevat referentiewaarden op basis waarvan de energieprestaties van het gebouw kunnen worden beoordeeld en vergeleken met die van andere gebouwen. In het energieprestatiecertificaat worden ook aanbevelingen opgenomen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of tips voor goed gebruikersgedrag.
De Vlaamse Regering bepaalt de berekeningsmethode, de verdere inhoud en de vorm van het energieprestatiecertificaat.
De Vlaamse Regering kan ook nadere regels vastleggen voor de labeling van gebouwen, gebouweenheden of groepen van gebouwen en gebouweenheden. De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen. De Vlaamse Regering kan daarbij een onderscheid maken naar type van gebouw of gebouweenheid.
De geldigheidsduur van een energieprestatiecertificaat kan niet langer zijn dan tien jaar. De Vlaamse Regering bepaalt de gevallen waarin een energieprestatiecertificaat kan worden ingetrokken of aangepast.
```

### flemish-energy-decree-2010 p-a3e79ad7243c52a2bbc1ad26 (context by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in afdeling I of afdeling II, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht van bestemming wijzigt, gelden in afwijking van artikel 9.3.1 en 9.3.4 de volgende minimale energieprestatieniveaus:
1° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen en collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
2° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
3° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
4° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
5° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
6° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
7° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
8° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen of collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
9° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een klein niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
10° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een groot niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een kleine niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
11° het residentiële gebouw of de residentiële gebouweenheid, of het niet-residentiële gebouw of de niet-residentiële gebouweenheid ondergaat een bestemmingswijziging tot een industrieel gebouw of een gebouw van een landbouwgebouw dat niet voor bewoning bestemd is: geen minimaal energieprestatieniveau.
De gebouwen en gebouweenheden, vermeld in het eerste lid, 1° tot 10°, beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat dat betrekking heeft op de nieuwe bestemming van het gebouw of gebouweenheid, en dat slaat op het hele gebouw of gebouweenheid.
```

### flemish-energy-decree-2010 p-cb4d0d876dfbd7e6d42cfe18 (cited by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
De eisen, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, zijn niet van toepassing op gebouwen die beschikken over maar één van de volgende drie installaties:
1° ruimteverwarming;
2° ruimtekoeling;
3° ventilatie.
Het nominaal vermogen van een verwarmings- of koelinstallatie, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, wordt bepaald als de som van nominale thermische vermogens van de opwekkers die hydraulisch of koeltechnisch verbonden zijn. De minister legt de berekeningswijze van het nominaal vermogen vast.
De verplichtingen zoals vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009 worden opgelegd aan respectievelijk de eigenaar of de houder van het zakelijk recht van de verwarmingssystemen, gecombineerde ruimteverwarmings- en ventilatiesystemen, airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen. Behoudens tegenbewijs wordt de eigenaar of de houder van het zakelijk recht van het gebouw, geacht de eigenaar van de systemen te zijn.
De minister kan vereisten bepalen waaraan een systeem voor gebouwautomatisering en –controle moet voldoen.
```

### flemish-energy-decree-2010 p-1c703115fa52a9af372800f9 (context by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
§ 1. Als inbreuken op de regelgeving worden vastgesteld of als blijk wordt gegeven van kennelijke onbekwaamheid, kan het VEKA de erkenning als energiedeskundige type A of type D schorsen of intrekken. Het VEKA brengt de erkende energiedeskundige per aangetekende brief op de hoogte van zijn voornemen. De betrokken energiedeskundige kan vragen om gehoord te worden, waarna het VEKA zijn beslissing per aangetekende brief aan de energiedeskundige bezorgt.
Gedurende de periode dat de energiedeskundige door het VEKA geschorst is, wordt hem de toegang tot de energieprestatiecertificatendatabank, de certificatiesoftware residentieel of de certificatiesoftware niet-residentieel ontzegd en heeft de geschorste energiedeskundige enkel leesrecht in de energieprestatiecertificatendatabank wat betreft de door hem opgemaakte energieprestatiecertificaten. Als het VEKA beslist om een energiedeskundige te schorsen wegens kennelijke onbekwaamheid of inbreuken op de regelgeving betreffende de opmaak van het energieprestatiecertificaat, krijgt die energiedeskundige pas weer toegang tot de energieprestatiecertificatendatabank en de certificatiesoftware residentieel of de certificatiesoftware niet-residentieel na het uitzitten van de schorsing en als hij slaagt voor een door of namens het VEKA georganiseerd examen.
Als het VEKA beslist om de erkenning in te trekken wordt de energiedeskundige de toegang tot de energieprestatiecertificatendatabank, de certificatiesoftware residentieel of de certificatiesoftware niet-residentieel definitief ontzegd. Hij behoudt evenwel leesrecht in de energieprestatiecertificatendatabank wat betreft de door hem opgemaakte energieprestatiecertificaten.
Als de energiedeskundige een rechtspersoon is, kan het VEKA de sancties, vermeld in deze paragraaf, opleggen aan een of meer van de natuurlijke personen, vermeld in artikel 8.1.1/1.
§ 1/1. Onverminderd paragraaf 1 kan het VEKA energiedeskundigen die herhaaldelijk of ernstige fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het VEKA georganiseerd examen. Als een energiedeskundige die door het VEKA verplicht is om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het VEKA georganiseerd examen, binnen die voormelde termijn niet slaagt, wordt hij automatisch geschorst, wordt hem de toegang ontzegd tot de energieprestatiecertificatendatabank en heeft de geschorste energiedeskundige alleen leesrecht in de energieprestatiecertificatendatabank voor de energieprestatiecertificaten die hij zelf heeft opgemaakt. De geschorste energiedeskundige krijgt pas weer toegang tot de energieprestatiedatabank als hij slaagt voor een door of namens het VEKA georganiseerd examen.
Als de energiedeskundige een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste lid, opleggen aan een of meer van de natuurlijke personen, vermeld in artikel 8.1.1/1.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-aa5513ed399734a7878dad1e (context by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
Artikel 78. ( 01/01/2026 - ... )
In artikel 9.3.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 juli 2022, wordt het woord “vijf” telkens vervangen door het woord “zes”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-387e9b784799e5769207b266 (cited by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
Artikel 79. ( 08/01/2026 - ... )
Aan titel IX van hetzelfde besluit wordt een hoofdstuk IV, dat bestaat uit artikel 9.4.1 toegevoegd, dat luidt als volgt:
“Hoofdstuk IV. Gebouwautomatisering en -controlesystemen
```

### flemish-energy-climate-various-provisions-2025-12-12 p-6822655290d21a123768b9a3 (context by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
Art. 9.4.1. De eisen, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, zijn niet van toepassing op gebouwen die beschikken over maar één van de volgende drie installaties:
1° ruimteverwarming;
2° ruimtekoeling;
3° ventilatie.”.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-d7dcb8c579bec0fb111fdd8d (context by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
Art. 47. In artikel 9.3.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 juli 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025, worden de woorden "notariële overdracht" vervangen door de zinsnede "verkoop, ruil, schenking of inbreng in een rechtspersoon".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-8ad35c8629c887f47aa568c6 (cited by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
Art. 48. In artikel 9.4.1 van hetzelfde besluit, ingevoegd bij het besluit van 12 december 2025 worden een tweede tot en met vierde lid ingevoegd, die luiden als volgt:
"Het nominaal vermogen van een verwarmings- of koelinstallatie, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, wordt bepaald als de som van nominale thermische vermogens van de opwekkers die hydraulisch of koeltechnisch verbonden zijn. De minister legt de berekeningswijze van het nominaal vermogen vast.
De verplichtingen zoals vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009 worden opgelegd aan respectievelijk de eigenaar of de houder van het zakelijk recht van de verwarmingssystemen, gecombineerde ruimteverwarmings- en ventilatiesystemen, airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen. Behoudens tegenbewijs wordt de eigenaar of de houder van het zakelijk recht van het gebouw, geacht de eigenaar van de systemen te zijn.
De minister kan vereisten bepalen waaraan een systeem voor gebouwautomatisering en -controle moet voldoen.".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-a9aa2053e80ace1e9da399ee (context by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
Art. 49. In artikel 11.2.1, § 1, tweede lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 april 2012 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 8 september 2017 wordt de zinsnede "als hij na het uitzitten van de schorsing slaagt voor een door of namens het VEKA georganiseerd examen." vervangen door de zinsnede "na het uitzitten van de schorsing en als hij slaagt voor een door of namens het VEKA georganiseerd examen.".
```

### flemish-vlarem-ii-1995 p-fe7223c8d77071559d2b125a (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-vlarem-ii-1995 p-fee501086fc19440841a13c0 (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-vlarem-ii-1995 p-573066ce750d2ea496e6145b (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§3. De volgende voorschriften worden met betrekking tot de opslag van gassen in acht genomen:
1° de gassen mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen;
2° de nodige voorzorgsmaatregelen worden getroffen om te vermijden dat gassen met elkaar of met andere stoffen in contact komen waarbij ofwel:
a) gevaarlijke chemische reacties kunnen plaatsvinden;
b) gassen met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
c) gassen samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-8a613ed7a2e04360c2a3b4c6 (cited by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§4. Voor de toepassing van deze afdeling worden de gevaarlijke gassen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere gassen, die niet vermeld zijn in groep 1 tot en met groep 3.
```

### flemish-vlarem-ii-1995 p-7c85f0e9aabdb92f84780e21 (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 5.17.3.1.3. (vanaf 2015-06-01)
De voorschriften, vermeld in deze afdeling, inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming blijven de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd.
```

### flemish-energy-decree-2010 p-5eb3bef47bdb76d4e93dd815 (cited by lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :
1° als voor dakisolatie de minimale R-waarde van 0,75 m2K/W niet gehaald wordt op de datum van het verlijden van de authentieke akte, wordt dakisolatie met een maximale U-waarde van 0,24 W/m2K geplaatst;
2° aanwezig enkel glas wordt vervangen door beglazing met een maximale U-waarde 1 W/m2K;
3° aanwezige centrale warmteopwekkers die deel uitmaken van een installatie voor ruimteverwarming die ouder dan vijftien jaar zijn op de datum van het verlijden van de authentieke akte, worden vervangen door een nieuwe warmteopwekker, tenzij kan worden aangetoond dat de installatie voor ruimteverwarming aan de minimale installatie-eisen voor renovatie, zoals beschreven in Bijlage XII van dit besluit, voldoet. Als er een aardgasnet aanwezig is in de straat, mag daarbij geen nieuwe stookolieketel geplaatst worden.
4° Koelinstallaties die ouder zijn dan vijftien jaar op de datum van het verlijden van de authentieke akte en gebruik maken van koelmiddelen op basis van ozonlaagafbrekende stoffen, zoals omschreven in titel II, hoofdstuk 1.1, artikel 1.1.2 van het VLAREM of gebruik maken van koelmiddelen met een GWP-waarde van minstens 2500, berekend volgens de methodiek vastgelegd in bijlagen I, II en IV van EU-verordening 517/2014, worden verplicht vervangen door koelinstallaties die geen gebruik maken van dergelijke koelmiddelen.
Niet-residentiële eenheden die deel uitmaken van een groter gebouw waarbij niet alle eenheden worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen alleen voor de individuele onderdelen van die eenheid aan de verplichtingen, vermeld in het eerste lid. Verschillende niet-residentiële eenheden die samen een niet-residentieel gebouw vormen en waarbij het gebouw in totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen voor alle onderdelen aan de verplichtingen, vermeld in het eerste lid.
Niet-residentiële gebouwen en niet-residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat niet-residentiële gebouwen of een energieprestatiecertificaat bij de bouw, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid. In geval het gaat over kleine niet-residentiële eenheden komt ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat residentiële gebouwen in aanmerking.
```

### flemish-energy-decree-2010 p-2163353dacfe20a89d31ad49 (cited by lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
§2. Naast de verplichtingen vermeld in paragraaf 1 behalen kleine niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon en waarbij de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2022, bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of residentiële gebouwen met een minimaal energieprestatielabel C, afhankelijk van de bestemming van de gebouweenheid.
In afwijking van het eerste lid behaalt elke kleine niet-residentiële eenheid het volgende minimaal energieprestatielabel:
1° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label D als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
2° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2028:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
3° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2035:
a) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
4° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2040:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
5° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2045:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is.
```

### flemish-energy-decree-2010 p-ee957b3fdd557d6fbe00279c (context by lk-ffc94f5c-fdc7-4a45-aae4-585209748dc7)

```text
§ 5. Als bij de controle, vermeld in artikel 13.1.4 van het Energiedecreet van 8 mei 2009, blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, vervalt het energieprestatiecertificaat bouw in kwestie. Als een nieuwe EPB-aangifte wordt ingediend, wordt ook een nieuw energieprestatiecertificaat bouw verstrekt.
```

