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
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 }
]
```

## lk-68ad1be7-29c9-408b-a090-c9d12e82293d

- inputSha256: `0e5973231e162213698d02ce668382c6456c31adb20b63c099da58fa3255e5ef`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (context), flemish-housing-code-government-decree-2021/p-935d6ecb506116c88a83fd09 (cited), flemish-housing-code-government-decree-2021/p-3510e8d61cd7c3dcc8cf01e4 (cited), flemish-housing-code-government-decree-2021/p-6bd16e53a7ef76b59c53ff96 (cited), flemish-housing-code-government-decree-2021/p-9f221693726ca0ee2ecfbe0e (cited), flemish-housing-code-government-decree-2021/p-fb0a392ad11f1612f02ff194 (cited), flemish-housing-code-government-decree-2021/p-35edb1bf69889c5331b2f853 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-68ad1be7-29c9-408b-a090-c9d12e82293d","kind":"threshold","title":"Besluit Vlaamse Codex Wonen art. 5.189 §§ 4-8 (version from 1 January 2026): works must comply with the Flemish spatial planning code and the Energy Decree and may be inspected on site; the eligible investment is the cost of the works excluding VAT on the invoices, at least 1,000 euro per category and at most 11,500 (roof), 10,000 (outer walls), 10,500 (joinery), 3,000 (floors and foundations), 4,000 (preparation for insulation) and 6,000 euro (electricity and plumbing); the dwelling must be in Flanders and connected to the grid or first used before 1 January 2006, and rebuilding (herbouw) is excluded","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-935d6ecb506116c88a83fd09","versionId":"1535853","versionStart":"2026-01-01","quote":"§4. De werkzaamheden moeten worden uitgevoerd conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en het Energiedecreet van 8 mei 2009. Het agentschap kan een onderzoek ter plaatse instellen om na te gaan of de werken voldoen aan de voorwaarden en effectief zijn uitgevoerd."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-6bd16e53a7ef76b59c53ff96","versionId":"1535853","versionStart":"2026-01-01","quote":"§6. Het in aanmerking te nemen investeringsbedrag is de kostprijs van de werken, exclusief btw, zoals vermeld op de facturen, vermeld in artikel 5.191, § 1 en bedraagt minstens 1.000 euro, exclusief btw, per categorie van werkzaamheden, vermeld in paragraaf 2."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-6bd16e53a7ef76b59c53ff96","versionId":"1535853","versionStart":"2026-01-01","quote":"Het in aanmerking te nemen investeringsbedrag bedraagt maximaal:\n1° 11.500,00 euro, exclusief btw voor de categorie, vermeld in paragraaf 2, eerste lid, 1° ;\n2° 10.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 2° ;\n3° 10.500,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 3° ;\n4° 3.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 4° ;\n5° 4.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 5° ;\n6° 6.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 6°."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9f221693726ca0ee2ecfbe0e","versionId":"1535853","versionStart":"2026-01-01","quote":"§7. De premiewoning of het gebouw dat volledig of gedeeltelijk wordt herbestemd tot nieuwe premiewoning ligt in het Vlaamse Gewest en voldoet aan een van de volgende voorwaarden:\n1° het is aangesloten op het elektriciteitsnetwerk vóór 1 januari 2006;\n2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006."},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-fb0a392ad11f1612f02ff194","versionId":"1535853","versionStart":"2026-01-01","quote":"§8. Een herbouw, vermeld in artikel 1.1.1, §2, 47/2°, van het Energiebesluit van 19 november 2010, komt niet in aanmerking voor een tegemoetkoming volgens dit hoofdstuk."},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3510e8d61cd7c3dcc8cf01e4","versionId":"1535853","versionStart":"2026-01-01","quote":"§5. Als de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, betrekking hebben op een bestaande of nieuwe zorgwoning met toepassing van artikel 4.2.4 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en waarbij de ondergeschikte wooneenheid zich bevindt in de premiewoning of in een vrijstaand bijgebouw van de premiewoning, wordt de tegemoetkoming voor de zorgwoning berekend per categorie van werkzaamheden"}],"actor":{"text":"Applicant for the allowance and the agency (Wonen in Vlaanderen) that may inspect on site.","evidenceIds":["e1"]},"action":{"text":"Eligible investment per category is the invoiced cost excluding VAT within a minimum and a maximum; works must respect planning and energy law and may be checked on site.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The dwelling (or building converted into a new premium dwelling) lies in the Flemish Region and was connected to the electricity grid, or first used per FPS Finance data, before 1 January 2006.","evidenceIds":["e4"]},{"text":"For a care dwelling (zorgwoning) the allowance is computed per category whether works concern the main or the subordinate unit.","evidenceIds":["e6"]}],"exceptions":[{"text":"Rebuilding (herbouw, Energiebesluit art. 1.1.1, § 2, 47/2°) does not qualify.","evidenceIds":["e5"]}],"quantities":[{"text":"Minimum 1,000 euro excluding VAT per category; maxima 11,500 / 10,000 / 10,500 / 3,000 / 4,000 / 6,000 euro excluding VAT for categories 1° to 6°.","evidenceIds":["e2","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.189 is shown in its version from 1 January 2026 (version ID 1535853). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","Whether the maxima are indexed or changed by a later version was not verified. § 9 (common parts) is covered by a separate proposition.","Flie must not compute the allowance or state the eligible amount; showing invoice totals excluding VAT per category is a display of the company's own figures only.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033

- inputSha256: `070b64bb43ea6f95d1410dd7f84031d74d4dd28c0d9a23f57c7e9724268ad6f0`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-ae008a4f13c92912eeb01d14 (context), flemish-housing-code-government-decree-2021/p-e1129a990aaf95c3582fc549 (cited), flemish-housing-code-government-decree-2021/p-b0fc5d43d00c7b7d45d39a2e (cited), flemish-housing-code-government-decree-2021/p-cdfec301d5909e7120e3380a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033","kind":"financial","title":"Besluit Vlaamse Codex Wonen art. 5.191 §§ 2, 3 and 3/1 (version from 1 January 2026): the renovation allowance is computed per category of works on the eligible investment amount and is 50% for a landlord and for an occupant in income category 4 and 35% for an occupant in income category 3; for replacing glazing in existing joinery (3°, d)) it is 64 euro per m², capped at 50% or 35% of the eligible investment","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-e1129a990aaf95c3582fc549","versionId":"1536102","versionStart":"2026-01-01","quote":"§2. De tegemoetkoming wordt berekend per categorie van werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, op basis van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, § 6."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-b0fc5d43d00c7b7d45d39a2e","versionId":"1536102","versionStart":"2026-01-01","quote":"Het percentage, vermeld in het eerste lid, bedraagt:\n1° 50% voor de verhuurder;\n2° 50% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 4, vermeld in artikel 5.187, tweede lid, 4°;\n3° 35% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 3, vermeld in artikel 5.187, tweede lid, 3°."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-b0fc5d43d00c7b7d45d39a2e","versionId":"1536102","versionStart":"2026-01-01","quote":"§3/1. In afwijking van paragraaf 2 en 3 bedraagt de tegemoetkoming voor de werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, d), 64 euro/m² , begrensd op 50% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, §6, voor de verhuurder en voor de bewoner, vermeld in paragraaf 3, tweede lid, 2°, en begrensd op 35% voor de bewoner, vermeld in paragraaf 3, tweede lid, 3°."}],"actor":{"text":"The single window computing the allowance for the applicant (landlord or occupant).","evidenceIds":["e1"]},"action":{"text":"The allowance is a percentage of the eligible investment per category, depending on the applicant's status and income category.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Glazing replacement in existing joinery (3°, d)): 64 euro per m², capped at the percentage of the eligible investment.","evidenceIds":["e3"]}],"quantities":[{"text":"50% (landlord, income category 4) or 35% (income category 3); 64 euro/m² for glazing only.","evidenceIds":["e2","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.191 is shown in its version from 1 January 2026 (version ID 1536102). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","§ 3/1 second subparagraph (cap when 3°, d) is combined with other joinery works) was read but is not restated in full.","Recorded for context only: under REG-4a1509f9 Flie never computes a premium amount for a customer.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1

- inputSha256: `87fb7bd90461a5f7082f4a25ad36b772ffdc1ee4b2f7487113e5b693e286585c`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-725a7450bb705e8d4032ede0 (context), flemish-housing-code-government-decree-2021/p-59e35640296a3abc938e7354 (cited), flemish-housing-code-government-decree-2021/p-a776ac00eec56d51154acdfe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1","kind":"exception","title":"Besluit Vlaamse Codex Wonen van 2021, art. 5.204 (aanpassingspremie, version from 1 January 2021): an invoice, or the part of an invoice, already counted for the premium of chapter 1 of title 3 (the renovation and improvement premium, Mijn VerbouwPremie) or for a premium under the Flemish government decrees of 21 December 2018 and 30 October 2015 (renovation premium) or the improvement premium of 18 December 1992 does not count for the adaptation premium","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-59e35640296a3abc938e7354","versionId":"1412802","versionStart":"2021-01-01","quote":"Een factuur die of het gedeelte van een factuur dat in aanmerking is genomen voor de berekening van de tegemoetkoming conform hoofdstuk 1 van deze titel, komt niet in aanmerking voor een aanpassingspremie volgens dit hoofdstuk."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-59e35640296a3abc938e7354","versionId":"1412802","versionStart":"2021-01-01","quote":"Een factuur die of het gedeelte van een factuur dat in aanmerking genomen is voor de berekening van een tegemoetkoming conform het besluit van de Vlaamse Regering van 21 december 2018 tot instelling van een tegemoetkoming in de kosten bij de renovatie of verbetering van een bestaande woning of bij de realisatie van een nieuwe woning, komt niet meer in aanmerking voor een aanpassingspremie volgens dit hoofdstuk."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-59e35640296a3abc938e7354","versionId":"1412802","versionStart":"2021-01-01","quote":"Een factuur die of het gedeelte van een factuur dat in aanmerking genomen is voor de berekening van een tegemoetkoming conform het besluit van de Vlaamse Regering van 30 oktober 2015 tot instelling van een tegemoetkoming in de kosten bij de renovatie van een bestaande woning of bij de realisatie van een nieuwe woning, komt niet in aanmerking voor een aanpassingspremie volgens dit hoofdstuk."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-59e35640296a3abc938e7354","versionId":"1412802","versionStart":"2021-01-01","quote":"Een factuur die of het gedeelte van een factuur dat in aanmerking genomen is voor de berekening van een verbeteringspremie conform het besluit van de Vlaamse regering van 18 december 1992 houdende instelling van een aanpassingspremie en een verbeteringspremie voor woningen, komt niet in aanmerking voor een aanpassingspremie volgens dit hoofdstuk."}],"actor":{"text":"The applicant for the adaptation premium, whose invoices are assessed by the agency.","evidenceIds":["e1"]},"action":{"text":"An invoice or invoice part already counted for one of the listed premiums is not counted again for the adaptation premium.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies to invoices (or parts) counted for the premium of chapter 1 of the same title, for a premium under the decrees of 21 December 2018 or 30 October 2015 on renovation and new dwellings, or for an improvement premium under the decree of 18 December 1992.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…3d1d32f); art. 5.204 is shown in its version from 1 January 2021 with no end date; whether it still applies on 9 December 2026 was not verified.","Chapter 1 of title 3 is headed 'Tegemoetkoming voor te renoveren of te verbeteren bestaande woning of voor te realiseren nieuwe woning' in the saved table of contents (replaced by the decree of 4 February 2022 from 1 July 2022, Mijn VerbouwPremie); its own conditions (arts. 5.187 onwards) are assigned to another batch and are not part of this proposition.","For a contractor, one invoice covering works for both premiums may need a split that lets the client show which part goes where; whether the agency accepts such a split is not stated in the text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8ddf65e8-de23-420c-914b-9b010ff4e51e

- inputSha256: `74f872d94c63dc9062291af0a189b0252d5500c6c437fefd85df3e7af02da783`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-f55f8f05f4b3dc44d80915cf (cited), flemish-housing-code-government-decree-2021/p-06b96f6f112cc5194a622f67 (cited), flemish-housing-code-government-decree-2021/p-868159875e95c5a03d70a8ec (context), flemish-housing-code-government-decree-2021/p-7a108166025a0c99da4f5f90 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8ddf65e8-de23-420c-914b-9b010ff4e51e","kind":"prohibition","title":"Besluit Vlaamse Codex Wonen art. 5.194 (version from 1 July 2025): an occupant or landlord who received the renovation allowance under the chapter as in force before 1 July 2025 cannot apply for the same category of works for the same dwelling for five years from the application date, and invoices (or parts of invoices) already used for an allowance under this chapter or under Energiebesluit arts. 6.4.1/1 or 6.4.1/9 with an application before 1 July 2025, or under chapter 2, cannot be used again","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-06b96f6f112cc5194a622f67","versionId":"1527425","versionStart":"2025-07-01","quote":"De bewoner of verhuurder die een tegemoetkoming heeft ontvangen conform de bepalingen van dit hoofdstuk, zoals van kracht voor 1 juli 2025, kan gedurende vijf jaar te rekenen vanaf de aanvraagdatum geen aanvraag doen voor diezelfde categorie van werken voor diezelfde premiewoning conform dit hoofdstuk."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-06b96f6f112cc5194a622f67","versionId":"1527425","versionStart":"2025-07-01","quote":"Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een tegemoetkoming conform dit hoofdstuk van dit besluit, en artikel 6.4.1/1 van het Energiebesluit van 19 november 2010, zoals van kracht vóór 1 juli 2025, en artikel 6.4.1/9 van het voormelde besluit, te berekenen en waarbij de aanvraag is ingediend vóór 1 juli 2025, komen niet in aanmerking voor een tegemoetkoming conform dit hoofdstuk."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-06b96f6f112cc5194a622f67","versionId":"1527425","versionStart":"2025-07-01","quote":"Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een tegemoetkoming conform hoofdstuk 2, te berekenen, komen niet in aanmerking voor een tegemoetkoming conform dit hoofdstuk."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-f55f8f05f4b3dc44d80915cf","versionId":"1527424","versionStart":"2025-07-01","quote":"De categorieën van werken, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, die betrekking hebben op de premiewoning of de privatieve delen van de premiewoning, kunnen maar eenmaal worden aangevraagd in een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag voor dezelfde premiewoning door dezelfde bewoner of dezelfde verhuurder."}],"actor":{"text":"Occupant or landlord applying for the renovation allowance; the invoices are those of the contractor.","evidenceIds":["e1"]},"action":{"text":"An invoice or part of an invoice already counted for an earlier allowance cannot support a new one, and the same category of works for the same dwelling cannot be applied for again within five years.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies to allowances under the pre-1 July 2025 rules and to invoices used with applications filed before 1 July 2025, and to invoices used for chapter 2.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Five years from the application date of the earlier allowance; art. 5.193 sets the same five-year rule per category for applications under the current chapter.","evidenceIds":["e1","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.194 is shown in its version from 1 July 2025 (version ID 1527425). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","Art. 5.193 (passage p-f55f8f05f4b3dc44d80915cf, assigned to batch P3-111) is cited only as context. Chapter 2 and Energiebesluit arts. 6.4.1/1 and 6.4.1/9 were not read here.","A contractor cannot know which of its invoices a customer has already used; Flie must not tell a customer that an invoice can still be used for a premium.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8ecab534-4488-4667-b826-282b7e617789

- inputSha256: `248e3ad4973d1490634a0ac301482b24917d6d3f1509e3680e8170eee1b7f74d`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-c6217b968390facb620008dd (context), flemish-housing-code-government-decree-2021/p-70e6b034a182ec8b5277bc78 (cited), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (cited), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (cited), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8ecab534-4488-4667-b826-282b7e617789","kind":"definition","title":"Besluit Vlaamse Codex Wonen art. 5.189 §§ 1-2 (version from 1 January 2026): the works for the renovation allowance must aim to bring the premium dwelling at least to the housing-quality standards and the Energiebesluit art. 6.4.1/1 norms, and are listed exhaustively in categories: 1° roof renovation, 2° outer-wall renovation, 3° exterior joinery, 4° floors and foundations, 5° preparation for insulation (damp and fungus treatment), 6° preparatory electrical and plumbing works, 7° sanitary appliances, 8° interior renovation; categories 1° to 6° qualify for the allowance and for a verbouwlening","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-70e6b034a182ec8b5277bc78","versionId":"1535853","versionStart":"2026-01-01","quote":"§1. De werkzaamheden moeten erop gericht zijn de premiewoning minstens te doen beantwoorden aan de normen die vastgesteld zijn met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021 en door of krachtens artikel 6.4.1/1 van het Energiebesluit van 19 november 2010."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"§2. De werkzaamheden worden hierna limitatief opgesomd in de volgende categorieën:\n1° dakrenovatie:\na) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010;"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"c) de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak;"},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"2° buitenmuurrenovatie:\na) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°, van het Energiebesluit van 19 november 2010;"},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"e) de verwijdering van asbesthoudende gevelbekleding;"},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"3° renovatie van buitenschrijnwerk:\na) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010;\nb) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;"},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"4° renovatie van vloeren en funderingen:"},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"5° voorbereiding in functie van isolatie:"},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"6° voorbereidingswerken in functie van elektriciteit en sanitair:"},{"id":"e10","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"7° sanitaire toestellen:"},{"id":"e11","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"8° binnenrenovatie:"},{"id":"e12","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.\nDe werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°."},{"id":"e13","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;"},{"id":"e14","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het eerste lid, moeten voldoen."}],"actor":{"text":"Applicant for the renovation allowance; the categories describe the contractor's works that can count.","evidenceIds":["e2","e12"]},"action":{"text":"Only works in the listed categories count; categories 1° to 6° qualify for the allowance and for a verbouwlening, and the works must aim at the housing-quality and Energiebesluit insulation norms.","evidenceIds":["e1","e2","e12"]},"conditions":[{"text":"Insulation items must meet the criteria set by or under Energiebesluit art. 6.4.1/1 (roof or attic floor, outer walls, glazing, floors).","evidenceIds":["e2","e4","e6"]},{"text":"The list includes asbestos removal from roof covering or underlay and from facade cladding, floors and foundations, preparation for insulation, preparatory electricity and plumbing works, sanitary appliances and interior renovation.","evidenceIds":["e3","e5","e7","e8","e9","e10","e11"]},{"text":"The minister may set further rules and technical requirements for the listed works.","evidenceIds":["e14"]}],"quantities":[{"text":"Technical values in the list include skylight glazing Ug at most 1.0 W/m²K and solid exterior doors U at most 2.0 W/m²K.","evidenceIds":["e6","e13"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.189 is shown in its version from 1 January 2026 (version ID 1535853). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","Categories 7° (sanitary appliances) and 8° (interior renovation) are listed, but the quoted text says only 1° to 6° qualify for the allowance and for the verbouwlening; art. 5.162/1 only defines the verbouwlening by reference to the Energiebesluit, and the saved Energiebesluit (art. 7.9.2/0/12, version from 1 January 2026, `flemish-energy-decree-2010`) also grants it for categories 1° to 6° only. What 7° and 8° are used for was not resolved; Energiebesluit arts. 6.4.15 and 7.9.2 still refer to art. 5.189, § 2, first paragraph, 1° to 4° and 7°, which does not match the current list and may be an older numbering. Several sub-items read '...' (repealed or empty in the extraction).","Asbestos removal items (roof covering, facade cladding) count only together with insulation (art. 5.189 § 3, separate proposition); asbestos removal itself is governed by other rules (REG-c4e859dd) not read here.","The ministerial technical rules (ministerial decree of 25 February 2026, art. 6) on what the form, the contractor's attestation and invoices must contain are recorded under REG-4a1509f9 but are not part of this source; Flie must not decide that a job falls in a category.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-98a43b64-1007-49e1-a977-4986122757cf

- inputSha256: `857a521ed448cb8a4307cd4d760c229106a84fcaf511394cfd0b98156f38e0a8`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-cc1cce1d424e11d92169c700 (cited), flemish-housing-code-government-decree-2021/p-56e2e0692a5638d4e13159b0 (cited), flemish-housing-code-government-decree-2021/p-b9e47a22c4e22272e0110b1e (context), flemish-housing-code-government-decree-2021/p-21d00fb02717166c79faaa29 (cited), flemish-housing-code-government-decree-2021/p-5222f89cc173a4b940c73992 (cited), flemish-housing-code-government-decree-2021/p-5bcf9fe1b16efe9d9485009b (context), flemish-housing-code-government-decree-2021/p-e7a21a54fcd654e04658921a (context), flemish-housing-code-government-decree-2021/p-29c985816bdef491cdbf1827 (cited), flemish-housing-code-government-decree-2021/p-b4b6db1a697e4a6e468260d2 (context), flemish-housing-code-government-decree-2021/p-be05a0ba324973c518970bd0 (context), flemish-housing-code-government-decree-2021/p-857cc5a32cdaa20de305cd0b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-98a43b64-1007-49e1-a977-4986122757cf","kind":"deadline","title":"Besluit Vlaamse Codex Wonen van 2021, arts. 5.201, 5.202 and 5.206 (aanpassingspremie, versions from 25 April 2022 and 1 January 2021): the premium is applied for only after the adaptation works are carried out, with the model form and copies of the invoices of the eligible works; an applicant may file at most two applications in ten years, not for the same category of works; the agency acknowledges receipt within a month, sends the overview of accepted invoices within three months of the documents, pays within six months, and may ask for additional evidence that the works were carried out; under art. 5.200 it may inspect on site and payment proofs are kept for two years after payment","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-56e2e0692a5638d4e13159b0","versionId":"1446993","versionStart":"2022-04-25","quote":"De aanvraag van de aanpassingspremie wordt ingediend na de uitvoering van de werkzaamheden, vermeld in artikel 5.200. De premie wordt aangevraagd met een modelformulier dat het agentschap op papier en via elektronische weg ter beschikking stelt."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-56e2e0692a5638d4e13159b0","versionId":"1446993","versionStart":"2022-04-25","quote":"De aanvrager kan maximaal twee aanvragen indienen in een periode van tien jaar vanaf de aanvraagdatum van de eerste aanvraag, op voorwaarde dat de aanvragen geen betrekking hebben op dezelfde categorie van werken, vermeld in artikel 5.200, eerste lid."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-56e2e0692a5638d4e13159b0","versionId":"1446993","versionStart":"2022-04-25","quote":"De verhuurder kan de aanvraag niet indienen in de laatste drie jaar van zijn lopende huurovereenkomst met de woonmaatschappij."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-56e2e0692a5638d4e13159b0","versionId":"1446993","versionStart":"2022-04-25","quote":"2° afschriften van de facturen voor de werkzaamheden die conform artikel 5.200 in aanmerking komen;"},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-5222f89cc173a4b940c73992","versionId":"1412797","versionStart":"2021-01-01","quote":"Het agentschap bezorgt de aanvrager binnen een maand nadat het de aanvraag heeft ontvangen, een ontvangstmelding per brief of via een elektronisch bericht, met vermelding van het verdere verloop van de procedure.\nBinnen drie maanden nadat de aanvrager de documenten, vermeld in artikel 5.201, vierde lid, heeft voorgelegd, bezorgt het agentschap aan de aanvrager het overzicht van de facturen die in aanmerking worden genomen, en van de overige elementen die nuttig zijn voor de berekening van de aanpassingspremie of de beslissing tot weigering."},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-5222f89cc173a4b940c73992","versionId":"1412797","versionStart":"2021-01-01","quote":"Het betaalt de aanpassingspremie uit binnen zes maanden nadat de documenten, vermeld in artikel 5.201, vierde lid, voorgelegd zijn."},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-29c985816bdef491cdbf1827","versionId":"1412805","versionStart":"2021-01-01","quote":"Het agentschap kan de aanvrager aanvullende bewijsstukken vragen om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan."},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-21d00fb02717166c79faaa29","versionId":"1412795","versionStart":"2021-01-01","quote":"Het agentschap kan een onderzoek ter plaatse instellen om na te gaan of de werken voldoen aan de voorwaarden die de minister daarvoor heeft gesteld en of ze effectief zijn uitgevoerd. De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de aanpassingspremie ter beschikking van het agentschap en legt ze onmiddellijk voor op eenvoudig verzoek van het agentschap."},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-cc1cce1d424e11d92169c700","versionId":"1446992","versionStart":"2022-04-25","quote":"2° aanvrager:\na) de bewoner;\nb) de verhuurder;"}],"actor":{"text":"The applicant for the adaptation premium: the occupant or the landlord of the premium dwelling.","evidenceIds":["e9"]},"action":{"text":"Applies for the premium after the works are carried out, with the model form and copies of the invoices of the eligible works, and keeps payment proofs available for the agency.","evidenceIds":["e1","e4","e8"]},"conditions":[{"text":"At most two applications in ten years from the first application date, and not for the same category of works; a landlord cannot apply in the last three years of his lease with the housing company.","evidenceIds":["e2","e3"]},{"text":"The agency may ask for additional evidence that the works were carried out, and may inspect on site whether the works meet the ministerial conditions and were actually carried out.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Application only after the works; acknowledgement within one month of receipt; overview of accepted invoices or refusal within three months of the documents; payment within six months of the documents.","evidenceIds":["e1","e5","e6"]},{"text":"Payment proofs are kept for two years after the premium is paid and shown at once on request.","evidenceIds":["e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…3d1d32f); art. 5.201 is shown in its version from 25 April 2022, arts. 5.200, 5.202 and 5.206 in versions from 1 January 2021, all without end date. Whether the aanpassingspremie is still open to applications on 9 December 2026 was not verified.","The appeal routes of art. 5.202, third to fifth subparagraphs, and the data the agency consults under art. 5.201, last subparagraph, were read but are not part of this proposition. Art. 5.200 is cited as context; it is not assigned to batch P1-107.","The agency addresses these requests to the applicant, not to the contractor: copies of the invoices with the application, additional evidence that the works were carried out, and proof of payment for two years after payment (the ministerial decree of 2019, art. 7, saved as `adaptation-premium-ministerial-decree-2019`, see lk-dd025dbd, adds the original invoices on request). A contractor may be asked by its client for these documents; Flie would keep them as the company's own records, not as proof that a premium is due.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-9eb6bc73-e24c-4948-9d94-9935a9c51d33

- inputSha256: `344058064e4c029568152d1e49c7a6ff6e2b21139dfa5b2c18e229be4b4a9ea4`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-1c8d2cb15caeacab7a30df5c (context), flemish-housing-code-government-decree-2021/p-9d2ae7fe732847dfac63479e (cited), flemish-housing-code-government-decree-2021/p-ed7347ae72dc041804c1e6bd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9eb6bc73-e24c-4948-9d94-9935a9c51d33","kind":"obligation","title":"Besluit Vlaamse Codex Wonen van 2021 art. 5.54 (version from 10 October 2026): with the VMSW premium application the social housing company attaches the signed VMSW form, the award file, where applicable the approved plans and environmental permit, the EPC before the works and declarations on the demolition follow-up plan, flood safety and overheating; on receipt of the first progress statement it sends the order letter, that progress statement and a photo of the site board complying with the communication guidelines for EU-funded support; after completion it sends the progress statements on eligible costs, the EPC or EPC-bouw after the works, the EPB declaration with ventilation performance report (permit-requiring works), the brand, type and technical specifications of the systems (works not requiring a permit), a declaration on other subsidies and, for low-temperature emitters, the dimensioning-note template","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d2ae7fe732847dfac63479e","versionId":"1550869","versionStart":"2026-10-10","quote":"De woonmaatschappij voegt de volgende documenten bij de premieaanvraag:\n1° het digitaal ondertekende en volledig ingevulde typeformulier dat de VMSW ter beschikking stelt;\n2° het gunningsdossier;\n3° in voorkomend geval een kopie van de goedgekeurde plannen en de omgevingsvergunning;\n4° in voorkomend geval het EPC van de toestand vóór de aanvang van de werkzaamheden;"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d2ae7fe732847dfac63479e","versionId":"1550869","versionStart":"2026-10-10","quote":"6° in voorkomend geval, de verklaring van de woonmaatschappij dat het project buiten overstromingsgevoelig gebied ligt, of dat voldoende maatregelen zijn genomen om overstromingsveilig te bouwen;"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d2ae7fe732847dfac63479e","versionId":"1550869","versionStart":"2026-10-10","quote":"Op het moment dat de woonmaatschappij de eerste vorderingsstaat ontvangt, bezorgt ze de volgende documenten aan de VMSW:\n1° de bestelbrief;\n2° de vorderingsstaat in kwestie;\n3° een foto van het werfbord dat beantwoordt aan de communicatierichtlijnen voor steun vanuit Europese middelen."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d2ae7fe732847dfac63479e","versionId":"1550869","versionStart":"2026-10-10","quote":"Na de voltooiing van de werkzaamheden bezorgt de woonmaatschappij de volgende documenten aan de VMSW:\n1° een kopie van de vorderingsstaten over de investeringskosten die in aanmerking worden genomen;\n2° het EPC of EPC bouw na de uitvoering van de werkzaamheden;\n3° de EPB-aangifte met ventilatieprestatieverslag in geval van vergunningsplichtige werkzaamheden;\n4° het merk, het type en de nodige technische specificaties van de systemen die toegepast worden in geval van niet-vergunningsplichtige werkzaamheden;"},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d2ae7fe732847dfac63479e","versionId":"1550869","versionStart":"2026-10-10","quote":"5° de verklaring van de woonmaatschappij dat ze voor de subsidiabele werkzaamheden al dan niet een subsidie van een andere overheid of instantie heeft aangevraagd, heeft ontvangen of zal aanvragen met, in voorkomend geval, de vermelding van het bedrag;\n6° het ingevulde sjabloon van een dimensioneringsnota, dat door de VMSW ter beschikking stelt, als de premie, vermeld in artikel 5.52, tweede lid, 9°, wordt aangevraagd."},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d2ae7fe732847dfac63479e","versionId":"1550869","versionStart":"2026-10-10","quote":"7° in voorkomend geval, de verklaring van de woonmaatschappij dat de oververhittingsindicator, vermeld in artikel 9.1.12 van het Energiebesluit van 19 november 2010, de grens, vermeld in datzelfde artikel, niet wordt overschreden als de uitgevoerde werken betrekking hebben op herbouw, ontmanteling of ingrijpende energetische renovaties;"},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d2ae7fe732847dfac63479e","versionId":"1550869","versionStart":"2026-10-10","quote":"5° in voorkomend geval, de verklaring van de woonmaatschappij dat een sloopopvolgingsplan als vermeld in artikel 5.49, vierde lid, 1°, is opgemaakt;"}],"actor":{"text":"A social housing company applying for the VMSW premium of art. 5.51.","evidenceIds":["e1"]},"action":{"text":"Supply the listed documents to the VMSW at application, at the first progress statement and after completion.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"At application: signed VMSW form, award file, and where applicable approved plans and environmental permit, pre-works EPC and declarations on the demolition follow-up plan, flood safety and overheating.","evidenceIds":["e1","e2","e6","e7"]},{"text":"At the first progress statement: the order letter, that progress statement, and a photo of the site board meeting the communication guidelines for EU-funded support.","evidenceIds":["e3"]},{"text":"After completion: progress statements on eligible investment costs, post-works EPC or EPC-bouw, EPB declaration with ventilation performance report (permit-requiring works), brand, type and technical specifications of the systems (works not requiring a permit), a declaration on other subsidies, and the dimensioning-note template where the low-temperature emitter premium is requested.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Documents are due at three moments: with the application, when the first progress statement is received, and after completion. Art. 5.53 § 3 sets a deadline of 12 months after provisional acceptance for 'the documents of art. 5.54, first paragraph', which literally are the application documents; whether it means the completion documents is not settled (see lk-d006e1f0-21d3-4a9e-bbf7-74e72565deb3).","evidenceIds":["e1","e3","e4"]}],"limitations":["Besluit Vlaamse Codex Wonen van 2021 (Flemish government decree of 16 July 2021), Codex Vlaanderen consolidation archived with SHA-256 01d95548…; art. 5.54 is quoted in its version from 10 October 2026 (version ID 1550869). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The premium is granted by the VMSW to social housing companies (woonmaatschappijen) for social rental dwellings and student-room units (basiskoten) they own; it is not a premium for private customers. A contractor is concerned only as the party that carries out, invoices and documents the works. Flie never applies for this premium, computes its amount or tells anyone that works qualify.","The communication guidelines for EU-funded support that the site board must follow are not in this source and were not read; neither was the VMSW form or templates.","Relevance for Flie: several of these documents come from the contractor (progress statements, order letter, the site-board photo, brands, types and specifications of installed systems). Flie could help the contractor's office keep and export them from its own job records; it must not send anything to the VMSW or claim that a document satisfies the VMSW.","The third paragraph, 6°, ties the dimensioning-note template to 'de premie, vermeld in artikel 5.52, tweede lid, 9°'. Art. 5.52, second paragraph, 9° is the low-temperature emitter condition (which itself requires a dimensioning note); the premium for low-temperature emitters is art. 5.51 § 2, 22°. Reading it as the low-temperature emitter premium is an interpretation of a faulty cross-reference.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a839a181-b903-4834-a14b-8794642fd9a7

- inputSha256: `5d46b61704dce237fb5a28b9259b37c4e54f4143d35bbc7999fd7a7e5186b73c`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-3010681a894f7d09f07470be (context), flemish-housing-code-government-decree-2021/p-0022a405b68319ea46e11655 (cited), flemish-housing-code-government-decree-2021/p-6adef4ee871791f69adbffe5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a839a181-b903-4834-a14b-8794642fd9a7","kind":"definition","title":"Besluit Vlaamse Codex Wonen van 2021, art. 5.186 (title 3, chapter 1, premium for renovating or improving an existing dwelling or realising a new one, version from 1 July 2022): the application date is the date of digital submission at the single desk (uniek loket) of the decree of 4 February 2022; the applicant is the private holder of a real right in the premium dwelling applying in the name of the occupant, or the landlord; the landlord is an adult private person or a company that lets the premium dwelling for at least nine years to a housing company (woonmaatschappij) for subletting; common parts are the parts of an apartment building outside the private part of the premium dwelling","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"1° aanvraagdatum: de datum van de digitale indiening van het aanvraagformulier bij het unieke loket;\n2° aanvrager:\na) de particulier, houder van het zakelijk recht van de premiewoning, die de aanvraag indient in naam van de bewoner;\nb) de verhuurder, vermeld in punt 8° ;\n3° bewoner: de particulier, houder van het zakelijk recht over de premiewoning, die de premiewoning op de aanvraagdatum volgens het bevolkingsregister als hoofdverblijfplaats bewoont;\n4° gemeenschappelijke delen: de delen van een appartementsgebouw die niet tot het privatieve gedeelte van de premiewoning behoren;\n5° het unieke loket: het unieke loket dat is opgericht bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan."}],"actor":{"text":"Applicants for the premium of title 3, chapter 1: a private holder of a real right applying for the occupant, or a landlord letting to a housing company.","evidenceIds":["e1","e2"]},"action":{"text":"Defines application date, applicant, occupant, common parts, single desk and landlord for that chapter.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The occupant is a private holder of a real right who has the premium dwelling as main residence according to the population register on the application date.","evidenceIds":["e1"]},{"text":"A landlord qualifies when, on the application date, it lets the premium dwelling for at least nine years to a housing company for subletting; it may be an adult private person or a company.","evidenceIds":["e2"]}],"timing":[{"text":"The application date is the date of digital submission of the form at the single desk.","evidenceIds":["e1"]}],"quantities":[{"text":"Lease to the housing company of at least nine years.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…3d1d32f); art. 5.186 is shown in its version from 1 July 2022 with no end date. Whether this is still the current definition on 9 December 2026 was not verified.","Only the definitions are covered here. The income categories, eligible works, minimum amounts, invoice rules and application terms of the same chapter (arts. 5.187 to 5.195) are assigned to another research batch and are summarised in docs/legal-sources.md ('Mijn VerbouwPremie'); the income definition (art. 5.186, 6°-7°) was read but is a client-side matter.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706

- inputSha256: `9a363bdabaa486aba6810195e9a9319bfe9c755f21444c57d044b405eb50f241`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-fb0a392ad11f1612f02ff194 (context), flemish-housing-code-government-decree-2021/p-35edb1bf69889c5331b2f853 (cited), flemish-housing-code-government-decree-2021/p-ae008a4f13c92912eeb01d14 (context), flemish-housing-code-government-decree-2021/p-cdfec301d5909e7120e3380a (context), flemish-housing-code-government-decree-2021/p-73cea6099c65273d8e6d19a3 (cited), flemish-housing-code-government-decree-2021/p-8388591caba5324b18fcc817 (context), flemish-housing-code-government-decree-2021/p-ad238a1cd29ebcc025fddaa3 (context), flemish-housing-code-government-decree-2021/p-e39156c5bd160310b87cdaa9 (cited), flemish-housing-code-government-decree-2021/p-f1ede54ecc6e6599f4c2fe5e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706","kind":"obligation","title":"Besluit Vlaamse Codex Wonen art. 5.189 § 9 and art. 5.191 § 5 (versions from 1 January 2026): for works of categories 1° to 6° on the common parts of an apartment building, the association of co-owners (or, without one, a single investor with the written consent of all owners) first applies at the single window with all invoices for those works dated at most two years before and not after its application; each occupant may then apply within two years of the window's notice, receiving a share proportional to the dwelling's share in the common parts, reduced by the corresponding share of Energiebesluit premiums granted to the association, and the per-category maximum of art. 5.189 § 6 does not apply to the common-parts investment amount as a whole but applies correspondingly to the occupant's proportional amount","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-35edb1bf69889c5331b2f853","versionId":"1535853","versionStart":"2026-01-01","quote":"§9. Voor de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, die worden uitgevoerd in een appartementsgebouw en betrekking hebben op de gemeenschappelijke delen, kan de aanvrager een tegemoetkoming aanvragen conform artikel 5.191, §5. Paragraaf 6, tweede lid, is niet van toepassing op het in aanmerking te nemen investeringsbedrag van de werkzaamheden die worden uitgevoerd aan de gemeenschappelijke delen."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-73cea6099c65273d8e6d19a3","versionId":"1536102","versionStart":"2026-01-01","quote":"dient eerst de vereniging van mede-eigenaars de aanvraag in bij het unieke loket. De vereniging van mede-eigenaars voegt alle facturen bij de aanvraag die betrekking hebben op de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, die worden uitgevoerd aan de gemeenschappelijke delen en die niet dateren van meer dan twee jaar voor de aanvraagdatum, noch van na de aanvraagdatum van de aanvraag van de vereniging van mede-eigenaars."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-73cea6099c65273d8e6d19a3","versionId":"1536102","versionStart":"2026-01-01","quote":"Als er voor het appartementsgebouw geen vereniging van mede-eigenaars werd opgericht, wordt de aanvraag, vermeld in het eerste lid, ingediend door één individuele investeerder, vermeld in artikel 1.1.1, §2, 55/1° van het Energiebesluit van 19 november 2010, samen met het schriftelijk akkoord van alle eigenaars van het appartementsgebouw."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-73cea6099c65273d8e6d19a3","versionId":"1536102","versionStart":"2026-01-01","quote":"De aanvrager kan uiterlijk twee jaar na de datum van deze melding een aanvraag indienen bij het unieke loket voor de werkzaamheden aan de gemeenschappelijke delen in een appartementsgebouw waar de premiewoning deel van uitmaakt."},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-73cea6099c65273d8e6d19a3","versionId":"1536102","versionStart":"2026-01-01","quote":"De tegemoetkoming die wordt toegekend aan de aanvrager, wordt beperkt overeenkomstig het proportionele aandeel dat de premiewoning heeft in de gemeenschappelijke delen van het appartementsgebouw."},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-73cea6099c65273d8e6d19a3","versionId":"1536102","versionStart":"2026-01-01","quote":"De tegemoetkoming wordt vervolgens verminderd met het proportionele aandeel voor die premiewoning in de gemeenschappelijke delen van het appartementsgebouw, in de premies, vermeld in artikel 6.4.1/1 van het Energiebesluit van 19 november 2010"},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-e39156c5bd160310b87cdaa9","versionId":"1541682","versionStart":"2026-07-01","quote":"11° /1. appartementsgebouw: elk bebouwd onroerend goed bestaande uit meerdere premiewoningen of bestaande uit een premiewoning en een of meerdere eenheden zonder woonfunctie"},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-73cea6099c65273d8e6d19a3","versionId":"1536102","versionStart":"2026-01-01","quote":"Artikel 5.189, §6, tweede lid is van overeenkomstige toepassing op het proportioneel in aanmerking genomen investeringsbedrag."}],"actor":{"text":"Association of co-owners (vereniging van mede-eigenaars) or single investor, then each qualifying occupant; the contractor invoices the association.","evidenceIds":["e2","e3"]},"action":{"text":"The association files first with all common-parts invoices; occupants then apply for their proportional share.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"Without an association of co-owners, a single investor applies with the written consent of all owners.","evidenceIds":["e3"]},{"text":"Apartment building: any built property with several premium dwellings, or one premium dwelling and one or more units without a housing function.","evidenceIds":["e7"]}],"exceptions":[{"text":"The per-category maximum of art. 5.189 § 6, second paragraph, does not apply to the investment amount of the common-parts works as a whole; it applies correspondingly to the proportional investment amount taken into account for each occupant.","evidenceIds":["e1","e8"]}],"timing":[{"text":"Common-parts invoices at most two years before, and not after, the association's application; occupants apply at the latest two years after the single window's notice.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Allowance limited to the dwelling's proportional share in the common parts and reduced by its share of the Energiebesluit premiums granted to the association.","evidenceIds":["e5","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); arts. 5.189 § 9 and 5.191 § 5 are shown in their versions from 1 January 2026 (version IDs 1535853 and 1536102); the definition in art. 1.2, 11°/1 is in its version from 1 July 2026 (version ID 1541682). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","Energiebesluit arts. 1.1.1, § 2, 55/1°, 6.4.1/1 and 6.4.1/2 were not read. The proof of the dwelling's share is set in the ministerial decree of 28 June 2022, art. 8 (version from 1 February 2024, saved as `mvp-technical-ministerial-decree-2022`: a syndic's attestation, an extract of the basic deed or another document), not quoted here.","For a contractor, common-parts invoices should be addressed to the association of co-owners; Flie must not compute shares or tell co-owners what they will receive.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-b901365a-3103-4107-96ce-9992eaeef073

- inputSha256: `1a56e3d6f30b5f98d8cf29ad4fccbcb605dcdcd982f91a054b2a2a2a276e901a`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-36a969a9d0d51b1050f922bf (context), flemish-housing-code-government-decree-2021/p-9d637a185824b0143cf0c75f (cited), flemish-housing-code-government-decree-2021/p-6633d980500b69e86fff6b70 (cited), flemish-housing-code-government-decree-2021/p-2f86b5523aa86580114ad792 (cited), flemish-housing-code-government-decree-2021/p-823ddf49734d75f2c08a4e9f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b901365a-3103-4107-96ce-9992eaeef073","kind":"financial","title":"Besluit Vlaamse Codex Wonen van 2021 art. 5.51 § 2, first paragraph 9°-27° (version from 10 October 2026): for renovations and works not requiring a permit, the VMSW grants a social housing company installation premiums per dwelling, most of them for systems newly installed by a contractor: collective heating optimisation EUR 650, geothermal heat pumps EUR 4,000 to 9,600, air-water heat pumps EUR 3,000 to 7,200 (higher where resistance heating or an oil boiler is replaced or there is no gas grid), heat-network connection from EUR 3,000 per unit (above thirty units EUR 34,500 plus EUR 400 per unit above thirty, at most EUR 47,000), low-temperature radiators EUR 150 each or floor heating EUR 20 per m², heat-pump boiler EUR 1,080 (EUR 1,620 when it replaces electric or oil systems), solar water heater EUR 660 per m² for the first 5 m², demand-controlled or heat-recovery ventilation EUR 1,500 to 2,000 and smart boiler control EUR 250","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d637a185824b0143cf0c75f","versionId":"1550866","versionStart":"2026-10-10","quote":"§2. Voor alle renovaties en niet-vergunningsplichtige werkzaamheden verstrekt de VMSW de volgende premies aan de woonmaatschappij:"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d637a185824b0143cf0c75f","versionId":"1550866","versionStart":"2026-10-10","quote":"9° een premie van 650 euro per wooneenheid die aangesloten is op de geoptimaliseerde collectieve verwarmingsinstallatie;"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d637a185824b0143cf0c75f","versionId":"1550866","versionStart":"2026-10-10","quote":"10° een premie van 4000 euro per woning of kamer- of basiskotenwoning voor een gemeenschappelijke geothermische warmtepomp die door een aannemer nieuw geplaatst is;"},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d637a185824b0143cf0c75f","versionId":"1550866","versionStart":"2026-10-10","quote":"13° een premie van 9600 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is in een woning waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt, of die in een gebied zonder aardgasnet ligt;"},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d637a185824b0143cf0c75f","versionId":"1550866","versionStart":"2026-10-10","quote":"14° een premie van 3000 euro per woning of kamer- of basiskotenwoning voor een gemeenschappelijke lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;"},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d637a185824b0143cf0c75f","versionId":"1550866","versionStart":"2026-10-10","quote":"17° een premie van 7200 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is in een woning waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt, of die in een gebied zonder aardgasnet ligt;"},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-6633d980500b69e86fff6b70","versionId":"1550866","versionStart":"2026-10-10","quote":"21° een premie voor de aansluiting van een bestaande gebouw op een warmtenet volgens de volgende regels:\na) per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning, een premie van 3000 euro per wooneenheid;"},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-6633d980500b69e86fff6b70","versionId":"1550866","versionStart":"2026-10-10","quote":"e) per appartement of gestapelde kamer- of basiskotenwoning met een collectieve stookplaats met meer dan dertig wooneenheden, een premie van 34.500 euro + (400 euro * (aantal gebouweenheden - 30)) met een maximum van 47.000 euro;"},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-6633d980500b69e86fff6b70","versionId":"1550866","versionStart":"2026-10-10","quote":"22° een premie van 150 euro per lage-temperatuursradiator voor de installatie of vervanging van nieuwe warmwaterradiatoren met lage temperatuur door een aannemer als de bestaande verwarmingsinstallatie geschikt is voor een lage temperatuursafgifte, namelijk een gascondensatieketel of warmtepomp of een premie van 20 euro per m² vloerverwarming op lage temperatuur die geïnstalleerd wordt door een aannemer als de bestaande verwarmingsinstallatie geschikt is voor een lage temperatuursafgifte, namelijk een gascondensatieketel of warmtepomp;"},{"id":"e10","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-6633d980500b69e86fff6b70","versionId":"1550866","versionStart":"2026-10-10","quote":"23° een premie van 1080 euro per woning of kamer- of basiskotenwoning voor een individuele warmtepompboiler die door een aannemer nieuw geplaatst is, die uitsluitend gebruikt wordt voor de productie van sanitair warm water en die beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen;"},{"id":"e11","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-2f86b5523aa86580114ad792","versionId":"1550866","versionStart":"2026-10-10","quote":"De premie, vermeld in het eerste lid, 23°, wordt verhoogd tot 1620 euro per woning of kamer- of basiskotenwoning als de warmtepompboiler geplaatst wordt ter vervanging van elektrische boilers, elektrische doorstroomtoestellen of een stookolieketel, of als de woning in een gebied zonder aardgasnet ligt."},{"id":"e12","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-6633d980500b69e86fff6b70","versionId":"1550866","versionStart":"2026-10-10","quote":"24° een premie van 660 euro per m² apertuuroppervlakte voor de eerste 5 m², te vermeerderen met 250 euro per m² voor apertuuroppervlakte boven de 5 m² voor een thermisch zonnecollectorsysteem dat door een aannemer nieuw geplaatst is voor de productie van sanitair warm water. De totale premie wordt beperkt tot 2750 euro per woning of kamer- of basiskotenwoning in geval van een gemeenschappelijke installatie;"},{"id":"e13","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-6633d980500b69e86fff6b70","versionId":"1550866","versionStart":"2026-10-10","quote":"25° een premie van 1500 euro per woning of kamer- of basiskotenwoning bij de installatie van een vraaggestuurd ventilatiesysteem met vrije toevoer en mechanische afvoer met een reductiefactor vanaf 0,90 tot 0,79;\n26° een premie van 2000 euro per woning of kamer- of basiskotenwoning bij de installatie van een vraaggestuurd ventilatiesysteem met vrije toevoer en mechanische afvoer met een reductiefactor vanaf 0,79 of van een ventilatiesysteem met mechanische aan- en afvoer met warmteterugwinning."},{"id":"e14","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-6633d980500b69e86fff6b70","versionId":"1550866","versionStart":"2026-10-10","quote":"27° een premie van 250 euro per woning of kamer- of basiskotenwoning voor de levering, plaatsing en activering van sturings- en meetapparatuur voor zelflerende sturing en regeling van elektrische boilers voor sanitair warm water en accumulatoren voor woningverwarming."}],"actor":{"text":"The VMSW, granting installation premiums to a social housing company.","evidenceIds":["e1"]},"action":{"text":"Grant per-dwelling (or per-unit) premiums for heating, hot-water, ventilation and control installations, most of them newly installed by a contractor.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e9","e10","e12","e13","e14"]},"conditions":[{"text":"Heat pumps, low-temperature emitters, heat-pump boilers and solar collectors are newly installed by a contractor (aannemer).","evidenceIds":["e3","e4","e5","e6","e9","e10","e12"]},{"text":"Low-temperature radiators or floor heating qualify only if the existing heating installation suits low-temperature output, namely a condensing gas boiler or a heat pump.","evidenceIds":["e9"]},{"text":"The heat-pump boiler is used only for domestic hot water and can raise the water temperature on an external signal for thermal storage.","evidenceIds":["e10"]},{"text":"Higher heat-pump amounts apply where electric resistance heating or an oil boiler is replaced, or the dwelling lies in an area without a gas grid.","evidenceIds":["e4","e6","e11"]}],"quantities":[{"text":"EUR 650 per unit (collective heating optimisation); EUR 4,000-9,600 (geothermal); EUR 3,000-7,200 (air-water); heat network from EUR 3,000 per unit, for more than 30 units EUR 34,500 + EUR 400 per unit above 30, max EUR 47,000; EUR 150 per radiator or EUR 20 per m² floor heating; EUR 1,080 or 1,620 (heat-pump boiler); EUR 660 per m² for the first 5 m² + EUR 250 per m² above, max EUR 2,750 per unit for collective solar systems; EUR 1,500 or 2,000 (ventilation); EUR 250 (smart control).","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Besluit Vlaamse Codex Wonen van 2021 (Flemish government decree of 16 July 2021), Codex Vlaanderen consolidation archived with SHA-256 01d95548…; art. 5.51 § 2 is quoted in its version from 10 October 2026 (version ID 1550866). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The premium is granted by the VMSW to social housing companies (woonmaatschappijen) for social rental dwellings and student-room units (basiskoten) they own; it is not a premium for private customers. A contractor is concerned only as the party that carries out, invoices and documents the works. Flie never applies for this premium, computes its amount or tells anyone that works qualify.","Terms such as 'ingrijpende energetische renovatie', 'ontmanteling', 'herbouw' and 'basiskot' are defined elsewhere (art. 1.2 of this decree or the Energiebesluit of 19 November 2010) and were not verified for this proposition.","Intermediate items 11°, 12°, 15°, 16° and 21° b)-d) are in the same passages and paraphrased in the quantities by their range; 18°-20° are repealed ('...').","Technical criteria for these systems (heat pumps, heat-pump boilers, solar boilers, ventilation, low-temperature emitters, control equipment) are set in art. 5.52 by reference to ministerial decrees of 20 and 23 May 2022, which were not read.","Art. 5.53 § 4 (separate proposition) bars a new premium for the same dwelling for ten years after a premium under 9°-27°.","The label B/A increases of § 2, second paragraph (EUR 4,500 or 6,000 per single-family unit, EUR 3,000 or 4,500 per apartment, from a starting EPC label E or F, or D, E or F for apartments; not for rebuilding, dismantling or deep energy renovation) apply to these premiums too; they are recorded in lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-housing-code-government-decree-2021 p-9bce90d1d83e76fdcab6ad29 (context by lk-68ad1be7-29c9-408b-a090-c9d12e82293d, lk-8ecab534-4488-4667-b826-282b7e617789)

```text
§3. De werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en met g), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als:
1° ze samen worden uitgevoerd met de dakisolatie, vermeld in paragraaf 2, eerste lid 1°, a) en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, worden uitgevoerd aan hetzelfde constructieonderdeel van de premiewoning zodat dit constructieonderdeel voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010;
2° ze samen worden uitgevoerd met de zoldervloerisolatie, vermeld in paragraaf 2, eerste lid, 1°, a), en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en g), betrekking hebben op het constructieonderdeel dat de geïsoleerde zoldervloer die voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010, omhult.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 3°, c), komen alleen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 1, eerste lid, 3°, a) of d).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a).
```

### flemish-housing-code-government-decree-2021 p-935d6ecb506116c88a83fd09 (cited by lk-68ad1be7-29c9-408b-a090-c9d12e82293d)

```text
§4. De werkzaamheden moeten worden uitgevoerd conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en het Energiedecreet van 8 mei 2009. Het agentschap kan een onderzoek ter plaatse instellen om na te gaan of de werken voldoen aan de voorwaarden en effectief zijn uitgevoerd.
```

### flemish-housing-code-government-decree-2021 p-3510e8d61cd7c3dcc8cf01e4 (cited by lk-68ad1be7-29c9-408b-a090-c9d12e82293d)

```text
§5. Als de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, betrekking hebben op een bestaande of nieuwe zorgwoning met toepassing van artikel 4.2.4 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en waarbij de ondergeschikte wooneenheid zich bevindt in de premiewoning of in een vrijstaand bijgebouw van de premiewoning, wordt de tegemoetkoming voor de zorgwoning berekend per categorie van werkzaamheden, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, ongeacht of de werkzaamheden betrekking hebben op de hoofdwooneenheid of op de ondergeschikte wooneenheid, of op beide samen.
```

### flemish-housing-code-government-decree-2021 p-6bd16e53a7ef76b59c53ff96 (cited by lk-68ad1be7-29c9-408b-a090-c9d12e82293d)

```text
§6. Het in aanmerking te nemen investeringsbedrag is de kostprijs van de werken, exclusief btw, zoals vermeld op de facturen, vermeld in artikel 5.191, § 1 en bedraagt minstens 1.000 euro, exclusief btw, per categorie van werkzaamheden, vermeld in paragraaf 2.
Het in aanmerking te nemen investeringsbedrag bedraagt maximaal:
1° 11.500,00 euro, exclusief btw voor de categorie, vermeld in paragraaf 2, eerste lid, 1° ;
2° 10.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 2° ;
3° 10.500,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 3° ;
4° 3.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 4° ;
5° 4.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 5° ;
6° 6.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 6°.
```

### flemish-housing-code-government-decree-2021 p-9f221693726ca0ee2ecfbe0e (cited by lk-68ad1be7-29c9-408b-a090-c9d12e82293d)

```text
§7. De premiewoning of het gebouw dat volledig of gedeeltelijk wordt herbestemd tot nieuwe premiewoning ligt in het Vlaamse Gewest en voldoet aan een van de volgende voorwaarden:
1° het is aangesloten op het elektriciteitsnetwerk vóór 1 januari 2006;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
```

### flemish-housing-code-government-decree-2021 p-fb0a392ad11f1612f02ff194 (cited by lk-68ad1be7-29c9-408b-a090-c9d12e82293d, lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706)

```text
§8. Een herbouw, vermeld in artikel 1.1.1, §2, 47/2°, van het Energiebesluit van 19 november 2010, komt niet in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.
```

### flemish-housing-code-government-decree-2021 p-35edb1bf69889c5331b2f853 (cited by lk-68ad1be7-29c9-408b-a090-c9d12e82293d, lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706)

```text
§9. Voor de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, die worden uitgevoerd in een appartementsgebouw en betrekking hebben op de gemeenschappelijke delen, kan de aanvrager een tegemoetkoming aanvragen conform artikel 5.191, §5. Paragraaf 6, tweede lid, is niet van toepassing op het in aanmerking te nemen investeringsbedrag van de werkzaamheden die worden uitgevoerd aan de gemeenschappelijke delen.
```

### flemish-housing-code-government-decree-2021 p-ae008a4f13c92912eeb01d14 (context by lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033, lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706)

```text
§1. Het bedrag van de tegemoetkoming wordt berekend op basis van de facturen die daarvoor voorgelegd zijn op naam van de aanvrager of de meerderjarige persoon of personen met wie de aanvrager samenwoont, of de woonmaatschappij, en die niet dateren van meer dan twee jaar voor de aanvraagdatum, noch van na de aanvraagdatum.
De facturen, vermeld in het eerste lid, hebben betrekking op:
1° werkzaamheden die uitgevoerd zijn door een aannemer die daarvoor facturen afgeeft conform het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde of op werkzaamheden uitgevoerd door een dienst die erkend is voor de lokale diensteneconomie conform artikel 4 van het decreet van 22 december 2006 houdende de lokale diensteneconomie; De facturen bevatten voldoende informatie over de juiste aard en omvang van de werkzaamheden.
2° de aankoop van materialen of uitrustingsgoederen die de aanvrager zelf heeft verwerkt of geplaatst voor werkzaamheden uit te voeren in de categorieën, vermeld in artikel 5.189, § 2, eerste lid, 6° ;
3° ...
```

### flemish-housing-code-government-decree-2021 p-e1129a990aaf95c3582fc549 (cited by lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033)

```text
§2. De tegemoetkoming wordt berekend per categorie van werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, op basis van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, § 6.
```

### flemish-housing-code-government-decree-2021 p-b0fc5d43d00c7b7d45d39a2e (cited by lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033)

```text
§3. Voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, wordt het bedrag van de tegemoetkoming naargelang het geval vastgesteld op 50% of 35% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, § 6.
Het percentage, vermeld in het eerste lid, bedraagt:
1° 50% voor de verhuurder;
2° 50% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 4, vermeld in artikel 5.187, tweede lid, 4°;
3° 35% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 3, vermeld in artikel 5.187, tweede lid, 3°.
§3/1. In afwijking van paragraaf 2 en 3 bedraagt de tegemoetkoming voor de werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, d), 64 euro/m² , begrensd op 50% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, §6, voor de verhuurder en voor de bewoner, vermeld in paragraaf 3, tweede lid, 2°, en begrensd op 35% voor de bewoner, vermeld in paragraaf 3, tweede lid, 3°.
Als de aanvraag van de tegemoetkoming naast de werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, d), ook andere werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, bevat, wordt de tegemoetkoming voor de categorie van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, begrensd op 50% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, §6, tweede lid, 3°, voor de verhuurder en de bewoner, vermeld in paragraaf 3, tweede lid, 2° en op 35% voor de bewoner, vermeld in paragraaf 3, tweede lid, 3°.
```

### flemish-housing-code-government-decree-2021 p-cdfec301d5909e7120e3380a (context by lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033, lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706)

```text
§4. ...
```

### flemish-housing-code-government-decree-2021 p-725a7450bb705e8d4032ede0 (context by lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1)

```text
De toezichthouder kan zich laten bijstaan door deskundigen, in het bijzonder bij het afleggen van plaatsbezoeken.
Conform artikel 4.81, eerste lid, van de Vlaamse Codex Wonen van 2021 beschikt de toezichthouder over de bevoegdheid om alle informatie te verkrijgen die noodzakelijk of nuttig is voor de uitoefening van zijn toezichtsfunctie. Die informatie wordt hem kosteloos bezorgd.
```

### flemish-housing-code-government-decree-2021 p-59e35640296a3abc938e7354 (cited by lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1)

```text
Een factuur die of het gedeelte van een factuur dat in aanmerking is genomen voor de berekening van de tegemoetkoming conform hoofdstuk 1 van deze titel, komt niet in aanmerking voor een aanpassingspremie volgens dit hoofdstuk.
Een factuur die of het gedeelte van een factuur dat in aanmerking genomen is voor de berekening van een tegemoetkoming conform het besluit van de Vlaamse Regering van 21 december 2018 tot instelling van een tegemoetkoming in de kosten bij de renovatie of verbetering van een bestaande woning of bij de realisatie van een nieuwe woning, komt niet meer in aanmerking voor een aanpassingspremie volgens dit hoofdstuk.
Een factuur die of het gedeelte van een factuur dat in aanmerking genomen is voor de berekening van een tegemoetkoming conform het besluit van de Vlaamse Regering van 30 oktober 2015 tot instelling van een tegemoetkoming in de kosten bij de renovatie van een bestaande woning of bij de realisatie van een nieuwe woning, komt niet in aanmerking voor een aanpassingspremie volgens dit hoofdstuk.
Een factuur die of het gedeelte van een factuur dat in aanmerking genomen is voor de berekening van een verbeteringspremie conform het besluit van de Vlaamse regering van 18 december 1992 houdende instelling van een aanpassingspremie en een verbeteringspremie voor woningen, komt niet in aanmerking voor een aanpassingspremie volgens dit hoofdstuk.
```

### flemish-housing-code-government-decree-2021 p-a776ac00eec56d51154acdfe (context by lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1)

```text
De toezichthouder heeft de vrije toegang tot de lokalen van de verhuurdersorganisaties en de actoren. Hij heeft het recht zich ter plaatse alle administratieve stukken ter inzage te laten overhandigen die noodzakelijk zijn voor de uitoefening van zijn opdracht.
De toezichthouder heeft daarnaast het recht om zich een kopie van alle administratieve stukken te laten overhandigen die noodzakelijk zijn voor de uitoefening van zijn opdracht.
De toezichthouder heeft het recht deel te nemen aan alle overlegvergaderingen die de verhuurdersorganisaties en de actoren beleggen.
```

### flemish-housing-code-government-decree-2021 p-f55f8f05f4b3dc44d80915cf (cited by lk-8ddf65e8-de23-420c-914b-9b010ff4e51e)

```text
De categorieën van werken, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, die betrekking hebben op de gemeenschappelijke delen van een appartementsgebouw waar de premiewoning deel van uitmaakt, kunnen maar eenmaal worden aangevraagd in een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag voor dezelfde premiewoning door dezelfde bewoner of dezelfde verhuurder.
De categorieën van werken, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, die betrekking hebben op de premiewoning of de privatieve delen van de premiewoning, kunnen maar eenmaal worden aangevraagd in een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag voor dezelfde premiewoning door dezelfde bewoner of dezelfde verhuurder.
```

### flemish-housing-code-government-decree-2021 p-06b96f6f112cc5194a622f67 (cited by lk-8ddf65e8-de23-420c-914b-9b010ff4e51e)

```text
De bewoner of verhuurder die een tegemoetkoming heeft ontvangen conform de bepalingen van dit hoofdstuk, zoals van kracht voor 1 juli 2025, kan gedurende vijf jaar te rekenen vanaf de aanvraagdatum geen aanvraag doen voor diezelfde categorie van werken voor diezelfde premiewoning conform dit hoofdstuk.
Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een tegemoetkoming conform dit hoofdstuk van dit besluit, en artikel 6.4.1/1 van het Energiebesluit van 19 november 2010, zoals van kracht vóór 1 juli 2025, en artikel 6.4.1/9 van het voormelde besluit, te berekenen en waarbij de aanvraag is ingediend vóór 1 juli 2025, komen niet in aanmerking voor een tegemoetkoming conform dit hoofdstuk.
Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een tegemoetkoming conform hoofdstuk 2, te berekenen, komen niet in aanmerking voor een tegemoetkoming conform dit hoofdstuk.
```

### flemish-housing-code-government-decree-2021 p-868159875e95c5a03d70a8ec (context by lk-8ddf65e8-de23-420c-914b-9b010ff4e51e)

```text
§1. Bij de vrijwillige verkoop van sociale huurwoningen aan de zittende huurder wordt de kandidaat-koper als woonbehoeftig beschouwd als hij op de referentiedatum aan al de volgende voorwaarden voldoet:
1° hij of een van zijn gezinsleden heeft geen woning of perceel, bestemd voor woningbouw, volledig in volle eigendom;
2° hij of een van zijn gezinsleden heeft geen volledig of gedeeltelijk recht van erfpacht, opstal of vruchtgebruik op een woning of een perceel, bestemd voor woningbouw;
3° hij of een van zijn gezinsleden heeft geen woning die of perceel, bestemd voor woningbouw, dat hij of een van zijn gezinsleden zelf volledig in erfpacht of opstal heeft gegeven;
4° hij of een van zijn gezinsleden heeft geen woning die of perceel, bestemd voor woningbouw, dat hij of een van zijn gezinsleden zelf volledig in vruchtgebruik heeft gegeven;
5° hij of een van zijn gezinsleden is geen zaakvoerder, bestuurder of aandeelhouder van een vennootschap waarin hij zakelijke rechten als vermeld in punt 1° tot en met 4°, heeft ingebracht.
6° hij of een van zijn gezinsleden heeft geen woning of perceel, bestemd voor woningbouw, waarvan hij of een van zijn gezinsleden binnen drie jaar vóór de referentiedatum een gedeeltelijk zakelijk recht heeft vervreemd en waarvan hij of een van zijn gezinsleden vóór die vervreemding over het volledige zakelijke recht beschikte.
Voor de toepassing van het eerste lid worden de gezinsleden die de sociale huurwoning niet mee zullen bewonen, niet mee in aanmerking genomen.
```

### flemish-housing-code-government-decree-2021 p-7a108166025a0c99da4f5f90 (context by lk-8ddf65e8-de23-420c-914b-9b010ff4e51e)

```text
Aan de werkmaatschappij wordt binnen de kredieten die daarvoor zijn ingeschreven op de begroting van het Vlaamse Gewest, op kwartaalbasis een vergoeding toegekend voor het uitvoeren van de taken, vermeld in artikel 2, derde lid, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021. Die vergoeding is gelijk aan de som van:
1° 100% van de voor dat kwartaal uitbetaalde tegemoetkomingen, berekend volgens artikel 5.191 voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, punt 5° en 6° ;
2° ...;
3° ...;
4° ...;
5° ....
Aan de werkmaatschappij, vermeld in het eerste lid, kunnen voorschotten van de vergoeding, vermeld in het eerste lid, worden gegeven. Als bij de afrekening blijkt dat een bedrag is uitbetaald dat hoger of lager is dan de werkelijke uitgaven van de werkmaatschappij, wordt naargelang het geval het teveel verrekend of het tekort bijgepast bij de volgende voorschotten die moeten worden betaald. De minister bepaalt in overleg met de Vlaamse minister, bevoegd voor de energie, de entiteit die de voorschotten moet uitbetalen.
```

### flemish-housing-code-government-decree-2021 p-c6217b968390facb620008dd (context by lk-8ecab534-4488-4667-b826-282b7e617789)

```text
Ter uitvoering van artikel 6.21, eerste lid, van de Vlaamse Codex Wonen van 2021 worden de volgende algemene uitzonderingen toegestaan:
1° de verwerving ten kosteloze titel van een woning volledig in volle eigendom of een woning waarop een volledig recht van erfpacht of opstal is gegeven;
2° de verwerving ten kosteloze titel van een volledig recht van erfpacht, opstal of vruchtgebruik op een woning;
3° de verwerving ten kosteloze titel van een perceel dat bestemd is voor woningbouw, waarop een volledig recht van erfpacht of opstal is gegeven;
4° de verwerving ten kosteloze of de verwerving onder bezwarende titel van een perceel dat bestemd is voor woningbouw, volledig in volle eigendom of van een volledig recht van erfpacht, opstal of vruchtgebruik op een perceel dat bestemd is voor woningbouw.
In de gevallen, vermeld in het eerste lid, 1° tot en met 3°, voldoet de huurder een jaar na de verwerving opnieuw aan de onroerend bezitsvoorwaarde, vermeld in artikel 6.12, eerste lid. Als een huurder daarvoor gegronde redenen kan aanvoeren, kan hij de verhuurder verzoeken om die termijn te verlengen. Als de huurder niet voldoet aan de onroerend bezitsvoorwaarde na een jaar of, in voorkomend geval, na de verlengde termijn, wordt de huurovereenkomst opgezegd.
In het geval, vermeld in het eerste lid, 4°, voldoet de huurder na vijf jaar opnieuw aan de onroerend bezitsvoorwaarde, vermeld in artikel 6.12, eerste lid. Als de huurder niet voldoet aan de onroerend bezitsvoorwaarde na vijf jaar, wordt de huurovereenkomst opgezegd.
Als een huurder niet meer voldoet aan de onroerend bezitsvoorwaarde, meldt hij dat onmiddellijk aan de verhuurder.
```

### flemish-housing-code-government-decree-2021 p-70e6b034a182ec8b5277bc78 (cited by lk-8ecab534-4488-4667-b826-282b7e617789)

```text
§1. De werkzaamheden moeten erop gericht zijn de premiewoning minstens te doen beantwoorden aan de normen die vastgesteld zijn met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021 en door of krachtens artikel 6.4.1/1 van het Energiebesluit van 19 november 2010.
```

### flemish-housing-code-government-decree-2021 p-bb91f6ed55f4cdc5f47e27bb (cited by lk-8ecab534-4488-4667-b826-282b7e617789)

```text
§2. De werkzaamheden worden hierna limitatief opgesomd in de volgende categorieën:
1° dakrenovatie:
a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010;
b) de afbraak van dakstructuren en de vervanging door draagkrachtige elementen;
c) de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak;
d) het aanbrengen van een onderdak bij hellende daken en de waterdichte bedekking;
e) de behandeling van houten dakstructuren tegen zwammen en insecten;
f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;
g) het vervangen en plaatsen van dakgoten en afvoerpijpen;
2° buitenmuurrenovatie:
a) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°, van het Energiebesluit van 19 november 2010;
b) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010;
c) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010;
d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);
e) de verwijdering van asbesthoudende gevelbekleding;
f) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;
g) de afwerking van buitenmuren met gevelsteen, gevelbekleding of bepleistering in materialen die daar speciaal voor bestemd zijn, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b);
h) ...;
i) ...;
j) ...;
```

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (cited by lk-8ecab534-4488-4667-b826-282b7e617789)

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

### flemish-housing-code-government-decree-2021 p-1459c0367d2506cff31218ce (cited by lk-8ecab534-4488-4667-b826-282b7e617789)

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

### flemish-housing-code-government-decree-2021 p-cc1cce1d424e11d92169c700 (cited by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
In dit hoofdstuk wordt verstaan onder:
1° aanvraagdatum: de datum van het bewijs van afgifte van het aanvraagformulier op een dienst van het agentschap, de postdatum bij verzending van het aanvraagformulier met de post of de datum van de digitale indiening van het aanvraagformulier;
2° aanvrager:
a) de bewoner;
b) de verhuurder;
3° bewoner: de meerderjarige particulieren die de premiewoning op de aanvraagdatum als hoofdverblijfplaats bewonen op grond van een zakelijk recht of een huurovereenkomst waarvan de duur meer dan drie jaar bedraagt. Het gaat om een huurovereenkomst voor de hoofdverblijfplaats als vermeld in boek III, titel VIII, hoofdstuk II, afdeling II, van het Burgerlijk Wetboek of in titel II van het Vlaams Woninghuurdecreet van 9 november 2018, die niet onder de toepassing valt van boek 6 van de Vlaamse Codex Wonen van 2021;
4° inkomen: de som van de volgende inkomsten die ontvangen zijn in het jaar waarop het laatst beschikbare aanslagbiljet betrekking heeft:
a) het gezamenlijk belastbaar inkomen en de afzonderlijke belastbare inkomsten;
b) het leefloon;
c) de inkomensvervangende tegemoetkoming aan personen met een handicap;
d) de beroepsinkomsten uit het buitenland die van belasting vrijgesteld zijn, of de beroepsinkomsten die verworven zijn bij een Europese of internationale instelling en die van belasting vrijgesteld zijn;
5° persoon ten laste:
a) het kind dat bij de bewoner gedomicilieerd is en dat minderjarig is of dat recht geeft op gezinsbijslagen;
b) het kind van de bewoner dat niet gedomicilieerd is bij hem, maar op regelmatige basis bij hem verblijft en dat minderjarig is of dat recht geeft op gezinsbijslagen;
c) de persoon die beschouwd wordt als ernstig gehandicapt, of die op het ogenblik waarop hij met pensioen ging, beschouwd werd als ernstig gehandicapt;
6° verhuurder: de meerderjarige particulier die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan.
Het aanslagbiljet, vermeld in het eerste lid, 4°, moet betrekking hebben op de inkomsten van maximaal drie jaar vóór de aanvraagdatum.
Voor de bepaling van het gezamenlijk belastbaar inkomen, vermeld in het eerste lid, 4°, wordt rekening gehouden met de reële eigen beroepsinkomsten.
Om als persoon ten laste als vermeld in het eerste lid, 5°, c), te worden beschouwd, gelden dezelfde voorwaarden als de voorwaarden die bepaald zijn ter uitvoering van artikel 6.1, eerste lid, 4°, c).
Als een persoon ten laste, als vermeld in het eerste lid, 5°, a) of b), ook een persoon ten laste is, als vermeld in het eerste lid, 5°, c), telt die persoon voor twee personen ten laste.
```

### flemish-housing-code-government-decree-2021 p-56e2e0692a5638d4e13159b0 (cited by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
De aanvraag van de aanpassingspremie wordt ingediend na de uitvoering van de werkzaamheden, vermeld in artikel 5.200. De premie wordt aangevraagd met een modelformulier dat het agentschap op papier en via elektronische weg ter beschikking stelt. De minister bepaalt de vorm en de inhoud van het modelformulier.
De aanvrager kan maximaal twee aanvragen indienen in een periode van tien jaar vanaf de aanvraagdatum van de eerste aanvraag, op voorwaarde dat de aanvragen geen betrekking hebben op dezelfde categorie van werken, vermeld in artikel 5.200, eerste lid.
De verhuurder kan voor dezelfde premiewoning maximaal twee aanvragen indienen in een periode van tien jaar vanaf de eerste aanvraag, op voorwaarde dat de aanvragen geen betrekking hebben op dezelfde categorieën van werken, vermeld in artikel 5.200, eerste lid. De verhuurder kan de aanvraag niet indienen in de laatste drie jaar van zijn lopende huurovereenkomst met de woonmaatschappij.
De aanvraag wordt ingediend door afgifte bij het agentschap, door verzending per brief of via elektronische weg met digitale handtekening. Ze bevat:
1° het volledig ingevulde en ondertekende aanvraagformulier;
2° afschriften van de facturen voor de werkzaamheden die conform artikel 5.200 in aanmerking komen;
3° als de bewoner een huurder is, een kopie van de huurovereenkomst, vermeld in artikel 5.196, eerste lid, 3°;
4° de huurovereenkomst met de woonmaatschappij, als de verhuurder de aanvraag indient.
Door de aanvraag in te dienen geeft de aanvrager toestemming aan het agentschap om bij de bevoegde diensten van de Federale Overheidsdienst Financiën, het Rijksregister, de Kruispuntbank van de Sociale Zekerheid, de lokale besturen, het Vlaams Energie- en Klimaatagentschap en het Departement Omgeving digitaal de noodzakelijke gegevens te verkrijgen over het inkomen, de gezinssamenstelling, de eigendomsvoorwaarde en een conforme uitvoering van de werkzaamheden, vermeld in artikel 5.198, 5.199 en 5.200.
```

### flemish-housing-code-government-decree-2021 p-b9e47a22c4e22272e0110b1e (context by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
In dit deel wordt verstaan onder:
1° beveiligde zending: een van de volgende betekeningswijzen:
a) een aangetekende brief;
b) een afgifte tegen ontvangstbewijs;
c) elke andere betekeningswijze die door de minister is toegestaan, waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
2° inkomen: de som van de volgende inkomsten van de kandidaat-koper en alle personen die met hem dezelfde woning zullen betrekken, die ontvangen zijn in het jaar waarop het laatst beschikbare aanslagbiljet betrekking heeft:
a) het gezamenlijk belastbaar inkomen en de afzonderlijke belastbare inkomsten;
b) het leefloon;
c) de inkomensvervangende tegemoetkoming aan personen met een handicap;
d) de beroepsinkomsten uit het buitenland die van belasting vrijgesteld zijn, of de beroepsinkomsten die verworven zijn bij een Europese of internationale instelling en die van belasting vrijgesteld zijn;
3° persoon ten laste:
a) het kind dat op de referentiedatum bij de kandidaat-koper gedomicilieerd is en dat minderjarig is, of dat recht geeft op gezinsbijslagen;
b) het kind van de kandidaat-koper dat niet gedomicilieerd is bij hem, maar op regelmatige basis bij hem verblijft en dat minderjarig is, of dat recht geeft op gezinsbijslagen;
c) de persoon die beschouwd wordt als ernstig gehandicapt, of die op het ogenblik waarop hij met pensioen ging, beschouwd werd als ernstig gehandicapt;
4° referentiedatum: naargelang van het geval de datum van inschrijving of de eenzijdige belofte van aankoop.
In afwijking van het eerste lid, 2°, worden de inkomsten van ongehuwde en niet wettelijk samenwonende kinderen die vanaf hun meerderjarigheid zonder onderbreking deel uitmaken van het gezin en die minder dan 25 jaar oud zijn op de referentiedatum, en de inkomsten van de familieleden van de kandidaat-koper van de eerste en de tweede graad die als ernstig gehandicapt erkend zijn of die ten minste 65 jaar oud zijn, niet meegerekend. De inkomsten van de inwonende ascendenten van de kandidaat-koper worden maar voor de helft meegerekend.
Het aanslagbiljet, vermeld in het eerste lid, 2°, heeft betrekking op de inkomsten van maximaal drie jaar voorafgaand aan de toepassing.
Voor de bepaling van het gezamenlijk belastbaar inkomen, vermeld in het eerste lid, 2°, a), wordt alleen rekening gehouden met de reële eigen beroepsinkomsten.
Het inkomen, vermeld in het eerste lid, 2°, wordt geïndexeerd volgens de gezondheidsindex van de maand juni van het jaar dat aan de toepassing ervan voorafgaat, met als basis de maand juni van het jaar waarop het inkomen betrekking heeft.
Om als persoon ten laste als vermeld in het eerste lid, 3°, c, te worden beschouwd, gelden dezelfde voorwaarden als de voorwaarden die bepaald worden ter uitvoering van artikel 6.1, eerste lid, 4°, c).
```

### flemish-housing-code-government-decree-2021 p-21d00fb02717166c79faaa29 (cited by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
De aanpassingswerken hebben betrekking op een of meer van de volgende categorieën:
1° de aanpassing van de technische of sanitaire uitrusting aan de lichamelijke gesteldheid van de 65-plusser;
2° de aanpassing van de constructieonderdelen van de woning aan de lichamelijke gesteldheid van de 65-plusser.
De minister bepaalt welke werken in aanmerking komen voor de aanpassingspremie.
Het agentschap kan een onderzoek ter plaatse instellen om na te gaan of de werken voldoen aan de voorwaarden die de minister daarvoor heeft gesteld en of ze effectief zijn uitgevoerd. De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de aanpassingspremie ter beschikking van het agentschap en legt ze onmiddellijk voor op eenvoudig verzoek van het agentschap.
De werkzaamheden worden uitgevoerd conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en het Energiedecreet van 8 mei 2009.
```

### flemish-housing-code-government-decree-2021 p-5222f89cc173a4b940c73992 (cited by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
Het agentschap bezorgt de aanvrager binnen een maand nadat het de aanvraag heeft ontvangen, een ontvangstmelding per brief of via een elektronisch bericht, met vermelding van het verdere verloop van de procedure.
Binnen drie maanden nadat de aanvrager de documenten, vermeld in artikel 5.201, vierde lid, heeft voorgelegd, bezorgt het agentschap aan de aanvrager het overzicht van de facturen die in aanmerking worden genomen, en van de overige elementen die nuttig zijn voor de berekening van de aanpassingspremie of de beslissing tot weigering.
Als de aanvrager het niet eens is met het overzicht, vermeld in het tweede lid, kan hij binnen een maand nadat hij het overzicht heeft ontvangen, met een aangetekende brief beroep instellen bij de administrateur-generaal van het agentschap, die een beslissing neemt over de berekeningselementen binnen een termijn van drie maanden. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming betwisten door binnen een maand na de ontvangst ervan met een aangetekende brief beroep in te stellen bij de administrateur-generaal van het agentschap, die binnen een termijn van drie maanden de weigering bevestigt of de berekeningselementen voor de tegemoetkoming aan de aanvrager bezorgt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen drie maanden nadat hij de documenten, vermeld in artikel 5.201, vierde lid, heeft voorgelegd, noch een beslissing tot weigering, noch het overzicht heeft ontvangen, vermeld in het tweede lid, kan de aanvrager binnen een maand met een aangetekende brief beroep aantekenen bij de administrateur-generaal tegen het stilzitten van de administratie die binnen een termijn van drie maanden de aanvraag weigert of de berekeningselementen voor de tegemoetkoming aan de aanvrager bezorgt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Met behoud van de toepassing van artikel 5.200, eerste lid, en na de vastlegging van het benodigde krediet, bezorgt het agentschap de definitieve beslissing tot het verlenen van de aanpassingspremie. Het betaalt de aanpassingspremie uit binnen zes maanden nadat de documenten, vermeld in artikel 5.201, vierde lid, voorgelegd zijn.
```

### flemish-housing-code-government-decree-2021 p-5bcf9fe1b16efe9d9485009b (context by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
De aanpassingspremie wordt vastgesteld op 50% van de kostprijs, inclusief btw, van de werkzaamheden die in aanmerking worden genomen conform artikel 5.200. De premie wordt afgerond naar het hogere tiental en bedraagt maximaal 1250 euro per categorie van aanpassingswerken, vermeld in artikel 5.200, eerste lid. Het in aanmerking te nemen investeringsbedrag bedraagt minstens 1.200 euro, inclusief btw, per categorie van aanpassingswerken, vermeld in artikel 5.200, eerste lid.
De premie wordt berekend op basis van de facturen die daarvoor voorgelegd zijn, en die:
1° betrekking hebben op werkzaamheden die uitgevoerd zijn door een aannemer, die daarvoor facturen op naam van de aanvrager aflevert conform het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde of op werkzaamheden uitgevoerd door een dienst die erkend is voor de lokale diensteneconomie conform artikel 4 van het decreet van 22 december 2006 houdende de lokale diensteneconomie;
2° betrekking hebben op de aankoop van materialen of uitrustingsgoederen die de aanvrager zelf heeft verwerkt of geplaatst en die passen binnen de werkzaamheden die in aanmerking worden genomen;
3° dateren van voor de aanvraagdatum, en op de aanvraagdatum maximaal twee jaar oud zijn.
```

### flemish-housing-code-government-decree-2021 p-e7a21a54fcd654e04658921a (context by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
Als de bewoner al een aanpassingspremie heeft gekregen voor de aanpassing van de technische of sanitaire uitrusting, vermeld in artikel 8, eerste lid, van het besluit van de Vlaamse regering van 18 december 1992 houdende instelling van een aanpassingspremie en een verbeteringspremie voor woningen, kan hij gedurende tien jaar vanaf de aanvraagdatum geen aanpassingspremie aanvragen voor de categorie, vermeld in artikel 5.200, eerste lid, 1°, van dit besluit.
Als de bewoner al een aanpassingspremie heeft gekregen voor de aanpassing van de constructieonderdelen, vermeld in artikel 8, eerste lid, van het voormelde besluit van 18 december 1992, kan hij gedurende tien jaar vanaf de aanvraagdatum geen aanpassingspremie aanvragen voor de categorie, vermeld in artikel 5.200, eerste lid, 2°, van dit besluit.
Als de verhuurder voor een premiewoning al een aanpassingspremie heeft gekregen voor de aanpassing van de technische of sanitaire uitrusting, vermeld in artikel 8, eerste lid, van het voormelde besluit van 18 december 1992, kan hij voor dezelfde premiewoning gedurende tien jaar vanaf de aanvraagdatum geen aanpassingspremie aanvragen voor de categorie, vermeld in artikel 5.200, eerste lid, 1°, van dit besluit.
Als de verhuurder voor een premiewoning al een aanpassingspremie heeft gekregen voor de aanpassing van de constructieonderdelen, vermeld in artikel 8, eerste lid, van het voormelde besluit van 18 december 1992, kan hij voor dezelfde premiewoning gedurende tien jaar vanaf de aanvraagdatum geen aanpassingspremie aanvragen voor de categorie, vermeld in artikel 5.200, eerste lid, 2°, van dit besluit.
```

### flemish-housing-code-government-decree-2021 p-29c985816bdef491cdbf1827 (cited by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
Het agentschap kan de aanvrager aanvullende bewijsstukken vragen om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan.
```

### flemish-housing-code-government-decree-2021 p-b4b6db1a697e4a6e468260d2 (context by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
De toezichthouder geeft kennis van de schorsing met een beveiligde zending. Als de toezichthouder een beslissing schorst of vernietigt op de vergadering zelf van het beheersorgaan, wordt de beslissing tot schorsing of vernietiging, binnen twee werkdagen na de mondelinge beslissing tot schorsing of vernietiging, met een beveiligde zending overgemaakt aan het beheersorgaan. Als daaraan niet voldaan is, is de beslissing tot schorsing of vernietiging niet geldig.
Voor de berekening van de termijn, vermeld in dit artikel, is de vervaldag in de termijn begrepen. Als de vervaldag een zaterdag, een zondag of een wettelijke of decretale feestdag is, wordt die verplaatst naar de eerstvolgende werkdag.
Elke beslissing tot schorsing of vernietiging van de toezichthouder vermeldt de geschonden regels, een toelichting over de schending van de regels, of, in voorkomend geval, een motivering over de wijze waarop het algemeen belang is geschonden. Als die vermeldingen ontbreken, is de beslissing niet geldig.
```

### flemish-housing-code-government-decree-2021 p-be05a0ba324973c518970bd0 (context by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
De 65-plusser heeft op de aanvraagdatum naast de premiewoning geen andere woning volledig in volle eigendom, tenzij het een ongeschikte woning betreft die hij heeft bewoond.
Als de 65-plusser bij de bewoner inwoont, is de 65-plusser een bloed- of aanverwant tot de tweede graad van de bewoner.
```

### flemish-housing-code-government-decree-2021 p-857cc5a32cdaa20de305cd0b (context by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
In deze titel wordt verstaan onder:
1° aanvrager: een of meer natuurlijke personen die het aanvraagformulier voor een huurwaarborglening ondertekenen en die ook de huurovereenkomst hebben ondertekend of zullen ondertekenen. Elke natuurlijke persoon die de huurovereenkomst heeft ondertekend of zal ondertekenen, wordt van rechtswege als aanvrager beschouwd;
2° inkomen: de som van de volgende inkomsten die ontvangen zijn in het jaar waarop het laatst beschikbare aanslagbiljet betrekking heeft:
a) het gezamenlijk belastbaar inkomen en de afzonderlijke belastbare inkomsten;
b) het leefloon;
c) de inkomensvervangende tegemoetkoming aan personen met een handicap;
d) de beroepsinkomsten uit het buitenland die van belasting vrijgesteld zijn, of de beroepsinkomsten die verworven zijn bij een Europese of internationale instelling en die van belasting vrijgesteld zijn;
3° kredietgever: het VWF;
4° ontlener: een of meer natuurlijke personen aan wie een huurwaarborglening is toegestaan, die zich ertoe verbinden de huurwaarborglening terug te betalen en de andere leningsvoorwaarden na te leven;
5° persoon ten laste:
a) het kind dat bij de aanvrager gedomicilieerd is en dat minderjarig is of dat recht geeft op gezinsbijslagen;
b) het kind van de aanvrager dat niet gedomicilieerd is bij hem, maar op regelmatige basis bij hem verblijft en dat minderjarig is of dat recht geeft op gezinsbijslagen;
c) de persoon die beschouwd wordt als ernstig gehandicapt, of die op het ogenblik waarop hij met pensioen ging, beschouwd werd als ernstig gehandicapt;
6° sanctierentevoet: de rentevoet die maandelijks wordt vastgesteld op basis van de evolutie van de OLO20, de lineaire obligatie met een resterende looptijd van twintig jaar, die berekend wordt volgens de modaliteiten, bepaald in artikel 5.126, §1;
Het aanslagbiljet, vermeld in het eerste lid, 2°, heeft betrekking op de inkomsten van maximaal drie jaar voorafgaand aan de toepassing.
Voor de bepaling van het gezamenlijk belastbaar inkomen, vermeld in het eerste lid, 2°, wordt alleen rekening gehouden met de reële eigen beroepsinkomsten.
Het inkomen, vermeld in het eerste lid, 2°, wordt geïndexeerd volgens de gezondheidsindex van de maand juni van het jaar dat aan de toepassing ervan voorafgaat, met als basis de maand juni van het jaar waarop het inkomen betrekking heeft.
Om als persoon ten laste als vermeld in het eerste lid, 5°, c), te worden beschouwd, gelden dezelfde voorwaarden als die bepaald zijn ter uitvoering van artikel 6.1, eerste lid, 4°, c).
Als een persoon ten laste als vermeld in het eerste lid, 5°, a) of b), ook een persoon ten laste is als vermeld in het eerste lid, 5°, c), telt die persoon voor twee personen ten laste.
De sanctierentevoet, vermeld in het eerste lid, 6°, wordt voor elke huurwaarborglening vastgesteld op de datum van de toekenning van de huurwaarborglening en wordt vermeld in de beslissing tot toekenning van de huurwaarborglening. In afwijking van het eerste lid, 6°, stemt de eerste sanctierentevoet die op 1 januari 2019 door de kredietgever wordt toegepast, overeen met de referentierentevoet die wordt gebruikt bij de toekenning van bijzondere sociale leningen, met toepassing van de bepaling, vermeld in het eerste lid, 6°.
```

### flemish-housing-code-government-decree-2021 p-1c8d2cb15caeacab7a30df5c (context by lk-9eb6bc73-e24c-4948-9d94-9935a9c51d33)

```text
§4. De woonmaatschappij kan de premie, vermeld in artikel 5.51, §1, per woning of kamer- of basiskotenwoning maar één keer aanvragen. Nadat ze de premie heeft verkregen, kan ze geen andere premies als vermeld in artikel 5.51, §2, aanvragen.
Als de VMSW een premie als vermeld in artikel 5.51, §2, eerste lid, 1° tot en met 8°, verstrekt, kan de VMSW gedurende vijf jaar vanaf de aanvraagdatum van de verstrekte premie, geen nieuwe premie voor dezelfde woning of kamer- of basiskotenwoning verstrekken.
Als de VMSW een premie als vermeld in artikel 5.51, §2, eerste lid, 9° tot en met 27° verstrekt, kan ze gedurende tien jaar vanaf de aanvraagdatum van de verstrekte premie, geen nieuwe premie verstrekken voor dezelfde woning of kamer- of basiskotenwoning.
```

### flemish-housing-code-government-decree-2021 p-9d2ae7fe732847dfac63479e (cited by lk-9eb6bc73-e24c-4948-9d94-9935a9c51d33)

```text
De woonmaatschappij voegt de volgende documenten bij de premieaanvraag:
1° het digitaal ondertekende en volledig ingevulde typeformulier dat de VMSW ter beschikking stelt;
2° het gunningsdossier;
3° in voorkomend geval een kopie van de goedgekeurde plannen en de omgevingsvergunning;
4° in voorkomend geval het EPC van de toestand vóór de aanvang van de werkzaamheden;
5° in voorkomend geval, de verklaring van de woonmaatschappij dat een sloopopvolgingsplan als vermeld in artikel 5.49, vierde lid, 1°, is opgemaakt;
6° in voorkomend geval, de verklaring van de woonmaatschappij dat het project buiten overstromingsgevoelig gebied ligt, of dat voldoende maatregelen zijn genomen om overstromingsveilig te bouwen;
7° in voorkomend geval, de verklaring van de woonmaatschappij dat de oververhittingsindicator, vermeld in artikel 9.1.12 van het Energiebesluit van 19 november 2010, de grens, vermeld in datzelfde artikel, niet wordt overschreden als de uitgevoerde werken betrekking hebben op herbouw, ontmanteling of ingrijpende energetische renovaties;
8° in voorkomend geval, de verklaring van de woonmaatschappij, volgens het sjabloon dat de VMSW ter beschikking stelt, dat er maatregelen zijn genomen zodat de oververhittingsindicator, vermeld in punt 7°, de grens, vermeld in punt 7°, niet overschrijdt, als de uitgevoerde werken betrekking hebben op renovaties en niet-vergunningsplichtige werken, andere dan de werken, vermeld in punt 7°.
Op het moment dat de woonmaatschappij de eerste vorderingsstaat ontvangt, bezorgt ze de volgende documenten aan de VMSW:
1° de bestelbrief;
2° de vorderingsstaat in kwestie;
3° een foto van het werfbord dat beantwoordt aan de communicatierichtlijnen voor steun vanuit Europese middelen.
Na de voltooiing van de werkzaamheden bezorgt de woonmaatschappij de volgende documenten aan de VMSW:
1° een kopie van de vorderingsstaten over de investeringskosten die in aanmerking worden genomen;
2° het EPC of EPC bouw na de uitvoering van de werkzaamheden;
3° de EPB-aangifte met ventilatieprestatieverslag in geval van vergunningsplichtige werkzaamheden;
4° het merk, het type en de nodige technische specificaties van de systemen die toegepast worden in geval van niet-vergunningsplichtige werkzaamheden;
5° de verklaring van de woonmaatschappij dat ze voor de subsidiabele werkzaamheden al dan niet een subsidie van een andere overheid of instantie heeft aangevraagd, heeft ontvangen of zal aanvragen met, in voorkomend geval, de vermelding van het bedrag;
6° het ingevulde sjabloon van een dimensioneringsnota, dat door de VMSW ter beschikking stelt, als de premie, vermeld in artikel 5.52, tweede lid, 9°, wordt aangevraagd.
```

### flemish-housing-code-government-decree-2021 p-ed7347ae72dc041804c1e6bd (context by lk-9eb6bc73-e24c-4948-9d94-9935a9c51d33)

```text
Een subsidie kan worden toegekend aan de initiatiefnemers voor de aanleg of aanpassing van wooninfrastructuur, in het bijzonder:
1° bouwrijp maken van gronden en, alleen voor verrichtingen voor de realisatie en de instandhouding van sociale koopwoningen in een gemengd sociaal woonproject als vermeld in artikel 5.60, sloop van de aanwezige constructies;
2° uitvoering van infrastructuurwerken;
3° oprichting van gemeenschapsvoorzieningen;
4° ...
De subsidie voor de verrichtingen, vermeld in het eerste lid, wordt verstrekt aan de volgende initiatiefnemers:
1° de woonmaatschappijen;
2° ...
3° ...
4° ...
5° ...
De VMSW kan de financiering, vermeld in het eerste lid, ook zelf aanwenden volgens dezelfde voorwaarden.
In afwijking van het tweede lid kan de subsidie voor de verrichtingen, vermeld in het eerste lid, worden verstrekt aan gemeenten en intergemeentelijke samenwerkingsverbanden als vermeld in deel 3, titel 3, van het decreet van 22 december 2017, als ze ter uitvoering van artikel 5.58 van dit besluit optreden als aanbestedende overheid bij een project van een woonmaatschappij.
Een project dat alleen de realisatie van nieuwbouwwoningen omvat, komt in aanmerking voor een subsidie voor de aanpassing van wooninfrastructuur als vermeld in het eerste lid, 2° .
Andere projecten dan de projecten, vermeld in het vijfde lid, komen alleen in aanmerking voor een subsidie voor de aanpassing van wooninfrastructuur als vermeld in het eerste lid, 2°, als al de volgende voorwaarden vervuld zijn:
1° de infrastructuurwerken zijn technisch noodzakelijk om de beoogde renovatiewerken en eventuele andere verrichtingen aan de sociale huurwoningen en basiskoten te volbrengen. De minister kan het begrip technische noodzakelijkheid nader omschrijven;
2° de woningen op de projectfiche die worden gerenoveerd, ondergaan een renovatie van de buitenschil waarbij minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omsluiten en aan de buitenomgeving grenzen, wordt geïsoleerd;
3° de infrastructuur wordt heraangelegd om het openbaar domein opnieuw in te richten, waarbij aan de volgende voorwaarden wordt voldaan:
a) het betreft een integrale aanpak van het volledige, grotere samenhangende geheel;
b) de aanpassingen aan het gabarit en de aanleg van rijwegen, voetpaden, pleinen en groene ruimtes worden doorgevoerd om de leefbaarheid, veiligheid, verkeersveiligheid, toegankelijkheid, sociale controle en de eisen op het gebied van parkeren te verbeteren;
```

### flemish-housing-code-government-decree-2021 p-3010681a894f7d09f07470be (context by lk-a839a181-b903-4834-a14b-8794642fd9a7)

```text
Bouwtechnische en conceptuele richtlijnen voor de realisatie en instandhouding van sociale woningen en voor de infrastructuuraanleg voor sociale woonprojecten als vermeld in artikel 4.3
```

### flemish-housing-code-government-decree-2021 p-0022a405b68319ea46e11655 (cited by lk-a839a181-b903-4834-a14b-8794642fd9a7)

```text
In dit hoofdstuk wordt verstaan onder:
1° aanvraagdatum: de datum van de digitale indiening van het aanvraagformulier bij het unieke loket;
2° aanvrager:
a) de particulier, houder van het zakelijk recht van de premiewoning, die de aanvraag indient in naam van de bewoner;
b) de verhuurder, vermeld in punt 8° ;
3° bewoner: de particulier, houder van het zakelijk recht over de premiewoning, die de premiewoning op de aanvraagdatum volgens het bevolkingsregister als hoofdverblijfplaats bewoont;
4° gemeenschappelijke delen: de delen van een appartementsgebouw die niet tot het privatieve gedeelte van de premiewoning behoren;
5° het unieke loket: het unieke loket dat is opgericht bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
6° inkomen: de som van de volgende inkomsten die ontvangen zijn in het jaar waarop het laatst beschikbare aanslagbiljet betrekking heeft:
a) het gezamenlijk belastbaar inkomen en de afzonderlijke belastbare inkomsten;
b) het leefloon;
c) de inkomensvervangende tegemoetkoming aan personen met een handicap;
d) de beroepsinkomsten uit het buitenland die van belasting vrijgesteld zijn, of de beroepsinkomsten die verworven zijn bij een Europese of internationale instelling en die van belasting vrijgesteld zijn;
7° persoon ten laste:
a) het kind dat bij de bewoner gedomicilieerd is en dat minderjarig is of dat recht geeft op gezinsbijslagen;
b) het kind van de bewoner dat niet gedomicilieerd is bij de bewoner, maar op regelmatige basis bij de bewoner verblijft en dat minderjarig is of dat recht geeft op gezinsbijslagen;
c) de persoon die beschouwd wordt als ernstig gehandicapt, of die beschouwd werd als ernstig gehandicapt op het ogenblik van oppensioenstelling;
8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan.
Voor de bepaling van het gezamenlijk belastbaar inkomen, vermeld in het eerste lid, 6°, wordt rekening gehouden met de reële eigen beroepsinkomsten.
Om als persoon ten laste als vermeld in het eerste lid, 7°, c), te worden beschouwd, gelden dezelfde voorwaarden als de voorwaarden die bepaald zijn ter uitvoering van artikel 6.1, eerste lid, 4°, c).
```

### flemish-housing-code-government-decree-2021 p-6adef4ee871791f69adbffe5 (context by lk-a839a181-b903-4834-a14b-8794642fd9a7)

```text
Als een persoon ten laste als vermeld in het eerste lid, 7°, a) of b), ook een persoon ten laste is als vermeld in het eerste lid, 7°, c), telt die persoon voor twee personen ten laste.
```

### flemish-housing-code-government-decree-2021 p-73cea6099c65273d8e6d19a3 (cited by lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706)

```text
§5. Als de tegemoetkoming die overeenkomstig dit hoofdstuk wordt verleend betrekking heeft op werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, die worden uitgevoerd aan de gemeenschappelijke delen in een appartementsgebouw, dient eerst de vereniging van mede-eigenaars de aanvraag in bij het unieke loket. De vereniging van mede-eigenaars voegt alle facturen bij de aanvraag die betrekking hebben op de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, die worden uitgevoerd aan de gemeenschappelijke delen en die niet dateren van meer dan twee jaar voor de aanvraagdatum, noch van na de aanvraagdatum van de aanvraag van de vereniging van mede-eigenaars.
Als er voor het appartementsgebouw geen vereniging van mede-eigenaars werd opgericht, wordt de aanvraag, vermeld in het eerste lid, ingediend door één individuele investeerder, vermeld in artikel 1.1.1, §2, 55/1° van het Energiebesluit van 19 november 2010, samen met het schriftelijk akkoord van alle eigenaars van het appartementsgebouw.
Na ontvangst van de aanvraag, vermeld in het eerste lid, meldt het unieke loket aan de vereniging van mede-eigenaars of aan de investeerder, vermeld in het tweede lid, dat de aanvrager voor de werkzaamheden, vermeld in het eerste lid, een aanvraag kan indienen volgens dit hoofdstuk. De aanvrager kan uiterlijk twee jaar na de datum van deze melding een aanvraag indienen bij het unieke loket voor de werkzaamheden aan de gemeenschappelijke delen in een appartementsgebouw waar de premiewoning deel van uitmaakt. Deze aanvraag zal gekoppeld worden aan de aanvraag, vermeld in het eerste lid. In afwijking van paragraaf 1, zal de tegemoetkoming die wordt toegekend aan de aanvrager, voor de werkzaamheden, vermeld in het eerste lid, die worden uitgevoerd aan de gemeenschappelijke delen, berekend worden op basis van de in aanmerking genomen facturen, gevoegd bij de aanvraag, vermeld in het eerste lid. De tegemoetkoming die wordt toegekend aan de aanvrager, wordt beperkt overeenkomstig het proportionele aandeel dat de premiewoning heeft in de gemeenschappelijke delen van het appartementsgebouw. Artikel 5.189, §6, tweede lid is van overeenkomstige toepassing op het proportioneel in aanmerking genomen investeringsbedrag. De tegemoetkoming wordt vervolgens verminderd met het proportionele aandeel voor die premiewoning in de gemeenschappelijke delen van het appartementsgebouw, in de premies, vermeld in artikel 6.4.1/1 van het Energiebesluit van 19 november 2010, voor die betreffende werkzaamheden aan de gemeenschappelijke delen, die overeenkomstig artikel 6.4.1/2, 1°, van het Energiebesluit van 19 november 2010, werden toegekend aan de vereniging van mede-eigenaars of de investeerder, vermeld in het tweede lid. De minister bepaalt welk bewijsstuk de aanvrager moet voorleggen om het aandeel van de premiewoning in de gemeenschappelijke delen van het appartementsgebouw te kunnen bepalen.
```

### flemish-housing-code-government-decree-2021 p-8388591caba5324b18fcc817 (context by lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706)

```text
§6. ...
```

### flemish-housing-code-government-decree-2021 p-ad238a1cd29ebcc025fddaa3 (context by lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706)

```text
De simulatietabel om het maximale subsidiabele bedrag voor een bouw- of investeringsverrichting, vermeld in artikel 4.2, tweede lid, 2° en 3°, te bepalen
```

### flemish-housing-code-government-decree-2021 p-e39156c5bd160310b87cdaa9 (cited by lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706)

```text
In dit besluit wordt verstaan onder:
1° 65-plusser: de persoon die minstens 65 jaar oud is op de aanvraagdatum en de premiewoning op de aanvraagdatum als hoofdverblijfplaats bewoont;
2° aangroei van de waarde: het verschil tussen de verkoopwaarde van de woning na en voor de uitvoering van de werkzaamheden;
3° ...;
4° ...;
5° ADL-centrum: het centrale dienstlokaal waar de hulpaanvraag aankomt en vanwaaruit een vergunde zorgaanbieder assistentie bij de activiteiten van het dagelijkse leven verstrekt en coördineert;
6° ADL-cluster: een geheel van twaalf tot vijftien ADL-woningen dat geïntegreerd is in een sociale woonwijk en dat verbonden is met een ADL-centrum via een communicatie- en oproepsysteem;
7° ADL-woning: een woongelegenheid die aangepast en uitgerust is om de activiteiten van het dagelijkse leven en het zelfstandig wonen van personen met een handicap te ondersteunen, die gesubsidieerd is op basis van artikel 5.40 van de Vlaamse Codex Wonen van 2021 en die zich bevindt in een ADL-cluster;
8° ...;
9° agentschap: het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen dat is opgericht bij het besluit van de Vlaamse regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen;
10° ...;
11° ...;
11° /1. appartementsgebouw: elk bebouwd onroerend goed bestaande uit meerdere premiewoningen of bestaande uit een premiewoning en een of meerdere eenheden zonder woonfunctie
12° arbeidsongeschiktheid: elke toestand die aanleiding geeft tot het verkrijgen van een arbeidsongeschiktheidsuitkering, en waarbij de persoon in kwestie geen andere belastbare beroepsinkomsten heeft, noch als werknemer, noch als zelfstandige;
13° archeologische opgraving: het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust de ondergrondse, aan de oppervlakte of onder water aanwezige archeologische artefacten en archeologische sites worden opgespoord, vrijgelegd en door opgraving worden onderzocht, waarbij de archeologische artefacten en onderzoeksdocumenten archeologische ensembles vormen;
14° archeologisch vooronderzoek: het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust archeologische artefacten en archeologische sites worden opgespoord en gewaardeerd zonder de erfgoedwaarden in situ wezenlijk aan te tasten. Er zijn twee soorten archeologisch vooronderzoek, namelijk archeologisch vooronderzoek met ingreep in de bodem dat mogelijk effect heeft op de erfgoedwaarden in situ zoals de aanleg van proefsleuven, proefputten, vlakken of andere intrusieve methoden met grondverzet en archeologisch vooronderzoek zonder ingreep in de bodem, waarbij geen grondwerkzaamheden of activiteiten worden verricht die effect hebben op de erfgoedwaarden in situ. Voorbeelden van archeologisch vooronderzoek zonder ingreep in de bodem zijn veldprospectie, luchtfotografische prospectie, geofysische prospectie en archivalisch onderzoek;
15° bad: een lig- of zitbad dat voorzien is van koud- en warmwatertoevoer en dat aangesloten is op het rioleringsnet;
15°/1 basiskot: een woning voor een student zonder toilet, bad, douche en kookgelegenheid. De bewoners zijn voor die voorzieningen aangewezen op de gemeenschappelijke ruimten in of aansluitend bij het gebouw waarvan de woning deel uitmaakt;
15°/2 basiskotenwoning: elk gebouw of deel ervan dat bestaat uit een of meer basiskoten en gemeenschappelijke ruimten;
16° basistaalvaardigheid Nederlands: het niveau van het Nederlands dat overeenstemt met niveau A2 van het Europees Referentiekader voor Moderne Vreemde Talen;
```

### flemish-housing-code-government-decree-2021 p-f1ede54ecc6e6599f4c2fe5e (context by lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706)

```text
17° beheersorgaan: een van de twee volgende soorten organen:
a) elk van de volgende organen van een woonmaatschappij die bindende beheerbeslissingen kunnen nemen:
1) de algemene vergadering;
2) het bestuursorgaan;
3) het orgaan van dagelijks bestuur;
b) elk orgaan dat conform het intern reglement uitdrukkelijk aangewezen is om specifieke beslissingen te nemen of te bekrachtigen;
18° beheersvergoeding: de bijdrage die een sociale woonactor betaalt om de werking van de VMSW te financieren;
19° behoeftebepaling: de vaststelling van de behoefte aan de inhuurneming van bijkomende woningen in het werkingsgebied van een woonmaatschappij;
20° beoordelingscommissie: de commissie, vermeld in artikel 2.33/20;
21° beraadslagende vergadering: elke samenkomst van een orgaan waarbij beslissingen genomen worden die al dan niet achteraf conform het intern reglement worden bekrachtigd door het orgaan van dagelijks bestuur of het directiecomité of het bestuursorgaan en waarvan een verslag wordt opgesteld, waaronder het toewijzingscomité en het aanbestedingscomité;
21° /1 beroepskwalificatie woningcontroleur: de beroepskwalificatie, vermeld in het besluit van de Vlaamse Regering van 30 april 2021 tot erkenning van de beroepskwalificatie woningcontroleur;
22° bindend sociaal objectief: het gemeentelijk objectief, vermeld in artikel 2.27 van de Vlaamse Codex Wonen van 2021;
23° bouwrijp maken: het voor bebouwing geschikt maken van bouwpercelen bestemd voor het woonproject, inbegrepen de opmaak van een stedenbouwkundige studie, met uitzondering van de sloop en de infrastructuurwerken;
24° bouwtechnische en conceptuele richtlijnen: de richtlijnen, vermeld in artikel 4.3, eerste lid;
25° CBO-oproep: een periodieke oproep die het agentschap lanceert bij private actoren om voorstellen in te dienen voor de gunning van een of meer aannemingsovereenkomsten, in de vorm van een mededingingsprocedure met onderhandeling, met private inbreng van onbebouwde grond, voor het ontwerp en de bouw van sociale huur- of koopwoningen, of met private inbreng van bebouwde grond, voor het ontwerp en de vervangingsbouw, renovatie, verbetering of aanpassing van het onroerend goed tot sociale huur- of koopwoningen;
25° /1 centraal inschrijvingsregister: het centraal inschrijvingsregister, vermeld in artikel 6.5 van de Vlaamse Codex Wonen van 2021;
26° Centrale voor kredieten aan particulieren: de centrale, vermeld in artikel I.9, 69°, van het Wetboek van Economisch Recht;
27° collectief dienstgebouw: een of meer als een geheel te beschouwen gebouwvolumes met voorzieningen voor het gemeenschappelijke gebruik door woonwagenbewoners;
28° collectieve verwarmingsinstallatie: de gemeenschappelijke voorziening om verschillende wooneenheden te voorzien van verwarming, al dan niet in combinatie met sanitair warm water;
29° conformiteitsattest: het attest, vermeld in artikel 3.6 van de Vlaamse Codex Wonen van 2021;
```

### flemish-housing-code-government-decree-2021 p-36a969a9d0d51b1050f922bf (context by lk-b901365a-3103-4107-96ce-9992eaeef073)

```text
§1. De VMSW verstrekt voor een ontmanteling of een ingrijpende energetische renovatie een premie van 15.000 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning van het type gesloten bebouwing, 20.000 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning van het type halfopen of open bebouwing en 10.000 euro per appartement of gestapelde kamer- of basiskotenwoning. Voor een herbouw verstrekt de VMSW 75% van de vermelde bedragen per wooneenheid.
Voor een ingrijpende energetische renovatie wordt de premie, vermeld in het eerste lid, verhoogd met:
1° 200 euro per woning of kamer- of basiskotenwoning als een luchtdichtheidstest voorgelegd kan worden waarmee een v50 van maximaal 3 m³/hm² voor de woning of kamer- of basiskotenwoning in kwestie kan worden aangetoond. De luchtdichtheid wordt gemeten volgens het kwaliteitskader luchtdichtheidsmetingen, in overeenstemming met bijlage 6 van het ministerieel besluit van 28 december 2018;
2° 4000 euro per woning of kamer- of basiskotenwoning voor een collectieve geothermische warmtepomp die door een aannemer nieuw geplaatst is;
3° 6400 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is;
4° 3000 euro per woning of kamer- of basiskotenwoning voor een collectieve lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
5° 4800 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
6° ...;
7° ...;
8° 900 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een premieaanvraag waarbij minstens 20 en maximaal 29 woningen binnen hetzelfde project vervangen of gerenoveerd worden;
9° 1200 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een premieaanvraag waarbij minstens 30 en maximaal 44 woningen binnen hetzelfde project vervangen of gerenoveerd worden;
10° 1500 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een project waarbij minstens 45 woningen binnen hetzelfde project vervangen of gerenoveerd worden.
11° 6000 euro voor een eengezinswoning of niet-gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald;
12° 4500 euro voor een appartement of gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald.
Om in aanmerking te komen voor de verhoging van de premie, vermeld in het tweede lid, 11° en 12°, legt de woonmaatschappij bij de aanvraag een geldig EPC voor dat is uitgereikt vanaf 1 januari 2019, waaruit blijkt dat de eengezinswoning of de niet-gestapelde kamer- of basiskotenwoning een energielabel E of F had, of dat het appartement of de gestapelde kamer- of basiskotenwoning een energielabel D, E of F had. Binnen een jaar na het beëindigen van de werkzaamheden beschikt de woonmaatschappij over een nieuw geldig EPC of EPC-bouw.
De kosten van de werkzaamheden voor gemeenschappelijke beheerde delen van een appartementsgebouw en waarvoor geen premie als vermeld in het eerste lid, is ontvangen, komen in aanmerking voor de premie, vermeld in paragraaf 2.
```

### flemish-housing-code-government-decree-2021 p-9d637a185824b0143cf0c75f (cited by lk-b901365a-3103-4107-96ce-9992eaeef073)

```text
§2. Voor alle renovaties en niet-vergunningsplichtige werkzaamheden verstrekt de VMSW de volgende premies aan de woonmaatschappij:
1° een premie van 21 euro per m² voor dak- of zoldervloerisolatie die door een aannemer nieuw geplaatst is, als het geen plat dak is;
2° een premie van 51 euro per m² voor dakisolatie die door een aannemer nieuw geplaatst is, als het een plat dak is;
3° een premie van 16 euro per m² om een bestaande spouwmuur te laten navullen door een aannemer;
4° een premie van 60 euro per m² voor isolatie aan de buitenkant van een buitenmuur bij pleistersystemen, die door een aannemer nieuw geplaatst is;
5° een premie van 115 euro per m² bij andere systemen van isolatie aan de buitenkant van een buitenmuur, dan de systemen vermeld in punt 4°;
6° een premie van 15 euro per m² voor isolatie aan de binnenkant van een buitenmuur, die door een aannemer nieuw geplaatst is;
7° een premie van 20 euro per m² voor vloerisolatie op volle grond die door een aannemer nieuw geplaatst is, of voor isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, die door een aannemer nieuw geplaatst is;
8° een premie van 200 euro per m² voor een raamsysteem dat door een aannemer nieuw geplaatst is. Het raamsysteem wordt gemeten volgens de dagmaat;
9° een premie van 650 euro per wooneenheid die aangesloten is op de geoptimaliseerde collectieve verwarmingsinstallatie;
10° een premie van 4000 euro per woning of kamer- of basiskotenwoning voor een gemeenschappelijke geothermische warmtepomp die door een aannemer nieuw geplaatst is;
11° een premie van 6400 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is;
12° een premie van 8000 euro per woning of kamer- of basiskotenwoning voor een gemeenschappelijke geothermische warmtepomp die door een aannemer nieuw geplaatst is in een gebouw waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt of dat in een gebied zonder aardgasnet ligt;
13° een premie van 9600 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is in een woning waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt, of die in een gebied zonder aardgasnet ligt;
14° een premie van 3000 euro per woning of kamer- of basiskotenwoning voor een gemeenschappelijke lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
15° een premie van 4800 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
16° een premie van 6000 euro per appartement voor een gemeenschappelijke lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is in een gebouw waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt, of dat in een gebied zonder aardgasnet ligt;
17° een premie van 7200 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is in een woning waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt, of die in een gebied zonder aardgasnet ligt;
18° ...;
19° ...;
```

### flemish-housing-code-government-decree-2021 p-6633d980500b69e86fff6b70 (cited by lk-b901365a-3103-4107-96ce-9992eaeef073)

```text
20° ...;
21° een premie voor de aansluiting van een bestaande gebouw op een warmtenet volgens de volgende regels:
a) per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning, een premie van 3000 euro per wooneenheid;
b) per appartement of gestapelde kamer- of basiskotenwoning met individuele stookketels per wooneenheid een premie van 3000 euro per wooneenheid;
c) per appartement of gestapelde kamer- of basiskotenwoning met een collectieve stookplaats en twee tot en met tien wooneenheden, een premie van 3000 euro + (1500 euro * (aantal wooneenheden - 1));
d) per appartement of gestapelde kamer- of basiskotenwoning met een collectieve stookplaats en elf tot en met dertig wooneenheden, een premie van 16.500 euro + (900 euro * (aantal wooneenheden - 10));
e) per appartement of gestapelde kamer- of basiskotenwoning met een collectieve stookplaats met meer dan dertig wooneenheden, een premie van 34.500 euro + (400 euro * (aantal gebouweenheden - 30)) met een maximum van 47.000 euro;
22° een premie van 150 euro per lage-temperatuursradiator voor de installatie of vervanging van nieuwe warmwaterradiatoren met lage temperatuur door een aannemer als de bestaande verwarmingsinstallatie geschikt is voor een lage temperatuursafgifte, namelijk een gascondensatieketel of warmtepomp of een premie van 20 euro per m² vloerverwarming op lage temperatuur die geïnstalleerd wordt door een aannemer als de bestaande verwarmingsinstallatie geschikt is voor een lage temperatuursafgifte, namelijk een gascondensatieketel of warmtepomp;
23° een premie van 1080 euro per woning of kamer- of basiskotenwoning voor een individuele warmtepompboiler die door een aannemer nieuw geplaatst is, die uitsluitend gebruikt wordt voor de productie van sanitair warm water en die beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen;
24° een premie van 660 euro per m² apertuuroppervlakte voor de eerste 5 m², te vermeerderen met 250 euro per m² voor apertuuroppervlakte boven de 5 m² voor een thermisch zonnecollectorsysteem dat door een aannemer nieuw geplaatst is voor de productie van sanitair warm water. De totale premie wordt beperkt tot 2750 euro per woning of kamer- of basiskotenwoning in geval van een gemeenschappelijke installatie;
25° een premie van 1500 euro per woning of kamer- of basiskotenwoning bij de installatie van een vraaggestuurd ventilatiesysteem met vrije toevoer en mechanische afvoer met een reductiefactor vanaf 0,90 tot 0,79;
26° een premie van 2000 euro per woning of kamer- of basiskotenwoning bij de installatie van een vraaggestuurd ventilatiesysteem met vrije toevoer en mechanische afvoer met een reductiefactor vanaf 0,79 of van een ventilatiesysteem met mechanische aan- en afvoer met warmteterugwinning.
27° een premie van 250 euro per woning of kamer- of basiskotenwoning voor de levering, plaatsing en activering van sturings- en meetapparatuur voor zelflerende sturing en regeling van elektrische boilers voor sanitair warm water en accumulatoren voor woningverwarming.
De premies, vermeld in het eerste lid, worden verhoogd met:
1° 4500 euro voor een eengezinswoning of niet-gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel B wordt behaald;
2° 6000 euro voor een eengezinswoning of niet-gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald;
3° 3000 euro voor een appartement of gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel B wordt behaald;
4° 4500 euro voor een appartement of gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald.
De verhoging van de premie, vermeld in het tweede lid, is niet van toepassing op herbouw, ontmanteling of ingrijpende energetische renovatie. Om in aanmerking te komen voor de verhoging van de premie, vermeld in het tweede lid, legt de woonmaatschappij bij de aanvraag een geldig EPC voor dat is uitgereikt vanaf 1 januari 2019 waaruit blijkt dat de eengezinswoning of de niet-gestapelde kamer- of basiskotenwoning een energielabel E of F had, of dat het appartement of de gestapelde kamer- of basiskotenwoning een energielabel D, E of F had. Binnen een jaar na het beëindigen van de werkzaamheden beschikt de woonmaatschappij over een nieuw geldig EPC.
De premie, vermeld in eerste lid, 1° en 2°, wordt verhoogd met 8 euro per m² als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De data van de facturen voor de isolatie en de asbestverwijdering mogen maximaal twaalf maanden uit elkaar liggen.
```

### flemish-housing-code-government-decree-2021 p-2f86b5523aa86580114ad792 (cited by lk-b901365a-3103-4107-96ce-9992eaeef073)

```text
De premie, vermeld in eerste lid, 4° en 5°, wordt verhoogd met 8 euro per m² als de plaatsing van de isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De data van de facturen voor de isolatie en de asbestverwijdering mogen maximaal twaalf maanden uit elkaar liggen.
De premie, vermeld in het eerste lid, 8°, wordt verhoogd met een bijkomend bedrag van 200 euro als een luchtdichtheidstest voorgelegd kan worden waarmee een v50 van max 3 m³/hm² aangetoond kan worden voor de eengezinswoning, de kamer- of basiskotenwoning of het appartement in kwestie of op gebouwniveau. De luchtdichtheid wordt gemeten volgens het kwaliteitskader luchtdichtheidsmetingen, in overeenstemming met bijlage 6 van het ministerieel besluit van 28 december 2018.
De premie, vermeld in het eerste lid, 23°, wordt verhoogd tot 1620 euro per woning of kamer- of basiskotenwoning als de warmtepompboiler geplaatst wordt ter vervanging van elektrische boilers, elektrische doorstroomtoestellen of een stookolieketel, of als de woning in een gebied zonder aardgasnet ligt.
```

### flemish-housing-code-government-decree-2021 p-823ddf49734d75f2c08a4e9f (context by lk-b901365a-3103-4107-96ce-9992eaeef073)

```text
§3. ...
```

