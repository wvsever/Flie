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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 }
]
```

## lk-05ff9af8-430a-44b5-b73d-7a13be86c8f3

- inputSha256: `920a14c0d0c62d3124720f52e8524eb75c1b24b6917d090564385d9cb16b13c0`
- dependencyDigests: `{"lk-dada9d71-3d6f-44c4-b0d1-019f076c135e": "c843a8ebbc44a17f5c3d941ba7b73a1dc2aa8b7f1262fba9351b248b81a0df8d"}`
- passages: flemish-energy-decree-2009/p-44a619b4a2c3fb9d46eefa4b (context), flemish-energy-decree-2009/p-919799b66148ab8069308a60 (cited), flemish-energy-decree-2009/p-447b7af81a86b2a8b60d5abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05ff9af8-430a-44b5-b73d-7a13be86c8f3","kind":"reference","title":"Energiedecreet art. 11.1/1.2, fourth paragraph (version from 21 March 2026): the Flemish Government may exempt certain buildings that meet the building automation and control requirements of the first and second paragraphs from obligations on regular inspections of the accessible parts of heating or air-conditioning systems (including combined ventilation) above 70 kW","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen. Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"De gebouwautomatisering en -controlesystemen, vermeld in het eerste lid, kunnen ten minste:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"1° het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"2° de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"3° communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"4° de binnenmilieukwaliteit monitoren."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan voor bepaalde gebouwen die voldoen aan de voorwaarden, vermeld in het eerste en tweede lid, vrijstellingen bepalen met betrekking tot verplichtingen aangaande regelmatige keuringen van:"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"1° de toegankelijke delen van verwarmingssystemen of van gecombineerde ruimteverwarmings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"2° de toegankelijke delen van airconditioningsystemen of gecombineerde airconditionings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW."}],"actor":{"text":"Flemish Government (enabling power); this paragraph imposes no duty on a building owner, user or contractor.","evidenceIds":["e8"]},"action":{"text":"May lay down exemptions from obligations concerning regular inspections of (1°) the accessible parts of heating systems or combined space-heating and ventilation systems with a nominal output of more than 70 kW and (2°) the accessible parts of air-conditioning systems or combined air-conditioning and ventilation systems with a nominal output of more than 70 kW.","evidenceIds":["e8","e9","e10"]},"conditions":[{"text":"Only for certain buildings that meet the conditions of the first and second paragraphs of art. 11.1/1.2: non-residential buildings with covered heating or air-conditioning systems above 290 kW (by 31 December 2025) or above 70 kW (from 31 December 2029) that have building automation and control systems with the four minimum capabilities (energy monitoring and adjustment; efficiency benchmarking, loss detection and informing the manager; communication and interoperability; indoor environmental quality monitoring). That requirement is stated in lk-dada9d71-3d6f-44c4-b0d1-019f076c135e.","evidenceIds":["e1","e2","e3","e4","e5","e6","e8"]}],"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 11.1/1.2, Codex Vlaanderen version 1540859 from 21 March 2026, the only archived version of the article; the Belgian Official Gazette text was not read.","This is an enabling power, not an exemption: no inspection exemption follows from it until the Government lays one down. In the archived Energiebesluit (flemish-energy-decree-2010 and the consolidation flemish-energy-decree-2010-codex-2027-01-07) only art. 9.4.1 mentions 'gebouwautomatisering', and it lays down no inspection exemption. Whether the power has been exercised elsewhere, for instance in the rules on regular inspection of heating or air-conditioning systems, was not researched and stays UNKNOWN.","Not claimed here, because lk-dada9d71-3d6f-44c4-b0d1-019f076c135e holds them: the building automation and control duty itself (first and second paragraphs), the feasibility-exception power (third paragraph), the duty-bearer (Energiebesluit art. 9.4.1, third paragraph: owner or real-right holder of the systems, with a rebuttable presumption on the building owner or real-right holder), the exclusion of buildings with only one of space heating, space cooling and ventilation and the aggregation of connected generators (art. 9.4.1, first and second paragraphs). The fifth and sixth paragraphs (how nominal output is calculated and further requirements; imposing the duty on owners, real-right holders or users) are reflected in Energiebesluit art. 9.4.1 and are not claimed here either.","LR5 improvement 2026-12-24: three initial reviews (blind Opus claude-w25-rev-a and claude-w25-rev-b, package lp-13abb346ef682f8d80cc65cf; GPT-6.2 chatgpt-p1-011-20261214-review) found this record duplicated the ACTIVE record lk-dada9d71-3d6f-44c4-b0d1-019f076c135e (same passage, same duty) and named buildings as actor without the Energiebesluit art. 9.4.1 duty-bearer, exclusion and aggregation. lk-dada9d71 is outside this improvement package, so this record is not marked MERGED (no MERGED_FROM back-edge can be added to it); it is narrowed to the inspection-exemption power of the fourth paragraph, which lk-dada9d71 does not hold, with a DEPENDS_ON edge to it. The stray note on the commencement of art. 11.2/2.1 is removed. Quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-dada9d71-3d6f-44c4-b0d1-019f076c135e","evidenceIds":["e8"],"note":"The power covers only buildings 'die voldoen aan de voorwaarden, vermeld in het eerste en tweede lid', i.e. the building automation and control requirement stated in the target."}]}
```

## lk-0cf09d12-dd58-4d4d-a426-fa0d67248010

- inputSha256: `f6f190b8d219679020c189f0f3de4cb7d143ff805f3dff7f535aceeb3174dd89`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-e5522f5806fd40bcf597620a (context), flemish-energy-ministerial-decision/p-f769ea18e0e9b6bf410e5858 (cited), flemish-energy-ministerial-decision/p-62726b0f7d7f5a94f9db1e6a (context), flemish-energy-decree-2010/p-7baaf2b6af4214a392e95e10 (context), flemish-energy-decree-2010/p-861e5094a466b0dcb66f7439 (cited), flemish-energy-decree-2010/p-50c960768fc6ef558498d9b7 (context), flemish-energy-decree-2009/p-158fb67c86e039bc42fb7c00 (context), flemish-energy-decree-2009/p-8bc2c9b2c1a2e315278cdd43 (cited), flemish-energy-decree-2009/p-f515228711689769dde7cf2a (context), flemish-energy-ministerial-decision/p-e1cf240bbdbc69cf70923f55 (context), flemish-energy-ministerial-decision/p-58cdedbb6a1e4cc97a292646 (cited), flemish-energy-ministerial-decision/p-a9a95db33ddb36e0d082c828 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0cf09d12-dd58-4d4d-a426-fa0d67248010","kind":"exception","title":"Ministerial decree of 28 December 2018 on energy performance, art. 54 (version from 1 January 2019): agricultural buildings with low energy demand are exempt from the EPB requirements of the Energy Decree of 19 November 2010","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f769ea18e0e9b6bf410e5858","quote":"Artikel 54. ( 01/01/2019 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f769ea18e0e9b6bf410e5858","quote":"Landbouwgebouwen met lage energiebehoefte zijn vrijgesteld van de geldende EPB-eisen, vermeld in het Energiebesluit van 19 november 2010."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-861e5094a466b0dcb66f7439","versionId":"1483052","versionStart":"2023-09-07","quote":"Gebouwen van landbouwbedrijven met een lage energiebehoefte en gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt, met uitzondering van EPW- en EPN-eenheden, kunnen worden vrijgesteld van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"8° voor niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt;"},{"id":"e6","sourceId":"flemish-energy-ministerial-decision","passageId":"p-58cdedbb6a1e4cc97a292646","quote":"Artikel 1. ( 01/01/2024 - ... )"},{"id":"e7","sourceId":"flemish-energy-ministerial-decision","passageId":"p-58cdedbb6a1e4cc97a292646","quote":"In dit besluit wordt verstaan onder:"},{"id":"e8","sourceId":"flemish-energy-ministerial-decision","passageId":"p-58cdedbb6a1e4cc97a292646","quote":"15° landbouwgebouw met lage energiebehoefte: elk gebouw of gebouwdeel van een landbouwbedrijf dat geen EPW-eenheid, EPN-eenheid, serre voor warme teelten, gebouw voor energie-intensieve productie-, bewaring en/of primaire behandeling van plantaardige producten, varkensstal of pluimveestal is;"}],"actor":{"text":"No person is addressed: art. 54 exempts the qualifying agricultural building itself from the applicable EPB requirements.","evidenceIds":["e2"]},"action":{"text":"The applicable EPB requirements do not apply to the building.","evidenceIds":["e2"]},"conditions":[{"text":"The building or building part qualifies under the definition of art. 1, 15° (version from 1 January 2024): every building or building part of an agricultural business that is not an EPW unit, an EPN unit, a greenhouse for warm cultivation, a building for energy-intensive production, storage and/or primary treatment of plant products, a pig house or a poultry house.","evidenceIds":["e6","e7","e8","e2"]},{"text":"Context from the higher rules: the Energy Decree of 8 May 2009, art. 11.1.4, 8° (version from 9 April 2022) lets the Flemish Government exempt agricultural buildings not intended for habitation with a low energy demand; the Energy Order of 19 November 2010, art. 9.1.22/1 (version from 7 September 2023) says such buildings may be exempted from one or more EPB requirements, except EPW and EPN units.","evidenceIds":["e4","e5","e3"]}],"timing":[{"text":"Article version from 1 January 2019.","evidenceIds":["e1"]},{"text":"The definition in art. 1, 15° is quoted in its version from 1 January 2024; the wording that applied between 1 January 2019 and 1 January 2024 is not archived.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the ministerial decree of 28 December 2018 on energy performance (SHA-256 c6b1c52a…); linked annex files were not acquired. Article start dates are those shown in the archive; whether the version is still in force on 9 December 2026 was not verified.","'Landbouwgebouw met lage energiebehoefte' is defined in art. 1, 15° of the same ministerial decree (version from 1 January 2024); the definition excludes EPW and EPN units, greenhouses for warm cultivation, buildings for energy-intensive production, storage and/or primary treatment of plant products, pig houses and poultry houses, so art. 54 does not cover them. This is consistent with Energiebesluit art. 9.1.22/1 (version from 7 September 2023), which excludes EPW and EPN units, and with the limit of Energy Decree art. 11.1.4, 8° (version from 9 April 2022) to agricultural buildings not intended for habitation. The definition that applied to files before 1 January 2024 is not archived and stays UNKNOWN.","Whether a given building qualifies is decided by the declarant, EPB reporter and authority, not by Flie.","Art. 54 does not address contractors; a contractor building such a shed is concerned only in that the EPB requirements do not apply to the building.","LR5 improvement 2026-12-24: two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-13abb346ef682f8d80cc65cf) found the record said the term was undefined and the EPW/EPN question open, although art. 1, 15° of the same ministerial decree defines it; the definition is added as evidence and condition, the limitation is corrected, and contractors are removed as actor. Quotations re-checked against the archived text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-11d1d0ba-5602-446b-80f3-815fce998bd2

- inputSha256: `64916543797c544ebfac8cf71191784c3bb58ce854bffb71616ae5a5cb593dfb`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-32b0b14fbc64615be3792dbc (context), flemish-energy-decree-2009/p-f95961eaf57a25587615715b (cited), flemish-energy-decree-2009/p-1ebc76bae98def117f7d8528 (context), flemish-energy-decree-2009/p-8602650a37c0bfd62c5d6480 (context), flemish-energy-decree-2009/p-0646adc542ed9ee05ad71865 (cited), flemish-energy-decree-2009/p-a24546719eb4616f617c6803 (context), flemish-energy-decree-2009/p-f0e8b18df85f5b378bf72b36 (cited), flemish-energy-decree-2009/p-cb4a823dbdc8570525ded8d1 (cited), flemish-energy-decree-2009/p-dac3aae2d53446616626b8c6 (context), flemish-energy-decree-2009/p-821cde95edd32b050da68657 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11d1d0ba-5602-446b-80f3-815fce998bd2","kind":"financial","title":"Energiedecreet art. 13.4.13, § 1 (version from 21 March 2026): after VEKA notice, administrative fine of EUR 300 to EUR 1,200 by loan amount for a borrower who does not meet the loan or interest-subsidy obligations set by or under art. 8.2.2, § 1, third paragraph, or art. 8.2.3, § 2","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"§ 1. Als het VEKA vaststelt dat niet aan de verplichtingen, vastgesteld door of krachtens artikel 8.2.2, § 1, derde lid, of artikel 8.2.3, § 2, is voldaan, maant het VEKA de kredietnemer aan om binnen een gestelde termijn de betreffende verplichtingen na te leven."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"Als de kredietnemer bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de kredietnemer een administratieve geldboete op van:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"1° 300 euro voor een leningsbedrag tot en met 15.000 euro;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"2° 600 euro voor een leningsbedrag van 15.001 tot en met 30.000 euro;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"3° 900 euro voor een leningsbedrag van 30.001 euro tot en met 45.000 euro;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"4° 1200 euro voor een leningsbedrag vanaf 45.001 euro."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"§1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-cb4a823dbdc8570525ded8d1","versionId":"1423146","versionStart":"2021-04-22","quote":"De Vlaamse Regering bepaalt de minimale voorwaarden waartegen de rentesubsidie wordt toegekend."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-f0e8b18df85f5b378bf72b36","versionId":"1423146","versionStart":"2021-04-22","quote":"Deze tegemoetkoming kan de vorm aannemen van een rentesubsidie."}],"actor":{"text":"The borrower (kredietnemer) bound by the obligations set by or under art. 8.2.2, § 1, third paragraph (conditions the Government may attach to a Government loan for energy-saving or housing-quality investments) or art. 8.2.3, § 2 (minimum conditions of the interest subsidy).","evidenceIds":["e1","e7","e8","e9"]},"action":{"text":"VEKA imposes an administrative fine of EUR 300 for a loan amount up to and including EUR 15,000, EUR 600 for EUR 15,001 up to and including EUR 30,000, EUR 900 for EUR 30,001 up to and including EUR 45,000, and EUR 1,200 for a loan amount from EUR 45,001.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"VEKA finds that obligations set by or under art. 8.2.2, § 1, third paragraph (version from 23 January 2023: conditions attached to obtaining a loan, such as drawing up an energy performance certificate, reaching a minimum energy-performance level or meeting the elementary safety, health and housing-quality requirements), or art. 8.2.3, § 2 (version from 22 April 2021: the minimum conditions on which the interest subsidy is granted), have not been met.","evidenceIds":["e1","e7","e8","e9","e10"]},{"text":"VEKA has given the borrower formal notice to comply within a set period, and the borrower is still in default when that period expires.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"EUR 300 (loan amount up to and including EUR 15,000); EUR 600 (EUR 15,001 to 30,000); EUR 900 (EUR 30,001 to 45,000); EUR 1,200 (from EUR 45,001).","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 13.4.13, § 1, Codex Vlaanderen version 1540883 from 21 March 2026; arts. 8.2.2, § 1 (version 1463228 from 23 January 2023) and 8.2.3 (version 1423146 from 22 April 2021). The Belgian Official Gazette texts were not read.","The fine concerns failure to meet the loan or interest-subsidy conditions, not ordinary late repayment of a loan. The conditions actually set by the Government or in the loan and subsidy arrangements (implementing decrees, loan agreements, the cooperation protocol with lenders under art. 8.2.3, § 2) were not read and stay UNKNOWN; which 'loan amount' is used for an interest subsidy is not stated. The integer-euro bracket wording is kept exactly; amounts between the bracket ends (for example EUR 15,000.50) are not addressed by the text.","Procedure in art. 13.4.13, §§ 2 to 7 (registered-letter notice, payment within sixty days, five-year limitation, enforcement order) is not claimed here. Not a construction-contractor duty unless the company is itself such a borrower.","LR5 improvement 2026-12-24: a GPT-6.2 initial review (chatgpt-p1-011-20261214-review) and a blind Opus remark (claude-w25-rev-a) found the title suggested ordinary loan default and the referenced loan and interest-subsidy conditions were outside the claim; the title is narrowed and arts. 8.2.2, § 1 and 8.2.3 are quoted as conditions. Quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-20462924-fad4-43c3-b28b-78b69c1de3de

- inputSha256: `76364ddb808de0439726c3f7edc06ac15cd066fd93c0d87a7577bb447e419218`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-59bba2c9e71928c630db4b7f (context), flemish-energy-decree-2009/p-10d34c303408476458c499da (cited), flemish-energy-decree-2009/p-2a3769da145e3e7ec711719e (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (cited), flemish-energy-decree-2009/p-da7b2b1d538e7eaf6bd0d364 (context), flemish-energy-decree-2009/p-ee8bcc74ff7873c4df4fdd11 (context), flemish-energy-decree-2009/p-fb6a1a2525d03ee23247fc14 (cited), flemish-energy-decree-2009/p-29b0d3c668ddc8c562597b08 (cited), flemish-energy-decree-2009/p-3a5dd6497585204cfd8687e7 (context), flemish-energy-decree-2009/p-1d5a7db94426f6be2a769d04 (context), flemish-energy-decree-2009/p-038f77b021a70c7b45a68ea0 (cited), flemish-energy-decree-2009/p-2b6fd0d3ae6c2299b1d87e95 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20462924-fad4-43c3-b28b-78b69c1de3de","kind":"financial","title":"Energiedecreet art. 13.4.5, § 5 (version from 21 March 2026): when an EPB declaration is filed late or not at all and the declarant ignores VEKA notice, VEKA imposes a declaration fine (EUR 1,000 plus EUR 1 per m³, maximum EUR 10,000), then a daily fine of EUR 10, and, if a control shows unmet EPB requirements, double the art. 13.4.6 fine","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-10d34c303408476458c499da","versionId":"1540875","versionStart":"2026-03-21","quote":"§ 5. Als een EPB-aangifte laattijdig of helemaal niet wordt ingediend, maant het VEKA de aangifteplichtige aan om binnen een gestelde termijn de betreffende verplichtingen na te leven."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-10d34c303408476458c499da","versionId":"1540875","versionStart":"2026-03-21","quote":"Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op. Die administratieve geldboete bedraagt 1000 euro voor elke EPB-aangifte die niet of te laat is ingediend, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd. De maximale boete bedraagt 10.000 euro per EPB-aangifte die niet of te laat is ingediend."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-10d34c303408476458c499da","versionId":"1540875","versionStart":"2026-03-21","quote":"Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de in het tweede lid vermelde termijn wordt overschreden."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-10d34c303408476458c499da","versionId":"1540875","versionStart":"2026-03-21","quote":"Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft en uit een controle blijkt dat de EPB-eisen niet werden gerespecteerd, legt het VEKA, naast de administratieve geldboete, vermeld in het tweede lid, de aangifteplichtige een administratieve geldboete op die het dubbele bedraagt van de administratieve geldboete die berekend is volgens de bepalingen van artikel 13.4.6. Voor de bepaling van die administratieve geldboete worden daarbij de waarden die vastgesteld zijn in de EPB-aangifte, vervangen door de waarden vastgesteld bij controle."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-3d8f30a5d798ef5271921ad0","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-fb6a1a2525d03ee23247fc14","versionId":"1490038","versionStart":"2023-12-17","quote":"Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-29b0d3c668ddc8c562597b08","versionId":"1490038","versionStart":"2023-12-17","quote":"De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume en 10 euro per m3 beschermd volume dat gerenoveerd wordt of een functiewijziging ondergaat."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"1.9 Bepaling van het beschermd volume als de EPB-aangifte niet voldoet aan de voorwaarden voor de vorm en de inhoud of als de EPB-aangifte niet of laattijdig wordt ingediend."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Het beschermd volume wordt overgenomen uit de ingediende startverklaring met voorafberekening. Bij het ontbreken van de startverklaring wordt het beschermd volume berekend op basis van de vergunningsplannen of wordt het totaal volume van het gebouw overgenomen uit het statistisch formulier bij de stedenbouwkundige vergunning of het aanvraagformulier bij de omgevingsvergunning voor stedenbouwkundige handelingen. Als het gebouw verschillende EPB-eenheden omvat waarvoor een EPB-aangifte moet worden ingediend, wordt het volume per EPB-eenheid bepaald door het totaal volume van het gebouw forfaitair te verminderen met 10 % (ingenomen volume gemeenschappelijke delen) en daarna te delen door het aantal EPB-eenheden."}],"actor":{"text":"The aangifteplichtige (EPB declarant): under art. 11.1.9, § 1, first paragraph (version from 1 April 2023), the holder of the environmental permit for urban-development acts or the person who made the notification; the declarant role can pass to a new owner or permit holder under § 1, second paragraph, and under § 2 a promotor-bouwheer is always the declarant in an agreement to sell, build or renovate a building unless the three conditions of § 2 are met. A contractor carrying out the works is the declarant only if it holds one of these roles.","evidenceIds":["e1","e5","e6"]},"action":{"text":"VEKA imposes, in steps: a declaration fine; then a daily coercive fine; and, where a control shows the EPB requirements were not met, an additional fine of double the fine calculated under art. 13.4.6.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Start: an EPB declaration is filed late or not at all, and VEKA gives the declarant formal notice to comply within a set period (the first period). Compliance within the first period avoids the fines of § 5.","evidenceIds":["e1","e2","e4"]},{"text":"Declaration fine: the declarant is still in default when the first period expires. The fine is EUR 1,000 for each EPB declaration not filed or filed late, plus EUR 1 per m³ of newly created protected volume or, in renovation or change of use, newly created protected volume, with a maximum of EUR 10,000 per declaration. VEKA also sets a new (second) period.","evidenceIds":["e2"]},{"text":"Daily coercive fine: the declarant is still in default when the second period expires; EUR 10 per day by which the second period is exceeded. The EUR 10,000 maximum is stated for the declaration fine; § 5 states no maximum for the daily fine.","evidenceIds":["e3","e2"]},{"text":"Additional fine: the declarant is still in default when the first period expires and a control shows the EPB requirements were not met. In addition to the declaration fine, VEKA imposes double the fine calculated under art. 13.4.6, replacing the values in the EPB declaration by the values established at the control.","evidenceIds":["e4"]},{"text":"Art. 13.4.6, § 1 (version from 17 December 2023) is imposed only if the total fine under that article is at least EUR 250, and its maximum is EUR 25 per m³ newly created protected volume and EUR 10 per m³ protected volume that is renovated or changes use. § 5 does not say whether this minimum and maximum apply before or after the doubling.","evidenceIds":["e4","e7","e8"]},{"text":"Protected volume when the declaration is late or missing (annex, point 1.9, version from 17 December 2023): taken from the start declaration with pre-calculation; without a start declaration, calculated from the permit plans or taken as the total building volume from the statistical form or permit application form; for a building with several EPB units, the total volume less a flat 10 % for common parts, divided by the number of units.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Declaration fine EUR 1,000 per declaration plus EUR 1 per m³ protected volume as described, maximum EUR 10,000 per declaration; daily fine EUR 10 per day; additional fine twice the art. 13.4.6 amount.","evidenceIds":["e2","e3","e4"]}],"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 13.4.5, § 5, Codex Vlaanderen version 1540875 from 21 March 2026; art. 13.4.6 and annex part 1 in versions from 17 December 2023; art. 11.1.9 in the version from 1 April 2023. Earlier versions of § 5 and the Belgian Official Gazette texts were not read, so the rules for older files stay UNKNOWN.","The filing deadline that makes an EPB declaration late is not stated in this record; the declarant rules are held in lk-f4973d45-4205-449f-89b7-24f68ba81717, lk-f6089f0e-d079-4ac3-bbc8-7833b456f45e and lk-bf47cf8c-d3d9-4bab-9b25-89d17fc1c729. The art. 13.4.6 deviation rates and the annex calculations are not reproduced; do not compute the additional fine without the full art. 13.4.6, the annex and the control values.","LR5 improvement 2026-12-24: GPT-6.2 initial reviews (chatgpt-p1-011-20261212 and chatgpt-p1-011-20261214-review) found the phrase \"at the stated stage\" hid that the additional fine follows default at the first notice period, that the declarant role test, the art. 13.4.6 limits and the annex point 1.9 volume rule were missing; blind Opus remarks (claude-w25-rev-a and claude-w25-rev-b) noted the omitted renovation or change-of-use volume wording and the three triggers. Each step now has its own condition, with art. 11.1.9, art. 13.4.6 and annex point 1.9 quoted. Quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-25d5af94-5f8a-4076-ab9d-49d5bd344598

- inputSha256: `e7f2805492d850fa6e7a6b4605aaf5883989f164961921966572d41b0f393c25`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-158fb67c86e039bc42fb7c00 (context), flemish-energy-decree-2009/p-8bc2c9b2c1a2e315278cdd43 (cited), flemish-energy-decree-2009/p-f515228711689769dde7cf2a (context), flemish-energy-decree-2010/p-2a1fd55609c7df725d968b04 (context), flemish-energy-decree-2010/p-0a1ee4ad800e1e551cfa4c48 (cited), flemish-energy-decree-2010/p-d6b6c7e2cea067d78e571d59 (context), flemish-energy-decree-2010/p-16488804c1df152158ee3dab (context), flemish-energy-decree-2010/p-c3c4d3cf7f8877ba29ba2831 (cited), flemish-energy-decree-2010/p-e771738d0b44dd7e21f5c1ff (context), flemish-energy-climate-amending-decree-2026-05-29/p-50f1d13f5c564a434a8186e8 (context), flemish-energy-climate-amending-decree-2026-05-29/p-2c69bcfac4e2ce5aec1af5dc (cited), flemish-energy-climate-amending-decree-2026-05-29/p-a724682977772969e0e18a10 (context), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-219aadcb147b3ad7a79603f3 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25d5af94-5f8a-4076-ab9d-49d5bd344598","kind":"exception","title":"Energiedecreet art. 11.1.4, 6° and 7° (version from 9 April 2022): the Flemish Government may grant exemptions or derogations from EPB requirements for temporary constructions and for detached buildings with a total usable floor area under 50 m²; Energiebesluit arts. 9.1.21 and 9.1.22, first paragraph, lay down exemptions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"6° voor tijdelijke constructies;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"7° voor alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-c3c4d3cf7f8877ba29ba2831","versionId":"1285886","versionStart":"2017-02-23","quote":"De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt."},{"id":"e6","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-2c69bcfac4e2ce5aec1af5dc","quote":"Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede \", tenzij het gebouw een zorgwoning bevat\" opgeheven."},{"id":"e7","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-219aadcb147b3ad7a79603f3","quote":"Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May grant exemptions or derogations from the EPB requirements it establishes, for the two categories below.","evidenceIds":["e1"]},"conditions":[{"text":"Point 6°: temporary constructions (tijdelijke constructies).","evidenceIds":["e1","e2"]},{"text":"Point 7°: detached buildings with a total usable floor area of less than 50 m².","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Implementing exemption: Energiebesluit art. 9.1.22, first paragraph (version from 20 July 2026): the EPB requirements do not apply to detached buildings with a total usable floor area of less than 50 m².","evidenceIds":["e4"]},{"text":"Implementing exemption: Energiebesluit art. 9.1.21 (version from 23 February 2017): the EPB requirements do not apply to buildings for which an environmental permit for urban-development acts of limited duration is granted under art. 68, second paragraph, of the decree of 25 April 2014 on the environmental permit, provided the total duration of that permit does not exceed two years. The Energiebesluit does not state that this article implements point 6°.","evidenceIds":["e5"]}],"timing":[{"text":"Art. 37 of the Government decree of 29 May 2026 deleted the words \", tenzij het gebouw een zorgwoning bevat\" (unless the building contains a care dwelling) from art. 9.1.22, first paragraph; under art. 68 of that decree, art. 37 applies only to files notified or applied for from 1 January 2027. For earlier files the exemption for detached buildings under 50 m² thus did not cover a building containing a care dwelling; the complete earlier wording of art. 9.1.22 is not archived.","evidenceIds":["e6","e7","e4"]}],"quantities":[{"text":"Detached building total usable floor area strictly below 50 m².","evidenceIds":["e3","e4"]}],"limitations":["Art. 11.1.4, points 6° and 7°, is an enabling power. The Government has exercised it: Energiebesluit art. 9.1.22, first paragraph, exempts detached buildings under 50 m² from the EPB requirements, and art. 9.1.21 exempts buildings with an urban-development permit of limited duration of at most two years. Whether a temporary construction outside art. 9.1.21 is exempt is not settled by these texts and stays UNKNOWN; the unit definitions of Energiebesluit art. 1.1.1 were not assessed here. Other points of art. 11.1.4 are not assessed by this proposition.","Archived wording only (Codex Vlaanderen consolidations; amending Government decree of 29 May 2026 as archived); the Belgian Official Gazette texts were not read. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","LR5 improvement 2026-12-24: blind Opus initial reviews (claude-w25-rev-a, MAJOR; claude-w25-rev-b, MINOR; package lp-13abb346ef682f8d80cc65cf) found the limitation \"statutory discretion, not automatic exemption\" misleading because the archived Energiebesluit lays down the exemptions; arts. 9.1.21 and 9.1.22, first paragraph, and the transitional rule of art. 68 of the Government decree of 29 May 2026 are added, and the two categories are listed as separate conditions. The earlier formal review bound the previous digest and is cleared for re-review. Quotations re-checked against the archived text."]}
```

## lk-4c18fbe1-300a-40b7-a59f-87df4672f489

- inputSha256: `4b914fb03df6785493cfafa7af57ac3702d02318db35cf0f1ffc92e72313c06a`
- dependencyDigests: `{"lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8": "4982a2bb9e8dc5001728319cbb38e68edd70fa9fdd9cdb60fb03bef73798d1ed"}`
- passages: flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (cited), flemish-energy-decree-2009/p-16da8dfe6a2187ba8f4ebe7b (context), flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c18fbe1-300a-40b7-a59f-87df4672f489","kind":"obligation","title":"Energiedecreet art. 11.2/2.1, § 2, second paragraph (version from 1 September 2026): whoever draws up a private agreement for a sale, exchange, gift, contribution or building-right or long-lease transaction on a residential or non-residential building (unit) must state in it that obligations referred to in § 1 (renovation obligation after transfer) apply to the building","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen."}],"actor":{"text":"Anyone who draws up a private agreement (onderhandse overeenkomst) for one of the legal acts listed in § 2, first paragraph, for a residential building, non-residential building or non-residential building unit.","evidenceIds":["e1"]},"action":{"text":"Must state that obligations as referred to in § 1 apply to the building or building unit. The text requires stating that such obligations apply, not which ones.","evidenceIds":["e1"]},"conditions":[{"text":"Covered legal acts (§ 2, first paragraph): a sale, exchange, gift or contribution to a legal person in full ownership of a residential building, non-residential building or non-residential building unit, or the creation or transfer of a building right (opstalrecht) or long lease (erfpachtrecht) on it.","evidenceIds":["e1","e2"]},{"text":"The obligations referred to are those the Government may set under § 1: meeting a minimum energy-performance level within a set term after the authentic deed of such a transaction.","evidenceIds":["e3"]}],"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 11.2/2.1, § 2, Codex Vlaanderen version 1540861 from 1 September 2026, the only archived version of the article; earlier wording and the Belgian Official Gazette text were not read.","The 'obligations referred to in § 1' are the minimum energy-performance level and renovation requirements the Government may set after such transactions (art. 11.2/2.1, § 1, held in lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8); the archived Energiebesluit sets them in arts. 9.3.1 (non-residential) and 9.3.4 (residential), with exemptions. § 1 states that no § 1 obligation arises in specified cases (split, merger or takeover of a legal person, divorce or end of cohabitation, transfers between existing co-owners or between spouses or legal cohabitants of a shared main residence, expropriation by the named services). § 2 does not say whether the mention is still required in those cases; that stays UNKNOWN.","The duty rests on whoever draws up the agreement (for instance a party, an estate agent or another drafter); the text does not further define that person.","LR5 improvement 2026-12-24: split from the compound record lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90, which initial reviews (blind Opus claude-w25-rev-a, package lp-13abb346ef682f8d80cc65cf; GPT-6.2 chatgpt-p1-011-20261214-review) found joined three duties with different actors and content and a Government power; this record states the private-agreement duty of its drafter (§ 2, second paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90","evidenceIds":["e2"],"note":"Atomic successor: the private-agreement duty of its drafter (§ 2, second paragraph)"},{"type":"DEPENDS_ON","target":"lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8","evidenceIds":["e1"],"note":"What must be mentioned are the obligations 'als vermeld in paragraaf 1', the renovation-obligation power stated in the target."}]}
```

## lk-95728c1e-019a-4182-af22-1bacffeb82ea

- inputSha256: `09c5f861c93c3669ef6620ccd454b9ed8a52f5824819f7759f2a664fe3f955e9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (context), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (cited), flemish-energy-decree-2009/p-16da8dfe6a2187ba8f4ebe7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95728c1e-019a-4182-af22-1bacffeb82ea","kind":"reference","title":"Energiedecreet art. 11.2/2.1, § 2, fourth paragraph (version from 1 September 2026): the Flemish Government may impose obligations on the instrumenting official, on the persons referred to in the first paragraph and on third parties in the context of carrying out the mention duties of § 2, first to third paragraphs","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid."}],"actor":{"text":"Flemish Government (enabling power).","evidenceIds":["e1"]},"action":{"text":"May impose obligations on the instrumenting official, on the persons referred to in the first paragraph (transferors and those creating or transferring a building right or long lease) and on third parties, in the context of carrying out the obligations of the first to third paragraphs of § 2.","evidenceIds":["e1"]},"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 11.2/2.1, § 2, Codex Vlaanderen version 1540861 from 1 September 2026, the only archived version of the article; earlier wording and the Belgian Official Gazette text were not read.","Enabling power only; it imposes no duty by itself. The archived Energiebesluit (flemish-energy-decree-2010) contains no reference to art. 11.2/2.1; its provisions on advertising and authentic deeds found by search (arts. 9.2.3, 9.2.3/1, 9.2.8 and 9.2.8/1) concern the energy performance certificate, not the § 2 mentions. Whether this power has been exercised stays UNKNOWN.","LR5 improvement 2026-12-24: split from the compound record lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90, which initial reviews (blind Opus claude-w25-rev-a, package lp-13abb346ef682f8d80cc65cf; GPT-6.2 chatgpt-p1-011-20261214-review) found joined three duties with different actors and content and a Government power; this record states the Government power of § 2, fourth paragraph. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90","evidenceIds":["e1"],"note":"Atomic successor: the Government power of § 2, fourth paragraph"}]}
```

## lk-d22ccca8-cf49-43d4-b073-6b73af54f764

- inputSha256: `0a9a46e2fbb971deb08f813728bd36d1e77ba5ddec443251f540b55eb9c0c611`
- dependencyDigests: `{"lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8": "4982a2bb9e8dc5001728319cbb38e68edd70fa9fdd9cdb60fb03bef73798d1ed"}`
- passages: flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (cited), flemish-energy-decree-2009/p-16da8dfe6a2187ba8f4ebe7b (context), flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d22ccca8-cf49-43d4-b073-6b73af54f764","kind":"obligation","title":"Energiedecreet art. 11.2/2.1, § 2, third paragraph (version from 1 September 2026): the instrumenting official who draws up an authentic deed for a sale, exchange, gift, contribution or building-right or long-lease transaction on a residential or non-residential building (unit) must state in it which obligations referred to in § 1 (renovation obligation after transfer) apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen."}],"actor":{"text":"The instrumenting official (instrumenterende ambtenaar) who draws up an authentic deed for one of the legal acts listed in § 2, first paragraph, for a residential building, non-residential building or non-residential building unit.","evidenceIds":["e1"]},"action":{"text":"Must state in the deed which obligations as referred to in § 1 apply to the building or building unit (unlike the advertising and private-agreement duties, which require stating only that obligations apply).","evidenceIds":["e1"]},"conditions":[{"text":"Covered legal acts (§ 2, first paragraph): a sale, exchange, gift or contribution to a legal person in full ownership of a residential building, non-residential building or non-residential building unit, or the creation or transfer of a building right (opstalrecht) or long lease (erfpachtrecht) on it.","evidenceIds":["e1","e2"]},{"text":"The obligations referred to are those the Government may set under § 1: meeting a minimum energy-performance level within a set term after the authentic deed of such a transaction.","evidenceIds":["e3"]}],"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 11.2/2.1, § 2, Codex Vlaanderen version 1540861 from 1 September 2026, the only archived version of the article; earlier wording and the Belgian Official Gazette text were not read.","The 'obligations referred to in § 1' are the minimum energy-performance level and renovation requirements the Government may set after such transactions (art. 11.2/2.1, § 1, held in lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8); the archived Energiebesluit sets them in arts. 9.3.1 (non-residential) and 9.3.4 (residential), with exemptions. § 1 states that no § 1 obligation arises in specified cases (split, merger or takeover of a legal person, divorce or end of cohabitation, transfers between existing co-owners or between spouses or legal cohabitants of a shared main residence, expropriation by the named services). § 2 does not say whether the mention is still required in those cases; that stays UNKNOWN.","Relevant to construction companies only as parties to such transactions; the duty is the instrumenting official's.","LR5 improvement 2026-12-24: split from the compound record lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90, which initial reviews (blind Opus claude-w25-rev-a, package lp-13abb346ef682f8d80cc65cf; GPT-6.2 chatgpt-p1-011-20261214-review) found joined three duties with different actors and content and a Government power; this record states the authentic-deed duty of the instrumenting official (§ 2, third paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90","evidenceIds":["e2"],"note":"Atomic successor: the authentic-deed duty of the instrumenting official (§ 2, third paragraph)"},{"type":"DEPENDS_ON","target":"lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8","evidenceIds":["e1"],"note":"What must be mentioned are the obligations 'als vermeld in paragraaf 1', the renovation-obligation power stated in the target."}]}
```

## lk-d8bb8f66-057f-4f1a-a67f-f0c4cd3e5171

- inputSha256: `af7c382c5676ba17c2d764cb0a6b638989eb5f154119df40829c67048e3b4280`
- dependencyDigests: `{"lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8": "4982a2bb9e8dc5001728319cbb38e68edd70fa9fdd9cdb60fb03bef73798d1ed"}`
- passages: flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (cited), flemish-energy-decree-2009/p-16da8dfe6a2187ba8f4ebe7b (context), flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8bb8f66-057f-4f1a-a67f-f0c4cd3e5171","kind":"obligation","title":"Energiedecreet art. 11.2/2.1, § 2, first paragraph (version from 1 September 2026): whoever sells, exchanges, donates or contributes a residential or non-residential building (unit) in full ownership, or creates or transfers a building right or long lease on it, must state in the related advertising that obligations referred to in § 1 (renovation obligation after transfer) apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen."}],"actor":{"text":"Anyone who sells, exchanges, donates or contributes to a legal person in full ownership a residential building, non-residential building or non-residential building unit, or creates or transfers a building right or long lease on it.","evidenceIds":["e1"]},"action":{"text":"Must state in the advertising (publiciteit) connected with the transaction that obligations as referred to in § 1 apply. The text requires stating that such obligations apply, not which ones.","evidenceIds":["e1"]},"conditions":[{"text":"Covered transaction: a sale, exchange, gift or contribution to a legal person in full ownership of a residential building, non-residential building or non-residential building unit, or the creation or transfer of a building right (opstalrecht) or long lease (erfpachtrecht) on it.","evidenceIds":["e1"]},{"text":"The obligations referred to are those the Government may set under § 1: meeting a minimum energy-performance level within a set term after the authentic deed of such a transaction.","evidenceIds":["e2"]}],"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 11.2/2.1, § 2, Codex Vlaanderen version 1540861 from 1 September 2026, the only archived version of the article; earlier wording and the Belgian Official Gazette text were not read.","The 'obligations referred to in § 1' are the minimum energy-performance level and renovation requirements the Government may set after such transactions (art. 11.2/2.1, § 1, held in lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8); the archived Energiebesluit sets them in arts. 9.3.1 (non-residential) and 9.3.4 (residential), with exemptions. § 1 states that no § 1 obligation arises in specified cases (split, merger or takeover of a legal person, divorce or end of cohabitation, transfers between existing co-owners or between spouses or legal cohabitants of a shared main residence, expropriation by the named services). § 2 does not say whether the mention is still required in those cases; that stays UNKNOWN.","Only advertising connected with a covered transaction is concerned; this is not a duty for every advertisement by a contractor or estate agent, and § 2 does not name an agent or intermediary as duty-bearer.","LR5 improvement 2026-12-24: split from the compound record lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90, which initial reviews (blind Opus claude-w25-rev-a, package lp-13abb346ef682f8d80cc65cf; GPT-6.2 chatgpt-p1-011-20261214-review) found joined three duties with different actors and content and a Government power; this record states the advertising duty of the transferor (§ 2, first paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90","evidenceIds":["e1"],"note":"Atomic successor: the advertising duty of the transferor (§ 2, first paragraph)"},{"type":"DEPENDS_ON","target":"lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8","evidenceIds":["e1"],"note":"What must be mentioned are the obligations 'als vermeld in paragraaf 1', the renovation-obligation power stated in the target."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-44a619b4a2c3fb9d46eefa4b (context by lk-05ff9af8-430a-44b5-b73d-7a13be86c8f3)

```text
§ 3. De verslaggever stelt vanaf zijn aanstelling tot bij de indiening van de EPB-aangifte een technisch EPB-dossier samen. Het technisch EPB-dossier geeft een overzicht van de tijdens de werken genomen maatregelen met de bijhorende bewijsstukken. Op basis van het technisch EPB-dossier stelt de verslaggever de uiteindelijke EPB-aangifte op.
Het technisch EPB-dossier kan volledig in elektronisch formaat zijn. Het wordt vijf jaar bewaard door de verslaggever en kan opgevraagd worden door het VEKA.
```

### flemish-energy-decree-2009 p-919799b66148ab8069308a60 (cited by lk-05ff9af8-430a-44b5-b73d-7a13be86c8f3)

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

### flemish-energy-decree-2009 p-447b7af81a86b2a8b60d5abe (context by lk-05ff9af8-430a-44b5-b73d-7a13be86c8f3)

```text
§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken. De Vlaamse Regering kan een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
Het energieprestatiecertificaat bevat referentiewaarden op basis waarvan de energieprestaties van het gebouw kunnen worden beoordeeld en vergeleken met die van andere gebouwen. In het energieprestatiecertificaat worden ook aanbevelingen opgenomen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of tips voor goed gebruikersgedrag.
De Vlaamse Regering bepaalt de berekeningsmethode, de verdere inhoud en de vorm van het energieprestatiecertificaat.
De Vlaamse Regering kan ook nadere regels vastleggen voor de labeling van gebouwen, gebouweenheden of groepen van gebouwen en gebouweenheden. De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen. De Vlaamse Regering kan daarbij een onderscheid maken naar type van gebouw of gebouweenheid.
De geldigheidsduur van een energieprestatiecertificaat kan niet langer zijn dan tien jaar. De Vlaamse Regering bepaalt de gevallen waarin een energieprestatiecertificaat kan worden ingetrokken of aangepast.
```

### flemish-energy-ministerial-decision p-e5522f5806fd40bcf597620a (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Artikel 53. ( 01/01/2019 - ... )
De volgende ruimtes worden vrijgesteld van de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010:
1° verblijfsruimtes voor dieren;
2° ruimtes voor energie-intensieve bewaring van plantaardige producten;
3° ruimtes voor energie-intensieve productie van plantaardige producten.
```

### flemish-energy-ministerial-decision p-f769ea18e0e9b6bf410e5858 (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Artikel 54. ( 01/01/2019 - ... )
Landbouwgebouwen met lage energiebehoefte zijn vrijgesteld van de geldende EPB-eisen, vermeld in het Energiebesluit van 19 november 2010.
```

### flemish-energy-ministerial-decision p-62726b0f7d7f5a94f9db1e6a (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Artikel 55. ( 19/12/2022 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, wordt in een algemene vrijstelling voorzien op het minimaal systeemrendement voor ruimteverwarming, vermeld in tabel 1 van hoofdstuk 5 van bijlage XII van het Energiebesluit van 19 november 2010, wanneer aan elk van onderstaande voorwaarden is voldaan:
1° het betreft een renovatie of functiewijziging waarbij de bestaande warmtepomp of ketel op gasvormige of vloeibare brandstof behouden blijft;
2° de warmtepomp of ketel op gasvormige of vloeibare brandstof is op het moment van de aanvraag tot stedenbouwkundige vergunning niet ouder dan 15 jaar;
3° de vloeroppervlakte die verwarmd wordt door de nieuwe/vernieuwde afgifte-elementen, bedraagt minder dan 25 % van de totale vloeroppervlakte.
```

### flemish-energy-decree-2010 p-7baaf2b6af4214a392e95e10 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
§ 7. De minister kan nadere regels vastleggen over de voorwaarden en de modaliteiten voor de procedure tot het aanvragen van de uitbetaling.
```

### flemish-energy-decree-2010 p-861e5094a466b0dcb66f7439 (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Gebouwen van landbouwbedrijven met een lage energiebehoefte en gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt, met uitzondering van EPW- en EPN-eenheden, kunnen worden vrijgesteld van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-50c960768fc6ef558498d9b7 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
§ 1. Een eigenaar of de houder van een zakelijk recht die een opstalrecht of een erfpachtrecht op een residentieel gebouw of op een residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat residentiële gebouwen.
Het energieprestatiecertificaat residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.
De eigenaar of houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een residentieel gebouw of op een residentiële gebouweenheid draagt de eigenaar of de houder van een zakelijk recht aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat residentiële gebouwen over.
```

### flemish-energy-decree-2009 p-158fb67c86e039bc42fb7c00 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010, lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
§ 2. Voor de aflevering van energieprestatiecertificaten bij bouw wordt de verslaggever aangewezen als energiedeskundige.
```

### flemish-energy-decree-2009 p-8bc2c9b2c1a2e315278cdd43 (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010, lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :
1° voor beschermde monumenten of gebouwen die deel uitmaken van een beschermd landschap, stads- of dorpsgezicht of gebouwen die opgenomen zijn in de inventaris van het bouwkundige erfgoed voor zover de toepassing van bepaalde EPB-eisen hun karakter of aanzicht op onaanvaardbare wijze zou veranderen;
2° voor gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;
3° als voor het verkrijgen van de omgevingsvergunning of de melding de tussenkomst van een architect niet vereist is;
4° als het behalen van de EPB-eisen bij bestaande gebouwen en bij nieuwe gebouwen technisch, functioneel of economisch niet haalbaar is;
5° voor industriële gebouwen of werkplaatsen;
6° voor tijdelijke constructies;
7° voor alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;
8° voor niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt;
9° voor de niet voor bewoning bestemde gedeelten met een maximale bruikbare vloeroppervlakte van 50 m2 met een andere functie dan industrie of landbouw, gelegen in industriële gebouwen, niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt.
Als de Vlaamse Regering wat punt 3° betreft een vrijstelling toestaat, als vermeld in het eerste lid, 3°, dan gelden de EPB-eisen, vermeld in artikel 11.1.1, § 2.
```

### flemish-energy-decree-2009 p-f515228711689769dde7cf2a (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010, lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
Met behoud van de toepassing van artikel 4.1.22/4 en 4.1.22/5 is de syndicus, vermeld in artikel 3.89 van het Burgerlijk Wetboek, gemachtigd om in het kader van de door of krachtens het Burgerlijk Wetboek vastgestelde taken met betrekking tot het administratieve, technische en financiële beheer van het gebouw waarvoor hij door de vereniging van mede-eigenaars als syndicus is aangesteld, voor dat hele gebouw bij de netbeheerder of zijn werkmaatschappij alle EAN-codes op te vragen, te verwerken en te gebruiken voor de uitvoering van die beheerstaken.
De betrokkenen zijn de syndicus, en de eigenaars en gebruikers van de gebouweenheden in het gebouw.
Voor de verwerking van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, is de syndicus de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De syndicus bewaart die gegevens uiterlijk tot de einddatum van zijn mandaat.
```

### flemish-energy-ministerial-decision p-e1cf240bbdbc69cf70923f55 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Titel 1. Algemene bepalingen (... - ...)
```

### flemish-energy-ministerial-decision p-58cdedbb6a1e4cc97a292646 (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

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

### flemish-energy-ministerial-decision p-a9a95db33ddb36e0d082c828 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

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

### flemish-energy-decree-2009 p-32b0b14fbc64615be3792dbc (context by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§ 6. De vordering tot betaling van de administratieve geldboete verjaart na verloop van vijf jaar, te rekenen van de dag waarop ze is ontstaan. De verjaring wordt gestuit op de wijze en onder de voorwaarden die bepaald zijn bij artikel 2244 en volgende van het Burgerlijk Wetboek.
```

### flemish-energy-decree-2009 p-f95961eaf57a25587615715b (cited by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§ 1. Als het VEKA vaststelt dat niet aan de verplichtingen, vastgesteld door of krachtens artikel 8.2.2, § 1, derde lid, of artikel 8.2.3, § 2, is voldaan, maant het VEKA de kredietnemer aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de kredietnemer bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de kredietnemer een administratieve geldboete op van:
1° 300 euro voor een leningsbedrag tot en met 15.000 euro;
2° 600 euro voor een leningsbedrag van 15.001 tot en met 30.000 euro;
3° 900 euro voor een leningsbedrag van 30.001 euro tot en met 45.000 euro;
4° 1200 euro voor een leningsbedrag vanaf 45.001 euro.
```

### flemish-energy-decree-2009 p-1ebc76bae98def117f7d8528 (context by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§ 2. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief. De met redenen omklede kennisgeving vermeldt het bedrag van de administratieve geldboete, de bepalingen die van belang zijn en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-8602650a37c0bfd62c5d6480 (context by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§4. Als het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daarvoor door hem is aangewezen, informatie als vermeld in paragraaf 1, 2 en 3, heeft bezorgd die door het VEKA is opgevraagd en die volgens de feiten die op dat moment bekend zijn, niet consistent of niet in overeenstemming is met de realiteit, en dat een correcte toepassing van de in paragraaf 1, 2 en 3 vermelde bepalingen van dit decreet in de weg staat, zon- der dat daarvoor onterecht steun is toegekend, kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daarvoor door hem is aangewezen, een administratieve geldboete opleggen. De administratieve geldboete is niet lager dan 500 euro en niet hoger dan 500.000 euro.
```

### flemish-energy-decree-2009 p-0646adc542ed9ee05ad71865 (cited by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan eigenaars of aan eindafnemers te verstrekken voor de financiering van investeringen in privéwoningen die dienen als hoofdverblijfplaats, of voor de financiering van investeringen aan de gemene delen van het gebouw waartoe een privéwoning waarvan ze eigenaar zijn, behoort;
2° het rechtstreeks verstrekken van deze leningen aan eindafnemers.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-a24546719eb4616f617c6803 (context by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-f0e8b18df85f5b378bf72b36 (cited by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§ 1. De Vlaamse Regering kan een steunprogramma opstellen ter ondersteuning van de energetische renovatie van niet-energiezuinige woningen of wooneenheden met tegemoetkomingen ten voordele van nieuwe eigenaars van die woningen of wooneenheden.
Deze tegemoetkoming kan de vorm aannemen van een rentesubsidie.
De Vlaamse Regering kan de procedure voor aanvraag en toekenning bepalen.
```

### flemish-energy-decree-2009 p-cb4a823dbdc8570525ded8d1 (cited by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waartegen de rentesubsidie wordt toegekend. Tussen de Vlaamse Regering en de kredietgevers wordt een samenwerkingsprotocol gesloten.
```

### flemish-energy-decree-2009 p-dac3aae2d53446616626b8c6 (context by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§ 3. In het kader van de steunprogramma's, vermeld in paragraaf 1, worden de volgende categorieën van persoonsgegevens door de kredietgevers verwerkt en aan het VEKA bezorgd:
1° de identificatiegegevens van de kredietnemers;
2° de identificatiegegevens en het type van het gebouw of de gebouweenheid;
3° de voorwaarden en kenmerken van de leningen;
4° het rekeningnummer van de kredietnemer;
5° de energiegegevens van het gebouw;
6° het certificaatnummer van het energieprestatiecertificaat;
7° de datum van de authentieke akte van verwerving of, bij gebrek daaraan, de datum van de authentieke kredietakte, de onderhandse kredietovereenkomst of de eerste opname van het hoofdkrediet.
Voor de unieke identificatie van de betrokken persoon of personen kan het rijksregisternummer, het BIS-nummer of het vreemdelingennummer opgevraagd en verwerkt worden.
Voor de verwerking van persoonsgegevens in het kader van het toekennen van de steunprogramma's, vermeld in paragraaf 1, zijn de kredietgevers de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
Voor de verwerking van persoonsgegevens in het kader van het beheer van de steunprogramma's, vermeld in paragraaf 1, is het VEKA de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen met betrekking tot de gegevensuitwisseling tussen de kredietgevers en het VEKA.
De Vlaamse Regering bepaalt voor de verwerking van persoonsgegevens een bewaartermijn. Deze termijn is niet langer dan noodzakelijk voor de toepassing van de door of krachtens dit artikel vastgestelde regels of voor de toepassing van artikel 13.4.13, en is niet langer dan dertig jaar.
```

### flemish-energy-decree-2009 p-821cde95edd32b050da68657 (context by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht.
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht.
De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen.
```

### flemish-energy-decree-2009 p-59bba2c9e71928c630db4b7f (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 4. Als een EPB-aangifte niet voldoet aan de voorwaarden inzake vorm en inhoud die door de Vlaamse Regering werden vastgelegd met toepassing van artikel 11.1.13, maant het VEKA de verslaggever aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op. Die administratieve geldboete bedraagt 250 euro, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting moet worden nageleefd.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 25 euro per dag dat de in het tweede lid vermelde termijn wordt overschreven.
```

### flemish-energy-decree-2009 p-10d34c303408476458c499da (cited by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 5. Als een EPB-aangifte laattijdig of helemaal niet wordt ingediend, maant het VEKA de aangifteplichtige aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op. Die administratieve geldboete bedraagt 1000 euro voor elke EPB-aangifte die niet of te laat is ingediend, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd. De maximale boete bedraagt 10.000 euro per EPB-aangifte die niet of te laat is ingediend.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de in het tweede lid vermelde termijn wordt overschreden.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft en uit een controle blijkt dat de EPB-eisen niet werden gerespecteerd, legt het VEKA, naast de administratieve geldboete, vermeld in het tweede lid, de aangifteplichtige een administratieve geldboete op die het dubbele bedraagt van de administratieve geldboete die berekend is volgens de bepalingen van artikel 13.4.6. Voor de bepaling van die administratieve geldboete worden daarbij de waarden die vastgesteld zijn in de EPB-aangifte, vervangen door de waarden vastgesteld bij controle.
```

### flemish-energy-decree-2009 p-2a3769da145e3e7ec711719e (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 6. Als het VEKA vaststelt dat een natuurlijke persoon of rechtspersoon in strijd met de voorwaarden, vermeld in artikel 1.1.3, 127°, toch optreedt als verslaggever, maant het VEKA die persoon aan om binnen een gestelde termijn die activiteiten te staken en om de dossiers waarin hij actief is over te dragen aan een verslaggever, als vermeld in artikel 1.1.3, 127°. Het VEKA ontzegt die persoon tevens alle toegang tot de energieprestatiedatabank.
Als deze persoon bij het verstrijken van de termijn, vermeld in het eerste lid in gebreke blijft, legt het VEKA hem een boete op van 500 euro per ingediende EPB-aangifte.
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (cited by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2009 p-da7b2b1d538e7eaf6bd0d364 (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 1. De Vlaamse Regering kan de de personen, vermeld in artikel 11.2.1, § 1, eerste lid, verplichten om bij de notariële overdracht in volle eigendom van het gebouw een geldig energieprestatiecertificaat aan de nieuwe eigenaar over te dragen.
```

### flemish-energy-decree-2009 p-ee8bcc74ff7873c4df4fdd11 (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
Het is verboden om een stookolieketel te plaatsen in zowel residentiële als niet-residentiële gebouwen waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot nieuwbouw of de ingrijpende energetische renovatie wordt aangevraagd vanaf 1 januari 2022.
Met behoud van de toepassing van het eerste lid mag bij bestaande residentiële gebouwen en bij niet-residentiële gebouwen vanaf 1 januari 2022 alleen nog een stookolieketel of een ketellichaam worden vervangen door een andere stookolieketel of een ander ketellichaam, of een andere verwarmingstechnologie dan een stookolieketel worden vervangen door een stookolieketel, als er ter hoogte van het gebouw geen aardgasnet in de straat beschikbaar is of als het gebouw niet door een onderboring op de aardgasleiding aan de overkant van de straat kan worden aangesloten.
```

### flemish-energy-decree-2009 p-fb6a1a2525d03ee23247fc14 (cited by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§1. Als uit de EPB-aangifte blijkt dat de EPB-eisen vermeld in artikel 11.1.1, § 1, niet werden gerespecteerd, legt het VEKA, tot vijf jaar na de indiening van de EPB-aangifte, de aangifteplichtige een administratieve geldboete op van :
1° 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-elementen en het K-peil, zoals bepaald in 1.1.1 en 1.1.2 van de bijlage bij dit decreet;
2° 24 eurocent per afwijking van 1 MJ/jaar op het vlak van de globale energetische prestatie, zoals bepaald in 1.2 van de bijlage bij dit decreet;
3° 48 eurocent per 1000 Kh en per m3 afwijking op het vlak van het risico op oververhitting, zoals bepaald in 1.3 van de bijlage bij dit decreet;
4° 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen, zoals bepaald in 1.4 van de bijlage bij dit decreet;
5° 86 eurocent per afwijking van 1 kWh/jaar op het vlak van de netto-energiebehoefte voor verwarming, zoals bepaald in punt 1.5 van de bijlage, die bij dit decreet is gevoegd;
6° 100 euro per afwijking van 1 m2 op het systeemrendement van ketels op gasvormige en vloeibare brandstof, bepaald op de wijze, vermeld in punt 1.7.1 van de bijlage bij dit decreet;
7° 15 euro per afwijking van 1 m2 op het systeemrendement van elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen en elektrische lucht/lucht warmtepompen, bepaald op de wijze, vermeld in punt 1.7.2 van de bijlage bij dit decreet;
8° 1,75 euro per afwijking van 1 W op het maximaal toegestaan vermogen voor directe elektrische verwarming, bepaald op de wijze, vermeld in punt 1.7.3 van de bijlage bij dit decreet;
9° 75 cent per afwijking van 1 W op het maximaal toegestaan vermogen voor elektrische warmwaterproductietoestellen, bepaald op de wijze, vermeld in punt 1.7.4 van de bijlage bij dit decreet;
10° 30 euro per afwijking van 1 m2.K/W op de isolatie van circulatieleidingen en combilussen, bepaald op de wijze, vermeld in punt 1.7.5 van de bijlage bij dit decreet;
11° 14 euro per afwijking van 1 m2 op het systeemrendement van ijswaterinstallaties, bepaald op de wijze, vermeld in punt 1.7.6 van de bijlage bij dit decreet;
12° 30 eurocent per afwijking van 1 %.m2 op het warmteterugwinrendement van centrale ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 1°, van de bijlage bij dit decreet;
13° 22 euro per afwijking van 1 m2 op de systeemfactor van centrale mechanische ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 2°, van de bijlage bij dit decreet;
14° 1,75 euro per afwijking van 1 W op het maximaal equivalente specifiek geïnstalleerd vermogen van verlichtingssystemen, bepaald op de wijze, vermeld in punt 1.7.8 van de bijlage bij dit decreet;
15° 2,5 euro per afwijking van 1 m2 op de eis betreffende de energieverbruiksmeters, bepaald op de wijze, vermeld in punt 1.7.9 van de bijlage bij dit decreet;
16° 100 euro per afwijking van 1 m2 op de systeemfactor van systemen van externe warmtelevering en systemen met andere opwekkers (andere dan ketels op gasvormige en vloeibare brandstof, elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen, elektrische lucht/lucht warmtepompen en systemen van externe warmtelevering), bepaald op de wijze, vermeld in punt 1.7.10 van de bijlage bij dit decreet;
17° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 1.8 van de bijlage bij dit decreet;
18° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 1.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte.
Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt.
```

### flemish-energy-decree-2009 p-29b0d3c668ddc8c562597b08 (cited by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume en 10 euro per m3 beschermd volume dat gerenoveerd wordt of een functiewijziging ondergaat.
```

### flemish-energy-decree-2009 p-3a5dd6497585204cfd8687e7 (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 2. In afwijking van § 1 zal het VEKA indien uit de EPB-aangifte blijkt dat zowel aan de EPB-eisen, vermeld in artikel 11.1.1, § 1, als de EPB-eisen, vermeld in § 1/1, niet is voldaan, de sancties, vermeld in § 1, eerste lid, 1°, wat betreft het K-peil, en § 1, eerste lid, 2° en 15°, enkel opleggen wanneer de gemeente niet binnen één jaar na het indienen van de EPB-aangifte is overgegaan tot het sanctioneren van de aangifteplichtige op grond van artikel 13.6.1, § 1. Deze sanctie wordt door het VEKA vermeerderd met de sanctie, vermeld in artikel 13.6.1, § 1, eerste lid. De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume.
```

### flemish-energy-decree-2009 p-1d5a7db94426f6be2a769d04 (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
1.7.8. Verlichting
Als in de EPB-aangifteaangifte gerapporteerd is dat er in een ruimte niet voldaan is aan de eis betreffende het maximaal equivalente specifiek geïnstalleerd vermogen voor verlichting, wordt de overeenkomstige afwijking op het vlak van het equivalente specifiek geïnstalleerd vermogen in die ruimte, uitgedrukt in W, op de volgende wijze bepaald:
(w equiv,rm r,aangifte - w equiv,rm r,max,eis) . Alight,net,aangift)
waarbij:
1° w equiv,rm r,aangifte : de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die in de EPB-aangifte vermeld is, uitgedrukt in W;
2° w equiv,rm r,max,eis : het maximaal equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie, uitgedrukt in W;
3° Alight,net,aangifte: de netto vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt.
1.7.9. Energieverbruiksmeters
Als in de EPB-aangifte opgegeven is dat niet voldaan is aan de eis betreffende de verplichte energieverbruiksmeters, is de overeenkomstige afwijking gelijk aan A inst,heat,net,aangifte, zoals bepaald in 1.7.1, in geval van warmteproductie en gelijk aan A inst,cool,net,aangifte zoals bepaald in 1.7.6 in geval van koeling.
1.7.10. Systemen van externe warmtelevering en andere opwekkers
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende de minimale systeemfactor, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, op de volgende wijze bepaald:
(fsys,eis - fsys,aangifte)". " Asys,heat,net,aangifte
waarbij:
1° fsys,eis : de minimaal vereiste waarde van de systeemfactor, (-);
2° fsys,aangifte : de waarde van de systeemfactor die in de EPB-aangifte vermeld is, (-);
3° Asys,heat,net,aangifte : de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één warmteafgifte-element of inblaasmond van warme lucht aangesloten is op de verwarmingsinstallatie in kwestie.
1.7.11. Opwekkers voor centrale verwarming
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende het minimale installatierendement, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,eis – ηinst,aangifte). Af,gross waarbij:
1° ηinst,eis: de minimaal vereiste waarde van het installatierendement, (-);
```

### flemish-energy-decree-2009 p-038f77b021a70c7b45a68ea0 (cited by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
2° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.
1.8. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van het S-peil
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen met betrekking tot het S-peil, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van het S-peil, uitgedrukt in kWh, als volgt bepaald:
(Saangifte-Seis)Abol,aangifte
waarin:
Saangifte de in de EPB-aangifte vermelde waarde van het S-peil, in kWh/m²;
Seis de maximaal toegestane waarde van het S-peil voor de betreffende bestemming, in kWh/m²;
Abol,aangifte de in de EPB-aangifte vermelde equivalente boloppervlakte die hoort bij het betreffende S-peil, in m².
1.9 Bepaling van het beschermd volume als de EPB-aangifte niet voldoet aan de voorwaarden voor de vorm en de inhoud of als de EPB-aangifte niet of laattijdig wordt ingediend.
Het beschermd volume wordt overgenomen uit de ingediende startverklaring met voorafberekening. Bij het ontbreken van de startverklaring wordt het beschermd volume berekend op basis van de vergunningsplannen of wordt het totaal volume van het gebouw overgenomen uit het statistisch formulier bij de stedenbouwkundige vergunning of het aanvraagformulier bij de omgevingsvergunning voor stedenbouwkundige handelingen. Als het gebouw verschillende EPB-eenheden omvat waarvoor een EPB-aangifte moet worden ingediend, wordt het volume per EPB-eenheid bepaald door het totaal volume van het gebouw forfaitair te verminderen met 10 % (ingenomen volume gemeenschappelijke delen) en daarna te delen door het aantal EPB-eenheden.
```

### flemish-energy-decree-2009 p-2b6fd0d3ae6c2299b1d87e95 (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
2 Administratieve geldboeten voor de verslaggever
2.1 Afwijking door niet correct te rapporteren op het vlak van thermische isolatie
2.1.1 Afwijking door niet correct te rapporteren op het vlak van de thermische isolatie van constructie-elementen
Als bij controle de vastgestelde waarde van de warmtedoorgangscoëfficiënt van een of meer constructie-elementen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(Uvaststelling - Uaangifte)Avaststelling
Waarin:
Uvaststelling de bij controle vastgestelde waarde van de warmtedoorgangscoëfficiënt, in W/m2K;
Uaangifte de in de EPB-aangifte vermelde waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;
Avaststelling de bij controle vastgestelde oppervlakte van het betreffende constructie-element, in m2.
Als bij controle de vastgestelde waarde van de warmteweerstand van een of meer constructie-elementen kleiner blijkt dan in de EPB-aangifte is vermeld, wordt voor elk dergelijk constructie-element de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(1/Rvaststelling - 1/Raangifte)Aaangifte
Waarin:
Rvaststelling de bij controle vastgestelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Raangifte de in de EPB-aangifte vermelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2.
2.1.2 Afwijking door niet correct te rapporteren op het vlak van de globale thermische isolatie (K-peil)
Als bij controle de vastgestelde waarde van het K-peil voor een of meer bestemmingen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
0.01(Kvaststelling - Kaangifte)AT, vaststelling
Waarin:
Kvaststelling de bij controle vastgestelde waarde van het K-peil;
```

### flemish-energy-decree-2010 p-2a1fd55609c7df725d968b04 (context by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing.
```

### flemish-energy-decree-2010 p-0a1ee4ad800e1e551cfa4c48 (cited by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2.
De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf.
```

### flemish-energy-decree-2010 p-d6b6c7e2cea067d78e571d59 (context by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
In afwijking van artikel 9.1.15, gelden voor de bestaande, niet herbouwde delen van renovaties van beschermde monumenten en bestaande gebouwen die deel uitmaken van een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, de volgende vrijstellingen :
1° andere vernieuwde en na-geïsoleerde constructieonderdelen dan daken en vloeren, hoeven niet te voldoen aan de maximale U-waarden en minimale R-waarden, vermeld in bijlage VII.
2° in de bestaande ruimten waar vensters worden vervangen, gelden geen ventilatie-eisen.
In afwijking van artikel 9.1.15, 1°, kan van die eisen voor daken en vloeren worden afgeweken als de toepassing van die eisen het karakter of aanzicht van het gebouw op onaanvaardbare wijze zou veranderen.
In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.
```

### flemish-energy-decree-2010 p-16488804c1df152158ee3dab (context by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend. Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding.
Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing.
In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat.
In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden.
Elk gebouw dat geen industrieel gebouw en geen niet voor bewoning bestemd gebouw in een landbouwbedrijf is, en waarin mensen wonen, werken, logeren, sporten, verzorgd worden, inkopen doen, hun vrije tijd doorbrengen, enzovoort wordt altijd beschouwd als geklimatiseerd.
Als bij de melding of bij de aanvraag van de omgevingsvergunning voor stedenbouwkundige handelingen, nog niet bekend is of het gebouw na ingebruikname zal worden geklimatiseerd, wordt het gebouw beschouwd als een geklimatiseerd gebouw.
```

### flemish-energy-decree-2010 p-c3c4d3cf7f8877ba29ba2831 (cited by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt.
```

### flemish-energy-decree-2010 p-e771738d0b44dd7e21f5c1ff (context by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
In afwijking van artikel 3/1.2.1, § 1, van dit besluit wordt in bestaande gebouwen waar uiterlijk op 31 december 2016 al individuele meters voor het warmte-, koelings- of warmwaterverbruik zijn geplaatst die, bij de plaatsing, voldeden aan de op dat moment geldende vereisten van het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten, alleen overgegaan tot vervanging als de verbruiksmeters niet meer voldoen aan de vereiste nauwkeurigheidsklasse, vermeld in respectievelijk het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten. In dat geval is artikel 3/1.2.1, § 1, van overeenkomstige toepassing op de vervanging van de verbruiksmeters.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-50f1d13f5c564a434a8186e8 (context by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-2c69bcfac4e2ce5aec1af5dc (cited by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede ", tenzij het gebouw een zorgwoning bevat" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-a724682977772969e0e18a10 (context by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
Art. 38. Aan artikel 9.1.23 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 20 mei 2011, 29 november 2013 en 16 mei 2014 en 13 januari 2017, wordt een derde lid toegevoegd, dat luidt als volgt:
"In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-219aadcb147b3ad7a79603f3 (cited by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (cited by lk-4c18fbe1-300a-40b7-a59f-87df4672f489, lk-95728c1e-019a-4182-af22-1bacffeb82ea, lk-d22ccca8-cf49-43d4-b073-6b73af54f764, lk-d8bb8f66-057f-4f1a-a67f-f0c4cd3e5171)

```text
§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht.
De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:
1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;
2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen.
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid.
Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (cited by lk-4c18fbe1-300a-40b7-a59f-87df4672f489, lk-95728c1e-019a-4182-af22-1bacffeb82ea, lk-d22ccca8-cf49-43d4-b073-6b73af54f764, lk-d8bb8f66-057f-4f1a-a67f-f0c4cd3e5171)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-energy-decree-2009 p-16da8dfe6a2187ba8f4ebe7b (context by lk-4c18fbe1-300a-40b7-a59f-87df4672f489, lk-95728c1e-019a-4182-af22-1bacffeb82ea, lk-d22ccca8-cf49-43d4-b073-6b73af54f764, lk-d8bb8f66-057f-4f1a-a67f-f0c4cd3e5171)

```text
De Vlaamse Regering kan verplichtingen opleggen aan elke beheerder van een warmte- of koudenet, beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof, beheerder van een kleinschalige waterstofopslaginstallatie, beheerder van een distributienet, transmissienet, aardgasdistributienet, vervoersnet, gesloten distributienet, directe lijn, directe leiding, privédistributienet en net als vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, elke waterstofproducent en verbruiker van waterstof, elke energieverbruiker met een verbruik van minstens 10 terajoule, elke energieleverancier en elke exploitant van een energie-opwekkingsinstallatie, om het VEKA accurate, volledige en consistente mededeling te doen van noodzakelijke gegevens voor het opmaken van het energierapport en voor de onderbouwing van het Vlaamse beleid inzake rationeel energiegebruik, hernieuwbare energiebronnen en klimaatverandering en voor het sociale energiebeleid. De Vlaamse Regering legt de eisen vast inzake accuraatheid, volledigheid en consistentie. De te verstrekken gegevens hebben minstens betrekking op :
1° de afname en het verbruik van energie door objectief omschreven categorieën van afnemers van elektriciteit, aardgas, thermische energie en andere energiebronnen en het verbruiksprofiel van die afnemers;
2° de kenmerken van energie-opwekkingsinstallaties en de hoeveelheid verwerkte en opgewekte energie in die installaties;
3° de hoeveelheid waterstof verbruikt door een rechtspersoon, evenals de wijze waarop die werd geproduceerd;
4° de hoeveelheid waterstof geproduceerd door een waterstofproducent, evenals de wijze waarop die werd geproduceerd;
5° de hoeveelheid waterstof geïnjecteerd op of afgenomen van een waterstofleiding of -net, evenals de wijze waarop die werd geproduceerd;
6° de hoeveelheid waterstof opgeslagen in of afgenomen van een klein- schalige waterstofopslaginstallatie, evenals de wijze waarop die werd geproduceerd.
De Vlaamse Regering bepaalt de categorie-indeling, de rapporteringstermijn en -wijze van de gegevens.
```

### flemish-energy-decree-2009 p-d1c469c6587af2b12a81e5a4 (context by lk-4c18fbe1-300a-40b7-a59f-87df4672f489, lk-d22ccca8-cf49-43d4-b073-6b73af54f764, lk-d8bb8f66-057f-4f1a-a67f-f0c4cd3e5171)

```text
§4. De Vlaamse Regering kan, in het kader van de handhaving van de kwaliteit van het energieprestatiecertificaat voor niet-residentiële gebouwen, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen:
1° de distributienetbeheerders voor de jaarlijkse elektriciteit- en gasafname;
2° de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder voor de jaarlijkse elektriciteitsafname;
3° de beheerders van een gesloten distributienet voor de jaarlijkse elektriciteits- en gasafname;
4° de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet voor de jaarlijkse elektriciteitsafname;
5° de warmte- of koudenetbeheerders voor de jaarlijkse afname van thermische energie;
6° de beheerders van de netten, vermeld in artikel 1, 10° en 56°, van de federale Gaswet voor de jaarlijkse gasafname;
7° de beheerder van het vervoersnet voor de jaarlijkse gasafname;
8° de beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof;
9° de beheerder van een kleinschalige waterstofopslaginstallatie, voor de jaarlijkse afname van waterstof.
Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de krachtens artikel 10.1.2 opgelegde verplichtingen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
De gegevens, vermeld in het eerste lid, worden opgenomen in de databank, vermeld in artikel 12.5.1.
```

