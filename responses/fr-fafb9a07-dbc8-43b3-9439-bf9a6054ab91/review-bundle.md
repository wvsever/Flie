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
  "seconds": 15.0,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 }
]
```

## lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1

- inputSha256: `d7023257de8079db7ba2a360b828b0320d534e7daac26fe7b5eafd3854ad6632`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-e330c2f301946885529868c7 (context), flemish-energy-decree-2010/p-8b96a4e8fc53106f21a3956f (cited), flemish-energy-decree-2010/p-628195a9b5698b859f4e8212 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1","kind":"prohibition","title":"Energiebesluit art. 6.4.1/6, § 7 (version 1 July 2025 to 31 December 2026, kept by art. 66 of the decree of 29 May 2026 for art. 6.4.1/5/2, §§ 1, 2 and 4 applications made before 1 January 2027): invoices counted for a premium or housing allowance applied for before 1 July 2025 do not count for a similar premium","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-8b96a4e8fc53106f21a3956f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een premie als vermeld in deze onderafdeling, of een tegemoetkoming als vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht vóór 1 juli 2025, te berekenen, en waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling."},{"id":"e2","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."}],"actor":{"text":"Applicant for a premium under the subsection of the Energiebesluit that contains art. 6.4.1/6.","evidenceIds":["e1"]},"action":{"text":"Invoices, or parts of invoices, that were taken into account to calculate a premium under this subsection, or an allowance (tegemoetkoming) under book 5, part 5, title 3, chapter 1, of the Besluit Vlaamse Codex Wonen van 2021 as in force before 1 July 2025, where that application was submitted before 1 July 2025, are not eligible for a similar premium under this subsection.","evidenceIds":["e1"]},"conditions":[{"text":"The earlier premium or allowance application was submitted before 1 July 2025 (strictly before that date), and the invoices or invoice parts were taken into account to calculate it.","evidenceIds":["e1"]}],"timing":[{"text":"Version in force from 1 July 2025 to 31 December 2026. Art. 66 of the Flemish government decree of 29 May 2026 keeps art. 6.4.1/5/2 and art. 6.4.1/6 as in force on 31 December 2026 applicable to applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027; other applications from 1 January 2027 fall under the successor version (held in lk-ffd6353d-e799-4525-a826-e03746455450), whose § 7 has the same wording.","evidenceIds":["e1","e2"]}],"limitations":["Archived article 6.4.1/6., publisher version 1527401, recorded start 2025-07-01T00:00:00, recorded end 2026-12-31T00:00:00; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement.","The quoted version is replaced by a later version; see successor lk-ffd6353d-e799-4525-a826-e03746455450. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md.","Art. 66 of the decree of 29 May 2026 keeps this version of art. 6.4.1/6 (with art. 6.4.1/5/2) applicable to applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027; for other applications the successor applies from that date.","No relationship to the successor record is added: the graph has no version-succession edge, and SUPERSEDES would wrongly mark this version as no longer applicable while art. 66 keeps it for the listed applications.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-energy-climate-amending-decree-2026-05-29 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 6.4.1/6; the rule itself refers to applications before 1 July 2025."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1","e2"],"note":"Exclusive: the archived version ends on 31 December 2026. The version from 1 January 2027 has the same § 7 (lk-ffd6353d-e799-4525-a826-e03746455450), so the restriction itself continues."},"transitional":[{"text":"This version stays applicable to applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027 (art. 66 of the decree of 29 May 2026).","evidenceIds":["e2"]}],"verifiedOn":"2026-12-24"}}
```

## lk-8fc31a2b-0ba8-4166-9eee-ce0d9dda0b7d

- inputSha256: `3bf6d81f6f9c193f4528331b1a9ba86c4963d998fcc0c210e21654a11b080181`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-d059c3ee5c305f964402c1ff (context), flemish-dabm-decree-1995/p-93ad8555336ac0ef889b6e32 (cited), flemish-dabm-decree-1995/p-204f9c963b228cb7009ace00 (context), flemish-dabm-decree-1995/p-902f0ae6dbff0e427b1b9c47 (context), flemish-dabm-decree-1995/p-398a6f479c714e7d4c575513 (cited), flemish-dabm-decree-1995/p-61aac7361927a334ecbfbb49 (context), flemish-dabm-decree-1995/p-5f817d48803f735081ed02fe (context), flemish-dabm-decree-1995/p-700550a09a3e6982f338896b (cited), flemish-dabm-decree-1995/p-acf7b4fc243fe828eb0d9b4c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8fc31a2b-0ba8-4166-9eee-ce0d9dda0b7d","kind":"prohibition","title":"DABM art. 16.6.3quater, first and second paragraphs (version from 12 July 2018): whoever, intentionally or through lack of foresight or care and in breach of the environmental rules, causes significant damage to an annex I habitat, a habitat of an annex II or III species or the habitat of an annex IV species of the Nature Conservation Decree within the perimeter of a definitively established special protection area (art. 36bis of that decree) is punishable by one month to five years' imprisonment and/or EUR 100 to 500,000 (intentional) or one month to three years and/or EUR 100 to 350,000 (negligent); when prosecuted administratively, an alternative administrative fine of EUR 50 to 2,000,000 applies (art. 16.6.5, from 1 April 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-93ad8555336ac0ef889b6e32","versionStart":"2018-07-12","quote":"ART. 16.6.3quater (vanaf 2018-07-12)"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-93ad8555336ac0ef889b6e32","versionStart":"2018-07-12","quote":"Wie opzettelijk, in strijd met de milieuvoorschriften, betekenisvolle schade toebrengt aan een habitat van bijlage I, een habitat van een soort van bijlage II of III, of het leefgebied van een soort van bijlage IV van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu binnen de perimeter van een definitief vastgestelde speciale beschermingszone afgebakend op grond van artikel 36bis van hetzelfde decreet wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 tot 500.000 euro of met één van die straffen alleen."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-93ad8555336ac0ef889b6e32","versionStart":"2018-07-12","quote":"Wie door gebrek aan voorzorg of voorzichtigheid in strijd met de milieuvoorschriften betekenisvolle schade toebrengt aan een habitat van bijlage I, een habitat van een soort van bijlage II of III, of het leefgebied van een soort van bijlage IV van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu binnen de perimeter van een definitief vastgestelde speciale beschermingszone afgebakend op grond van artikel 36bis van hetzelfde decreet, wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 tot 350.000 euro of met één van die straffen alleen."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-398a6f479c714e7d4c575513","versionStart":"2026-04-01","quote":"ART. 16.6.5. (vanaf 2026-04-01)"},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-398a6f479c714e7d4c575513","versionStart":"2026-04-01","quote":"De misdrijven, vermeld in deze afdeling, die bestuurlijk worden vervolgd, worden gesanctioneerd met een alternatieve bestuurlijke geldboete van 50 euro tot 2.000.000 euro."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-700550a09a3e6982f338896b","quote":"AFDELING I MISDRIJVEN"}],"actor":{"text":"Anyone (natural or legal person) who causes the damage, for example by works in or near a special protection area.","evidenceIds":["e2","e3"]},"action":{"text":"Must not, in breach of the environmental rules, cause significant damage to an annex I habitat, a habitat of an annex II or III species or the habitat of an annex IV species of the Nature Conservation Decree within the perimeter of a definitively established special protection area delimited under art. 36bis of that decree.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The damage is significant (betekenisvol), lies within the perimeter of a definitively established special protection area, is in breach of the environmental rules, and is caused intentionally or through lack of foresight or care.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Art. 16.6.3quater applies in its version from 12 July 2018 (no later version in the archived copy); art. 16.6.5 in its version from 1 April 2026.","evidenceIds":["e1","e4"]}],"quantities":[{"text":"Intentional: one month to five years' imprisonment and a fine of EUR 100 to 500,000, or one of those penalties alone.","evidenceIds":["e2"]},{"text":"Lack of foresight or care: one month to three years' imprisonment and a fine of EUR 100 to 350,000, or one of those penalties alone.","evidenceIds":["e3"]},{"text":"When prosecuted administratively (Afdeling I 'Misdrijven', art. 16.6.5, from 1 April 2026): alternative administrative fine of EUR 50 to 2,000,000.","evidenceIds":["e4","e5","e6"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","The species and habitat annexes and art. 36bis of the Nature Conservation Decree of 21 October 1997 are not archived here; which species, habitats and special protection areas are covered stays unknown in this record.","The third and fourth paragraphs of the same article (non-compliance with art. 25 § 3, 2° of the Nature Conservation Decree) are a separate offence recorded in lk-804d6d04-3f89-47a6-abfe-30f900f8a162.","The penalty ranges are those set by DABM title XVI itself, as the consolidated text states them; this record applies no Criminal Code conversion or surcharge, and none is stated in the archived DABM text. The choice between criminal and administrative prosecution and the procedure for the alternative administrative fine follow the Kaderdecreet Vlaamse Handhaving of 14 July 2023 (archived separately, not restated here). The general offence of art. 16.6.1 with arts. 16.6.5 and 16.6.6 is recorded in lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb; the Kaderdecreet default rule for alternative fines (lk-c4d3f2fb-6464-4c41-9dc6-cdd8c2ac6947, lk-75196dff-6918-45a3-8d9f-dcc8cfd81037) was not compared with the specific range of art. 16.6.5. 'Milieuvoorschriften' are those enforced by title XVI (art. 16.1.1, see lk-c9f8fc3f-342b-4b7f-99c6-74b98aafd4ec).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-74e7d3a0-6aef-4e8f-baf3-ff2ad00f11f6, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the special-protection-area habitat offence of art. 16.6.3quater, first and second paragraphs, with the art. 16.6.5 alternative administrative fine that the original omitted. Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-74e7d3a0-6aef-4e8f-baf3-ff2ad00f11f6","evidenceIds":["e2","e3"],"note":"Atomic successor: the habitat-damage offence of art. 16.6.3quater, first and second paragraphs."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted articles, that of Art. 16.6.5. Other quoted articles started earlier: art. 16.6.3quater (2018-07-12). This is the start of the alternative administrative fine. The offence and its criminal penalties already stood in the version from 12 July 2018 and so applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a05e51a6-92e9-4755-996f-e70f1d7249b0

- inputSha256: `d0ac43e63a3a9fd98fcd56df79e28ef8ebd5384c2409f434933d6e77698e7081`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-86e1c847afb4b2e13937c2aa (context), flemish-dabm-decree-1995/p-9295eb383e02ba79cbfd7613 (cited), flemish-dabm-decree-1995/p-065ee08b19c7a23df7637018 (cited), flemish-dabm-decree-1995/p-daf1097ce8b543e91d5e7451 (cited), flemish-dabm-decree-1995/p-02d59f5e8d7291bcbd58ad9b (context), flemish-dabm-decree-1995/p-902f0ae6dbff0e427b1b9c47 (context), flemish-dabm-decree-1995/p-398a6f479c714e7d4c575513 (cited), flemish-dabm-decree-1995/p-61aac7361927a334ecbfbb49 (cited), flemish-dabm-decree-1995/p-5f817d48803f735081ed02fe (context), flemish-dabm-decree-1995/p-700550a09a3e6982f338896b (cited), flemish-dabm-decree-1995/p-acf7b4fc243fe828eb0d9b4c (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (cited), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a05e51a6-92e9-4755-996f-e70f1d7249b0","kind":"prohibition","title":"DABM art. 16.6.2 (version from 12 July 2018): whoever, intentionally or through lack of foresight or care and in breach of the environmental rules, directly or indirectly introduces or spreads substances, micro-organisms, noise and other vibrations or radiation into or onto water, soil or the atmosphere is punishable by one month to five years' imprisonment and/or EUR 100 to 500,000 (intentional) or one month to three years and/or EUR 100 to 350,000 (negligent); when prosecuted administratively, an alternative administrative fine of EUR 50 to 2,000,000 applies (art. 16.6.5, from 1 April 2026); for small forms of public nuisance municipalities may set municipal sanctions instead, failing which the fine is at most EUR 43.75","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-9295eb383e02ba79cbfd7613","versionStart":"2018-07-12","quote":"ART. 16.6.2. (vanaf 2018-07-12)"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-065ee08b19c7a23df7637018","versionStart":"2018-07-12","quote":"§ 1. Wie opzettelijk, in strijd met de milieuvoorschriften, rechtstreeks of onrechtstreeks, stoffen, micro-organismen, geluid en andere trillingen of stralingen in of op water, bodem of atmosfeer inbrengt of verspreidt, wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 euro tot 500.000 euro of met een van die straffen."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-065ee08b19c7a23df7637018","versionStart":"2018-07-12","quote":"Wie door gebrek aan voorzorg of voorzichtigheid, in strijd met milieuvoorschriften, rechtstreeks of onrechtstreeks, stoffen, micro-organismen, geluid en andere trillingen of stralingen in of op water, bodem of atmosfeer inbrengt of verspreidt, wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 euro tot 350.000 euro of met een van die straffen."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-daf1097ce8b543e91d5e7451","versionStart":"2018-07-12","quote":"§ 2. In afwijking van de straffen vermeld in § 1 kunnen gemeenten voor kleine vormen van openbare overlast gemeentelijke sancties bepalen overeenkomstig artikel 119bis van de Nieuwe Gemeentewet."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-daf1097ce8b543e91d5e7451","versionStart":"2018-07-12","quote":"Wanneer de gemeente geen gemeentelijke sancties overeenkomstig artikel 119bis van de Nieuwe Gemeentewet heeft bepaald, worden in die gemeente deze kleine vormen van openbare overlast gestraft met een geldboete van maximum 43,75 euro."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-398a6f479c714e7d4c575513","versionStart":"2026-04-01","quote":"ART. 16.6.5. (vanaf 2026-04-01)"},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-398a6f479c714e7d4c575513","versionStart":"2026-04-01","quote":"De misdrijven, vermeld in deze afdeling, die bestuurlijk worden vervolgd, worden gesanctioneerd met een alternatieve bestuurlijke geldboete van 50 euro tot 2.000.000 euro."},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-700550a09a3e6982f338896b","quote":"AFDELING I MISDRIJVEN"},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-e928c9f19b3a897496966bce","versionStart":"2026-04-01","quote":"1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;"},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-61aac7361927a334ecbfbb49","versionStart":"2026-04-01","quote":"ART. 16.6.6. (vanaf 2026-04-01)"}],"actor":{"text":"Anyone (natural or legal person) who causes the emission.","evidenceIds":["e2","e3"]},"action":{"text":"Must not, in breach of the environmental rules, directly or indirectly introduce or spread substances, micro-organisms, noise and other vibrations or radiation into or onto water, soil or the atmosphere.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The emission is in breach of the environmental rules and is intentional or through lack of foresight or care.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"For small forms of public nuisance, municipalities may, by way of derogation from § 1, set municipal sanctions under art. 119bis of the New Municipality Act; where a municipality has not done so, these small forms of nuisance are punished there by a fine of at most EUR 43.75.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Art. 16.6.2 applies in its version from 12 July 2018 (no later version in the archived copy); art. 16.6.5 in its version from 1 April 2026.","evidenceIds":["e1","e6"]}],"quantities":[{"text":"Intentional: one month to five years' imprisonment and a fine of EUR 100 to 500,000, or one of those penalties.","evidenceIds":["e2"]},{"text":"Lack of foresight or care: one month to three years' imprisonment and a fine of EUR 100 to 350,000, or one of those penalties.","evidenceIds":["e3"]},{"text":"When prosecuted administratively (Afdeling I 'Misdrijven', art. 16.6.5, from 1 April 2026): alternative administrative fine of EUR 50 to 2,000,000.","evidenceIds":["e6","e7","e8"]},{"text":"Small public nuisance without municipal sanctions: fine of at most EUR 43.75.","evidenceIds":["e5"]},{"text":"Not available: the administrative-infringement route of art. 16.6.6 (from 1 April 2026), because emission conduct within art. 16.6.2 cannot be listed as an 'inbreuk'.","evidenceIds":["e9"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","Under art. 16.6.6 § 1, second paragraph, 1° (from 1 April 2026) emission conduct within art. 16.6.2 can never be listed as an administrative 'inbreuk'; it stays an offence (misdrijf).","The penalty ranges are those set by DABM title XVI itself, as the consolidated text states them; this record applies no Criminal Code conversion or surcharge, and none is stated in the archived DABM text. The choice between criminal and administrative prosecution and the procedure for the alternative administrative fine follow the Kaderdecreet Vlaamse Handhaving of 14 July 2023 (archived separately, not restated here). The general offence of art. 16.6.1 with arts. 16.6.5 and 16.6.6 is recorded in lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb; the Kaderdecreet default rule for alternative fines (lk-c4d3f2fb-6464-4c41-9dc6-cdd8c2ac6947, lk-75196dff-6918-45a3-8d9f-dcc8cfd81037) was not compared with the specific range of art. 16.6.5. 'Milieuvoorschriften' are those enforced by title XVI (art. 16.1.1, see lk-c9f8fc3f-342b-4b7f-99c6-74b98aafd4ec).","Construction-relevant examples (dust, noise and vibration from works, run-off or dewatering discharges, leaving or mixing construction waste, wrong transfer of excavated soil) are illustrations, not findings; whether a given act breaches a 'milieuvoorschrift' depends on the underlying rule.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-7a0621fc-f21b-4e7d-9d3a-2c5f1bb106db, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the emission offence of art. 16.6.2 with its § 2 municipal-sanction derogation and EUR 43.75 default fine, and adds the art. 16.6.5 alternative administrative fine that the original omitted. Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7a0621fc-f21b-4e7d-9d3a-2c5f1bb106db","evidenceIds":["e2","e3","e5"],"note":"Atomic successor: the emission offence of art. 16.6.2, which the original stated first."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e6","e10"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted articles, that of Art. 16.6.5, Art. 16.6.6. Other quoted articles started earlier: art. 16.6.2 (2018-07-12). This is the start of the alternative administrative fine. The offence and its criminal penalties already stood in the version from 12 July 2018 and so applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-af5c7917-954b-4905-9632-a034005128a9

- inputSha256: `fd5960a581bd1d73cc5ba969d503fc48b6e8e72860dcb18905ac44f570dc6d83`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-dabm-decree-1995/p-d60612676836646d7070e158 (context), flemish-dabm-decree-1995/p-84e5359dabbc4990780a137a (cited), flemish-dabm-decree-1995/p-6a099354249c1d25f63e3842 (context), flemish-dabm-decree-1995/p-abbc33b81a3039a84007e011 (context), flemish-dabm-decree-1995/p-9d7d2265382e386e5e1f5221 (cited), flemish-dabm-amendment-decree-2026-07-10/p-061b6e0717c399c66ae88a9e (context), flemish-dabm-amendment-decree-2026-07-10/p-bd9fe53fc1227ff4669d68fd (cited), flemish-dabm-amendment-decree-2026-07-10/p-04744f3b14d9791eded3a921 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af5c7917-954b-4905-9632-a034005128a9","kind":"definition","title":"DABM art. 5.1.1, 11° (version from 3 November 2026), for title V: temporary installations and activities are the installations and activities designated by the Flemish Government that are used on a temporary basis, for at most one year when linked to a construction site (bouwwerf) or at most three months in other cases, and whose operation has no lasting effects on people and the environment; the Government designates them in the classification list (art. 5.2.1 § 2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"ART. 5.1.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"In deze titel wordt verstaan onder:"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-84e5359dabbc4990780a137a","versionStart":"2017-02-23","quote":"In de indelingslijst wijst de Vlaamse Regering ook de inrichtingen en activiteiten aan die tijdelijk, mobiel of verplaatsbaar zijn."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-9d7d2265382e386e5e1f5221","versionStart":"2017-02-23","quote":"ART. 5.2.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-bd9fe53fc1227ff4669d68fd","quote":"Art. 20. Artikel 5.1.1, 13"},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"}],"actor":{"text":"Definition for title V of the DABM; it applies to anyone whose classified installation or activity the Flemish Government has designated as temporary.","evidenceIds":["e2","e6"]},"action":{"text":"Defines 'tijdelijke inrichtingen en activiteiten': Government-designated installations and activities used on a temporary basis (at most one year when linked to a construction site, otherwise at most three months) whose operation has no lasting effects on people and the environment.","evidenceIds":["e6"]},"conditions":[{"text":"Only installations and activities that the Flemish Government designates as temporary, which it does in the classification list.","evidenceIds":["e3","e6"]},{"text":"Operation without lasting effects on people and the environment.","evidenceIds":["e6"]}],"timing":[{"text":"Art. 5.1.1 applies in its version from 3 November 2026; art. 5.2.1 § 2 in its version from 23 February 2017.","evidenceIds":["e1","e4","e5"]}],"quantities":[{"text":"Maximum duration: one year when linked to a construction site; three months in other cases.","evidenceIds":["e6"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","The Codex shows art. 5.1.1 only in its version from 3 November 2026. The archived decree of 10 July 2026 (flemish-dabm-amendment-decree-2026-07-10, art. 20, passage p-bd9fe53fc1227ff4669d68fd) replaced only art. 5.1.1, 13°; it did not change 10° or 11°. Whether 10° and 11° read the same before 3 November 2026 was not verified against an earlier consolidated version.","Which rubrics are designated temporary is in the classification list (annex 1 to VLAREM II), not read for this record. The definition does not itself exempt a temporary installation from the permit or notification requirement of art. 5.2.1 § 6 (lk-daa0e76b-514b-46f0-b462-984821d3cbda); the environmental permit decree has procedural rules for temporary installations (see lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4 and lk-0d2b2153-c0ec-4cf3-87a7-b9bc65cc0bd4). Mobile or movable installations (10°) are recorded in lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-52700450-92a7-4988-a02d-52a21845f344, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the definition of temporary installations and activities (art. 5.1.1, 11°) with the designation in the classification list (art. 5.2.1 § 2, second paragraph, now cited). Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-52700450-92a7-4988-a02d-52a21845f344","evidenceIds":["e6"],"note":"Atomic successor: the definition of art. 5.1.1, 11°, which the original stated first."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted articles, that of Art. 5.1.1. Other quoted articles started earlier: art. 5.2.1 (2017-02-23). The decree of 10 July 2026 (art. 20) replaced only point 13° of art. 5.1.1, so the quoted definition very probably applied before this date in the same words; the earlier version is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bff6e9cc-5066-4ff8-b42b-7573220947cd

- inputSha256: `d706fa47120b0145fd44abae2882911d7e759f9b375a80fe0edd65b0ca5dd2ad`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-062ea6898ae290ef6a331717 (context), flemish-energy-decree-2010/p-ca73309b2420e30882c78401 (cited), flemish-energy-decree-2010/p-548792c22869b91fb5037903 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bff6e9cc-5066-4ff8-b42b-7573220947cd","kind":"prohibition","title":"Flemish Energiebesluit: Ten-year repeat energy premium restriction (version from 1 January 2027)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-ca73309b2420e30882c78401","versionId":"1545978","versionStart":"2027-01-01","quote":"Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw."},{"id":"e2","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e3","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."}],"actor":{"text":"Same investor","evidenceIds":["e1"]},"action":{"text":"Cannot request another premium for the same building and same awarded work category under the listed provisions within ten years from the granted application's date","evidenceIds":["e1"]},"exceptions":[{"text":"For applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027, arts. 6.4.1/5/2 and 6.4.1/6 as in force on 31 December 2026 keep applying (art. 66 of the decree of 29 May 2026).","evidenceIds":["e3"]}],"timing":[{"text":"This version applies from 1 January 2027 (art. 69 of the decree of 29 May 2026, which brings its arts. 17, 18 and 26 into force on that date).","evidenceIds":["e2"]}],"limitations":["Successor of lk-8dd7889d-af6a-4fb1-a544-18723cc51335 for publisher version 1545978 (from 2027-01-01), the version that replaces the one the earlier proposition quotes. Comparison with the current version: the quoted wording is unchanged. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 29 May 2026 on various energy and climate provisions (Gazette 10 July 2026, numac 2026005059), read on 9 December 2026.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-energy-climate-amending-decree-2026-05-29 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1","e2"],"note":"Start of art. 6.4.1/6 of the Energiebesluit as changed by art. 18 of the decree of 29 May 2026, which enters into force on 1 January 2027 (art. 69 of that decree). An earlier version applies until 31 December 2026 and stays applicable to some older applications (art. 66)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c2a6263a-4096-48c0-af6e-8df043986b2f

- inputSha256: `5ec0acbbf66fffcc6049f35ecf0ee0d4fe9809bcf74a81172a43d8ad262a7fd8`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-310b6b5506feeefdaa265982 (context), flemish-dabm-decree-1995/p-97417583151a27219344547c (cited), flemish-dabm-decree-1995/p-102d255d77c45089769cc6e7 (context), flemish-dabm-decree-1995/p-902f0ae6dbff0e427b1b9c47 (context), flemish-dabm-decree-1995/p-398a6f479c714e7d4c575513 (cited), flemish-dabm-decree-1995/p-61aac7361927a334ecbfbb49 (context), flemish-dabm-decree-1995/p-5f817d48803f735081ed02fe (context), flemish-dabm-decree-1995/p-700550a09a3e6982f338896b (cited), flemish-dabm-decree-1995/p-acf7b4fc243fe828eb0d9b4c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2a6263a-4096-48c0-af6e-8df043986b2f","kind":"prohibition","title":"DABM art. 16.6.3ter (version from 12 July 2018): whoever, intentionally or through lack of foresight or care and in breach of the environmental rules, possesses, captures or appropriates, damages, kills or trades specimens of protected wild animal and plant species of annexes II, III and IV of the Nature Conservation Decree, eggs of those animal species or parts or derived products of those species, or damages the nests, resting or breeding places of those animal species, is punishable by one month to five years' imprisonment and/or a fine of EUR 100 to 500,000 (intentional) or one month to three years and/or EUR 100 to 350,000 (negligent); when prosecuted administratively, an alternative administrative fine of EUR 50 to 2,000,000 applies (art. 16.6.5, from 1 April 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-97417583151a27219344547c","versionStart":"2018-07-12","quote":"ART. 16.6.3ter. (vanaf 2018-07-12)"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-97417583151a27219344547c","versionStart":"2018-07-12","quote":"Wie opzettelijk, in strijd met de milieuvoorschriften:"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-97417583151a27219344547c","versionStart":"2018-07-12","quote":"1° specimens van beschermde in het wild levende dier- en plantensoorten, vermeld in de bijlagen II, III en IV van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, eieren van die diersoorten of delen of afgeleide producten van die dier- en plantensoorten in bezit heeft, vangt of zich toe-eigent, beschadigt, doodt of verhandelt of;"},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-97417583151a27219344547c","versionStart":"2018-07-12","quote":"2° de nesten, rustplaatsen of voortplantingsplaatsen van die diersoorten beschadigt."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-97417583151a27219344547c","versionStart":"2018-07-12","quote":"wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 tot 500.000 euro of met één van die straffen"},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-97417583151a27219344547c","versionStart":"2018-07-12","quote":"Wie door gebrek aan voorzorg of voorzichtigheid, in strijd met de milieuvoorschriften:"},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-97417583151a27219344547c","versionStart":"2018-07-12","quote":"wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 tot 350.000 euro of met één van die straffen"},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-398a6f479c714e7d4c575513","versionStart":"2026-04-01","quote":"ART. 16.6.5. (vanaf 2026-04-01)"},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-398a6f479c714e7d4c575513","versionStart":"2026-04-01","quote":"De misdrijven, vermeld in deze afdeling, die bestuurlijk worden vervolgd, worden gesanctioneerd met een alternatieve bestuurlijke geldboete van 50 euro tot 2.000.000 euro."},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-700550a09a3e6982f338896b","quote":"AFDELING I MISDRIJVEN"}],"actor":{"text":"Anyone (natural or legal person) who commits the act, for example during site clearance or works.","evidenceIds":["e2","e6"]},"action":{"text":"Must not, in breach of the environmental rules, possess, capture or appropriate, damage, kill or trade specimens of the protected wild animal and plant species of annexes II, III and IV of the Nature Conservation Decree, eggs of those animal species or parts or derived products of those species, or damage the nests, resting or breeding places of those animal species.","evidenceIds":["e2","e3","e4","e6"]},"conditions":[{"text":"The act is in breach of the environmental rules (in strijd met de milieuvoorschriften) and is committed intentionally or through lack of foresight or care.","evidenceIds":["e2","e6"]}],"timing":[{"text":"Art. 16.6.3ter applies in its version from 12 July 2018 (no later version in the archived copy); art. 16.6.5 in its version from 1 April 2026.","evidenceIds":["e1","e8"]}],"quantities":[{"text":"Intentional: one month to five years' imprisonment and a fine of EUR 100 to 500,000, or one of those penalties.","evidenceIds":["e2","e5"]},{"text":"Lack of foresight or care: one month to three years' imprisonment and a fine of EUR 100 to 350,000, or one of those penalties.","evidenceIds":["e6","e7"]},{"text":"When prosecuted administratively (Afdeling I 'Misdrijven', art. 16.6.5, from 1 April 2026): alternative administrative fine of EUR 50 to 2,000,000.","evidenceIds":["e8","e9","e10"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","In the archived text the penalty sentences end without a full stop and point 3° is shown as repealed ('...') in both paragraphs; the negligent paragraph repeats 1° and 2° with the same wording.","The species and habitat annexes and art. 36bis of the Nature Conservation Decree of 21 October 1997 are not archived here; which species, habitats and special protection areas are covered stays unknown in this record.","The penalty ranges are those set by DABM title XVI itself, as the consolidated text states them; this record applies no Criminal Code conversion or surcharge, and none is stated in the archived DABM text. The choice between criminal and administrative prosecution and the procedure for the alternative administrative fine follow the Kaderdecreet Vlaamse Handhaving of 14 July 2023 (archived separately, not restated here). The general offence of art. 16.6.1 with arts. 16.6.5 and 16.6.6 is recorded in lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb; the Kaderdecreet default rule for alternative fines (lk-c4d3f2fb-6464-4c41-9dc6-cdd8c2ac6947, lk-75196dff-6918-45a3-8d9f-dcc8cfd81037) was not compared with the specific range of art. 16.6.5. 'Milieuvoorschriften' are those enforced by title XVI (art. 16.1.1, see lk-c9f8fc3f-342b-4b7f-99c6-74b98aafd4ec).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-74e7d3a0-6aef-4e8f-baf3-ff2ad00f11f6, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the protected-species offence of art. 16.6.3ter, now including possession and appropriation, eggs, parts and derived products, with the art. 16.6.5 alternative administrative fine that the original omitted. Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-74e7d3a0-6aef-4e8f-baf3-ff2ad00f11f6","evidenceIds":["e3","e4","e5"],"note":"Atomic successor: the protected-species offence of art. 16.6.3ter, which the original stated first."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e8"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted articles, that of Art. 16.6.5. Other quoted articles started earlier: art. 16.6.3ter (2018-07-12). This is the start of the alternative administrative fine. The offence and its criminal penalties already stood in the version from 12 July 2018 and so applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f

- inputSha256: `bf66120a2a69cdaf43eeb4a4c850d512d671dd9c4131e49e72200bd369cdfe56`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-daf1097ce8b543e91d5e7451 (context), flemish-dabm-decree-1995/p-02d59f5e8d7291bcbd58ad9b (cited), flemish-dabm-decree-1995/p-1b6696bfc95224bb78290dae (cited), flemish-dabm-decree-1995/p-22c0d7744f0220cf24670c7f (cited), flemish-dabm-decree-1995/p-d059c3ee5c305f964402c1ff (context), flemish-dabm-decree-1995/p-902f0ae6dbff0e427b1b9c47 (context), flemish-dabm-decree-1995/p-398a6f479c714e7d4c575513 (cited), flemish-dabm-decree-1995/p-61aac7361927a334ecbfbb49 (cited), flemish-dabm-decree-1995/p-5f817d48803f735081ed02fe (context), flemish-dabm-decree-1995/p-700550a09a3e6982f338896b (cited), flemish-dabm-decree-1995/p-acf7b4fc243fe828eb0d9b4c (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (cited), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f","kind":"prohibition","title":"DABM art. 16.6.3 (version from 12 July 2018): whoever, intentionally or through lack of foresight or care and in breach of the environmental rules, abandons, manages or transfers waste is punishable by one month to five years' imprisonment and/or EUR 100 to 500,000 (intentional) or one month to three years and/or EUR 100 to 350,000 (negligent); when prosecuted administratively, an alternative administrative fine of EUR 50 to 2,000,000 applies (art. 16.6.5, from 1 April 2026); for small forms of public nuisance municipalities may set municipal sanctions instead (no default fine is stated in this article)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-02d59f5e8d7291bcbd58ad9b","versionStart":"2018-07-12","quote":"ART. 16.6.3. (vanaf 2018-07-12)"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-1b6696bfc95224bb78290dae","versionStart":"2018-07-12","quote":"§ 1. Wie opzettelijk, in strijd met de milieuvoorschriften, afvalstoffen achterlaat, beheert of overbrengt, wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 euro tot 500.000 euro of met een van die straffen."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-1b6696bfc95224bb78290dae","versionStart":"2018-07-12","quote":"Wie door gebrek aan voorzorg of voorzichtigheid, in strijd met de milieuvoorschriften, afvalstoffen achterlaat, beheert of overbrengt, wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 euro tot 350.000 euro of met een van die straffen."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-22c0d7744f0220cf24670c7f","versionStart":"2018-07-12","quote":"§ 2. In afwijking van de straffen vermeld in § 1 kunnen gemeenten voor kleine vormen van openbare overlast gemeentelijke sancties bepalen overeenkomstig artikel 119bis van de Nieuwe Gemeentewet."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-398a6f479c714e7d4c575513","versionStart":"2026-04-01","quote":"ART. 16.6.5. (vanaf 2026-04-01)"},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-398a6f479c714e7d4c575513","versionStart":"2026-04-01","quote":"De misdrijven, vermeld in deze afdeling, die bestuurlijk worden vervolgd, worden gesanctioneerd met een alternatieve bestuurlijke geldboete van 50 euro tot 2.000.000 euro."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-700550a09a3e6982f338896b","quote":"AFDELING I MISDRIJVEN"},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-e928c9f19b3a897496966bce","versionStart":"2026-04-01","quote":"2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;"},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-61aac7361927a334ecbfbb49","versionStart":"2026-04-01","quote":"ART. 16.6.6. (vanaf 2026-04-01)"}],"actor":{"text":"Anyone (natural or legal person) who abandons, manages or transfers the waste.","evidenceIds":["e2","e3"]},"action":{"text":"Must not, in breach of the environmental rules, abandon, manage or transfer waste.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The conduct is in breach of the environmental rules and is intentional or through lack of foresight or care.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"For small forms of public nuisance, municipalities may, by way of derogation from § 1, set municipal sanctions under art. 119bis of the New Municipality Act. Unlike art. 16.6.2 § 2, art. 16.6.3 § 2 states no default fine where a municipality has set none.","evidenceIds":["e4"]}],"timing":[{"text":"Art. 16.6.3 applies in its version from 12 July 2018 (no later version in the archived copy); art. 16.6.5 in its version from 1 April 2026.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Intentional: one month to five years' imprisonment and a fine of EUR 100 to 500,000, or one of those penalties.","evidenceIds":["e2"]},{"text":"Lack of foresight or care: one month to three years' imprisonment and a fine of EUR 100 to 350,000, or one of those penalties.","evidenceIds":["e3"]},{"text":"When prosecuted administratively (Afdeling I 'Misdrijven', art. 16.6.5, from 1 April 2026): alternative administrative fine of EUR 50 to 2,000,000.","evidenceIds":["e5","e6","e7"]},{"text":"Not available: the administrative-infringement route of art. 16.6.6 (from 1 April 2026), because waste conduct within art. 16.6.3 cannot be listed as an 'inbreuk'.","evidenceIds":["e8"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","Under art. 16.6.6 § 1, second paragraph, 2° (from 1 April 2026) abandoning, managing or transferring waste within art. 16.6.3 can never be listed as an administrative 'inbreuk'; it stays an offence (misdrijf).","The criminal court's order to collect, transport and treat abandoned waste (art. 16.6.4) is recorded in lk-c42ad44b-2a2f-4723-92d6-476aaa66989a.","The penalty ranges are those set by DABM title XVI itself, as the consolidated text states them; this record applies no Criminal Code conversion or surcharge, and none is stated in the archived DABM text. The choice between criminal and administrative prosecution and the procedure for the alternative administrative fine follow the Kaderdecreet Vlaamse Handhaving of 14 July 2023 (archived separately, not restated here). The general offence of art. 16.6.1 with arts. 16.6.5 and 16.6.6 is recorded in lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb; the Kaderdecreet default rule for alternative fines (lk-c4d3f2fb-6464-4c41-9dc6-cdd8c2ac6947, lk-75196dff-6918-45a3-8d9f-dcc8cfd81037) was not compared with the specific range of art. 16.6.5. 'Milieuvoorschriften' are those enforced by title XVI (art. 16.1.1, see lk-c9f8fc3f-342b-4b7f-99c6-74b98aafd4ec).","Construction-relevant examples (dust, noise and vibration from works, run-off or dewatering discharges, leaving or mixing construction waste, wrong transfer of excavated soil) are illustrations, not findings; whether a given act breaches a 'milieuvoorschrift' depends on the underlying rule.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-7a0621fc-f21b-4e7d-9d3a-2c5f1bb106db, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the waste offence of art. 16.6.3 with its § 2 municipal-sanction derogation (now cited, without a default fine), and adds the art. 16.6.5 alternative administrative fine that the original omitted. Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7a0621fc-f21b-4e7d-9d3a-2c5f1bb106db","evidenceIds":["e2","e3"],"note":"Atomic successor: the waste offence of art. 16.6.3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e5","e9"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted articles, that of Art. 16.6.5, Art. 16.6.6. Other quoted articles started earlier: art. 16.6.3 (2018-07-12). This is the start of the alternative administrative fine. The offence and its criminal penalties already stood in the version from 12 July 2018 and so applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d9bbe379-c7dc-4687-abed-c9e396110e54

- inputSha256: `b7360cc9c1dd684b2d8c75da4b9303ed15c257e2e5378fbf0dcfdc495d6e01f1`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-68782345536359bb2f246f29 (cited), flemish-dabm-decree-1995/p-5725a1881333b08c14e3583f (cited), flemish-dabm-decree-1995/p-467f1ded04ae9e7f17312c8e (cited), flemish-dabm-decree-1995/p-6ae73666066995d1fc672ade (cited), flemish-dabm-decree-1995/p-4d24fcfaa16c1da41bc0ba84 (cited), flemish-dabm-decree-1995/p-75f08e83912105689ac9646d (cited), flemish-dabm-decree-1995/p-5175327560d713f95d8266a6 (cited), flemish-dabm-decree-1995/p-de2e9b25d86af416c5f19ab6 (context), flemish-dabm-decree-1995/p-575ea860e4cdf895a5a35dbc (cited), flemish-dabm-decree-1995/p-47c50f021eedd780678b0a01 (cited), flemish-dabm-decree-1995/p-b246da19dfac07a10bb1ebc0 (context), flemish-dabm-decree-1995/p-59f859b0298aff4880deedf4 (context), flemish-dabm-decree-1995/p-f963058112957857a9a389b1 (context), flemish-dabm-decree-1995/p-1fce686caa8ab9688db4b83b (cited), flemish-dabm-decree-1995/p-fb3a5ed1f0f1dbe57e8c26e9 (context), flemish-dabm-decree-1995/p-b8f7eb71abf47de634b01e0a (cited), flemish-dabm-decree-1995/p-4c005a972d0fd4a75467277b (context), flemish-dabm-decree-1995/p-d8f42dbb924a335671f2b916 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9bbe379-c7dc-4687-abed-c9e396110e54","kind":"obligation","title":"DABM arts. 4.1.1, 5°, d), 4.3.3 and 4.3.6 (versions from 2025-2026): before a permit can be granted for a permit-bound project, an environmental assessment is carried out for project categories the Flemish Government designates as subject to it by law, and an assessment or a screening for other designated categories; for the latter the initiator, meaning the applicant for the project permit, screens against annex I whether the project may have significant environmental effects, the authority decides within ninety days, and if significant effects are possible the initiator must subject the project to an environmental assessment; excluded from title IV are the mere renewal of a permit (art. 70 of the environmental permit decree), conversion under art. 390 of that decree and, with counter-exceptions, projects under the EU-specific rules of chapter 10/1, section 2 of that decree, and the Government may exempt a specific project in exceptional cases","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-5725a1881333b08c14e3583f","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"§1. Voor een vergunning kan worden verleend, wordt de volgende milieueffectrapportage uitgevoerd voor de volgende vergunningsplichtige projecten:"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-5725a1881333b08c14e3583f","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"1° een milieubeoordeling: voor de categorieën van projecten die de Vlaamse Regering aanwijst als projecten die van rechtswege aan een milieubeoordeling zijn onderworpen;"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-5725a1881333b08c14e3583f","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"2° een milieubeoordeling of een screening: voor de andere categorieën van projecten dan de projecten, vermeld in punt 1°, die de Vlaamse Regering aanwijst aan de hand van de criteria, vermeld in bijlage I, die bij dit decreet is gevoegd."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-4d24fcfaa16c1da41bc0ba84","versionStart":"2026-08-20","quote":"§1. Voor de projecten die de Vlaamse Regering conform artikel 4.3.3, §1, 2°, aanwijst, toetst de initiatiefnemer aan de hand van de criteria, vermeld in bijlage I, die bij dit decreet is gevoegd, in een screening of het voorgenomen project aanzienlijke milieueffecten kan hebben."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-75f08e83912105689ac9646d","versionStart":"2026-08-20","quote":"§2. De bevoegde overheid beslist zo snel mogelijk en uiterlijk binnen negentig dagen na de dag waarop de initiatiefnemer de screening bij de bevoegde overheid heeft ingediend of het project aan een milieubeoordeling conform hoofdstuk 4 moet worden onderworpen."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-575ea860e4cdf895a5a35dbc","versionStart":"2025-12-01","versionEnd":"2029-05-31","quote":"d) voor de verplichtingen voor projecten: de aanvrager van een vergunning voor een project;"},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-68782345536359bb2f246f29","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"ART. 4.3.3. (vanaf 2026-04-06 tot 2099-12-31)"},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-6ae73666066995d1fc672ade","versionStart":"2026-08-20","quote":"ART. 4.3.6. (vanaf 2026-08-20)"},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-47c50f021eedd780678b0a01","versionStart":"2025-12-01","versionEnd":"2029-05-31","quote":"a) de uitvoering van bouwwerken of de totstandbrenging van andere instal-laties of werken;"},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-467f1ded04ae9e7f17312c8e","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"§2. De volgende projecten vallen niet onder de werkingssfeer van deze titel:\n1° de loutere hernieuwing van de vergunning, vermeld in artikel 70 van het decreet van 25 april 2014 betreffende de omgevingsvergunning;\n2° de omzetting, vermeld in artikel 390 van het voormelde decreet;\n3° projecten waarvoor specifieke bepalingen gelden in het kader van de Europese regelgeving, vermeld in hoofdstuk 10/1, afdeling 2, van het voormelde decreet. Die afwijking geldt niet voor de volgende projecten:"},{"id":"e11","sourceId":"flemish-dabm-decree-1995","passageId":"p-467f1ded04ae9e7f17312c8e","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"a) projecten met mogelijk aanzienlijke grens- of gewestgrensoverschrijdende milieueffecten of als de bevoegde autoriteiten van de staten of gewesten in kwestie daarom verzoeken, op grond van artikel 4.4.3, §6, of artikel 4.4.7, §4, van dit decreet;\nb) projecten waarbij er aanzienlijke onvoorziene negatieve milieueffecten kunnen zijn;\nc) projecten die buiten gebieden voor de versnelde uitrol van hernieuwbare energie als vermeld in artikel 2.2.5, §2/1, van de Vlaamse Codex Ruimtelijke Ordening, liggen."},{"id":"e12","sourceId":"flemish-dabm-decree-1995","passageId":"p-b8f7eb71abf47de634b01e0a","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"§5. De Vlaamse Regering kan op gemotiveerd verzoek van de initiatiefnemer een welbepaald project dat aan een milieubeoordeling moet worden onderworpen, in uitzonderlijke gevallen vrijstellen van de verplichting tot milieubeoordeling als de toepassing van de bepalingen over de milieubeoordeling nadelige gevolgen heeft voor het doel van het project en als aan de doelstellingen van deze titel wordt voldaan."},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-1fce686caa8ab9688db4b83b","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"§3. Een initiatiefnemer van een voorgenomen project kan in alle gevallen een milieubeoordeling uitvoeren conform hoofdstuk 4."},{"id":"e14","sourceId":"flemish-dabm-decree-1995","passageId":"p-5175327560d713f95d8266a6","versionStart":"2026-08-20","quote":"§3. Als uit de toets, vermeld in paragraaf 1, of uit de beslissing van de bevoegde overheid, vermeld in paragraaf 2, blijkt dat het voorgenomen project aanzienlijke milieueffecten kan hebben, onderwerpt de initiatiefnemer het voorgenomen project aan een milieubeoordeling conform hoofdstuk 4."}],"actor":{"text":"The initiator: the applicant for a permit for a project, which includes the execution of construction works or other installations or works.","evidenceIds":["e6","e9"]},"action":{"text":"For project categories designated for screening, carries out a screening against the annex I criteria of whether the intended project may have significant environmental effects and submits it to the competent authority; if the screening or the authority's decision shows that the project may have significant environmental effects, subjects the project to an environmental assessment under chapter 4. For categories designated by law, the project undergoes an environmental assessment before the permit can be granted.","evidenceIds":["e1","e2","e3","e4","e14"]},"conditions":[{"text":"Applies only to permit-bound projects in categories the Flemish Government designates.","evidenceIds":["e1","e2","e3"]},{"text":"The initiator may in all cases opt to carry out an environmental assessment under chapter 4 instead (art. 4.3.3, § 3).","evidenceIds":["e13"]}],"exceptions":[{"text":"Outside the scope of title IV (art. 4.3.3, § 2): the mere renewal of a permit under art. 70 of the environmental permit decree of 25 April 2014; the conversion under art. 390 of that decree; and projects to which specific EU-based rules of chapter 10/1, section 2 of that decree apply, except projects with possible significant cross-border or cross-regional effects (or where the authorities concerned ask), projects that may have significant unforeseen adverse effects, and projects outside the areas for accelerated roll-out of renewable energy under art. 2.2.5, § 2/1 of the Flemish Spatial Planning Code.","evidenceIds":["e10","e11"]},{"text":"On a reasoned request of the initiator the Flemish Government may, in exceptional cases, exempt a specific project from the environmental assessment duty where applying it would harm the purpose of the project and the objectives of the title are met (art. 4.3.3, § 5, with information and notification duties for the Government).","evidenceIds":["e12"]}],"timing":[{"text":"The authority decides as soon as possible and at the latest within ninety days after the initiator submits the screening (extendable in exceptional cases).","evidenceIds":["e5"]},{"text":"Art. 4.3.3 applies in this version from 6 April 2026 (a later version is listed from 1 January 2100) and art. 4.3.6 from 20 August 2026.","evidenceIds":["e7","e8"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","A contracting company is usually not the initiator: the duty falls on the permit applicant (often the client). It reaches a contractor only where the contractor itself applies for the permit, for example as developer or for its own yard or depot. The designated categories are in the Government decree of 24 October 2025 (annexes 1 and 2), which was not archived.","The definitions of art. 4.1.1 used here are those in force from 1 December 2025 until 31 May 2029; a new version of art. 4.1.1 is listed from 1 June 2029 and was not compared. The procedural chapters on notification, scoping, content and consultation of the project-MER (arts. 4.4.x-4.5.x) were not restated.","LR5 improvement 2026-12-16: after two blind Opus initial reviews (run-lr5-opus-w22-044c-a and -b), added the scope exclusions of art. 4.3.3, § 2 with their counter-exceptions, the Government exemption of § 5, the voluntary assessment of § 3 and the consequence of a positive screening (art. 4.3.6, § 3), re-checked against the archived versions (art. 4.3.3 from 6 April 2026 to 31 December 2099; art. 4.3.6 from 20 August 2026). The authority's 90-day decision period is kept as the timing of the same screening procedure rather than split off. In the later listed version of art. 4.3.3 (from 1 January 2100) the renewal reference becomes art. 91 and the conversion exclusion is dropped; that version is not current law.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e8"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted articles, that of Art. 4.3.6. Other quoted articles started earlier: art. 4.3.3 (2026-04-06), 4.1.1 (2025-12-01). An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule. The archived version of art. 4.1.1 ends on 31 May 2029 and the next one repeats the quoted words; the Codex lists a later version of art. 4.3.3 only from 1 January 2100. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344

- inputSha256: `f8c798ebbae467cfd4c19b1220786f7750c8505984d9fe2000ad01185663fd01`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-dabm-decree-1995/p-d60612676836646d7070e158 (context), flemish-dabm-decree-1995/p-84e5359dabbc4990780a137a (cited), flemish-dabm-decree-1995/p-6a099354249c1d25f63e3842 (context), flemish-dabm-decree-1995/p-abbc33b81a3039a84007e011 (context), flemish-dabm-decree-1995/p-9d7d2265382e386e5e1f5221 (cited), flemish-dabm-amendment-decree-2026-07-10/p-061b6e0717c399c66ae88a9e (context), flemish-dabm-amendment-decree-2026-07-10/p-bd9fe53fc1227ff4669d68fd (cited), flemish-dabm-amendment-decree-2026-07-10/p-04744f3b14d9791eded3a921 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344","kind":"definition","title":"DABM art. 5.1.1, 10° (version from 3 November 2026), for title V: mobile or movable installations or activities are the installations or activities designated by the Flemish Government that, by their nature, can be used at different locations, whether or not within a permitted installation; the Government designates them in the classification list (art. 5.2.1 § 2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"ART. 5.1.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"In deze titel wordt verstaan onder:"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-84e5359dabbc4990780a137a","versionStart":"2017-02-23","quote":"In de indelingslijst wijst de Vlaamse Regering ook de inrichtingen en activiteiten aan die tijdelijk, mobiel of verplaatsbaar zijn."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-9d7d2265382e386e5e1f5221","versionStart":"2017-02-23","quote":"ART. 5.2.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-bd9fe53fc1227ff4669d68fd","quote":"Art. 20. Artikel 5.1.1, 13"},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"}],"actor":{"text":"Definition for title V of the DABM; it applies to anyone whose classified installation or activity the Flemish Government has designated as mobile or movable.","evidenceIds":["e2","e6"]},"action":{"text":"Defines 'mobiele of verplaatsbare inrichtingen of activiteiten': Government-designated installations or activities that by their nature can be used at different locations, whether or not within a permitted installation.","evidenceIds":["e6"]},"conditions":[{"text":"Only installations or activities that the Flemish Government designates as mobile or movable, which it does in the classification list.","evidenceIds":["e3","e6"]}],"timing":[{"text":"Art. 5.1.1 applies in its version from 3 November 2026; art. 5.2.1 § 2 in its version from 23 February 2017.","evidenceIds":["e1","e4","e5"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","The Codex shows art. 5.1.1 only in its version from 3 November 2026. The archived decree of 10 July 2026 (flemish-dabm-amendment-decree-2026-07-10, art. 20, passage p-bd9fe53fc1227ff4669d68fd) replaced only art. 5.1.1, 13°; it did not change 10° or 11°. Whether 10° and 11° read the same before 3 November 2026 was not verified against an earlier consolidated version.","Which rubrics are designated mobile or movable is in the classification list (annex 1 to VLAREM II), not read for this record. The definition does not itself exempt such an installation from the permit or notification requirement of art. 5.2.1 § 6 (lk-daa0e76b-514b-46f0-b462-984821d3cbda). Temporary installations (11°) are recorded in lk-af5c7917-954b-4905-9632-a034005128a9.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-52700450-92a7-4988-a02d-52a21845f344, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the definition of mobile or movable installations or activities (art. 5.1.1, 10°), which the original quoted but did not state as its own rule. Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-52700450-92a7-4988-a02d-52a21845f344","evidenceIds":["e6"],"note":"Atomic successor: the definition of art. 5.1.1, 10°, which the original quoted as evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted articles, that of Art. 5.1.1. Other quoted articles started earlier: art. 5.2.1 (2017-02-23). The decree of 10 July 2026 (art. 20) replaced only point 13° of art. 5.1.1, so the quoted definition very probably applied before this date in the same words; the earlier version is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f41505b0-5674-4956-babe-02597df3733a

- inputSha256: `da2706599be078a904ac498d58e9cb56c80215327acdcadd29cc2af1a5a9d02c`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-1c4998e5b5c22a435f19a509 (context), flemish-dabm-decree-1995/p-a92a117c4350f46b13fabe75 (cited), flemish-dabm-decree-1995/p-b9e197bc64bd17b0fb5635b2 (cited), flemish-dabm-decree-1995/p-4b92c6d0a0a391cd1fa09e75 (context), flemish-dabm-decree-1995/p-32602ec73e18d0a88a2847b2 (context), flemish-dabm-decree-1995/p-24d7f6a257f74bacc19211c6 (cited), flemish-dabm-decree-1995/p-b60c072f2d1c399733f7ec6f (context), flemish-dabm-decree-1995/p-14435c3b484039bb418fd86c (context), flemish-dabm-decree-1995/p-eeba5e6163e10c7008a7ec7c (cited), flemish-dabm-decree-1995/p-cce28d2594bfaf377be635f8 (context), flemish-dabm-decree-1995/p-3f871129e792b5d551aa9890 (context), flemish-dabm-decree-1995/p-0c5b43377ccbfbb8879a13bf (cited), flemish-dabm-decree-1995/p-66141f022ed68bda21fc7402 (context), flemish-dabm-decree-1995/p-67d38bbbe2cfe71506e24860 (context), flemish-dabm-decree-1995/p-0df936122212520ae32b3991 (cited), flemish-dabm-decree-1995/p-47ddfc217f20cc93e0caa41b (context), flemish-dabm-decree-1995/p-3103376ea0b3108c501eeabf (cited), flemish-dabm-decree-1995/p-fd7de6f0eb686c0394a477d8 (context), flemish-dabm-decree-1995/p-713aefa0769ee03822baa11c (context), flemish-dabm-decree-1995/p-ea9511064bca33ee90bae166 (cited), flemish-dabm-decree-1995/p-0b81c2a4010576ad01c9ee1a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f41505b0-5674-4956-babe-02597df3733a","kind":"definition","title":"DABM title XV (environmental damage), arts. 15.1.1, 15.1.2, 15.1.5 and 15.1.6 and annex IV: the operator liability regime covers damage to protected species and natural habitats, to water and soil damage caused by occupational activities listed in annex IV (among them all waste management including collection and transport, water abstraction and impoundment subject to prior authorisation under the listed old VLAREM rubrics such as 53.2, the manufacture, use, storage, processing, filling, release into the environment and on-site transport of dangerous substances, dangerous preparations, plant protection products and biocides, and transport of dangerous goods) and, with fault or negligence, damage to protected species and habitats caused by any other occupational activity; it gives no right to compensation for personal injury, private property or economic loss and does not cover damage from events before 30 April 2007, from a specific activity that ended before that date, or more than thirty years old, nor diffuse pollution unless a causal link to individual operators can be established","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-a92a117c4350f46b13fabe75","versionStart":"2024-07-20","quote":"1° milieuschade : schade aan beschermde soorten en natuurlijke habitats, schade aan water en bodemschade;"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-b9e197bc64bd17b0fb5635b2","versionStart":"2024-07-20","quote":"17° exploitant : natuurlijke persoon of rechtspersoon die een beroepsactiviteit verricht of regelt, of aan wie doorslaggevende economische zeggenschap over het technisch functioneren van een dergelijke activiteit is overgedragen, met inbegrip van de houder van een vergunning of toelating voor het verrichten van een dergelijke activiteit of de persoon die een dergelijke activiteit laat registreren of er kennisgeving van doet;"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-24d7f6a257f74bacc19211c6","versionStart":"2007-04-30","quote":"Deze titel is van toepassing op milieuschade die wordt veroorzaakt door enige beroepsactiviteit, zoals vermeld in bijlage IV, of op een onmiddellijke dreiging dat dergelijke schade ontstaat als gevolg van een van die beroepsactiviteiten."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-24d7f6a257f74bacc19211c6","versionStart":"2007-04-30","quote":"Deze titel is eveneens van toepassing op schade aan beschermde soorten en natuurlijke habitats die wordt veroorzaakt door enige andere dan de in bijlage IV vermelde beroepsactiviteiten, alsook op de onmiddellijke dreiging dat dergelijke schade ontstaat als gevolg van een van die andere beroepsactiviteiten, op voorwaarde dat kan worden aangetoond dat de exploitant in gebreke of nalatig is geweest."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-eeba5e6163e10c7008a7ec7c","versionStart":"2017-01-29","quote":"2. Alle afvalbeheeractiviteiten, zoals de inzameling, het vervoer, de nuttige toepassing en de verwijdering van afvalstoffen, met inbegrip van het toezicht op dergelijke activiteiten en de nazorg op de verwijderingslocaties onder meer deze waarop rubriek 2 van bijlage 1 van titel 1 van het VLAREM van toepassing is of die onderworpen zijn aan een andere vergunnings- of registratieplicht."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-eeba5e6163e10c7008a7ec7c","versionStart":"2017-01-29","quote":"6. Alle wateronttrekking en -opstuwing onder meer deze waarop de rubrieken en subrubrieken 53.2, 53.2.1°.b) en c), 53.4.2°.b) en c), 53.6, 53.7, 53.8.2° en 3°, 53.9 en 56, van bijlage 1 van titel I van het VLAREM van toepassing zijn en aan een voorafgaande toestemming onderworpen zijn."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-eeba5e6163e10c7008a7ec7c","versionStart":"2017-01-29","quote":"7. De fabricage, het gebruik, de opslag, de verwerking, de storting, de emissie in het milieu en het vervoer op het terrein van de onderneming van :"},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-0c5b43377ccbfbb8879a13bf","versionStart":"2007-04-30","quote":"Deze titel is niet van toepassing op gevallen van lichamelijk letsel, schade aan particuliere eigendom of economisch verlies en geeft aldus personen geen recht op schadevergoeding vanwege milieuschade of een onmiddellijke dreiging van dergelijke schade."},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-0df936122212520ae32b3991","versionStart":"2007-04-30","quote":"1° schade, die veroorzaakt is door een emissie, een gebeurtenis of een incident die/dat heeft plaatsgevonden vóór 30 april 2007;"},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-0df936122212520ae32b3991","versionStart":"2007-04-30","quote":"3° schade, indien het meer dan dertig jaar geleden is dat de emissie, de gebeurtenis of het incident die/dat tot schade heeft geleid, heeft plaatsgevonden."},{"id":"e11","sourceId":"flemish-dabm-decree-1995","passageId":"p-b9e197bc64bd17b0fb5635b2","versionStart":"2024-07-20","quote":"16° bodemschade : nieuwe bodemverontreiniging die de bodemsaneringnormen overschrijdt, conform de bepalingen van het Bodemdecreet;"},{"id":"e12","sourceId":"flemish-dabm-decree-1995","passageId":"p-eeba5e6163e10c7008a7ec7c","versionStart":"2017-01-29","quote":"BIJLAGE IV. (vanaf 2017-01-29)"},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-eeba5e6163e10c7008a7ec7c","versionStart":"2017-01-29","quote":"a) gevaarlijke stoffen;\nb) gevaarlijke preparaten;"},{"id":"e14","sourceId":"flemish-dabm-decree-1995","passageId":"p-3103376ea0b3108c501eeabf","versionStart":"2007-04-30","quote":"1° een oorlogshandeling, vijandelijkheden, burgeroorlog of oproer;\n2° een natuurverschijnsel dat uitzonderlijk, onontkoombaar en onafwendbaar is."},{"id":"e15","sourceId":"flemish-dabm-decree-1995","passageId":"p-eeba5e6163e10c7008a7ec7c","versionStart":"2017-01-29","quote":"8. Het vervoer over de weg, per spoor, over de binnenwateren, over zee of in de lucht van gevaarlijke of verontreinigende goederen"},{"id":"e16","sourceId":"flemish-dabm-decree-1995","passageId":"p-0df936122212520ae32b3991","versionStart":"2007-04-30","quote":"2° schade, die veroorzaakt is door een emissie, een gebeurtenis of een incident die/dat heeft plaatsgevonden op of na 30 april 2007, indien de schade het gevolg is van een specifieke activiteit die heeft plaatsgevonden en beëindigd is voor die datum;"},{"id":"e17","sourceId":"flemish-dabm-decree-1995","passageId":"p-ea9511064bca33ee90bae166","versionStart":"2007-04-30","quote":"§ 7. Deze titel is alleen van toepassing op milieuschade, of op de onmiddellijke dreiging dat dergelijke schade ontstaat, die het gevolg is van diffuse verontreiniging, wanneer een oorzakelijk verband kan worden gelegd tussen de schade en de activiteiten van individuele exploitanten."},{"id":"e18","sourceId":"flemish-dabm-decree-1995","passageId":"p-eeba5e6163e10c7008a7ec7c","versionStart":"2017-01-29","quote":"c) gewasbeschermingsmiddelen; of\nd) biociden"},{"id":"e19","sourceId":"flemish-dabm-decree-1995","passageId":"p-a92a117c4350f46b13fabe75","versionStart":"2024-07-20","quote":"ART. 15.1.1. (vanaf 2024-07-20)"}],"actor":{"text":"An operator: a natural or legal person who carries out or controls an occupational activity, including the holder of a permit for it or the person who registers or notifies it.","evidenceIds":["e2"]},"action":{"text":"Defines the scope of the environmental-damage regime: damage to protected species and natural habitats, damage to water and soil damage (new soil contamination above the soil remediation standards) caused by an annex IV activity, or an imminent threat of it, and damage to protected species and habitats caused by any other occupational activity where the operator was at fault or negligent.","evidenceIds":["e1","e3","e4","e11"]},"conditions":[{"text":"Annex IV includes all waste management activities (collection, transport, recovery, disposal), water abstraction and impoundment subject to prior authorisation (including old VLAREM rubric 53.2 and the other listed rubrics), the manufacture, use, storage, processing, filling (storting), release into the environment and on-site transport ('het vervoer op het terrein van de onderneming') of dangerous substances, dangerous preparations, plant protection products and biocides (item 7), and the transport of dangerous or polluting goods by road, rail, inland waterway, sea or air (item 8). In item 7 the words 'op het terrein van de onderneming' follow and qualify 'het vervoer' (on-site transport, with off-site transport in item 8); the use and storage of dangerous substances are not limited to the operator's own premises, so they also cover use or storage on a client's site or in public works.","evidenceIds":["e5","e6","e7","e12","e13","e18","e15"]},{"text":"For activities not in annex IV, only damage to protected species and natural habitats is covered, and only if the operator's fault or negligence can be shown.","evidenceIds":["e4"]}],"exceptions":[{"text":"The title gives no right to compensation for personal injury, damage to private property or economic loss.","evidenceIds":["e8"]},{"text":"It does not apply to damage caused by an emission, event or incident before 30 April 2007; to damage caused by an emission, event or incident on or after that date where the damage results from a specific activity that took place and ended before that date; or where more than thirty years have passed since the emission, event or incident (art. 15.1.6, § 4). Art. 15.1.6, § 1 also excludes damage from acts of war, hostilities, civil war or riot and from an exceptional, inevitable and irresistible natural phenomenon; §§ 2-3 (national defence, protection against natural disasters) and §§ 5-6 (nuclear and oil-pollution conventions) are recorded in lk-28f60ca7-c8c5-4869-b55e-db02b3cbf9b7.","evidenceIds":["e9","e16","e10","e14"]},{"text":"For damage or an imminent threat resulting from diffuse pollution, the title applies only where a causal link can be established between the damage and the activities of individual operators (art. 15.1.6, § 7).","evidenceIds":["e17"]}],"timing":[{"text":"Annex IV in this version applies from 29 January 2017; the regime does not cover events before 30 April 2007.","evidenceIds":["e9","e12"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","Annex IV cites the classification list of the old VLAREM I (decree of 6 February 1991) by rubric number; the current classification list is annex 1 to VLAREM II. Item 6 names rubric 53.2 and other rubrics without describing them; other propositions (for example lk-666b5097) read rubric 53.2 as groundwater abstraction such as dewatering for construction works, but that reading and whether a notified (class 3) dewatering counts as 'subject to prior authorisation' were not verified here.","Whether a contractor transporting its own construction waste or using fuel and chemicals on a client's site falls under annex IV item 2 or 7 depends on facts and on the waste and permit rules; this proposition does not settle it.","The instruments annex IV item 8 names for the transport of dangerous goods, and the other items of annex IV, were read but are not restated; soil damage is assessed and remedied under the Soil Decree (arts. 15.3.11, 15.8.2, 15.8.3).","LR5 improvement 2026-12-16: after two blind Opus initial reviews (run-lr5-opus-w22-044c-a and -b), annex IV item 7 is restated without limiting use and storage of dangerous substances to the company's premises (the phrase 'op het terrein van de onderneming' qualifies the transport, which matches item 8 covering off-site transport; reviewer a; the Environmental Liability Directive 2004/35/EC that annex IV transposes was not archived and not compared), the title no longer asserts the unverified dewatering reading of rubric 53.2 (reviewer b), and art. 15.1.6, § 4, 2° and § 7 are added, re-checked against the archived text (annex IV version from 29 January 2017; art. 15.1.6 from 30 April 2007).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e19"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted articles, that of Art. 15.1.1. Other quoted articles started earlier: art. 15.1.2 (2007-04-30), 15.8.20 (2017-01-29), 15.1.5 (2007-04-30), 15.1.6 (2007-04-30). The regime itself does not cover events before 30 April 2007 (art. 15.1.6). An earlier version of art. 15.1.1 may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-e330c2f301946885529868c7 (context by lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-decree-2010 p-8b96a4e8fc53106f21a3956f (cited by lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1)

```text
§7. Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een premie als vermeld in deze onderafdeling, of een tegemoetkoming als vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht vóór 1 juli 2025, te berekenen, en waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling.
```

### flemish-energy-decree-2010 p-628195a9b5698b859f4e8212 (context by lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1)

```text
In afwijking van artikel 6.4.1/1, eerste lid, 1° tot en met 6°, worden voor de categorieën van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 6°, de tegemoetkomingen, vermeld in artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden uitgevoerd in een woongebouw, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5° ;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021.
De verhogingen, vermeld in artikel 6.4.1/1, derde, vierde, vijfde en zesde lid, worden ook toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5°, uitgevoerd in een woongebouw;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 1° tot en met 5°, uitgevoerd in een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht;
4° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht.
In afwijking van het tweede lid worden de verhogingen, vermeld in artikel 6.4.1/1, derde, vierde en zesde lid, alleen toegekend voor premieaanvragen die vóór 1 juli 2025 zijn ingediend
In dit artikel wordt verstaan onder gemeenschappelijke delen: de delen van een woongebouw die niet tot het privatieve gedeelte van een wooneenheid of niet-residentiële eenheid behoren.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-d4008760a7613849a8f92e98 (context by lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1, lk-bff6e9cc-5066-4ff8-b42b-7573220947cd)

```text
Art. 65. Artikel 36 van het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat treedt in werking op 1 september 2026.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-1ba85ef08a11d2f6708239f4 (cited by lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1, lk-bff6e9cc-5066-4ff8-b42b-7573220947cd)

```text
Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1, lk-bff6e9cc-5066-4ff8-b42b-7573220947cd)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-dabm-decree-1995 p-d059c3ee5c305f964402c1ff (context by lk-8fc31a2b-0ba8-4166-9eee-ce0d9dda0b7d, lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f)

```text
ART. 16.6.3bis. (vanaf 2018-07-12)
...
```

### flemish-dabm-decree-1995 p-93ad8555336ac0ef889b6e32 (cited by lk-8fc31a2b-0ba8-4166-9eee-ce0d9dda0b7d)

```text
ART. 16.6.3quater (vanaf 2018-07-12)
Wie opzettelijk, in strijd met de milieuvoorschriften, betekenisvolle schade toebrengt aan een habitat van bijlage I, een habitat van een soort van bijlage II of III, of het leefgebied van een soort van bijlage IV van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu binnen de perimeter van een definitief vastgestelde speciale beschermingszone afgebakend op grond van artikel 36bis van hetzelfde decreet wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 tot 500.000 euro of met één van die straffen alleen.
Wie door gebrek aan voorzorg of voorzichtigheid in strijd met de milieuvoorschriften betekenisvolle schade toebrengt aan een habitat van bijlage I, een habitat van een soort van bijlage II of III, of het leefgebied van een soort van bijlage IV van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu binnen de perimeter van een definitief vastgestelde speciale beschermingszone afgebakend op grond van artikel 36bis van hetzelfde decreet, wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 tot 350.000 euro of met één van die straffen alleen.
Wie opzettelijk de milieuvoorschriften van artikel 25, § 3, 2°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu niet naleeft, wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 euro tot 500.000 euro of met één van die straffen alleen.
Wie door gebrek aan voorzorg of voorzichtigheid, de milieuvoorschriften van artikel 25, § 3, 2°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud niet naleeft, wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 euro tot 350.000 euro of met één van die straffen alleen.
```

### flemish-dabm-decree-1995 p-204f9c963b228cb7009ace00 (context by lk-8fc31a2b-0ba8-4166-9eee-ce0d9dda0b7d)

```text
ART. 16.6.3quinquies (vanaf 2018-07-12)
Wie opzettelijk, in strijd met de milieuvoorschriften, handelingen stelt waardoor een met bomen begroeide oppervlakte als vermeld in artikel 3, § 1 en § 2, van het Bosdecreet van 13 juni 1990, geheel of gedeeltelijk verdwijnt en er aan de grond een andere bestemming of gebruik wordt gegeven, wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 euro tot 500.000 euro of met één van die straffen.
Wie door gebrek aan voorzorg of voorzichtigheid, in strijd met de milieuvoorschriften, handelingen stelt waardoor een met bomen begroeide oppervlakte als vermeld in artikel 3, § 1 en § 2, van het Bosdecreet van 13 juni 1990, geheel of gedeeltelijk verdwijnt en er aan de grond een andere bestemming of gebruik wordt gegeven, wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 tot 350.000 euro of met één van die straffen.
```

### flemish-dabm-decree-1995 p-902f0ae6dbff0e427b1b9c47 (context by lk-8fc31a2b-0ba8-4166-9eee-ce0d9dda0b7d, lk-a05e51a6-92e9-4755-996f-e70f1d7249b0, lk-c2a6263a-4096-48c0-af6e-8df043986b2f, lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f)

```text
§2. De volgende personen worden bestraft met een gevangenisstraf van een maand tot een jaar en met een geldboete van 100 euro tot 100.000 euro of met een van die straffen:
1° personen die opzettelijk niet vervallen en niet opgeheven bestuurlijke maatregelen, gerechtelijke herstelmaatregelen of veiligheidsmaatregelen die regelmatig zijn opgelegd conform deze titel vóór de datum van de in-werking¬treding van artikel 19, 5°, van het decreet van [...] tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, niet uitvoeren, niet betalen of ne-geren;
2° personen die een bevel als vermeld in artikel 61, §6, van het Mestdecreet van 22 december 2006, niet uitvoeren of negeren.
```

### flemish-dabm-decree-1995 p-398a6f479c714e7d4c575513 (cited by lk-8fc31a2b-0ba8-4166-9eee-ce0d9dda0b7d, lk-a05e51a6-92e9-4755-996f-e70f1d7249b0, lk-c2a6263a-4096-48c0-af6e-8df043986b2f, lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f)

```text
ART. 16.6.5. (vanaf 2026-04-01)
De misdrijven, vermeld in deze afdeling, die bestuurlijk worden vervolgd, worden gesanctioneerd met een alternatieve bestuurlijke geldboete van 50 euro tot 2.000.000 euro.
```

### flemish-dabm-decree-1995 p-61aac7361927a334ecbfbb49 (cited by lk-8fc31a2b-0ba8-4166-9eee-ce0d9dda0b7d, lk-a05e51a6-92e9-4755-996f-e70f1d7249b0, lk-c2a6263a-4096-48c0-af6e-8df043986b2f, lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f)

```text
ART. 16.6.6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-5f817d48803f735081ed02fe (context by lk-8fc31a2b-0ba8-4166-9eee-ce0d9dda0b7d, lk-a05e51a6-92e9-4755-996f-e70f1d7249b0, lk-c2a6263a-4096-48c0-af6e-8df043986b2f, lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f)

```text
16.4.64.
16.4.64. (22/07/2011 - ...)
16.4.65.
16.4.65. (01/01/2015 - ...)
HOOFDSTUK V ...
16.5.1.
16.5.1. (01/04/2026 - ...)
16.5.2.
16.5.2. (01/04/2026 - ...)
16.5.2bis.
16.5.2bis. (01/04/2026 - ...)
16.5.3.
16.5.3. (01/04/2026 - ...)
16.5.4.
16.5.4. (01/04/2026 - ...)
HOOFDSTUK Vbis ...
16.5.5.
16.5.5. (01/04/2026 - ...)
16.5.6.
16.5.6. (01/04/2026 - ...)
```

### flemish-dabm-decree-1995 p-700550a09a3e6982f338896b (cited by lk-8fc31a2b-0ba8-4166-9eee-ce0d9dda0b7d, lk-a05e51a6-92e9-4755-996f-e70f1d7249b0, lk-c2a6263a-4096-48c0-af6e-8df043986b2f, lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f)

```text
16.5.7.
16.5.7. (01/04/2026 - ...)
16.5.8.
16.5.8. (01/04/2026 - ...)
16.5.9.
16.5.9. (01/04/2026 - ...)
16.5.10.
16.5.10. (01/04/2026 - ...)
16.5.11.
16.5.11. (01/04/2026 - ...)
16.5.12.
16.5.12. (01/04/2026 - ...)
HOOFDSTUK VI MISDRIJVEN EN INBREUKEN
AFDELING I MISDRIJVEN
16.6.1.
16.6.1. (01/04/2026 - ...)
16.6.2.
16.6.2. (12/07/2018 - ...)
16.6.3.
16.6.3. (12/07/2018 - ...)
```

### flemish-dabm-decree-1995 p-acf7b4fc243fe828eb0d9b4c (context by lk-8fc31a2b-0ba8-4166-9eee-ce0d9dda0b7d, lk-a05e51a6-92e9-4755-996f-e70f1d7249b0, lk-c2a6263a-4096-48c0-af6e-8df043986b2f, lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f)

```text
16.6.3bis.
16.6.3bis. (12/07/2018 - ...)
16.6.3ter.
16.6.3ter. (12/07/2018 - ...)
16.6.3.quater.
16.6.3quater (12/07/2018 - ...)
16.6.3quinquies.
16.6.3quinquies (12/07/2018 - ...)
16.6.3sexies.
16.6.3sexies. (12/07/2018 - ...)
16.6.3septies.
16.6.3septies. (31/01/2014 - ...)
16.6.4.
16.6.4. (01/06/2012 - ...)
16.6.5.
16.6.5. (01/04/2026 - ...)
AFDELING II INBREUKEN
16.6.6.
16.6.6. (01/04/2026 - ...)
16.6.7.
```

### flemish-dabm-decree-1995 p-86e1c847afb4b2e13937c2aa (context by lk-a05e51a6-92e9-4755-996f-e70f1d7249b0)

```text
ART. 16.4.18quater. (vanaf 2018-07-12)
...
```

### flemish-dabm-decree-1995 p-9295eb383e02ba79cbfd7613 (cited by lk-a05e51a6-92e9-4755-996f-e70f1d7249b0)

```text
ART. 16.6.2. (vanaf 2018-07-12)
```

### flemish-dabm-decree-1995 p-065ee08b19c7a23df7637018 (cited by lk-a05e51a6-92e9-4755-996f-e70f1d7249b0)

```text
§ 1. Wie opzettelijk, in strijd met de milieuvoorschriften, rechtstreeks of onrechtstreeks, stoffen, micro-organismen, geluid en andere trillingen of stralingen in of op water, bodem of atmosfeer inbrengt of verspreidt, wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 euro tot 500.000 euro of met een van die straffen.
Wie door gebrek aan voorzorg of voorzichtigheid, in strijd met milieuvoorschriften, rechtstreeks of onrechtstreeks, stoffen, micro-organismen, geluid en andere trillingen of stralingen in of op water, bodem of atmosfeer inbrengt of verspreidt, wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 euro tot 350.000 euro of met een van die straffen.
```

### flemish-dabm-decree-1995 p-daf1097ce8b543e91d5e7451 (cited by lk-a05e51a6-92e9-4755-996f-e70f1d7249b0, lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f)

```text
§ 2. In afwijking van de straffen vermeld in § 1 kunnen gemeenten voor kleine vormen van openbare overlast gemeentelijke sancties bepalen overeenkomstig artikel 119bis van de Nieuwe Gemeentewet.
Wanneer de gemeente geen gemeentelijke sancties overeenkomstig artikel 119bis van de Nieuwe Gemeentewet heeft bepaald, worden in die gemeente deze kleine vormen van openbare overlast gestraft met een geldboete van maximum 43,75 euro.
```

### flemish-dabm-decree-1995 p-02d59f5e8d7291bcbd58ad9b (cited by lk-a05e51a6-92e9-4755-996f-e70f1d7249b0, lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f)

```text
ART. 16.6.3. (vanaf 2018-07-12)
```

### flemish-dabm-decree-1995 p-e928c9f19b3a897496966bce (cited by lk-a05e51a6-92e9-4755-996f-e70f1d7249b0, lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f)

```text
§1. De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting.
De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:
1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;
2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;
3° de gedraging veroorzaakt geen gezondheidsschade of de dood;
4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;
5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken.
```

### flemish-dabm-decree-1995 p-77dfa1b9752c21bcd7357a64 (context by lk-a05e51a6-92e9-4755-996f-e70f1d7249b0, lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f)

```text
§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro.
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-af5c7917-954b-4905-9632-a034005128a9, lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-af5c7917-954b-4905-9632-a034005128a9, lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-af5c7917-954b-4905-9632-a034005128a9, lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-dabm-decree-1995 p-d60612676836646d7070e158 (context by lk-af5c7917-954b-4905-9632-a034005128a9, lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344)

```text
§ 1. De Vlaamse Regering stelt de indelingslijst vast.
```

### flemish-dabm-decree-1995 p-84e5359dabbc4990780a137a (cited by lk-af5c7917-954b-4905-9632-a034005128a9, lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344)

```text
§ 2. In de indelingslijst bepaalt de Vlaamse Regering voor elke inrichting of activiteit of ze van de eerste, tweede of derde klasse is. Van de eerste klasse zijn de inrichtingen of activiteiten met de grootste risico's of hinder. Van de derde klasse zijn de inrichtingen of activiteiten met de minste risico's of hinder.
In de indelingslijst wijst de Vlaamse Regering ook de inrichtingen en activiteiten aan die tijdelijk, mobiel of verplaatsbaar zijn.
```

### flemish-dabm-decree-1995 p-6a099354249c1d25f63e3842 (context by lk-af5c7917-954b-4905-9632-a034005128a9, lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344)

```text
§ 3. Een ingedeelde inrichting of activiteit is van de eerste klasse als ze bestaat uit minstens één inrichting of activiteit die van de eerste klasse is.
In voorkomend geval omvat een ingedeelde inrichting of activiteit van de eerste klasse ook alle inrichtingen of activiteiten van de tweede en de derde klasse die samen op de locatie worden geëxploiteerd.
```

### flemish-dabm-decree-1995 p-abbc33b81a3039a84007e011 (context by lk-af5c7917-954b-4905-9632-a034005128a9, lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344)

```text
ART. 5.1.3. (vanaf 2017-02-23)
Deze titel heeft tot doel:
1° de mens en het milieu te beschermen tegen onaanvaardbare risico's en hinder, afkomstig van de exploitatie van ingedeelde inrichtingen en activiteiten.
De hinder en risico's omvatten:
a) de hinder en risico's als gevolg van de directe of indirecte inbreng van stoffen, trillingen, warmte, licht of geluid in lucht, water of bodem die de gezondheid van de mens of de milieukwaliteit kunnen aantasten;
b) de risico's op ongevallen als gevolg van de exploitatie en de gevolgen daarvan voor de gezondheid van de mens en het milieu;
c) de risico's en de hinder door uitputting van hernieuwbare en niet-hernieuwbare hulpbronnen, de verspilling van materialen en energie in het algemeen alsook de schadelijke gevolgen voor mens en milieu, verbonden aan materiaalgebruik en -verbruik;
d) mobiliteitshinder.
De bescherming geldt eveneens ten aanzien van personen die zich binnen de inrichting bevinden en die niet dezelfde bescherming genieten als de werknemers of hun gelijkgestelden, vermeld in artikel 2 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitoefening van hun werk;
2° een erkenning in te stellen voor het uitoefenen van bepaalde functies, het verstrekken van opleidingen, het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses door rechtspersonen of natuurlijke personen.
Deze titel draagt bij tot de realisatie van de doelstellingen omschreven in artikel 1.2.1 van dit decreet.
Deze titel beoogt tevens een proces van permanente verbetering aan te moedigen bij de exploitatie van ingedeelde inrichtingen en activiteiten.
```

### flemish-dabm-decree-1995 p-9d7d2265382e386e5e1f5221 (cited by lk-af5c7917-954b-4905-9632-a034005128a9, lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344)

```text
ART. 5.2.1. (vanaf 2017-02-23)
```

### flemish-dabm-amendment-decree-2026-07-10 p-061b6e0717c399c66ae88a9e (context by lk-af5c7917-954b-4905-9632-a034005128a9, lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344)

```text
Art. 19. In artikel 3.5.3 van hetzelfde decreet, ingevoegd bij het decreet van 6 februari 2004, worden de volgende wijzigingen aangebracht:
1° het woord "regering" wordt telkens vervangen door het woord "Regering";
2° de woorden "integraal milieujaarverslag" worden telkens vervangen door het woord "milieujaarverslag";
3° in het tweede lid worden de woorden "geïntegreerd milieujaarverslag" vervangen door het woord "milieujaarverslag".
```

### flemish-dabm-amendment-decree-2026-07-10 p-bd9fe53fc1227ff4669d68fd (cited by lk-af5c7917-954b-4905-9632-a034005128a9, lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344)

```text
Art. 20. Artikel 5.1.1, 13°, van hetzelfde decreet, ingevoegd bij het decreet van 25 april 2014, wordt vervangen door wat volgt:
"13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.".
```

### flemish-dabm-amendment-decree-2026-07-10 p-04744f3b14d9791eded3a921 (context by lk-af5c7917-954b-4905-9632-a034005128a9, lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344)

```text
Art. 21. In artikel 5.6.4, § 1, van hetzelfde decreet, ingevoegd bij het decreet van 25 april 2014, worden de woorden "na de indiening van het volledige dossier" vervangen door de zinsnede "nadat het aanvraagdossier volledig is verklaard,".
HOOFDSTUK 3. - Wijzigingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning
```

### flemish-energy-decree-2010 p-062ea6898ae290ef6a331717 (context by lk-bff6e9cc-5066-4ff8-b42b-7573220947cd)

```text
§2. De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010 p-ca73309b2420e30882c78401 (cited by lk-bff6e9cc-5066-4ff8-b42b-7573220947cd)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-energy-decree-2010 p-548792c22869b91fb5037903 (context by lk-bff6e9cc-5066-4ff8-b42b-7573220947cd)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-bff6e9cc-5066-4ff8-b42b-7573220947cd)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-bff6e9cc-5066-4ff8-b42b-7573220947cd)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-bff6e9cc-5066-4ff8-b42b-7573220947cd)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-dabm-decree-1995 p-310b6b5506feeefdaa265982 (context by lk-c2a6263a-4096-48c0-af6e-8df043986b2f)

```text
ART. 15.8.15. (vanaf 2009-02-14)
In afwijking van artikel 15.8.12, kan de Vlaamse Regering beslissen af te zien van verhaal wanneer de verhaalskosten groter zijn dan het terug te vorderen bedrag of wanneer niet kan worden vastgesteld wie de exploitant is.
```

### flemish-dabm-decree-1995 p-97417583151a27219344547c (cited by lk-c2a6263a-4096-48c0-af6e-8df043986b2f)

```text
ART. 16.6.3ter. (vanaf 2018-07-12)
Wie opzettelijk, in strijd met de milieuvoorschriften:
1° specimens van beschermde in het wild levende dier- en plantensoorten, vermeld in de bijlagen II, III en IV van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, eieren van die diersoorten of delen of afgeleide producten van die dier- en plantensoorten in bezit heeft, vangt of zich toe-eigent, beschadigt, doodt of verhandelt of;
2° de nesten, rustplaatsen of voortplantingsplaatsen van die diersoorten beschadigt.
3°...;
wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 tot 500.000 euro of met één van die straffen
Wie door gebrek aan voorzorg of voorzichtigheid, in strijd met de milieuvoorschriften:
1° specimens van beschermde in het wild levende dier- en plantensoorten, vermeld in de bijlagen II, III en IV van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, eieren van die diersoorten of delen of afgeleide producten van die dier- en plantensoorten in bezit heeft, vangt of zich toe-eigent, beschadigt, doodt of verhandelt of;
2° de nesten, rustplaatsen of voortplantingsplaatsen van die diersoorten beschadigt;
3° ...;
wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 tot 350.000 euro of met één van die straffen
```

### flemish-dabm-decree-1995 p-102d255d77c45089769cc6e7 (context by lk-c2a6263a-4096-48c0-af6e-8df043986b2f)

```text
ART. 16.1.2. (vanaf 2026-04-01)
Tenzij het uitdrukkelijk anders bepaald is, wordt, voor de toepassing van deze titel, verstaan onder :
1° ...;
2° ...;
3° ...;
3° bis ...;
4° ...;
5° ...;
6° ...;
7° milieuvoorschrift: alle bepalingen die een verplichting inhouden, ongeacht of het gaat om een algemeen of individueel geldende regeling, op voorwaarde dat de bepaling onder het toepassingsgebied, vermeld in artikel 16.1.1, valt.
```

### flemish-dabm-decree-1995 p-1b6696bfc95224bb78290dae (cited by lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f)

```text
§ 1. Wie opzettelijk, in strijd met de milieuvoorschriften, afvalstoffen achterlaat, beheert of overbrengt, wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 euro tot 500.000 euro of met een van die straffen.
Wie door gebrek aan voorzorg of voorzichtigheid, in strijd met de milieuvoorschriften, afvalstoffen achterlaat, beheert of overbrengt, wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 euro tot 350.000 euro of met een van die straffen.
```

### flemish-dabm-decree-1995 p-22c0d7744f0220cf24670c7f (cited by lk-ca9dc713-5291-41eb-9ae0-f837ef14d43f)

```text
§ 2. In afwijking van de straffen vermeld in § 1 kunnen gemeenten voor kleine vormen van openbare overlast gemeentelijke sancties bepalen overeenkomstig artikel 119bis van de Nieuwe Gemeentewet.
```

### flemish-dabm-decree-1995 p-68782345536359bb2f246f29 (cited by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
ART. 4.3.3. (vanaf 2026-04-06 tot 2099-12-31)
```

### flemish-dabm-decree-1995 p-5725a1881333b08c14e3583f (cited by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
§1. Voor een vergunning kan worden verleend, wordt de volgende milieueffectrapportage uitgevoerd voor de volgende vergunningsplichtige projecten:
1° een milieubeoordeling: voor de categorieën van projecten die de Vlaamse Regering aanwijst als projecten die van rechtswege aan een milieubeoordeling zijn onderworpen;
2° een milieubeoordeling of een screening: voor de andere categorieën van projecten dan de projecten, vermeld in punt 1°, die de Vlaamse Regering aanwijst aan de hand van de criteria, vermeld in bijlage I, die bij dit decreet is gevoegd.
```

### flemish-dabm-decree-1995 p-467f1ded04ae9e7f17312c8e (cited by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
§2. De volgende projecten vallen niet onder de werkingssfeer van deze titel:
1° de loutere hernieuwing van de vergunning, vermeld in artikel 70 van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° de omzetting, vermeld in artikel 390 van het voormelde decreet;
3° projecten waarvoor specifieke bepalingen gelden in het kader van de Europese regelgeving, vermeld in hoofdstuk 10/1, afdeling 2, van het voormelde decreet. Die afwijking geldt niet voor de volgende projecten:
a) projecten met mogelijk aanzienlijke grens- of gewestgrensoverschrijdende milieueffecten of als de bevoegde autoriteiten van de staten of gewesten in kwestie daarom verzoeken, op grond van artikel 4.4.3, §6, of artikel 4.4.7, §4, van dit decreet;
b) projecten waarbij er aanzienlijke onvoorziene negatieve milieueffecten kunnen zijn;
c) projecten die buiten gebieden voor de versnelde uitrol van hernieuwbare energie als vermeld in artikel 2.2.5, §2/1, van de Vlaamse Codex Ruimtelijke Ordening, liggen.
```

### flemish-dabm-decree-1995 p-6ae73666066995d1fc672ade (cited by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
ART. 4.3.6. (vanaf 2026-08-20)
```

### flemish-dabm-decree-1995 p-4d24fcfaa16c1da41bc0ba84 (cited by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
§1. Voor de projecten die de Vlaamse Regering conform artikel 4.3.3, §1, 2°, aanwijst, toetst de initiatiefnemer aan de hand van de criteria, vermeld in bijlage I, die bij dit decreet is gevoegd, in een screening of het voorgenomen project aanzienlijke milieueffecten kan hebben.
```

### flemish-dabm-decree-1995 p-75f08e83912105689ac9646d (cited by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
§2. De bevoegde overheid beslist zo snel mogelijk en uiterlijk binnen negentig dagen na de dag waarop de initiatiefnemer de screening bij de bevoegde overheid heeft ingediend of het project aan een milieubeoordeling conform hoofdstuk 4 moet worden onderworpen. In uitzonderlijke gevallen, bijvoorbeeld afhankelijk van de aard, de complexiteit, de locatie of de omvang van het project, kan de bevoegde overheid die termijn verlengen. In dat geval deelt ze de initiatiefnemer mee welke redenen aan de basis liggen van de termijnverlenging en op welke datum een beslissing wordt verwacht.
Als de bevoegde overheid beslist dat het project aan een milieubeoordeling conform hoofdstuk 4 moet worden onderworpen, vermeldt de bevoegde overheid de belangrijkste redenen die haar beslissing motiveren. In die motivering wordt verwezen naar de relevante criteria, vermeld in bijlage I, die bij dit decreet is gevoegd.
Als de bevoegde overheid beslist dat het project niet aan een milieubeoorde-ling conform hoofdstuk 4 moet worden onderworpen, vermeldt de bevoegde overheid de belangrijkste redenen die haar beslissing motiveren. In die motivering wordt verwezen naar de relevante criteria, vermeld in bijlage I, die bij dit decreet is gevoegd, en, als de initiatiefnemer deze heeft voorgesteld, de geplande maatregelen om te vermijden of te voorkomen wat anders wellicht aanzienlijke nadelige milieueffecten zouden zijn geweest.
Als de bevoegde overheid tevens de initiatiefnemer is, zorgt de bevoegde overheid in elk geval binnen de organisatie van administratieve bevoegdheden voor een passende scheiding tussen conflicterende functies opdat de taak vermeld in het eerste lid op een objectieve wijze kan verricht worden.
```

### flemish-dabm-decree-1995 p-5175327560d713f95d8266a6 (cited by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
§3. Als uit de toets, vermeld in paragraaf 1, of uit de beslissing van de bevoegde overheid, vermeld in paragraaf 2, blijkt dat het voorgenomen project aanzienlijke milieueffecten kan hebben, onderwerpt de initiatiefnemer het voorgenomen project aan een milieubeoordeling conform hoofdstuk 4.
```

### flemish-dabm-decree-1995 p-de2e9b25d86af416c5f19ab6 (context by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
Artikel XX.113, tweede lid, van het Wetboek van economisch recht is niet van toepassing op de wettelijke hypotheek inzake de kosten van de maatregelen.
De Vlaamse Regering kan andere vormen van financiële zekerheid aanvaarden.
```

### flemish-dabm-decree-1995 p-575ea860e4cdf895a5a35dbc (cited by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
ART. 4.1.1. (vanaf 2025-12-01 tot 2029-05-31)
In deze titel wordt verstaan onder:
1° actie: een plan, een programma of een project;
2° betrokken publiek: elke natuurlijke persoon of rechtspersoon en ook elke vereniging, organisatie of groep met rechtspersoonlijkheid die gevolgen ondervindt of mogelijk ondervindt van of belanghebbende is bij de besluitvor-ming over de voorgenomen actie, waarbij niet-gouvernementele organisaties die zich voor milieubescherming inzetten, geacht worden belanghebbende te zijn;
3° bevoegde overheid: de overheid die bevoegd is om een plan of programma vast te stellen of om over de vergunningsaanvraag van een project te beslis-sen;
4° grens- of gewestgrensoverschrijdende milieueffecten: de milieueffecten van een voorgenomen actie die zich volledig of gedeeltelijk situeert op het grond-gebied van het Vlaamse Gewest, die worden teweeggebracht in een andere verdragspartij bij het verdrag inzake milieueffectrapportage in grensover-schrijdend verband ondertekend te Espoo op 25 februari 1991, in een andere lidstaat van de Europese Unie of in een ander gewest;
5° initiatiefnemer:
a) voor de verplichtingen voor de ruimtelijke uitvoeringsplannen waarbij het ruimtelijk uitvoeringsplan het kader vormt voor een of meer projecten van een of meer privaat- of publiekrechtelijke natuurlijke of rechtsperso-nen: de overheid die het initiatief neemt om een ruimtelijk uitvoeringsplan op te maken conform artikel 2.2.7, 2.2.12 en 2.2.18 van de Vlaamse Co-dex Ruimtelijke Ordening van 15 mei 2009, tenzij die privaat- of publiek-rechtelijke natuurlijke of rechtspersonen een schriftelijk verzoek tot overname van die verplichtingen indienen bij de overheid die het initiatief neemt om een ruimtelijk uitvoeringsplan op te maken conform artikel 2.2.7, 2.2.12 en 2.2.18 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en die overheid het verzoek inwilligt;
b) voor de verplichtingen voor andere ruimtelijke uitvoeringsplannen dan de ruimtelijke uitvoeringsplannen, vermeld in punt a): de overheid die het ini-tiatief neemt om een ruimtelijk uitvoeringsplan op te maken conform ar-tikel 2.2.7, 2.2.12 en 2.2.18 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
c) voor de verplichtingen voor andere plannen en programma’s dan de plannen en programma’s, vermeld in punt a) en b): de instantie die het initiatief neemt om een plan of programma op te stellen of te wijzigen;
d) voor de verplichtingen voor projecten: de aanvrager van een vergunning voor een project;
6° milieubeoordeling: het proces dat bestaat uit de volgende stappen:
a) een milieueffectrapport voorbereiden en opstellen;
b) raadplegingen van adviesinstanties en het betrokken publiek uitvoeren;
c) het onderzoek door de bevoegde overheid van de informatie die in het milieueffectrapport is gepresenteerd, en, in voorkomend geval, van alle aanvullende informatie die de initiatiefnemer verstrekt, en van alle rele-vante informatie die via de raadplegingen, vermeld in punt b), is ontvangen;
d) voor projecten: de gemotiveerde conclusie van de bevoegde overheid over de aanzienlijke effecten van de actie op het milieu. In die conclusie wordt rekening gehouden met de resultaten van het onderzoek, vermeld in punt c), de beslissing over de goedkeuring of afkeuring van het pro-ject-MER en, in voorkomend geval, haar eigen aanvullende onderzoek;
e) voor plannen en programma’s: de verklaring die samenvat op welke wijze milieuoverwegingen in het plan of programma zijn geïntegreerd en op welke wijze in de besluitvorming met het opgestelde milieueffectrapport en de resultaten van de raadplegingen, vermeld in punt b), rekening is gehouden, en die de redenen samenvat waarom is gekozen voor het plan of programma zoals het is aangenomen, in het licht van andere redelijke alternatieven die zijn behandeld;
f) de integratie van de gemotiveerde conclusie van de bevoegde overheid in de beslissing over de vergunningsaanvraag voor het project;
g) de informatieverstrekking over de beslissing over de actie;
7° milieueffectrapport, afgekort MER: een geheel van milieu-informatie, ongeacht de drager, waarin van een voorgenomen actie en van de redelijkerwijze in beschouwing te nemen alternatieven, de te verwachten aanzienlijke gevolgen voor mens en milieu in hun onderlinge samenhang op een systemati-sche en wetenschappelijk verantwoorde wijze worden geanalyseerd en geëvalueerd. In het milieueffectrapport wordt aangegeven op welke wijze de aanzienlijke milieueffecten vermeden, beperkt, verholpen of gecompenseerd kunnen worden;
```

### flemish-dabm-decree-1995 p-47c50f021eedd780678b0a01 (cited by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
8° plan-MER: een milieueffectrapport over een plan of programma;
9° project-MER: een milieueffectrapport over een project;
10° milieueffectrapportage, afgekort m.e.r.: het uitvoeren van een milieubeoor-deling of het nagaan aan de hand van een screening of een milieubeoordeling vereist is;
11° niet-technische samenvatting: een samenvatting van het milieueffectrapport die voldoende begrijpelijk is en het publiek en de instantie die bij de besluitvorming zijn betrokken, voldoende inzichten verschaft om zich een oordeel te kunnen vormen over de mogelijk aanzienlijke milieueffecten van een voorge-nomen actie;
12° plan of programma: een plan of een programma, met inbegrip van een plan of een programma dat de Europese Unie meefinanciert, en de wijzigingen ervan, dat voldoet aan al de volgende voorwaarden:
a) het is door een instantie op regionaal, provinciaal of gemeentelijk niveau opgesteld en/of vastgesteld of het is door een instantie opgesteld om door een wetgevingsprocedure door het Vlaams Parlement of de Vlaamse Regering te worden vastgesteld;
b) het is op grond van wettelijke of van bestuursrechtelijke bepalingen voorgeschreven;
13° project:
a) de uitvoering van bouwwerken of de totstandbrenging van andere instal-laties of werken;
b) andere ingrepen in natuurlijk milieu of landschap, inclusief de ingrepen voor de ontginning van bodemschatten;
14° publiek: een of meer natuurlijke of rechtspersonen en hun verenigingen, organisaties of groepen;
15° scoping: een geheel van milieu-informatie, ongeacht de drager, waarin de reikwijdte, het detailleringsniveau en de inhoudelijke aanpak van het milieuef-fectrapport worden vastgesteld;
16° scopingadvies: een advies over de reikwijdte, het detailleringsniveau en de inhoudelijke aanpak van de informatie die de initiatiefnemer in het milieuef-fectrapport moet opnemen;
17° screening: een geheel van milieu-informatie, ongeacht de drager, waarin van een voorgenomen actie wordt aangegeven of er aanzienlijke milieueffecten te verwachten zijn;
18° vergunning: de beslissing van de bevoegde overheid waardoor de initiatiefne-mer het recht verkrijgt om het project uit te voeren;
19° Vlaams expertisecentrum milieueffectrapportage, afgekort Vlaams expertisecentrum m.e.r: de instantie binnen het Departement Omgeving die belast is met taken van milieueffectrapportage.
```

### flemish-dabm-decree-1995 p-b246da19dfac07a10bb1ebc0 (context by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
§6. Aan de Vlaamse Milieumaatschappij wordt een retributie, vermeld in paragraaf 1, 4°, betaald om metingen, simulaties en analyses uit te voeren voor schrootbedrijven met een GPBV-shredderinstallatie (Geïntegreerde Preventie en Bestrijding van Verontreiniging).
Een dergelijke retributie wordt betaald als de metingen, simulaties en analyses die de Vlaamse Millieumaatschappij uitvoert, kaderen binnen:
1° verplichtingen die zijn opgelegd aan de schrootbedrijven met een GPBV-shredderinstallatie met toepassing van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
2° verplichtingen die zijn opgelegd aan de schrootbedrijven met een GPBV-shredderinstallatie in de omgevingsvergunning die aan het schrootbedrijf is verleend om een ingedeelde inrichting of activiteit te exploiteren.
De retributie, vermeld in het eerste lid, bij een shredderinstallatie met één meetlocatie bedraagt 15.480,39 euro per jaar, exclusief btw, als eenheidsprijs.
Het bedrag, vermeld in het derde lid, dekt al de volgende elementen:
1° de monstername, inclusief controlebezoeken op één meetlocatie;
2° de analysekosten voor één meetlocatie, met inbegrip van de gedeelde kosten voor de analyse van veldblanco’s en duplo’s;
3° de bijdrage aan de Vlaamse Milieumaatschappij voor administratieve verwerking, rapportering en bijbehorende taken.
De analyse en rapportering van de meetdata gebeuren op kwartaalbasis. Als een shredderinstallatie gedurende drie opeenvolgende kalenderjaren onder de toepasselijke jaardrempel blijft, volstaat het om nadien een controlecampagne uit te voeren van één kwartaal.
Als een shredderinstallatie beschikt over twee meetlocaties, wordt op de jaarlijkse eenheidsprijs, vermeld in het derde lid, een supplement toegepast van 4035,00 euro per jaar, of 1008,75 euro per kwartaal, exclusief btw.
Eventuele prijsstijgingen in de kostprijs van het externe laboratorium worden doorgerekend aan de bedrijven, vermeld in het eerste lid. Vóór de prijsstijgingen worden toegepast, brengt de Vlaamse Milieumaatschappij de bedrijven, vermeld in het eerste lid, op de hoogte van die prijsstijgingen.
Het bedrijf dat een beroep doet op de Vlaamse Milieumaatschappij om de metingen, simulaties en analyses te laten uitvoeren, stort de verschuldigde retributie nadat het de factuur heeft gekregen, op het rekeningnummer van de Vlaamse Milieumaatschappij met vermelding van de naam van het bedrijf en het inkoop-nummer van de factuur.
Het bedrag van de retributie wordt jaarlijks aangepast op basis van de evolutie van de gezondheidsindex volgens de volgende formulering:
Ph = Pa * Ih / Ia
waarbij Ph = aanvankelijke prijs
Pa = gezondheidsindex op 1 januari 2024
Ih = gezondheidsindex op 1 januari 2024
Ia = gezondheidsindex op 1 januari van facturatie.
```

### flemish-dabm-decree-1995 p-59f859b0298aff4880deedf4 (context by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
§3. Als er geen milieubeoordeling vereist is conform paragraaf 1 of 2, kan een overheid vrijwillig een milieubeoordeling uitvoeren waarbij de bepalingen van hoofdstuk 4 van overeenkomstige toepassing zijn.
Als bij decreet of besluit van de Vlaamse Regering een wijze van integratie is bepaald, wordt de milieubeoordeling, vermeld in het eerste lid, conform die bepalingen uitgevoerd.
```

### flemish-dabm-decree-1995 p-f963058112957857a9a389b1 (context by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
ART. 4.1.2. (vanaf 2025-12-01)
Behoudens andersluidende bepalingen in de sectorale regelgeving voor plannen, programma’s en projecten, mag voor de adviesaanvragen, vermeld in deze titel, aan de vereiste van een advies worden voorbijgegaan als er geen advies wordt uitgebracht binnen de termijn die de Vlaamse Regering bepaalt.
```

### flemish-dabm-decree-1995 p-1fce686caa8ab9688db4b83b (cited by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
§3. Een initiatiefnemer van een voorgenomen project kan in alle gevallen een milieubeoordeling uitvoeren conform hoofdstuk 4.
Als bij decreet of besluit van de Vlaamse Regering een wijze van integratie is bepaald, wordt de milieubeoordeling, vermeld in het eerste lid, conform die bepalingen uitgevoerd.
```

### flemish-dabm-decree-1995 p-fb3a5ed1f0f1dbe57e8c26e9 (context by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
§4. In de andere gevallen dan de gevallen, vermeld in paragraaf 1 tot en met 3, kan de initiatiefnemer het Vlaams expertisecentrum m.e.r. verzoeken een advies uit te brengen over de kwaliteit van een project-MER dat hij heeft opgemaakt.
```

### flemish-dabm-decree-1995 p-b8f7eb71abf47de634b01e0a (cited by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
§5. De Vlaamse Regering kan op gemotiveerd verzoek van de initiatiefnemer een welbepaald project dat aan een milieubeoordeling moet worden onderworpen, in uitzonderlijke gevallen vrijstellen van de verplichting tot milieubeoordeling als de toepassing van de bepalingen over de milieubeoordeling nadelige gevolgen heeft voor het doel van het project en als aan de doelstellingen van deze titel wordt voldaan.
In het geval, vermeld in het eerste lid, gaat de Vlaamse Regering na of er geen andere vorm van beoordeling geschikt is en stelt de verzamelde informatie alsmede de gegevens over en de redenen van de vrijstelling ter beschikking van het publiek.
Voor de vergunningsbeslissing wordt genomen, brengt de Vlaamse Regering de Europese Commissie op de hoogte van de redenen waarom de vrijstelling, vermeld in het eerste lid, is verleend en verschaft ze haar alle informatie die aan de bevolking ter beschikking is gesteld.
Als het project aanzienlijke grens- of gewestgrensoverschrijdende milieueffecten kan hebben of als de bevoegde autoriteiten van de betrokken staten of gewesten daarom verzoeken, worden de betrokken bevoegde autoriteiten vóór de vergunningsbeslissing wordt genomen, op de hoogte gebracht van de redenen waarom de vrijstelling, vermeld in het eerste lid, is verleend.
De Vlaamse Regering kan nadere regels vaststellen voor de vrijstelling en de inhoud van het gemotiveerde verzoek, vermeld in het eerste lid, en voor de kennisgeving, vermeld in het vierde lid.
```

### flemish-dabm-decree-1995 p-4c005a972d0fd4a75467277b (context by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
§6. Een project dat met een specifiek decreet wordt aangenomen, kan door het decreet in kwestie vrijgesteld worden van de bepalingen over de openbare raadpleging over het project-MER, zoals vastgelegd in hoofdstuk 4 van deze titel, als aan de doelstellingen, vermeld in artikel 4.2.1, wordt voldaan.
Als het project aanzienlijke grens- of gewestgrensoverschrijdende milieueffecten kan hebben of als de bevoegde autoriteiten van de betrokken staten of gewesten daarom verzoeken, worden de betrokken bevoegde autoriteiten vóór de vergunningsbeslissing wordt genomen op de hoogte gebracht van de vrijstelling, vermeld in het eerste lid.
Vanaf 16 mei 2025 brengt het Vlaams expertisecentrum m.e.r. om de twee jaar de Europese Commissie op de hoogte van elk geval waarin de vrijstelling, vermeld in het eerste lid, is verleend.
```

### flemish-dabm-decree-1995 p-d8f42dbb924a335671f2b916 (context by lk-d9bbe379-c7dc-4687-abed-c9e396110e54)

```text
§4. De screening, vermeld in paragraaf 1, bevat ten minste de volgende elementen:
1° een beschrijving en verduidelijking van het voorgenomen project met in het bijzonder:
a) een beschrijving van de fysieke kenmerken van het hele project en, als dat relevant is, van sloopwerken;
b) een beschrijving van de locatie van het project met bijzondere aandacht voor de kwetsbaarheid van het milieu in de gebieden waarop het project een invloed kan hebben;
2° een beschrijving van de mogelijk aanzienlijke milieueffecten van het voorgenomen project;
3° als er informatie over deze effecten beschikbaar is: een beschrijving van de mogelijk aanzienlijke milieueffecten van het voorgenomen project ten gevolge van:
a) de verwachte residuen en emissies en de productie van afvalstoffen, als dat van toepassing is;
b) het gebruik van natuurlijke hulpbronnen, namelijk bodem, land, water en biodiversiteit;
4° in voorkomend geval een beschrijving van de kenmerken van het voorgeno-men project of van de geplande maatregelen om te vermijden of te voorko-men wat anders wellicht aanzienlijke milieueffecten zouden zijn geweest.
Bij de opmaak van de screening, vermeld in paragraaf 1, wordt, als dat relevant is, rekening gehouden met de criteria, vermeld in bijlage I, die bij dit decreet is gevoegd, en wordt, als dat relevant is, rekening gehouden met de beschikbare resultaten van andere relevante beoordelingen van de milieueffecten die zijn gemaakt met toepassing van deze titel of met toepassing van andere regelgeving.
Als de initiatiefnemer beslist dat het project niet aan een milieubeoordeling conform hoofdstuk 4 moet worden onderworpen, vermeldt de initiatiefnemer de belangrijkste redenen die zijn beslissing motiveren. In die motivering wordt verwezen naar de relevante criteria, vermeld in bijlage I, die bij dit decreet is gevoegd.
De Vlaamse Regering stelt de vorm en de inhoud van de screening, vermeld in paragraaf 1, vast.
```

### flemish-dabm-decree-1995 p-1c4998e5b5c22a435f19a509 (context by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
§4. De maximale bewaartermijnen voor persoonsgegevens die op basis van dit hoofdstuk met betrekking tot erkenningen worden verwerkt, bedraagt tot twintig jaar na verval van rechtswege van de erkenning.
De Vlaamse Regering kan de nadere regels bepalen voor de verwerking van de persoonsgegevens, de beveiliging van die gegevens en de passende waarborgen voor de rechten en vrijheden van de betrokkenen.
```

### flemish-dabm-decree-1995 p-a92a117c4350f46b13fabe75 (cited by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
ART. 15.1.1. (vanaf 2024-07-20)
Voor de toepassing van deze titel wordt verstaan onder :
1° milieuschade : schade aan beschermde soorten en natuurlijke habitats, schade aan water en bodemschade;
2° schade : een meetbare negatieve verandering in de natuurlijke rijkdommen of een meetbare aantasting van een ecosysteemfunctie, die direct of indirect optreedt;
3° natuurlijke rijkdommen : beschermde soorten en natuurlijke habitats, water en bodem;
4° functies en ecosysteemfuncties : de functies die de natuurlijke rijkdommen vervullen ten behoeve van andere natuurlijke rijkdommen of het publiek;
5° decreet Natuurbehoud : decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
6° schade aan beschermde soorten en natuurlijke habitats : elke vorm van schade die aanmerkelijke negatieve effecten heeft op het bereiken of het handhaven van de gunstige staat van instandhouding van deze soorten of habitats. Deze effecten worden bepaald aan de hand van de criteria als vermeld in bijlage III. Deze schade omvat niet de vooraf vastgestelde negatieve effecten van handelingen van een exploitant waarvoor uitdrukkelijke toestemming werd gegeven in overeenstemming met de bepalingen van artikel 36ter, §§ 3, 4 en 5, of met de bepalingen die genomen zijn ter uitvoering van artikelen 51 en 56 van het decreet Natuurbehoud wat betreft de vogelsoorten in bijlage IV van het decreet Natuurbehoud en de niet in die bijlage genoemde en geregeld voorkomende trekvogels, en wat betreft de dier- en plantensoorten van bijlage III van het decreet Natuurbehoud;
7° beschermde soorten en natuurlijke habitats :
a) de vogelsoorten in bijlage IV van het decreet Natuurbehoud, de niet in bijlage IV genoemde en geregeld voorkomende trekvogels, de dier- en plantensoorten in bijlage II of III van het decreet Natuurbehoud;
b) de habitats van de vogelsoorten in bijlage IV van het decreet Natuurbehoud, de habitats van de niet in bijlage IV genoemde en geregeld voorkomende trekvogels, de habitats van de dier- en plantensoorten in bijlage II van het decreet Natuurbehoud, de habitats genoemd in bijlage I van het decreet Natuurbehoud en de voortplantings- en rustplaatsen van de soorten in bijlage III van het decreet Natuurbehoud;
c) de soorten en de habitats, niet vermeld in de bijlagen I, II, III en IV van het decreet Natuurbehoud, die door de Vlaamse Regering, op advies van de bevoegde instantie, zijn aangeduid voor de toepassing van deze titel;
8° staat van instandhouding van een natuurlijke habitat : de som van de invloeden die op de betrokken natuurlijke habitat en de daar voorkomende typische soorten inwerken en op lange termijn gevolgen kunnen hebben voor de natuurlijke verspreiding, de structuur en de functies van die habitat of op het voortbestaan op lange termijn van de betrokken typische soorten op het grondgebied van het Vlaamse Gewest of in het natuurlijke verspreidingsgebied van die habitat;
9° staat van instandhouding van een soort : de som van de invloeden die op de betrokken soort inwerken en op lange termijn gevolgen kunnen hebben voor de verspreiding en de grootte van de populaties van die soort op het grondgebied van het Vlaamse Gewest of in het natuurlijke verspreidingsgebied van die soort;
10° gunstige staat van instandhouding van een natuurlijke habitat : staat die zich voordoet wanneer aan de volgende voorwaarden is voldaan :
a) het natuurlijke verspreidingsgebied van de habitat en de oppervlakte van die habitat binnen dat gebied zijn stabiel of nemen toe;
b) de nodige specifieke structuur en functies voor behoud op lange termijn bestaan en zullen in de afzienbare toekomst vermoedelijk blijven bestaan;
c) de staat van instandhouding van de voor de habitat typische soorten is gunstig als vermeld in 11°;
11° gunstige staat van instandhouding van een soort : staat die zich voordoet wanneer aan de volgende voorwaarden is voldaan :
a) uit populatiedynamische gegevens blijkt dat de betrokken soort nog altijd een levensvatbare component is van de habitat waarin de soort voorkomt en dat vermoedelijk op lange termijn zal blijven;
```

### flemish-dabm-decree-1995 p-b9e197bc64bd17b0fb5635b2 (cited by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
b) het natuurlijke verspreidingsgebied van die soort wordt niet kleiner of lijkt binnen afzienbare tijd niet kleiner te zullen worden;
c) er een voldoende grote habitat bestaat en waarschijnlijk zal blijven bestaan om de populaties van die soort op lange termijn in stand te houden;
12° decreet Integraal Waterbeleid : decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
13° schade aan water : elke vorm van schade die een aanmerkelijke negatieve invloed heeft op de ecologische toestand, het ecologisch potentieel of de chemische toestand van het oppervlaktewater of de chemische of kwantitatieve toestand van het grondwater als vermeld in het decreet Integraal Waterbeleid, met uitzondering van de negatieve effecten waarop artikel 1.7.2.5.4. van het decreet Integraal Waterbeleid van toepassing is;
14° water : alle oppervlaktewater en grondwater waarop het decreet Integraal Waterbeleid van toepassing is;
15° Bodemdecreet : decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
16° bodemschade : nieuwe bodemverontreiniging die de bodemsaneringnormen overschrijdt, conform de bepalingen van het Bodemdecreet;
17° exploitant : natuurlijke persoon of rechtspersoon die een beroepsactiviteit verricht of regelt, of aan wie doorslaggevende economische zeggenschap over het technisch functioneren van een dergelijke activiteit is overgedragen, met inbegrip van de houder van een vergunning of toelating voor het verrichten van een dergelijke activiteit of de persoon die een dergelijke activiteit laat registreren of er kennisgeving van doet;
18° beroepsactiviteit : een in het kader van een economische activiteit, een bedrijf of een onderneming verrichte activiteit, ongeacht het private, openbare, winstgevende of niet-winstgevende karakter daarvan;
19° maatregelen : preventieve maatregelen, inperkingsmaatregelen en herstelmaatregelen;
20° onmiddellijke dreiging van schade : een voldoende waarschijnlijkheid dat zich in de nabije toekomst milieuschade zal voordoen;
21° preventieve maatregelen : maatregelen naar aanleiding van een gebeurtenis, handeling of nalatigheid waardoor een onmiddellijke dreiging van milieuschade is ontstaan, teneinde die schade te voorkomen of tot een minimum te beperken;
22° inperkingsmaatregelen : maatregelen die erop gericht zijn de betrokken verontreinigende stoffen of enige andere schadefactoren onmiddellijk onder controle te houden, in te perken, te verwijderen of anderszins te beheersen, teneinde verdere milieuschade en negatieve effecten op de menselijke gezondheid of verdere aantasting van functies te beperken of te voorkomen;
23° herstelmaatregelen : maatregelen, met inbegrip van tussentijdse maatregelen, die gericht zijn op herstel, rehabilitatie of vervanging van de aangetaste natuurlijke rijkdommen of ecosysteemfuncties, of op het verschaffen van een gelijkwaardig alternatief voor rijkdommen of functies, als vermeld in de artikelen 15.3.3 tot en met 15.3.11;
24° referentietoestand : de toestand waarin de natuurlijke rijkdommen of ecosysteemfuncties zich ten tijde van de schade zouden hebben bevonden indien zich geen milieuschade had voorgedaan, gereconstrueerd aan de hand van de best beschikbare informatie;
25° regeneratie : in geval van water, beschermde soorten en natuurlijke habitats de terugkeer van de aangetaste natuurlijke rijkdommen of ecosysteemfuncties tot de referentietoestand; in geval van bodemschade het verdwijnen van een aanmerkelijk gevaar van een nadelig effect op de menselijke gezondheid, conform de bepalingen van het Bodemdecreet terzake. Regeneratie omvat eveneens natuurlijke regeneratie;
26° primaire herstelmaatregelen : maatregelen waardoor aangetaste natuurlijke rijkdommen of ecosysteemfuncties tot de referentietoestand worden teruggebracht of hersteld;
27° complementaire herstelmaatregelen : maatregelen met betrekking tot natuurlijke rijkdommen of ecosystemen ter compensatie van het feit dat primaire herstelmaatregelen niet tot volledig herstel van de aangetaste natuurlijke rijkdommen of ecosysteemfuncties leiden. Zij hebben tot doel eenzelfde niveau van natuurlijke rijkdommen of ecosysteemfuncties te scheppen, zo nodig ook op een andere locatie, als het geval zou zijn wanneer de aangetaste locatie in haar referentietoestand hersteld zou zijn. Waar mogelijk en passend moet de andere locatie geografisch verbonden zijn met de aangetaste locatie, rekening houdend met de belangen van de getroffen populatie. Deze maatregelen zijn zodanig opgezet dat de extra natuurlijke rijkdommen of ecosysteemfuncties beantwoorden aan de tijdspreferenties en het tijdschema van de herstelmaatregelen;
28° compenserende herstelmaatregelen : maatregelen ter compensatie van tussentijdse verliezen van natuurlijke rijkdommen of ecosysteemfuncties die zich voordoen tussen het tijdstip waarop de schade ontstaat en het tijdstip waarop primaire herstelmaatregelen hun volledige uitwerking hebben bereikt. Deze compensatie houdt in dat op de aangetaste locatie of op een alternatieve locatie aan beschermde natuurlijke habitats en soorten of water aanvullende verbeteringen worden aangebracht. Deze maatregelen bestaan niet uit financiële compensatie voor het publiek. Deze maatregelen zijn zodanig opgezet dat de extra natuurlijke rijkdommen of ecosysteemfuncties beantwoorden aan de tijdspreferenties en het tijdschema van de herstelmaatregelen;
29° tussentijdse verliezen : verliezen die het gevolg zijn van het feit dat de aangetaste natuurlijke rijkdommen of functies van natuurlijke rijkdommen hun ecologische functies niet kunnen vervullen of geen functies kunnen vervullen voor andere natuurlijke rijkdommen of het publiek totdat de primaire of complementaire maatregelen hun uitwerking hebben bereikt. Deze maatregelen bestaan niet uit financiële compensatie voor het publiek;
```

### flemish-dabm-decree-1995 p-4b92c6d0a0a391cd1fa09e75 (context by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
30° kosten : de kosten die verantwoord zijn in het licht van de noodzaak een juiste en doeltreffende toepassing van deze titel te garanderen. Deze kosten omvatten ook de ramingskosten van milieuschade of de onmiddellijke dreiging dat dergelijke schade ontstaat en de kosten van alternatieve maatregelen, alsook de administratieve, juridische en handhavingkosten, de kosten van het vergaren van gegevens en andere algemene kosten, en de kosten in verband met monitoring en toezicht.
```

### flemish-dabm-decree-1995 p-32602ec73e18d0a88a2847b2 (context by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
ART. 2.1.24bis. (vanaf 2006-06-24)
Een gemeentelijk milieubeleidsplan als vermeld in artikel 2.1.21 wordt een eerste keer opgesteld in 2007. Op dat ogenblik kan ook gekozen worden voor een bekrachtiging of actualisering van het bestaande gemeentelijk milieubeleidsplan, eventueel gekoppeld aan een verlenging van de planperiode. In dit geval volstaat een herzieningsprocedure als vermeld in artikel 2.1.23bis.
```

### flemish-dabm-decree-1995 p-24d7f6a257f74bacc19211c6 (cited by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
ART. 15.1.2. (vanaf 2007-04-30)
Deze titel is van toepassing op milieuschade die wordt veroorzaakt door enige beroepsactiviteit, zoals vermeld in bijlage IV, of op een onmiddellijke dreiging dat dergelijke schade ontstaat als gevolg van een van die beroepsactiviteiten.
Deze titel is eveneens van toepassing op schade aan beschermde soorten en natuurlijke habitats die wordt veroorzaakt door enige andere dan de in bijlage IV vermelde beroepsactiviteiten, alsook op de onmiddellijke dreiging dat dergelijke schade ontstaat als gevolg van een van die andere beroepsactiviteiten, op voorwaarde dat kan worden aangetoond dat de exploitant in gebreke of nalatig is geweest.
```

### flemish-dabm-decree-1995 p-b60c072f2d1c399733f7ec6f (context by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
ART. 15.1.3. (vanaf 2007-04-30)
Deze titel is van toepassing onverminderd strengere bepalingen met betrekking tot de beroepsactiviteit die onder het toepassingsgebied van deze titel valt.
```

### flemish-dabm-decree-1995 p-14435c3b484039bb418fd86c (context by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
ART. 15.8.10. (vanaf 2016-01-08)
Wanneer zich meerdere gevallen van milieuschade hebben voorgedaan en de bevoegde instantie er niet voor kan zorgen dat de noodzakelijke inperkingsmaatregelen en herstelmaatregelen gelijktijdig worden genomen, kan de bevoegde instantie bepalen welk geval van schade eerst moet worden hersteld.
Bij het nemen van deze beslissing houdt de bevoegde instantie onder meer rekening met de aard, de omvang en de ernst van de milieuschade en met de mogelijkheid van natuurlijke regeneratie. Zij houdt ook rekening met het gevaar voor de menselijke gezondheid.
```

### flemish-dabm-decree-1995 p-eeba5e6163e10c7008a7ec7c (cited by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
ART. 15.8.20. (vanaf 2016-01-08)
...
BIJLAGE IV. (vanaf 2017-01-29)
De Vlaamse Regering is ertoe gemachtigd om de bijlage te wijzigen teneinde de conformiteit met het Europees recht terzake te garanderen.
1. De exploitatie van GPBV-installaties onder meer deze zoals bepaald door sub 16° van artikel 1 van titel I van het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning, hierna het VLAREM genoemd, met uitzondering van installaties of delen daarvan die bestemd zijn voor het onderzoek, de ontwikkeling, en het testen van nieuwe producten en processen.
2. Alle afvalbeheeractiviteiten, zoals de inzameling, het vervoer, de nuttige toepassing en de verwijdering van afvalstoffen, met inbegrip van het toezicht op dergelijke activiteiten en de nazorg op de verwijderingslocaties onder meer deze waarop rubriek 2 van bijlage 1 van titel 1 van het VLAREM van toepassing is of die onderworpen zijn aan een andere vergunnings- of registratieplicht.
Deze activiteiten omvatten onder meer de exploitatie van stortplaatsen en de exploitatie van verbrandingsinstallaties.
Het voor landbouwdoeleinden verspreiden van rioolslib uit zuiveringsinstallaties voor stedelijk afvalwater valt, mits dat volgens een erkende norm gezuiverd is, niet onder deze activiteiten.
3. Lozingen in oppervlaktewater onder meer deze waarop de subrubrieken 3.4 en 3.6.3 van bijlage 1 van titel I van het VLAREM op van toepassing zijn en die aan een voorafgaande vergunning zijn onderworpen.
4. Lozingen van stoffen in het grondwater onder meer deze waarop de subrubrieken 52.1.1°, 52.2.2° en 52.2.3° van bijlage 1 van titel I van het VLAREM van toepassing zijn en die aan een voorafgaande vergunning zijn onderworpen.
5. Lozingen of injectie van verontreinigende stoffen in oppervlaktewater of het grondwater onder meer deze waarop de subrubrieken 3.4, 3.6.3, 52.1.1°, 52.2.2° en 52.2.3° van bijlage 1 van titel I van het VLAREM van toepassing zijn en aan een vergunnings-, toestemmings- of registratieplicht zijn onderworpen.
6. Alle wateronttrekking en -opstuwing onder meer deze waarop de rubrieken en subrubrieken 53.2, 53.2.1°.b) en c), 53.4.2°.b) en c), 53.6, 53.7, 53.8.2° en 3°, 53.9 en 56, van bijlage 1 van titel I van het VLAREM van toepassing zijn en aan een voorafgaande toestemming onderworpen zijn.
7. De fabricage, het gebruik, de opslag, de verwerking, de storting, de emissie in het milieu en het vervoer op het terrein van de onderneming van :
a) gevaarlijke stoffen;
b) gevaarlijke preparaten;
c) gewasbeschermingsmiddelen; of
d) biociden onder meer deze als vermeld in artikel 8 van titel I van VLAREM.
8. Het vervoer over de weg, per spoor, over de binnenwateren, over zee of in de lucht van gevaarlijke of verontreinigende goederen onder meer deze als gedefinieerd hetzij in de bijlage bij het koninklijk besluit van 9 maart 2003 inzake het vervoer van gevaarlijke stoffen over de weg, met uitsluiting van ontplofbare of gevaarlijke stoffen, hetzij in de bijlage bij het koninklijk besluit van 11 december 1998 inzake het vervoer van gevaarlijke stoffen per spoor, hetzij in in het decreet van 16 juni 2006 betreffende de begeleiding van de scheepvaart op de maritieme toegangswegen en de organisatie van het Maritiem Reddings- en Coördinatiecentrum.
9. Met betrekking tot de uitstoot in de lucht van verontreinigende stoffen, de exploitatie van installaties onder meer deze waarop rubriek 20 van titel I van het VLAREM van toepassing is en die aan een vergunningsplicht zijn onderworpen, met uitzondering van de subrubrieken waarvoor er een « 3 » staat in de derde kolom.
10. Het ingeperkte gebruik, met inbegrip van vervoer, van genetisch gemodificeerde micro-organismen onder meer deze waarop de rubriek 51 van titel I van het VLAREM van toepassing is.
```

### flemish-dabm-decree-1995 p-cce28d2594bfaf377be635f8 (context by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
11. Elke doelbewuste introductie van genetisch gemodificeerde organismen in het milieu, daaronder begrepen het vervoer van genetisch gemodificeerde organismen als onder meer bedoeld in hoofdstuk II van het koninklijk besluit van 21 februari 2005 tot reglementering van de doelbewuste introductie in het leefmilieu evenals van het in de handel brengen van genetisch gemodificeerde organismen of producten die er bevatten.
12. Elke grensoverschrijdende overbrenging van afvalstoffen binnen, naar en uit de Europese Unie waarvoor een toestemming is vereist dan wel een verbod geldt in de zin van verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen.
13. Het beheer van winningsafvalvoorzieningen onder meer deze waarop rubriek 2.3.11 van titel I van het VLAREM van toepassing is.
14. De exploitatie van opslaglocaties overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond.
```

### flemish-dabm-decree-1995 p-3f871129e792b5d551aa9890 (context by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
ART. 15.1.4. (vanaf 2007-04-30)
Deze titel is van toepassing onverminderd het toepasselijke aansprakelijkheidsrecht, het recht inzake de toegang tot de rechter en de wetgeving inzake jurisdictieconflicten.
```

### flemish-dabm-decree-1995 p-0c5b43377ccbfbb8879a13bf (cited by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
ART. 15.1.5. (vanaf 2007-04-30)
Deze titel is niet van toepassing op gevallen van lichamelijk letsel, schade aan particuliere eigendom of economisch verlies en geeft aldus personen geen recht op schadevergoeding vanwege milieuschade of een onmiddellijke dreiging van dergelijke schade.
```

### flemish-dabm-decree-1995 p-66141f022ed68bda21fc7402 (context by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
ART. 15.1.6. (vanaf 2007-04-30)
```

### flemish-dabm-decree-1995 p-67d38bbbe2cfe71506e24860 (context by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
§ 3. Deze titel is niet van toepassing op activiteiten die uitsluitend de bescherming tegen natuurrampen tot doel hebben.
```

### flemish-dabm-decree-1995 p-0df936122212520ae32b3991 (cited by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
§ 4. Deze titel is niet van toepassing op :
1° schade, die veroorzaakt is door een emissie, een gebeurtenis of een incident die/dat heeft plaatsgevonden vóór 30 april 2007;
2° schade, die veroorzaakt is door een emissie, een gebeurtenis of een incident die/dat heeft plaatsgevonden op of na 30 april 2007, indien de schade het gevolg is van een specifieke activiteit die heeft plaatsgevonden en beëindigd is voor die datum;
3° schade, indien het meer dan dertig jaar geleden is dat de emissie, de gebeurtenis of het incident die/dat tot schade heeft geleid, heeft plaatsgevonden.
```

### flemish-dabm-decree-1995 p-47ddfc217f20cc93e0caa41b (context by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
§ 5. Deze titel is niet van toepassing op nucleaire risico's en op milieuschade, of op de onmiddellijke dreiging dat dergelijke schade ontstaat, als gevolg van activiteiten waarop het verdrag tot oprichting van de Europese Gemeenschap voor Atoomenergie van toepassing is, of als gevolg van een incident of activiteit waarvoor de aansprakelijkheid of schadevergoeding binnen de werkingssfeer valt van een van de volgende internationale overeenkomsten, met inbegrip van toekomstige wijzigingen daarvan :
1° het Verdrag van Parijs van 29 juli 1960 inzake wettelijke aansprakelijkheid op het gebied van de kernenergie alsook het Verdrag van Brussel van 31 januari 1963 tot aanvulling van het Verdrag van Parijs;
2° het Verdrag van Wenen van 21 mei 1963 inzake de wettelijke aansprakelijkheid voor kernschade;
3° het Verdrag van 12 september 1997 inzake aanvullende vergoeding voor kernschade;
4° het gezamenlijk protocol van 21 september 1988 betreffende de toepassing van het verdrag van Wenen en het Verdrag van Parijs;
5° de overeenkomst van Brussel van 17 december 1971 inzake de wettelijke aansprakelijkheid op het gebied van het zeevervoer van nucleaire stoffen.
```

### flemish-dabm-decree-1995 p-3103376ea0b3108c501eeabf (cited by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
§ 1. Deze titel is niet van toepassing op milieuschade, of op de onmiddellijke dreiging dat dergelijke schade ontstaat, als gevolg van :
1° een oorlogshandeling, vijandelijkheden, burgeroorlog of oproer;
2° een natuurverschijnsel dat uitzonderlijk, onontkoombaar en onafwendbaar is.
```

### flemish-dabm-decree-1995 p-fd7de6f0eb686c0394a477d8 (context by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
§ 2. Deze titel is niet van toepassing op activiteiten die hoofdzakelijk de landsverdediging of de internationale veiligheid dienen.
```

### flemish-dabm-decree-1995 p-713aefa0769ee03822baa11c (context by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
§ 6. Deze titel is niet van toepassing op milieuschade, of op de onmiddellijke dreiging dat dergelijke schade ontstaat, als gevolg van een incident waarvoor de aansprakelijkheid of schadevergoeding binnen de werkingssfeer valt van een van de volgende internationale overeenkomsten, met inbegrip van de toekomstige wijzigingen daarvan :
1° het internationaal verdrag van 27 november 1992 inzake de wettelijke aansprakelijkheid voor schade door verontreiniging door olie;
2° het internationaal verdrag van 27 november 1992 tot oprichting van een internationaal fonds voor de vergoeding van schade door verontreiniging door olie.
```

### flemish-dabm-decree-1995 p-ea9511064bca33ee90bae166 (cited by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
§ 7. Deze titel is alleen van toepassing op milieuschade, of op de onmiddellijke dreiging dat dergelijke schade ontstaat, die het gevolg is van diffuse verontreiniging, wanneer een oorzakelijk verband kan worden gelegd tussen de schade en de activiteiten van individuele exploitanten.
```

### flemish-dabm-decree-1995 p-0b81c2a4010576ad01c9ee1a (context by lk-f41505b0-5674-4956-babe-02597df3733a)

```text
ART. 15.2.1. (vanaf 2007-04-30)
Wanneer zich nog geen milieuschade heeft voorgedaan maar een onmiddellijke dreiging bestaat dat dergelijke schade zal ontstaan, neemt de exploitant onverwijld de nodige preventieve maatregelen.
```

