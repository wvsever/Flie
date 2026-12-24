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
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 }
]
```

## lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08

- inputSha256: `cc0a0f85afa78b9424566091486571b7f9e1f05fdc5f45eaf54e01b224e1b769`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5643bdb8cbc6e065d9db0004 (context), flemish-vlarem-ii-1995/p-9b3b226dd85f0b82e7c5c31c (cited), flemish-vlarem-ii-1995/p-7c204d485572d8af7d416b79 (context), flemish-vlarem-ii-1995/p-6b841231ef82b75dd3b26f5c (cited), flemish-vlarem-ii-1995/p-77d979216466d4be5f7825f1 (cited), flemish-vlarem-ii-1995/p-5ba1469920d4069f263defc4 (context), flemish-vlarem-ii-1995/p-b31c1f705e8d840ec5d0accc (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-70db2c298bb113deb83f12f6 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1b5eccc219bc1d84c8d68e02 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-018674a62175db22b9194c5e (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-01122f07750f2c9e22235b53 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context), flemish-vlarem-ii-1995/p-b1e126b27e67b820ceeb786f (context), flemish-vlarem-ii-1995/p-9642efeb90cb5f3c0ad844b8 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08","kind":"obligation","title":"VLAREM II art. 2.5.7.2, § 11 (historical, repealed from 11 December 2026): where other sources supplemented fixed stations, the number of fixed stations and the spatial resolution of the other techniques had to be sufficient to establish the pollutant concentrations","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9b3b226dd85f0b82e7c5c31c","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 11. In zones en agglomeraties waarin de informatie uit vaste meetstations wordt aangevuld met informatie uit andere bronnen, zoals emissie-inventarissen, indicatieve meetmethoden of luchtkwaliteitsmodellen, moet het aantal geïnstalleerde vaste meetstations en de ruimtelijke resolutie van andere technieken toereikend zijn om de concentraties van verontreinigende stoffen in de lucht overeenkomstig bijlage 2.5.8.3, deel I, en bijlage 2.5.8.4, deel I, te kunnen bepalen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77d979216466d4be5f7825f1","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 1. De Vlaamse Milieumaatschappij beoordeelt de luchtkwaliteit van arseen, cadmium, nikkel en benzo(a)pyreen op het gehele grondgebied."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b841231ef82b75dd3b26f5c","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"ART. 2.5.7.2. (vanaf 2007-03-16 tot 2026-12-10)"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-567b2133b12a2204ce04e989","versionStart":"2026-12-11","quote":"wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-018674a62175db22b9194c5e","versionStart":"2026-12-11","quote":"ART. 2.5.7.2. (vanaf 2026-12-11)\n..."},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9642efeb90cb5f3c0ad844b8","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"voor de indicatieve meting in de lucht van arseen, cadmium, totaal gasvormig kwik, nikkel, benzo(a)pyreen en de overige polycyclische aromatische koolwaterstofverbindingen, vermeld in § 8"}],"actor":{"text":"Vlaamse Milieumaatschappij (VMM, Flemish Environment Agency), the authority charged with assessing the air quality; the quoted sentence itself is passive and names no actor","evidenceIds":["e1","e2"]},"action":{"text":"Ensure that the number of installed fixed measuring stations and the spatial resolution of the other techniques were sufficient to establish the concentrations of pollutants in the ambient air according to annex 2.5.8.3, part I, and annex 2.5.8.4, part I.","evidenceIds":["e1"]},"conditions":[{"text":"In zones and agglomerations where the information from fixed stations was supplemented with information from other sources, such as emission inventories, indicative measurement methods or air quality models.","evidenceIds":["e1"]},{"text":"The paragraph speaks of pollutants without naming them; the article concerns arsenic, cadmium, nickel and benzo(a)pyrene (§ 1) and, for the background measurements of § 9, also mercury and other polycyclic aromatic hydrocarbons.","evidenceIds":["e1","e2","e7"]}],"timing":[{"text":"This wording applied from 16 March 2007 until 10 December 2026 inclusive; article 27 of the Flemish decree of 1 October 2026 repealed section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4) with effect from 11 December 2026.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Historical text of VLAREM II art. 2.5.7.2. From 11 December 2026 a comparable requirement is one of the conditions for reducing the number of fixed sampling points in art. 2.5.2.2.3, third paragraph, 2°; no record of it is made here.","The decree of 1 October 2026 contains no transitional rule for this article: its final provisions (arts. 42 and 43) only set the commencement date and charge the minister with its execution. The start date 16 March 2007 is the version date given by the consolidated text (Codex Vlaanderen); the original amending decree that introduced the article was not read.","Public authority duty or statement, not an obligation of a construction company or another operator. The annexes referred to were not assessed here. No executable rule; keep for historical retrieval only.","LR7 improvement 2026-12-24: marked as historical with the end date of 11 December 2026 (exclusive), the amending decree and the new article version added as evidence, and the title, actor, scope and conditions corrected against the whole article."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"From 11 December 2026 article 27 of the Flemish decree of 1 October 2026 repealed section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4). Kept for historical retrieval."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-03-16","evidenceIds":["e3"],"note":"Start of this article version in the consolidated text."},"applicationUntil":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e3","e4","e5","e6"],"note":"Exclusive end: the last day of application was 10 December 2026."},"repeal":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e4","e6"]},"verifiedOn":"2026-12-24"},"applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Vlaamse Milieumaatschappij"],"activities":["Historical ambient air quality assessment"],"evidenceIds":["e1","e2","e4"],"limits":"Historical public authority rule only; not an obligation of a construction company or another operator."}}
```

## lk-a9fd5158-164d-4a18-a035-893ac9e62d1a

- inputSha256: `2ba51742c9338698163f3a53a9ed08776a1954f3c6c6a8886fe9fd360930bf61`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ddc4f4c72987aa3a19f3bdd8 (context), flemish-vlarem-ii-1995/p-a9fd5158164d1a184035893a (cited), flemish-vlarem-ii-1995/p-984d1de241e73734893cbbf7 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b941a2d4822eb027685c83ba (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-91ed91276f3e9445e55e6270 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-a393e45508288ca90de2462e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-dffde2ef1225cdc00b7a3de4 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-7d7251b4d8ee484d52e46315 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cdd4e8e08a4a42d15ba46bd4 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9fd5158-164d-4a18-a035-893ac9e62d1a","kind":"reference","title":"VLAREM II art. 2.5.2.1.1 (historical wording until 10 December 2026): section 2.5.2 (air quality) transposed Directive 2008/50/EC","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9fd5158164d1a184035893a","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"Deze afdeling voorziet in de omzetting van Richtlijn 2008/50/EG van het Europees Parlement en de Raad van 21 mei 2008 betreffende de luchtkwaliteit en schonere lucht voor Europa."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9fd5158164d1a184035893a","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"ART. 2.5.2.1.1. (vanaf 2011-02-24 tot 2026-12-10)"},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-91ed91276f3e9445e55e6270","versionStart":"2026-12-11","quote":"In artikel 2.5.2.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-7d7251b4d8ee484d52e46315","versionStart":"2026-12-11","quote":"Deze afdeling voorziet in de gedeeltelijke omzetting van Richtlijn 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa."},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"None: the article is a statement about the section itself and imposes nothing on anyone.","evidenceIds":["e1"]},"action":{"text":"States that section 2.5.2 of VLAREM II transposed Directive 2008/50/EC of 21 May 2008 on ambient air quality and cleaner air for Europe.","evidenceIds":["e1"]},"timing":[{"text":"This wording applied from 24 February 2011 until 10 December 2026 inclusive; article 3 of the Flemish decree of 1 October 2026 replaced article 2.5.2.1.1 with effect from 11 December 2026.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Historical text of VLAREM II art. 2.5.2.1.1. From 11 December 2026 the article states that the section partly transposes Directive (EU) 2024/2881 of 23 October 2024 and adds an aim (zero pollution, a toxic-free environment by 2050 at the latest); no record of it is made here.","The decree of 1 October 2026 contains no transitional rule for this article: its final provisions (arts. 42 and 43) only set the commencement date and charge the minister with its execution. The start date 24 February 2011 is the version date given by the consolidated text (Codex Vlaanderen); the original amending decree that introduced the article was not read.","Public authority duty or statement, not an obligation of a construction company or another operator. The annexes referred to were not assessed here. No executable rule; keep for historical retrieval only.","LR7 improvement 2026-12-24: marked as historical with the end date of 11 December 2026 (exclusive), the amending decree and the new article version added as evidence, and the title, actor, scope and conditions corrected against the whole article."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"From 11 December 2026 article 3 of the Flemish decree of 1 October 2026 replaced article 2.5.2.1.1. Kept for historical retrieval."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-02-24","evidenceIds":["e2"],"note":"Start of this article version in the consolidated text."},"applicationUntil":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e2","e3","e4","e5"],"note":"Exclusive end: the last day of application was 10 December 2026."},"verifiedOn":"2026-12-24"},"applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Flemish Government"],"activities":["Historical ambient air quality assessment"],"evidenceIds":["e1","e3"],"limits":"Historical public authority rule only; not an obligation of a construction company or another operator."}}
```

## lk-b1e126b2-7e67-4820-beeb-786fb8d51c06

- inputSha256: `1a4b1f3890029fcec96d2f477fa82b0cba3edf38935b37c54ab626ab79841f9e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e65287e7ce3b922544909e40 (context), flemish-vlarem-ii-1995/p-b1e126b27e67b820ceeb786f (cited), flemish-vlarem-ii-1995/p-9642efeb90cb5f3c0ad844b8 (context), flemish-vlarem-ii-1995/p-6b841231ef82b75dd3b26f5c (cited), flemish-vlarem-ii-1995/p-77d979216466d4be5f7825f1 (cited), flemish-vlarem-ii-1995/p-5ba1469920d4069f263defc4 (context), flemish-vlarem-ii-1995/p-b31c1f705e8d840ec5d0accc (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-70db2c298bb113deb83f12f6 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1b5eccc219bc1d84c8d68e02 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-018674a62175db22b9194c5e (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-01122f07750f2c9e22235b53 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1e126b2-7e67-4820-beeb-786fb8d51c06","kind":"obligation","title":"VLAREM II art. 2.5.7.2, § 8 (historical, repealed from 11 December 2026): monitoring of other relevant polycyclic aromatic hydrocarbons, at least six named compounds, at a limited number of measuring points located with the benzo(a)pyrene sampling points","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1e126b27e67b820ceeb786f","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 8. Om de bijdrage van benzo(a)pyreen in de lucht te beoordelen, wordt gezorgd voor de monitoring van andere relevante polycyclische aromatische koolwaterstoffen op een beperkt aantal meetpunten. Die verbindingen omvatten ten minste benzo(a)antraceen, benzo(b)fluorantheen, benzo(j)fluorantheen, benzo(k)fluorantheen, indeno(1,2,3-cd)pyreen en dibenzo(a,h)antraceen. Meetpunten voor die polycyclische aromatische koolwaterstoffen worden op dezelfde locatie geplaatst als de monsternemingspunten voor benzo(a)pyreen en moeten zo worden geselecteerd dat geografische variatie en lange termijntendensen kunnen worden vastgesteld. Bijlage 2.5.8.3, delen I, II en III zijn van toepassing."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77d979216466d4be5f7825f1","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 1. De Vlaamse Milieumaatschappij beoordeelt de luchtkwaliteit van arseen, cadmium, nikkel en benzo(a)pyreen op het gehele grondgebied."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b841231ef82b75dd3b26f5c","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"ART. 2.5.7.2. (vanaf 2007-03-16 tot 2026-12-10)"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-567b2133b12a2204ce04e989","versionStart":"2026-12-11","quote":"wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-018674a62175db22b9194c5e","versionStart":"2026-12-11","quote":"ART. 2.5.7.2. (vanaf 2026-12-11)\n..."},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"Vlaamse Milieumaatschappij (VMM, Flemish Environment Agency), the authority charged with assessing the air quality; the quoted sentence itself is passive and names no actor","evidenceIds":["e1","e2"]},"action":{"text":"Monitor other relevant polycyclic aromatic hydrocarbons at a limited number of measuring points, in order to assess the contribution of benzo(a)pyrene in the ambient air; at least benzo(a)anthracene, benzo(b)fluoranthene, benzo(j)fluoranthene, benzo(k)fluoranthene, indeno(1,2,3-cd)pyrene and dibenzo(a,h)anthracene.","evidenceIds":["e1"]},"conditions":[{"text":"The measuring points were placed at the same location as the benzo(a)pyrene sampling points and selected so that geographical variation and long-term trends could be established.","evidenceIds":["e1"]},{"text":"Annex 2.5.8.3, parts I, II and III, applied.","evidenceIds":["e1"]}],"timing":[{"text":"This wording applied from 16 March 2007 until 10 December 2026 inclusive; article 27 of the Flemish decree of 1 October 2026 repealed section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4) with effect from 11 December 2026.","evidenceIds":["e3","e4","e5","e6"]}],"quantities":[{"text":"At least six named compounds.","evidenceIds":["e1"]}],"limitations":["Historical text of VLAREM II art. 2.5.7.2. From 11 December 2026 a similar duty stands in art. 2.5.2.2.3 (paragraph on benzo(a)pyrene), with the same six compounds and the same co-location rule but without the reference to annex 2.5.8.3; no record of it is made here.","The decree of 1 October 2026 contains no transitional rule for this article: its final provisions (arts. 42 and 43) only set the commencement date and charge the minister with its execution. The start date 16 March 2007 is the version date given by the consolidated text (Codex Vlaanderen); the original amending decree that introduced the article was not read.","Public authority duty or statement, not an obligation of a construction company or another operator. The annexes referred to were not assessed here. No executable rule; keep for historical retrieval only.","LR7 improvement 2026-12-24: marked as historical with the end date of 11 December 2026 (exclusive), the amending decree and the new article version added as evidence, and the title, actor, scope and conditions corrected against the whole article."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"From 11 December 2026 article 27 of the Flemish decree of 1 October 2026 repealed section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4). Kept for historical retrieval."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-03-16","evidenceIds":["e3"],"note":"Start of this article version in the consolidated text."},"applicationUntil":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e3","e4","e5","e6"],"note":"Exclusive end: the last day of application was 10 December 2026."},"repeal":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e4","e6"]},"verifiedOn":"2026-12-24"},"applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Vlaamse Milieumaatschappij"],"activities":["Historical ambient air quality assessment"],"evidenceIds":["e1","e2","e4"],"limits":"Historical public authority rule only; not an obligation of a construction company or another operator."}}
```

## lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2

- inputSha256: `8b30cb92e44d03cca4626394b04ac14d9a135cb35a579543c78e367cd480297b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-fd04dca2c0b1e71653676c50 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4b1ad2f235ecee5f845fb190 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1d3508299b3281f11d303abd (context), flemish-vlarem-ii-1995/p-211c61e48fc39e90f116888e (context), flemish-vlarem-ii-1995/p-fa5f1909fafb810eaaf34cf6 (cited), flemish-vlarem-ii-1995/p-447ba3d0307c36d2eeb1000f (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-4e3619dafd4acb891319edc3 (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-ed299257eba36b99343b7ab7 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-55b3df298cf7a2ab5c2b3516 (context), flemish-vlarem-ii-1995/p-4a30d9fa6b37e3d2e557c4bb (context), flemish-vlarem-ii-1995/p-48da6d7684e6d9148a1ac489 (cited), flemish-vlarem-ii-1995/p-1d26ed08da7f0a08e7467395 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2","kind":"definition","title":"VLAREM II art. 1.1.2, water definitions (in force; version from 12 December 2026): the public sewer is the public pipes and open ditches for collecting and carrying waste water; a separated sewer is a double system, one for waste water and one for rainwater; an artificial rainwater drain is the ditches, culverts and pipes for carrying off rainwater, soil water, groundwater, dewatering water and, where applicable, treated waste water; ordinary surface water excludes artificial rainwater drains and open ditches of the public sewer","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"ART. 1.1.2. (vanaf 2026-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4b1ad2f235ecee5f845fb190","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"gewone oppervlaktewateren\": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;"},{"id":"e3","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4b1ad2f235ecee5f845fb190","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"openbare riolering\": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;"},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4b1ad2f235ecee5f845fb190","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"gescheiden riolering\": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;"},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4b1ad2f235ecee5f845fb190","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"kunstmatige afvoerweg voor hemelwater\": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa5f1909fafb810eaaf34cf6","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"gewone oppervlaktewateren\": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-ed299257eba36b99343b7ab7","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"gewone oppervlaktewateren\": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa5f1909fafb810eaaf34cf6","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"openbare riolering\": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-ed299257eba36b99343b7ab7","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"openbare riolering\": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa5f1909fafb810eaaf34cf6","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"gescheiden riolering\": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;"},{"id":"e11","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-ed299257eba36b99343b7ab7","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"gescheiden riolering\": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa5f1909fafb810eaaf34cf6","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"kunstmatige afvoerweg voor hemelwater\": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;"},{"id":"e13","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-ed299257eba36b99343b7ab7","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"kunstmatige afvoerweg voor hemelwater\": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48da6d7684e6d9148a1ac489","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)"}],"actor":{"text":"Anyone choosing a discharge route for site water (for example dewatering water) under VLAREM II.","evidenceIds":["e5"]},"action":{"text":"Distinguishes the public sewer (pipes and open ditches for waste water), the separated sewer (separate systems for waste water and rainwater), the artificial rainwater drain (ditches, culverts and pipes for rainwater, soil water, groundwater, dewatering water and, where applicable, treated waste water) and ordinary surface water (all surface water except artificial rainwater drains and open ditches of the public sewer).","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"The current version of art. 1.1.2 starts on 12 December 2026; the four definitions read the same in the versions from 3 November to 10 December 2026 and of 11 December 2026.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Archived Codex Vlaanderen texts of VLAREM II art. 1.1.2. The version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12) is quoted as current; it has no end date in the archive. The whole article was compared in its versions from 3 November to 10 December 2026, of 11 December 2026 and from 12 December 2026: from 11 December only the air-quality definitions (deel 2) differ (art. 1 of the decree of 1 October 2026 on air quality), and from 12 December only the definitions on fugitive VOC emissions (art. 2, 4° to 14°, of the decree of 12 September 2025) and the spelling of one word in the definition 'locatie'. The definitions stated here, the other definitions of art. 1.1.2 they use and the articles and laws they name are written the same in all three versions. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","The start date of this wording is not known from the archive: the oldest archived consolidated version of art. 1.1.2 starts on 3 November 2026 and already contains them, and the decree that produced that version (art. 2 of the Flemish Government decree of 1 October 2026 on industrial emissions) does not touch them, so they are older than 3 November 2026.","Definitions only; which route a given site may use and the limits per route are set elsewhere: art. 5.53.6.1.3 (lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd), art. 4.2.1.3 (lk-08ae4a2a-71f4-408e-ab23-19e8bc70fd9c, lk-5c6717c2-2d8b-43bd-b718-02fd799f6f03 and lk-5810ea80-dd8b-4706-9f5c-aefabad0bcca) and art. 6.2.2.1.2.","The waste water that an artificial rainwater drain may carry is waste water 'treated in accordance with the applicable legislation'; the definition does not say which treatment is required.","LR7 improvement 2026-12-24: moved the evidence to the version of art. 1.1.2 from 12 December 2026 after comparing the three versions (the four definitions are unchanged), removed the statement that no later version was archived, stated that the start date of the wording is unknown, and replaced the reference to a split record by its three successors.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The oldest archived version (from 3 November 2026) already contains the wording; the decree that introduced it is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version from 12 December 2026 has no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b

- inputSha256: `12f88cb5a05914925f29d8ce7ebb2a41882f1c9d787a4ca2247d4716c3039bb0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-34cb58e4732a81f60046268c (cited), flemish-vlarem-ii-1995/p-c87ef202e8b4fb634a02091b (cited), flemish-vlarem-ii-1995/p-16ec04da7077d9d30eb5bc61 (context), flemish-vlarem-ii-1995/p-1cb871ffc6e03d921bd686c8 (context), flemish-vlarem-ii-1995/p-f9043ceaf177874cb2486cca (cited), flemish-vlarem-ii-1995/p-b7651dceecb09734a2f2faaf (context), flemish-vlarem-ii-1995/p-c5fd037c9de0b619b1c855e4 (context), flemish-vlarem-ii-1995/p-cccafd86058eee5903f1e9c1 (cited), flemish-vlarem-ii-1995/p-7e3dba5f1ec56301cf6cc11c (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-22668f29f30c05a0f504eaf7 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-f4f1ec1aadccd6bc5dcb5270 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-a20e17146897f3385715580f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3c4530408e1592ab8dad88fb (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-41ec355d33c7820eb041c16b (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-78c36ca3ad3c462831795d53 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b","kind":"exception","title":"VLAREM II art. 2.5.2.2.3, § 3 (historical wording until 10 December 2026): the number of fixed air quality sampling points could be reduced by at most 50% where modelling or indicative measurements supplemented the fixed measurements","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c87ef202e8b4fb634a02091b","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"§ 3. In zones en agglomeraties waar de gegevens van bemonsteringspunten voor vaste metingen worden aangevuld met door modellering of indicatieve metingen verkregen gegevens, mag het totale aantal bemonsteringspunten, vermeld in bijlage 2.5.3.5, deel A, met ten hoogste 50 % worden verminderd, als aan de volgende voorwaarden is voldaan :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c87ef202e8b4fb634a02091b","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"1° de aanvullende methoden leveren voldoende gegevens op ter beoordeling van de luchtkwaliteit ten aanzien van grenswaarden of alarmdrempels, alsook adequate gegevens voor de bevolking;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c87ef202e8b4fb634a02091b","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"2° het aantal op te richten bemonsteringspunten en de ruimtelijke resolutie van de andere technieken volstaan om de concentratie van de verontreinigende stof in kwestie vast te stellen overeenkomstig de gegevenskwaliteitsdoelstellingen, vermeld in bijlage 2.5.3.1, deel A, en maken beoordelingsresultaten mogelijk die voldoen aan de criteria, vermeld in bijlage 2.5.3.1, deel B."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c87ef202e8b4fb634a02091b","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"De resultaten van modellering of indicatieve metingen worden in aanmerking genomen bij de beoordeling van de luchtkwaliteit ten opzichte van de grenswaarden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9043ceaf177874cb2486cca","versionStart":"2021-01-01","versionEnd":"2026-12-10","quote":"1° de Vlaamse Milieumaatschappij is belast met :\na) de beoordeling van de luchtkwaliteit;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cccafd86058eee5903f1e9c1","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"ART. 2.5.2.2.3. (vanaf 2011-02-24 tot 2026-12-10)"},{"id":"e7","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-f4f1ec1aadccd6bc5dcb5270","versionStart":"2026-12-11","quote":"Artikel 2.5.2.2.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-41ec355d33c7820eb041c16b","versionStart":"2026-12-11","quote":"mag het minimumaantal bemonsteringspunten voor vaste metingen met ten hoogste 50% worden verminderd conform punt A en C van bijlage 2.5.3.3, die bij dit besluit is gevoegd, als aan al de volgende voorwaarden is voldaan:"},{"id":"e9","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e3dba5f1ec56301cf6cc11c","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"§ 1. De plaats van de bemonsteringspunten voor de meting van zwaveldioxide, stikstofdioxide en stikstofoxiden, zwevende deeltjes (PM10 en PM2,5), lood, benzeen en koolmonoxide in de lucht wordt bepaald overeenkomstig de criteria, vermeld in bijlage 2.5.3.3."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34cb58e4732a81f60046268c","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"mag het aantal bemonsteringspunten voor elke verontreinigende stof in kwestie niet kleiner zijn dan het minimumaantal bemonsteringspunten, vermeld in bijlage 2.5.3.5, deel A."}],"actor":{"text":"Vlaamse Milieumaatschappij (VMM, Flemish Environment Agency), the authority charged with assessing the air quality; the quoted sentence itself is passive and names no actor","evidenceIds":["e1","e5"]},"action":{"text":"May reduce the total number of sampling points of annex 2.5.3.5, part A, by at most 50%.","evidenceIds":["e1"]},"conditions":[{"text":"The data from fixed sampling points in the zone or agglomeration were supplemented with data from modelling or indicative measurements.","evidenceIds":["e1"]},{"text":"The supplementary methods gave enough data to assess the air quality against limit values or alert thresholds, and adequate data for the public.","evidenceIds":["e2"]},{"text":"The number of sampling points to be set up and the spatial resolution of the other techniques were sufficient to establish the concentration of the pollutant according to the data quality objectives of annex 2.5.3.1, part A, and allowed assessment results that met the criteria of annex 2.5.3.1, part B.","evidenceIds":["e3"]},{"text":"The results of modelling or indicative measurements were taken into account in the assessment against the limit values.","evidenceIds":["e4"]},{"text":"The article concerned the sampling points for sulphur dioxide, nitrogen dioxide and nitrogen oxides, particulate matter (PM10 and PM2.5), lead, benzene and carbon monoxide (§ 1).","evidenceIds":["e10"]},{"text":"Without such supplementary data, the number of points could not be lower than the minimum of annex 2.5.3.5, part A (§ 2).","evidenceIds":["e11"]}],"timing":[{"text":"This wording applied from 24 February 2011 until 10 December 2026 inclusive; article 9 of the Flemish decree of 1 October 2026 replaced article 2.5.2.2.3 with effect from 11 December 2026.","evidenceIds":["e6","e7","e8","e9"]}],"quantities":[{"text":"Reduction of at most 50%.","evidenceIds":["e1"]}],"limitations":["Historical text of VLAREM II art. 2.5.2.2.3. It is an exception to the minimum number of sampling points that § 2 required where fixed measurements were the only data source. Ozone had its own rule in art. 2.5.2.2.6, § 3. From 11 December 2026 art. 2.5.2.2.3, third paragraph, keeps a reduction of at most 50% but with a narrower scope (assessment threshold exceeded, limit values, target values and critical levels not exceeded) and four cumulative conditions, for more pollutants including ozone; no record of it is made here.","The decree of 1 October 2026 contains no transitional rule for this article: its final provisions (arts. 42 and 43) only set the commencement date and charge the minister with its execution. The start date 24 February 2011 is the version date given by the consolidated text (Codex Vlaanderen); the original amending decree that introduced the article was not read.","Public authority duty or statement, not an obligation of a construction company or another operator. The annexes referred to were not assessed here. No executable rule; keep for historical retrieval only.","LR7 improvement 2026-12-24: marked as historical with the end date of 11 December 2026 (exclusive), the amending decree and the new article version added as evidence, and the title, actor, scope and conditions corrected against the whole article."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"From 11 December 2026 article 9 of the Flemish decree of 1 October 2026 replaced article 2.5.2.2.3. Kept for historical retrieval."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-02-24","evidenceIds":["e6"],"note":"Start of this article version in the consolidated text."},"applicationUntil":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e6","e7","e8","e9"],"note":"Exclusive end: the last day of application was 10 December 2026."},"verifiedOn":"2026-12-24"},"applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Vlaamse Milieumaatschappij"],"activities":["Historical ambient air quality assessment"],"evidenceIds":["e1","e5","e7"],"limits":"Historical public authority rule only; not an obligation of a construction company or another operator."}}
```

## lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c

- inputSha256: `d683ee9a2b5923d4bbc50db275d64536eef2b99e73b991bfa9e9fb47eb5483dd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8587a8c06742460c582ae475 (context), flemish-vlarem-ii-1995/p-d0f17f65012e73a87d1e0058 (cited), flemish-vlarem-ii-1995/p-8985ecf48251a0ed62008897 (context), flemish-vlarem-ii-1995/p-a1027214608eb3648a47c1da (context), flemish-vlarem-ii-1995/p-b2095aa57ae13049f601f434 (cited), flemish-vlarem-ii-1995/p-2d083c885ff44113f63dd46f (cited), flemish-vlarem-ii-1995/p-8b7ae6217e86f24e31c9bb9a (cited), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (context), flemish-vlarem-ii-1995/p-fb4a426e642c50fca3554f48 (context), flemish-vlarem-ii-1995/p-4411380cae45dd9afbe2dacc (cited), flemish-vlarem-ii-1995/p-7731d5b223eff5621f830f7f (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9ce7dac0055dd3b12c54a413 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-64369122499b8761ad741200 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f6b1cf003baad28340944e3f (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c","kind":"obligation","title":"Former VLAREM II art. 4.1.9.2.5 § 3 (until 2 November 2026): the periodic or one-off environmental audit of a classified installation had to be validated by an environmental verifier recognised under VLAREL; repealed when section 4.1.9 was replaced on 3 November 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0f17f65012e73a87d1e0058","versionStart":"2011-01-01","quote":"§ 3. De in artikel 4.1.9.2.4. bedoelde milieu­audit moet wor­den gevalideerd door een mi­lieuverificateur erkend met toepassing van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b2095aa57ae13049f601f434","versionStart":"2022-11-26","quote":"worden de volgende categorieën van inrichtingen of activiteiten onderworpen aan een periodieke milieuaudit :\n1° de in de eerste klasse ingedeeldeinrichtingen of activiteiten die tevens zijn opgenomen in de bijlage I van het besluit van de Vlaamse Regering van 10 december 2004 houdende vaststelling van de categorieën van projecten onderworpen aan milieueffectrapportage;\n2° vermeld in indelingsrubriek 17.2.2 van de indelingslijst;\n3° de inrichtingen of activiteiten die in zesde kolom van de indelingslijst met de letter \"P\" zijn aangeduid, evenwel enkel in zoverre deze verplichting door de vergunningverlenende overheid is opgelegd"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b2095aa57ae13049f601f434","versionStart":"2022-11-26","quote":"Ingedeelde inrichtingen of activiteiten die over een EMAS-geregistreerd of ISO 14001-gecertificeerd milieuzorgsysteem beschikken, zijn vrijgesteld van de verplichting om een periodieke milieuaudit op te stellen mits voldaan wordt aan de volgende voorwaarden :\n1° het bedrijf moet tussen de twee voorziene opeenvolgende audits onafgebroken over een gecertificeerd milieuzorgsysteem beschikken;\n2° de openbaarheid van de gegevens die anders via de decretale milieuaudit gerealiseerd wordt, moet gegarandeerd blijven;\n3° het voldoen aan deze voorwaarden moet worden gecontroleerd door een milieuverificateur of certificatie-instelling."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d083c885ff44113f63dd46f","versionStart":"2022-11-26","quote":"de inrichtingen die in de zesde kolom van de indelingslijst met de letter \"E\" zijn aangeduid, evenwel enkel in zoverre deze ver­plichting door de vergunningver­lenende over­heid is opge­legd"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d083c885ff44113f63dd46f","versionStart":"2022-11-26","quote":"Inrichtingen die over een EMAS-geregistreerd of ISO 14001-gecertificeerd milieuzorgsysteem beschikken, zijn vrijgesteld van de verplichting om een éénmalige milieuaudit op te stellen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8b7ae6217e86f24e31c9bb9a","versionStart":"2022-11-26","quote":"§ 3. De in de §§ 1 en 2 bedoelde milieu­audit vindt plaats op kosten van de exploi­tant."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4411380cae45dd9afbe2dacc","versionStart":"2017-02-23","quote":"§ 2. De gevalideerde milieuaudit moet door de exploitant gedurende ten minste 5 jaar bewaard worden en ter beschikking gehouden van de toezichthouder."},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-64369122499b8761ad741200","versionStart":"2026-11-03","quote":"wordt afdeling 4.1.9, die bestaat uit artikel 4.1.9.1.1 tot en met 4.1.9.3.1, vervangen door wat volgt:"},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64."}],"actor":{"text":"Operator of a classified installation or activity subject to the environmental audit of the former art. 4.1.9.2.4. § 3 itself was worded passively; the audit was at the operator's expense and the operator had to keep the validated audit.","evidenceIds":["e1","e6","e7"]},"action":{"text":"Had to have the environmental audit validated by an environmental verifier (milieuverificateur) recognised under the Flemish regulation on environmental recognitions (VLAREL).","evidenceIds":["e1"]},"conditions":[{"text":"Periodic audit: first-class installations or activities also listed in annex I to the Flemish Government decree of 10 December 2004 on project categories subject to environmental impact assessment, those of classification rubric 17.2.2, and those marked P in column 6 of the classification list where the permitting authority had imposed the audit.","evidenceIds":["e2"]},{"text":"One-off audit: installations marked E in column 6 of the classification list where the permitting authority had imposed the audit.","evidenceIds":["e4"]}],"exceptions":[{"text":"Periodic audit: installations or activities with an EMAS-registered or ISO 14001-certified environmental management system were exempt if they had a certified system without interruption between two scheduled audits, the public availability of the data stayed guaranteed, and an environmental verifier or certification body checked these conditions.","evidenceIds":["e3"]},{"text":"One-off audit: installations with an EMAS-registered or ISO 14001-certified environmental management system were exempt.","evidenceIds":["e5"]}],"timing":[{"text":"The duty applied until 2 November 2026. Art. 15 of the Flemish Government decree of 1 October 2026 replaced the whole of section 4.1.9 (arts. 4.1.9.1.1 to 4.1.9.3.1) from 3 November 2026; the new section contains no art. 4.1.9.2.5.","evidenceIds":["e8","e9","e10"]}],"limitations":["Source: archived VLAREM II text (flemish-vlarem-ii-1995), art. 4.1.9.2.5 from 1 January 2011 and arts. 4.1.9.2.4 (from 26 November 2022) and 4.1.9.2.6 (from 23 February 2017). The archive, also in its copy of 13 December 2026 (p-20045081ba03ed05c8536c88), still prints these old articles without an end date; the end follows from the decree of 1 October 2026 (numac 2026008277), not from the version date.","The new art. 4.1.9.2.4 concerns the environmental coordinator's appointment and file. The decree's explanatory report (p-4307378eafe45099b9db3f79, not law) says that the statutory environmental audit is abolished and replaced by an environmental management system. The external audit of that system for M1 installations, by an accredited certification body or an EMAS-licensed verifier, is a different rule: lk-d8be49c7-34bd-424a-a4eb-6202b0eef979.","Transitional rules read: art. 74 of the decree concerns only permit applications and notifications filed before it entered into force; no rule was found for audits under way or for audits imposed in an existing permit. What applies to an audit condition in an individual permit was not examined.","VLAREL still listed the verifier who validates the statutory audit as a recognition category (art. 6, 3°, b), and art. 19) until 31 December 2026; arts. 52 and 53 of the same decree repeal these provisions from 1 January 2027. That category had no VLAREM II audit left to validate from 3 November 2026.","LR7 improvement 2026-12-24: the record read as current law. It is now historical with its end date and the repealing provision; the installations covered, the EMAS and ISO 14001 exemptions and the basis for naming the operator were added from arts. 4.1.9.2.4 and 4.1.9.2.6.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"HISTORICAL","reason":"Art. 4.1.9.2.5 lapsed on 3 November 2026, when art. 15 of the Flemish Government decree of 1 October 2026 replaced section 4.1.9 of VLAREM II without taking over the validated environmental audit."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e1"],"note":"Start of the archived version of art. 4.1.9.2.5. The categories and exemptions are quoted from art. 4.1.9.2.4 in its version from 26 November 2022. An earlier version may have applied before."},"applicationUntil":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e8","e9","e10"],"note":"Exclusive end: the last day was 2 November 2026."},"repeal":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e8","e9","e10"],"note":"Replacement of the whole section without this article."},"verifiedOn":"2026-12-24"}}
```

## lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34

- inputSha256: `3f4604a6ae07cc973a07546c6ca578730dc5bb36ce8a767c6e489bda19a5d3ac`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4b1ad2f235ecee5f845fb190 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1d3508299b3281f11d303abd (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-29d2d7beb1c19ebd1607500f (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1fa3e0a0ec8802f8a57443a8 (context), flemish-vlarem-ii-1995/p-fa5f1909fafb810eaaf34cf6 (context), flemish-vlarem-ii-1995/p-447ba3d0307c36d2eeb1000f (cited), flemish-vlarem-ii-1995/p-6a97b8d51be813ee378a00cc (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-ed299257eba36b99343b7ab7 (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-55b3df298cf7a2ab5c2b3516 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-e4db1db6bd81d71a385fdb6b (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-60d06efefe89d51c62490fb8 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-5813ef3351198ca1c416a8a7 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-aff5cef37fbb1b3a0e5c659e (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34","kind":"definition","title":"VLAREM II art. 1.1.2, water definitions (wording from 8 April 2025): waste water is polluted water that one discards, must discard or intends to discard, except rainwater that has not been in contact with polluting substances and water from drainage; such clean rainwater is rainwater from roofs, car parks, take-off and landing strips, taxiways, vehicle circuits, footpaths and cycle paths, from other paved surfaces not belonging to a classified installation, and from other paved surfaces of a classified installation where its activities put no polluting substances; industrial waste water (bedrijfsafvalwater) is all waste water that is not domestic waste water, cooling water or dewatering water","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"ART. 1.1.2. (vanaf 2026-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-1d3508299b3281f11d303abd","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"afvalwater\" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;"},{"id":"e3","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-1d3508299b3281f11d303abd","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:\n1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;\n2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;\n3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit."},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-1d3508299b3281f11d303abd","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-29d2d7beb1c19ebd1607500f","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"huishoudelijk afvalwater\" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :\n1° normale huishoudelijke activiteiten;\n2° sanitaire installaties;\n3° keukens;\n4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;\n5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend."},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-29d2d7beb1c19ebd1607500f","versionId":"1533300","versionStart":"2026-12-12","quote":"Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"afvalwater\" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;"},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-55b3df298cf7a2ab5c2b3516","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"afvalwater\" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:\n1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;\n2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;\n3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit."},{"id":"e10","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-55b3df298cf7a2ab5c2b3516","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:\n1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;\n2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;\n3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"},{"id":"e12","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-55b3df298cf7a2ab5c2b3516","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"},{"id":"e13","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-5813ef3351198ca1c416a8a7","quote":"b) aan de definitie ““afvalwater”: het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen” wordt de zinsnede “, en water afkomstig van een drainering” toegevoegd;\nc) tussen de definitie “afvalwater” en de definitie “bedrijfsafvalwater” wordt de volgende definitie ingevoegd:\n“hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:"},{"id":"e14","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-5813ef3351198ca1c416a8a7","quote":"d) in de definitie ““bedrijfsafvalwater”: alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater of koelwater” worden de woorden “of koelwater” vervangen door de zinsnede “, koelwater of bemalingswater”;"},{"id":"e15","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"huishoudelijk afvalwater\" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :\n1° normale huishoudelijke activiteiten;\n2° sanitaire installaties;\n3° keukens;\n4° het reinigen van gebouwen"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;"}],"actor":{"text":"Anyone discharging water from a site or yard who must decide whether it is waste water, industrial waste water or clean rainwater under VLAREM II.","evidenceIds":["e2","e4"]},"action":{"text":"Treats as waste water the polluted water that one discards, must discard or intends to discard; treats rainwater that has not been in contact with polluting substances, and water from drainage, as not being waste water; treats as industrial waste water all waste water that is not domestic waste water, cooling water or dewatering water.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Rainwater counts as not having been in contact with polluting substances if it comes from 1° roofs and car parks, take-off and landing strips and taxiways, vehicle circuits, footpaths and cycle paths; 2° other paved surfaces not belonging to a classified installation or activity; or 3° other paved surfaces of a classified installation or activity on which its activities put no polluting substances.","evidenceIds":["e3"]},{"text":"Domestic waste water is waste water that consists only of water from normal household activities, sanitary installations, kitchens, the cleaning of buildings (such as homes, offices, shops, schools and hotels) and launderettes where customers operate the machines themselves.","evidenceIds":["e5"]},{"text":"Waste-water streams of care institutions that meet the conditions of art. 5.49.0.4 are treated as domestic waste water for VLAREM II.","evidenceIds":["e6"]}],"timing":[{"text":"The exclusion of drainage water, the definition of rainwater that has not been in contact with polluting substances and the exclusion of dewatering water from industrial waste water were added by art. 1, 1°, b), c) and d), of the decree of 21 June 2024 and have applied since 8 April 2025.","evidenceIds":["e13","e14","e15"]},{"text":"The current version of art. 1.1.2 starts on 12 December 2026; these definitions read the same in the versions from 3 November to 10 December 2026 and of 11 December 2026.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e16","e17"]}],"limitations":["Archived Codex Vlaanderen texts of VLAREM II art. 1.1.2. The version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12) is quoted as current; it has no end date in the archive. The whole article was compared in its versions from 3 November to 10 December 2026, of 11 December 2026 and from 12 December 2026: from 11 December only the air-quality definitions (deel 2) differ (art. 1 of the decree of 1 October 2026 on air quality), and from 12 December only the definitions on fugitive VOC emissions (art. 2, 4° to 14°, of the decree of 12 September 2025) and the spelling of one word in the definition 'locatie'. The definitions stated here, the other definitions of art. 1.1.2 they use and the articles and laws they name are written the same in all three versions. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","The start date of 8 April 2025 is that of the wording on waste water, clean rainwater and industrial waste water. The definition of domestic waste water was not changed by that decree and is older; its own start date is not known from the archive.","Definitions only; the discharge rules (VLAREM II chapters 4.2 and 6.2, rubrics 3.x and 53) and municipal or sewer-operator conditions decide where each stream may go. Dewatering water is a separate category (rubric 3.8, lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506, and arts. 4.2.1.1 and 4.2.1.2, lk-f519654b-f34b-43ee-9451-8083497ceba6). Art. 5.49.0.4 was not assessed here.","LR7 improvement 2026-12-24: moved the evidence to the version of art. 1.1.2 from 12 December 2026 after comparing the three versions (the definitions are unchanged), added the start date of 8 April 2025, removed the statement that no later version was archived, stated what waste water is before its exclusions, quoted the definition of domestic waste water in full and added the rule on care institutions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e13","e14","e15"],"note":"Date on which art. 1, 1°, of the decree of 21 June 2024 entered into force; the definition of domestic waste water is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version from 12 December 2026 has no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-e65287e7-ce3b-4225-b490-9e40b8d51c05

- inputSha256: `6b6931ce5ac4cef48b9257366e04e5acf515bd597d421c27b0300551ad89af9a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f8f47978db8b1af2bb3208cb (context), flemish-vlarem-ii-1995/p-e65287e7ce3b922544909e40 (cited), flemish-vlarem-ii-1995/p-b1e126b27e67b820ceeb786f (context), flemish-vlarem-ii-1995/p-6b841231ef82b75dd3b26f5c (cited), flemish-vlarem-ii-1995/p-77d979216466d4be5f7825f1 (cited), flemish-vlarem-ii-1995/p-5ba1469920d4069f263defc4 (context), flemish-vlarem-ii-1995/p-b31c1f705e8d840ec5d0accc (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-70db2c298bb113deb83f12f6 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1b5eccc219bc1d84c8d68e02 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-018674a62175db22b9194c5e (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-01122f07750f2c9e22235b53 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e65287e7-ce3b-4225-b490-9e40b8d51c05","kind":"obligation","title":"VLAREM II art. 2.5.7.2, § 7 (historical, repealed from 11 December 2026): siting criteria and minimum number of sampling points for arsenic, cadmium, nickel and benzo(a)pyrene, and installation of the points where fixed measurements were the only data source","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e65287e7ce3b922544909e40","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 7. De criteria voor de bepaling van de plaats van de monsternemingspunten waar de concentraties arseen, cadmium, nikkel en benzo(a)pyreen in de lucht worden gemeten om te beoordelen of de streefwaarden worden nageleefd, zijn vermeld in bijlage 2.5.8.3, deel I en II. Het minimumaantal monsternemingspunten voor vaste metingen van de concentraties van elke verontreinigende stof is vastgesteld in bijlage 2.5.8.3, deel IV. De monsternemingspunten worden geïnstalleerd in elke zone of agglomeratie waar metingen moeten worden uitgevoerd als vaste metingen de enige bron van gegevens zijn over de concentraties binnen die zone of agglomeratie."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77d979216466d4be5f7825f1","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 1. De Vlaamse Milieumaatschappij beoordeelt de luchtkwaliteit van arseen, cadmium, nikkel en benzo(a)pyreen op het gehele grondgebied."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b841231ef82b75dd3b26f5c","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"ART. 2.5.7.2. (vanaf 2007-03-16 tot 2026-12-10)"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-567b2133b12a2204ce04e989","versionStart":"2026-12-11","quote":"wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-018674a62175db22b9194c5e","versionStart":"2026-12-11","quote":"ART. 2.5.7.2. (vanaf 2026-12-11)\n..."},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"Vlaamse Milieumaatschappij (VMM, Flemish Environment Agency), the authority charged with assessing the air quality; the quoted sentence itself is passive and names no actor","evidenceIds":["e1","e2"]},"action":{"text":"Site the sampling points for arsenic, cadmium, nickel and benzo(a)pyrene according to annex 2.5.8.3, parts I and II, respect the minimum number of points for fixed measurements in annex 2.5.8.3, part IV, and install the points in every zone or agglomeration where measurements had to be made.","evidenceIds":["e1"]},"conditions":[{"text":"The siting criteria applied to points where concentrations were measured to assess compliance with the target values.","evidenceIds":["e1"]},{"text":"The installation sentence applied if fixed measurements were the only source of data on the concentrations in the zone or agglomeration.","evidenceIds":["e1"]}],"timing":[{"text":"This wording applied from 16 March 2007 until 10 December 2026 inclusive; article 27 of the Flemish decree of 1 October 2026 repealed section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4) with effect from 11 December 2026.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Historical text of VLAREM II art. 2.5.7.2. The minimum numbers themselves are in annex 2.5.8.3, part IV, which is not quoted. Where other sources supplemented the fixed stations, § 11 of the same article applied. From 11 December 2026 siting and minimum numbers are governed by art. 2.5.2.2.3, first and second paragraphs, with annexes 2.5.3.4 and 2.5.3.3; no record of that is made here.","The decree of 1 October 2026 contains no transitional rule for this article: its final provisions (arts. 42 and 43) only set the commencement date and charge the minister with its execution. The start date 16 March 2007 is the version date given by the consolidated text (Codex Vlaanderen); the original amending decree that introduced the article was not read.","Public authority duty or statement, not an obligation of a construction company or another operator. The annexes referred to were not assessed here. No executable rule; keep for historical retrieval only.","LR7 improvement 2026-12-24: marked as historical with the end date of 11 December 2026 (exclusive), the amending decree and the new article version added as evidence, and the title, actor, scope and conditions corrected against the whole article."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"From 11 December 2026 article 27 of the Flemish decree of 1 October 2026 repealed section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4). Kept for historical retrieval."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-03-16","evidenceIds":["e3"],"note":"Start of this article version in the consolidated text."},"applicationUntil":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e3","e4","e5","e6"],"note":"Exclusive end: the last day of application was 10 December 2026."},"repeal":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e4","e6"]},"verifiedOn":"2026-12-24"},"applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Vlaamse Milieumaatschappij"],"activities":["Historical ambient air quality assessment"],"evidenceIds":["e1","e2","e4"],"limits":"Historical public authority rule only; not an obligation of a construction company or another operator."}}
```

## lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5

- inputSha256: `ee8d021bad7bc72e778843be8b0eed700a33464ccc503dc908e5405ca44ba47b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-52c5abe688130700aa098461 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b7d0adeac1d8b24afb47b304 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-80fa7baf20ca4e7ed82abae6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-57f5622b7fe8d1087eca988c (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-631a246605ee14657d65d85c (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-a4432eb6769a87cf9cb5c891 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-165bbbd3b992ea8cd80b89f4 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-a32bfc223e58beb42af41ae2 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-dd8575d1d4ebe918bf573f67 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1f71388a7e8ccff909ad58b2 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-435db22208bd8b80c6a8ab43 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c3ae21bb0912d63254a90f05 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-c0ab84de65ed28e460d5bebd (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-ceddcd0fffaebd3ffd7df75a (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-0e6d30f2caf245ceceb239cd (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-6e06e5c98923ec5a669bca08 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-ebf8ca9e3255148ce6f38907 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-f79ef417776c86e042347081 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5","kind":"exception","title":"VLAREM II art. 4.4.6.1.3 (from 12 December 2026): only equipment under negative pressure and sources in pipes under 12.7 mm are excluded from the measurement and control programme for fugitive VOC emissions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b7d0adeac1d8b24afb47b304","versionStart":"2026-12-12","quote":"Het meet- en beheersprogramma van de subafdeling 4.4.6.2 is niet van toepassing op de volgende apparaten :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b7d0adeac1d8b24afb47b304","versionStart":"2026-12-12","quote":"1° apparaten op onderdruk;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b7d0adeac1d8b24afb47b304","versionStart":"2026-12-12","quote":"2° bronnen in leidingen met een diameter kleiner dan 0,5\" (12,7 mm);\n3° ..."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-631a246605ee14657d65d85c","versionStart":"2026-12-12","quote":"§1. De exploitant past een meet- en beheersprogramma toe om de fugitieve emissies van de ingedeelde inrichting of activiteit te bepalen en te beperken."},{"id":"e5","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-a32bfc223e58beb42af41ae2","versionStart":"2026-12-12","quote":"In artikel 4.4.6.1.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008, worden de volgende wijzigingen aangebracht:\n1° in punt 1° wordt het woord “onderdelen” vervangen door het woord “apparaten”;\n2° in punt 2° worden de woorden “en knelfittingen” opgeheven;\n3° punt 3° wordt opgeheven."},{"id":"e6","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-435db22208bd8b80c6a8ab43","versionStart":"2025-12-05","quote":"Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-ceddcd0fffaebd3ffd7df75a","versionStart":"2026-12-12","quote":"§8. In afwijking van paragraaf 4, 5, 6 en 7 volstaat voor technisch dichte apparaten, zoals gedefinieerd in hoofdstuk IV van bijlage 4.4.6, die bij dit besluit is gevoegd:\n1° een vijfjaarlijkse meting van alle bereikbare apparaten met EN 15446:2008 en van alle overige apparaten met EN 17628:2022 als de apparaten in contact komen met VOS die ingedeeld zijn als CMR 1A of 1B;\n2° een achtjaarlijkse meting van alle bereikbare apparaten met EN 15446:2008 en van alle overige apparaten met EN 17628:2022 als de apparaten in contact komen met andere VOS dan de VOS die zijn ingedeeld als CMR 1A of 1B."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-ebf8ca9e3255148ce6f38907","versionStart":"2026-12-12","quote":"(Apparaten als vermeld in artikel 4.4.6.1.3 hoeven niet meegerekend te worden.)"}],"actor":{"text":"Operator of a classified establishment or activity that must apply the measurement and control programme of subsection 4.4.6.2","evidenceIds":["e4"]},"action":{"text":"Need not include the listed equipment in the measurement and control programme of subsection 4.4.6.2 for fugitive VOC emissions.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Excluded: equipment under negative pressure (1°).","evidenceIds":["e2"]},{"text":"Excluded: sources in pipes with a diameter below 0.5 inch (12.7 mm) (2°).","evidenceIds":["e3"]},{"text":"The listed equipment also need not be counted when testing the emission threshold for the programme (annex 4.4.6, chapter I, 1°).","evidenceIds":["e8"]}],"exceptions":[{"text":"Technically tight equipment is no longer excluded (3° repealed). It falls under the programme with a lighter measurement frequency: every five years if in contact with VOC classified as CMR 1A or 1B, every eight years for other VOC (art. 4.4.6.2.3, § 8).","evidenceIds":["e3","e5","e7"]},{"text":"Compression fittings are no longer excluded as such.","evidenceIds":["e5"]}],"timing":[{"text":"This wording applies from 12 December 2026; the text sets no end date.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Pipe diameter below 0.5 inch (12.7 mm).","evidenceIds":["e3"]},{"text":"Technically tight equipment: measurement every five years (CMR 1A or 1B) or every eight years (other VOC).","evidenceIds":["e7"]}],"limitations":["Section 4.4.6 applies only above the emission thresholds of art. 4.4.6.1.1 (from 12 December 2026: more than 5 tonnes of fugitive VOC a year not classified as CMR 1A or 1B, or more than 1 tonne classified as CMR 1A or 1B), with its own exclusions. For the threshold test technically tight equipment has an emission factor of 0 (annex 4.4.6, chapter I, note 3).","A compression fitting in a pipe below 12.7 mm is still a source in such a pipe under 2°; that is a reading of the text, not an official statement. The decree of 12 September 2025 has no transitional rule for its art. 6: art. 100 sets one commencement date without distinguishing new and existing installations. When the first measurement of newly included equipment is due is not stated in the articles read.","Not relevant to a construction site as such. No executable rule.","LR7 improvement 2026-12-24: new record for the wording from 12 December 2026, split from lk-d2b6ca07-1fde-40c9-a50f-4e97c9e62d0f."],"lifecycle":{"state":"ACTIVE","reason":"Current wording since 12 December 2026."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e5","e6"],"note":"Art. 100 of the decree of 12 September 2025: arts. 4 to 19 enter into force on 12 December 2026."},"applicationUntil":{"status":"OPEN_ENDED"},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d2b6ca07-1fde-40c9-a50f-4e97c9e62d0f","evidenceIds":["e1","e5"],"note":"Wording from 12 December 2026."}],"applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Operator of a classified establishment or activity within section 4.4.6 of VLAREM II"],"activities":["Measurement and control of fugitive VOC emissions"],"evidenceIds":["e1","e4"],"limits":"Only establishments or activities above the emission thresholds of art. 4.4.6.1.1; not a rule for construction work as such."},"authorityType":"LEGISLATION"}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-5643bdb8cbc6e065d9db0004 (context by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08)

```text
§ 10. Waar regionale patronen van de invloed op ecosystemen worden beoordeeld, kan het gebruik van bio-indicatoren worden overwogen.
```

### flemish-vlarem-ii-1995 p-9b3b226dd85f0b82e7c5c31c (cited by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08)

```text
§ 11. In zones en agglomeraties waarin de informatie uit vaste meetstations wordt aangevuld met informatie uit andere bronnen, zoals emissie-inventarissen, indicatieve meetmethoden of luchtkwaliteitsmodellen, moet het aantal geïnstalleerde vaste meetstations en de ruimtelijke resolutie van andere technieken toereikend zijn om de concentraties van verontreinigende stoffen in de lucht overeenkomstig bijlage 2.5.8.3, deel I, en bijlage 2.5.8.4, deel I, te kunnen bepalen.
```

### flemish-vlarem-ii-1995 p-7c204d485572d8af7d416b79 (context by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08)

```text
§ 12. De kwaliteitsdoelstellingen voor de gegevens zijn vastgelegd in bijlage 2.5.8.4, deel I. Als voor de beoordeling gebruik wordt gemaakt van luchtkwaliteitsmodellen, is bijlage 2.5.8.4, deel II van toepassing.
```

### flemish-vlarem-ii-1995 p-6b841231ef82b75dd3b26f5c (cited by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
ART. 2.5.7.2. (vanaf 2007-03-16 tot 2026-12-10)
```

### flemish-vlarem-ii-1995 p-77d979216466d4be5f7825f1 (cited by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
§ 1. De Vlaamse Milieumaatschappij beoordeelt de luchtkwaliteit van arseen, cadmium, nikkel en benzo(a)pyreen op het gehele grondgebied.
```

### flemish-vlarem-ii-1995 p-5ba1469920d4069f263defc4 (context by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
§ 2. Meting overeenkomstig de criteria vermeld in § 7, is verplicht in de volgende zones :
1° zones en agglomeraties waar de niveaus tussen de bovenste en de onderste beoordelingsdrempel liggen, en
2° andere zones en agglomeraties waar de niveaus de bovenste beoordelingsdrempel overschrijden.
De metingen kunnen worden aangevuld met modellen die een adequaat niveau van informatie over de luchtkwaliteit bieden.
```

### flemish-vlarem-ii-1995 p-b31c1f705e8d840ec5d0accc (context by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
ART. 5.51.2.2. (vanaf 2006-08-01)
De gebruiker moet een bioveilig­heidsco­ördinator aanwijzen. De bioveiligheidsco­­­­­­­­­­­­­­­­­­­­­­­­­rdi­nator moet over de nodige bekwaamheden be­schikken om zijn taak uit te voeren en in het bijzon­der moet hij ervaring opgedaan hebben op het gebied van ingeperkt gebruik van GGO's en/of pathogene orga­nismen. De bioveilig­heidscoördinator moet over de nodige tijd en middelen beschikken om zijn taak uit te voeren.
De bioveiligheidscoördinator heeft de supervisie over de risico-evaluatie van het ingeperkt gebruik dat door de gebruikers uit­gevoerd wordt en hij coördineert de kennisgevingen of toelatingsaanvragen die in dit hoofd­stuk zijn omschreven.
Daarnaast heeft de bioveiligheidscoördinator nog als taak:
1° de opleiding te verzorgen van de personeelsleden die betrokken zijn bij het ingeperkt gebruik;
2° voor het afvalbeheer te zorgen;
3° erop toe te zien dat alle nodige maatregelen wor­den genomen als er zich een ongeval voordoet;
4° te waken over een kwaliteitsvolle registratie van de gegevens m.b.t. de gebruikte ggo's en of patho­genen;
5° toezicht te houden op de wijze van opslag van GGO's en/of pathogene organismen, het intern trans­port en de ontsmetting van de lokalen;
6° bedrijfsinspecties te organiseren en eraan deel te nemen;
7° te waken over het onderhoud en de controle van de apparatuur;
8° in het algemeen de bioveiligheid van de inrichting te verzekeren;
9° aan de gebruikers de nodige ondersteuning te bie­den;
10° supervisie te houden over het samenstellen van de
bioveiligheidsdossiers.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-70db2c298bb113deb83f12f6 (context by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
ART 26. (vanaf 2026-12-11)
Er wordt een artikel 2.5.2.5.2 in hetzelfde besluit ingevoegd dat luidt als volgt:
“Art. 2.5.2.5.2. Er wordt voor gezorgd dat de Europese Commissie informatie over de luchtkwaliteit ter beschikking wordt gesteld binnen de vereiste termijn conform de uitvoeringshandelingen, vermeld in artikel 23, §5, van richtlijn (EU) 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa, en ongeacht de naleving van de gegevenskwaliteitsdoelstellingen voor gegevensdekking, vermeld in punt B van bijlage 2.5.3.5, die bij dit besluit is gevoegd.
Met het oog op de toetsing aan de grenswaarden, de streefwaarden, de verplichtingen om de gemiddelde blootstelling te verminderen en de kritieke niveaus, wordt de informatie, vermeld in het eerste lid, uiterlijk negen maanden na het einde van elk kalenderjaar ter beschikking van de Europese Commissie gesteld. De informatie bevat de volgende elementen:
1° de wijzigingen die dat jaar zijn aangebracht in de lijst en de afbakening van zones of territoriale eenheden voor gemiddelde blootstelling die met toepassing van artikel 2.5.2.1.4. zijn vastgesteld;
2° de lijst van zones en territoriale eenheden voor gemiddelde blootstelling en de beoordeelde niveaus van verontreinigende stoffen;
3° voor zones waarin de niveaus van een of meer verontreinigende stoffen hoger zijn dan de grenswaarden, streefwaarden of kritieke niveaus en voor territoriale eenheden voor gemiddelde blootstelling waar de niveaus van een of meer verontreinigende stoffen hoger zijn dan het niveau dat wordt bepaald door de verplichtingen om de gemiddelde blootstelling te verminderen:
a) de data waarop en de perioden waarin die niveaus zijn geconstateerd;
b) als dat van toepassing is, een beoordeling over de bijdragen aan de beoordeelde niveaus van natuurlijke bronnen en opgewervelde deeltjes nadat in de winter zand en zout op de wegen gestrooid zijn, zoals bezorgd aan de Europese Commissie met toepassing van artikel 2.5.2.3.5 en 2.5.2.3.6.
Er wordt aan de Europese Commissie conform het eerste lid informatie meegedeeld over de geregistreerde niveaus en de duur van de perioden waarin de alarmdrempel of de informatiedrempel is overschreden.
De informatie, vermeld in punt D van bijlage 2.5.3.4, die bij dit besluit is gevoegd, wordt aan de Europese Commissie binnen negentig dagen nadat de Europese Commissie daarom verzocht heeft verstrekt.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-567b2133b12a2204ce04e989 (cited by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
ART 27. (vanaf 2026-12-11)
In hetzelfde besluit, het laatst gewijzigd bij het ministerieel besluit van 29 april 2025, wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b6421ecf9b4749c9fd9549ba (context by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
ART 28. (vanaf 2026-12-11)
Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1b5eccc219bc1d84c8d68e02 (context by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
ART. 2.5.7.1. (vanaf 2026-12-11)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-018674a62175db22b9194c5e (cited by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
ART. 2.5.7.2. (vanaf 2026-12-11)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-01122f07750f2c9e22235b53 (context by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
ART. 2.5.7.3. (vanaf 2026-12-11)
...
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-a9fd5158-164d-4a18-a035-893ac9e62d1a, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-a9fd5158-164d-4a18-a035-893ac9e62d1a, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-a9fd5158-164d-4a18-a035-893ac9e62d1a, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-b1e126b27e67b820ceeb786f (cited by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
§ 8. Om de bijdrage van benzo(a)pyreen in de lucht te beoordelen, wordt gezorgd voor de monitoring van andere relevante polycyclische aromatische koolwaterstoffen op een beperkt aantal meetpunten. Die verbindingen omvatten ten minste benzo(a)antraceen, benzo(b)fluorantheen, benzo(j)fluorantheen, benzo(k)fluorantheen, indeno(1,2,3-cd)pyreen en dibenzo(a,h)antraceen. Meetpunten voor die polycyclische aromatische koolwaterstoffen worden op dezelfde locatie geplaatst als de monsternemingspunten voor benzo(a)pyreen en moeten zo worden geselecteerd dat geografische variatie en lange termijntendensen kunnen worden vastgesteld. Bijlage 2.5.8.3, delen I, II en III zijn van toepassing.
```

### flemish-vlarem-ii-1995 p-9642efeb90cb5f3c0ad844b8 (cited by lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08, lk-b1e126b2-7e67-4820-beeb-786fb8d51c06)

```text
§ 9. Ongeacht de concentratieniveaus moet voor achtergrondwaarden een monsternemingspunt worden geïnstalleerd voor de indicatieve meting in de lucht van arseen, cadmium, totaal gasvormig kwik, nikkel, benzo(a)pyreen en de overige polycyclische aromatische koolwaterstofverbindingen, vermeld in § 8 en van de totale depositie van arseen, cadmium, kwik, nikkel, benzo(a)pyreen en de overige polycyclische aromatische koolwaterstoffen vermeld in § 8. Er wordt ten minste één meetstation geplaatst. Er mogen met onderlinge instemming en overeenkomstig richtsnoeren van de Europese Commissie, een of meer gemeenschappelijke meetstations geplaatst worden die naburige zones in aangrenzende landen bestrijken om de nodige ruimtelijke resolutie (1 station per 100.000 km2) te verkrijgen. De meting van tweewaardig kwik in deeltjes en als gas wordt aanbevolen. Waar dat nuttig is, moet de monitoring worden gecoördineerd met de monitoringstrategie en het meetprogramma van het Programma voor samenwerking inzake de bewaking en de evaluatie van het transport van luchtverontreinigende stoffen over lange afstand in Europa (European Monitoring and Evaluation of Pollutants, EMEP). De monsternemingspunten voor die verontreinigende stoffen moeten zo worden geselecteerd dat geografische variatie en lange termijntendensen kunnen worden vastgesteld. Bijlage 2.5.8.3, delen I, II en III zijn van toepassing.
```

### flemish-vlarem-ii-1995 p-ddc4f4c72987aa3a19f3bdd8 (context by lk-a9fd5158-164d-4a18-a035-893ac9e62d1a)

```text
ART. 6.5.6.6. (vanaf 2011-01-01)
...
```

### flemish-vlarem-ii-1995 p-a9fd5158164d1a184035893a (cited by lk-a9fd5158-164d-4a18-a035-893ac9e62d1a)

```text
ART. 2.5.2.1.1. (vanaf 2011-02-24 tot 2026-12-10)
Deze afdeling voorziet in de omzetting van Richtlijn 2008/50/EG van het Europees Parlement en de Raad van 21 mei 2008 betreffende de luchtkwaliteit en schonere lucht voor Europa.
```

### flemish-vlarem-ii-1995 p-984d1de241e73734893cbbf7 (context by lk-a9fd5158-164d-4a18-a035-893ac9e62d1a)

```text
ART. 2.5.2.1.2. (vanaf 2011-02-24 tot 2026-12-10)
Deze afdeling voorziet in maatregelen die erop gericht zijn :
1° doelstellingen voor de luchtkwaliteit te omschrijven en vast te stellen met als doel de schadelijke gevolgen voor de menselijke gezondheid en het milieu als geheel te vermijden, te voorkomen of te verminderen;
2° de luchtkwaliteit op basis van gemeenschappelijke methoden en criteria te beoordelen;
3° gegevens over de luchtkwaliteit te verkrijgen, om luchtverontreiniging en hinder te helpen bestrijden en de langetermijntrends en -verbeteringen die het gevolg zijn van maatregelen, te bewaken;
4° ervoor te zorgen dat de gegevens over de luchtkwaliteit aan de bevolking ter beschikking worden gesteld;
5° de goede luchtkwaliteit in stand te houden, en die in andere gevallen te verbeteren;
6° een verhoogde samenwerking tussen de lidstaten van de Europese Unie bij de vermindering van de luchtverontreiniging te bevorderen.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b941a2d4822eb027685c83ba (context by lk-a9fd5158-164d-4a18-a035-893ac9e62d1a)

```text
ART 2. (vanaf 2026-12-11)
In artikel 2.5.1.1, §1, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, gewijzigd bij de besluiten van de Vlaamse Regering van 18 januari 2002 en 14 januari 2011, wordt de zinsnede “bijlage 2.5.1, 2.5.3 en 2.5.8” vervangen door de zinsnede “bijlage 2.5.1 en 2.5.3”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-91ed91276f3e9445e55e6270 (cited by lk-a9fd5158-164d-4a18-a035-893ac9e62d1a)

```text
ART 3. (vanaf 2026-12-11)
In artikel 2.5.2.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Deze afdeling voorziet in de gedeeltelijke omzetting van Richtlijn 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa.
Deze afdeling bevat bepalingen inzake luchtkwaliteit die bijdragen tot het terugbrengen van de luchtverontreiniging tot nul, zodat de luchtkwaliteit in Vlaanderen geleidelijk wordt verbeterd tot zij niveaus bereikt die niet langer als schadelijk voor de gezondheid van de mens, de natuurlijke ecosystemen en de biodiversiteit worden beschouwd, zoals bepaald door de beste beschikbare en meest recente wetenschappelijke inzichten, en om zo te helpen uiterlijk in 2050 een gifvrij milieu te verwezenlijken.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-a393e45508288ca90de2462e (context by lk-a9fd5158-164d-4a18-a035-893ac9e62d1a)

```text
ART 4. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dffde2ef1225cdc00b7a3de4 (context by lk-a9fd5158-164d-4a18-a035-893ac9e62d1a)

```text
§ 5. ...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-7d7251b4d8ee484d52e46315 (cited by lk-a9fd5158-164d-4a18-a035-893ac9e62d1a)

```text
ART. 2.5.2.1.1. (vanaf 2026-12-11)
Deze afdeling voorziet in de gedeeltelijke omzetting van Richtlijn 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa.
Deze afdeling bevat bepalingen inzake luchtkwaliteit die bijdragen tot het terugbrengen van de luchtverontreiniging tot nul, zodat de luchtkwaliteit in Vlaanderen geleidelijk wordt verbeterd tot zij niveaus bereikt die niet langer als schadelijk voor de gezondheid van de mens, de natuurlijke ecosystemen en de biodiversiteit worden beschouwd, zoals bepaald door de beste beschikbare en meest recente wetenschappelijke inzichten, en om zo te helpen uiterlijk in 2050 een gifvrij milieu te verwezenlijken.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cdd4e8e08a4a42d15ba46bd4 (context by lk-a9fd5158-164d-4a18-a035-893ac9e62d1a)

```text
ART. 2.5.2.1.2. (vanaf 2026-12-11)
Deze afdeling voorziet in bepalingen met oog op:
1° de definiëring en vastlegging van doelstellingen voor de luchtkwaliteit die bedoeld zijn om de schadelijke gevolgen voor de gezondheid van de mens en het milieu te vermijden, te voorkomen of te verminderen;
2° de vaststelling van gemeenschappelijke methoden en criteria om de luchtkwaliteit te beoordelen;
3° de monitoring van de huidige luchtkwaliteit en de langetermijntrends van de luchtkwaliteit, alsook van de gevolgen van maatregelen voor de luchtkwaliteit;
4° de waarborging dat de gegevens over de luchtkwaliteit vergelijkbaar zijn in de hele Europese Unie en aan de bevolking ter beschikking worden gesteld;
5° het behoud van de luchtkwaliteit waar zij goed is en de verbetering daarvan in andere gevallen;
6° de bevordering van een verhoogde samenwerking tussen het Vlaams gewest, de andere gewesten binnen België en de andere lidstaten en hun bevoegde autoriteiten en organen bij de vermindering van de luchtverontreiniging.
```

### flemish-vlarem-ii-1995 p-e65287e7ce3b922544909e40 (cited by lk-b1e126b2-7e67-4820-beeb-786fb8d51c06, lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
§ 7. De criteria voor de bepaling van de plaats van de monsternemingspunten waar de concentraties arseen, cadmium, nikkel en benzo(a)pyreen in de lucht worden gemeten om te beoordelen of de streefwaarden worden nageleefd, zijn vermeld in bijlage 2.5.8.3, deel I en II. Het minimumaantal monsternemingspunten voor vaste metingen van de concentraties van elke verontreinigende stof is vastgesteld in bijlage 2.5.8.3, deel IV. De monsternemingspunten worden geïnstalleerd in elke zone of agglomeratie waar metingen moeten worden uitgevoerd als vaste metingen de enige bron van gegevens zijn over de concentraties binnen die zone of agglomeratie.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2, lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2, lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
ART. 1.1.2. (vanaf 2026-12-12)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2, lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-fd04dca2c0b1e71653676c50 (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
2° open zwemgelegenheden en zones voor waterrecreatie: de vijvers, meren en niet-openbare waterlopen, met uitzondering van zeebadzones, waar een of meer van de volgende activiteiten worden beoefend: zwemmen, duiken, windsurfen, waterskiën;
3° vers water: het water dat voldoet aan de microbiologische parameters in de volgende tabel. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de akte van melding kunnen op advies van de afdeling, bevoegd voor het toezicht op de volksgezondheid, bijkomende kwaliteitseisen worden opgelegd.
parameter | parameterwaarde
Escherichia coli | 0/100 ml
enterokokken | 0/100 ml
4° toezichthoudend persoon: elke persoon die de exploitant op een bepaald ogenblik aangewezen heeft is voor het toezicht op de veiligheid van de baders (redders en toezichters);
5° toezichter: een toezichthoudend persoon die geen redder is en die, als de veiligheid van de baders in het gedrang komt, de aanwezige redder waarschuwt;
6° vrije zwemzone: oppervlaktewater dat niet specifiek voor het zwemmen is ingericht, maar waar zonder toezicht gezwommen kan en mag worden, of inrichtingen als vermeld in de rubriek 32.8.2 van bijlage 1, die bij dit besluit is gevoegd, waar buiten de openingsuren zonder toezicht gezwommen kan en mag worden.
OMLOPEN VOOR MOTORVOERTUIGEN (afdeling 5.32.10.)
- "omloop": de in niet gesloten ruimten en niet op de openbare weg of openbare waterweg gelegen terreinen of wateren, of gedeelten van terreinen of wateren, waarop snelheidswedstrijden, hinderniswedstrijden, testritten, oefenritten of an-der recreatief gebruik van motorvoertuigen plaatsvindt;
- "stilte-behoevende inrichting": verplegingsinrichting, bejaardentehuis, wetenschappelijke en onderwijsinrichting, cultureel centrum, openbare bibliotheek of museum, in gebruik tijdens de exploitatie van een omloop voor motorvoer-tuigen;
- "natuurreservaat, natuurpark, bosreservaat": de gebieden als bedoeld in artikel 13 van het koninklijk besluit van 28 de-cember 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen, als bedoeld in het Bosdecreet van 13 juli 1990 en als bedoeld in de wet van 12 juli 1973 op het natuurbehoud.
DIGITALE BIOSCOPEN (afdeling 5.32.5bis)
1° "digitale bioscoop" : een inrichting waar als hoofdactiviteit beelden op een scherm worden geprojecteerd met behulp van een digitale cinema projector en geluiden worden weergegeven met behulp van een digitale cinema audio processor;
2° "geluidzorgsysteem" : de geschreven en voor het publiek toegankelijke regels en richtlijnen met betrekking tot het uitbaten en het onderhouden van een digitale bioscoop met het oog op de zorg voor het geluid en het beheersen van de geluidsniveaus in de bioscoop, met inbegrip van de toepasselijke in de sector geldende standaarden en de bij de betrokken beroepscategorie algemeen aanvaarde regels van goed vakmanschap.
HIPPOTHERAPIE
1° hippotherapie : het doelgericht therapeutisch (be)handelen met het paard als medium.
DEFINITIES OPPERVLAKTEWATER- EN GRONDWATERBESCHERMING (INTEGRAAL WATERBELEID) (Hoofdstukken 2.3., 4.2., 5.3. en 6.2. (oppervlaktewater) en 2.4., 4.3., 5.52., 5.53., 5.54., 5.55 en 6.9 (grondwater))
INTEGRAAL WATERBELEID
(EG-richtlijn 2000/60/EG van 23 oktober 2000 tot vaststelling van een kader voor communautaire maatregelen betreffende het waterbeleid)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4b1ad2f235ecee5f845fb190 (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2, lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
De begrippen en definities, vermeld in artikel 1.1.3, § 2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de definities, vermeld in artikel 2 van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer zijn ook van toepassing op dit besluit.
ALGEMEEN
- "estuarium": het overgangsgebied aan de monding van een rivier, tussen zoet water en kustwateren;
- "hemelwater": verzamelnaam voor regen, sneeuw en hagel, met inbegrip van dooiwater;
- "bemalingswater": opgepompt grond- en bodemwater bij een bemaling;
- "bodemwater": het water aanwezig in de onverzadigde zone tussen het aardoppervlak en de grondwatertafel;
- "lozing van afvalwater": de emissie van afvalwater door daartoe bestemde afvoerkanalen;
- "gewone oppervlaktewateren": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;
- "openbare riolering": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;
- "gescheiden riolering": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;
- "collector(en)": de bovengemeentelijke openbare leidingen die bestemd zijn om de openbare riolering te verbinden met een openbare afvalwaterzuiveringsinstallatie en die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "openbare afvalwaterzuiveringsinstallatie": een openbare installatie waarin afvalwater wordt gezuiverd; hiermee worden gelijkgesteld de installaties die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "kunstmatige afvoerweg voor hemelwater": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;
- "'individuele voorbehandelingsinstallatie' : septische putten of gelijkaardige inrichtingen voor de behandeling van huishoudelijk afvalwater ter verwijdering van vetstoffen, bezinkbare en drijvende stoffen;
- "septisch materiaal: bijzondere afvalstoffen afkomstig van septische putten resulterend uit bezinkingsprocessen en biologische omzettingsprocessen;
- "eutrofiëring": aanrijking van het oppervlaktewater door voedingsstoffen, vooral stikstof- en fosforverbindingen, die leidt tot een versnelde groei van algen en hogere plantaardige levensvormen met als gevolg een ongewenste verstoring van het evenwicht tussen de verschillende in het water aanwezige organismen en verslechtering van de waterkwaliteit;
- "sanering" :
het ondernemen van alle acties nodig voor de organisatie en de uitvoering van het opvangen, transporteren, collecteren en zuiveren van afvalwater;
- "het centrale gebied" :
het deel van het gemeentelijke grondgebied dat geheel of gedeeltelijk deel uitmaakt van een of meer agglomeraties;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-1d3508299b3281f11d303abd (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2, lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
```

### flemish-vlarem-ii-1995 p-211c61e48fc39e90f116888e (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
6° vrije zwemzone: oppervlaktewater dat niet specifiek voor het zwemmen is ingericht, maar waar zonder toezicht gezwommen kan en mag worden, of inrichtingen als vermeld in de rubriek 32.8.2 van bijlage 1, die bij dit besluit is gevoegd, waar buiten de openingsuren zonder toezicht gezwommen kan en mag worden.
OMLOPEN VOOR MOTORVOERTUIGEN (afdeling 5.32.10.)
- "omloop": de in niet gesloten ruimten en niet op de openbare weg of openbare waterweg gelegen terreinen of wateren, of gedeelten van terreinen of wateren, waarop snelheidswedstrijden, hinderniswedstrijden, testritten, oefenritten of an-der recreatief gebruik van motorvoertuigen plaatsvindt;
- "stilte-behoevende inrichting": verplegingsinrichting, bejaardentehuis, wetenschappelijke en onderwijsinrichting, cultureel centrum, openbare bibliotheek of museum, in gebruik tijdens de exploitatie van een omloop voor motorvoer-tuigen;
- "natuurreservaat, natuurpark, bosreservaat": de gebieden als bedoeld in artikel 13 van het koninklijk besluit van 28 de-cember 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen, als bedoeld in het Bosdecreet van 13 juli 1990 en als bedoeld in de wet van 12 juli 1973 op het natuurbehoud.
DIGITALE BIOSCOPEN (afdeling 5.32.5bis)
1° "digitale bioscoop" : een inrichting waar als hoofdactiviteit beelden op een scherm worden geprojecteerd met behulp van een digitale cinema projector en geluiden worden weergegeven met behulp van een digitale cinema audio processor;
2° "geluidzorgsysteem" : de geschreven en voor het publiek toegankelijke regels en richtlijnen met betrekking tot het uitbaten en het onderhouden van een digitale bioscoop met het oog op de zorg voor het geluid en het beheersen van de geluidsniveaus in de bioscoop, met inbegrip van de toepasselijke in de sector geldende standaarden en de bij de betrokken beroepscategorie algemeen aanvaarde regels van goed vakmanschap.
HIPPOTHERAPIE
1° hippotherapie : het doelgericht therapeutisch (be)handelen met het paard als medium.
DEFINITIES OPPERVLAKTEWATER- EN GRONDWATERBESCHERMING (INTEGRAAL WATERBELEID) (Hoofdstukken 2.3., 4.2., 5.3. en 6.2. (oppervlaktewater) en 2.4., 4.3., 5.52., 5.53., 5.54., 5.55 en 6.9 (grondwater))
INTEGRAAL WATERBELEID
(EG-richtlijn 2000/60/EG van 23 oktober 2000 tot vaststelling van een kader voor communautaire maatregelen betreffende het waterbeleid)
De begrippen en definities, vermeld in artikel 1.1.3, § 2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de definities, vermeld in artikel 2 van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer zijn ook van toepassing op dit besluit.
ALGEMEEN
- "estuarium": het overgangsgebied aan de monding van een rivier, tussen zoet water en kustwateren;
- "hemelwater": verzamelnaam voor regen, sneeuw en hagel, met inbegrip van dooiwater;
- "bemalingswater": opgepompt grond- en bodemwater bij een bemaling;
- "bodemwater": het water aanwezig in de onverzadigde zone tussen het aardoppervlak en de grondwatertafel;
- "lozing van afvalwater": de emissie van afvalwater door daartoe bestemde afvoerkanalen;
```

### flemish-vlarem-ii-1995 p-fa5f1909fafb810eaaf34cf6 (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2, lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
- "gewone oppervlaktewateren": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;
- "openbare riolering": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;
- "gescheiden riolering": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;
- "collector(en)": de bovengemeentelijke openbare leidingen die bestemd zijn om de openbare riolering te verbinden met een openbare afvalwaterzuiveringsinstallatie en die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "openbare afvalwaterzuiveringsinstallatie": een openbare installatie waarin afvalwater wordt gezuiverd; hiermee worden gelijkgesteld de installaties die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "kunstmatige afvoerweg voor hemelwater": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;
- "'individuele voorbehandelingsinstallatie' : septische putten of gelijkaardige inrichtingen voor de behandeling van huishoudelijk afvalwater ter verwijdering van vetstoffen, bezinkbare en drijvende stoffen;
- "septisch materiaal: bijzondere afvalstoffen afkomstig van septische putten resulterend uit bezinkingsprocessen en biologische omzettingsprocessen;
- "eutrofiëring": aanrijking van het oppervlaktewater door voedingsstoffen, vooral stikstof- en fosforverbindingen, die leidt tot een versnelde groei van algen en hogere plantaardige levensvormen met als gevolg een ongewenste verstoring van het evenwicht tussen de verschillende in het water aanwezige organismen en verslechtering van de waterkwaliteit;
- "sanering" :
het ondernemen van alle acties nodig voor de organisatie en de uitvoering van het opvangen, transporteren, collecteren en zuiveren van afvalwater;
- "het centrale gebied" :
het deel van het gemeentelijke grondgebied dat geheel of gedeeltelijk deel uitmaakt van een of meer agglomeraties;
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
```

### flemish-vlarem-ii-1995 p-447ba3d0307c36d2eeb1000f (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2, lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-4e3619dafd4acb891319edc3 (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
parameter | parameterwaarde
Escherichia coli | 0/100 ml
enterokokken | 0/100 ml
4° toezichthoudend persoon: elke persoon die de exploitant op een bepaald ogenblik aangewezen heeft is voor het toezicht op de veiligheid van de baders (redders en toezichters);
5° toezichter: een toezichthoudend persoon die geen redder is en die, als de veiligheid van de baders in het gedrang komt, de aanwezige redder waarschuwt;
6° vrije zwemzone: oppervlaktewater dat niet specifiek voor het zwemmen is ingericht, maar waar zonder toezicht gezwommen kan en mag worden, of inrichtingen als vermeld in de rubriek 32.8.2 van bijlage 1, die bij dit besluit is gevoegd, waar buiten de openingsuren zonder toezicht gezwommen kan en mag worden.
OMLOPEN VOOR MOTORVOERTUIGEN (afdeling 5.32.10.)
- "omloop": de in niet gesloten ruimten en niet op de openbare weg of openbare waterweg gelegen terreinen of wateren, of gedeelten van terreinen of wateren, waarop snelheidswedstrijden, hinderniswedstrijden, testritten, oefenritten of an-der recreatief gebruik van motorvoertuigen plaatsvindt;
- "stilte-behoevende inrichting": verplegingsinrichting, bejaardentehuis, wetenschappelijke en onderwijsinrichting, cultureel centrum, openbare bibliotheek of museum, in gebruik tijdens de exploitatie van een omloop voor motorvoer-tuigen;
- "natuurreservaat, natuurpark, bosreservaat": de gebieden als bedoeld in artikel 13 van het koninklijk besluit van 28 de-cember 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen, als bedoeld in het Bosdecreet van 13 juli 1990 en als bedoeld in de wet van 12 juli 1973 op het natuurbehoud.
DIGITALE BIOSCOPEN (afdeling 5.32.5bis)
1° "digitale bioscoop" : een inrichting waar als hoofdactiviteit beelden op een scherm worden geprojecteerd met behulp van een digitale cinema projector en geluiden worden weergegeven met behulp van een digitale cinema audio processor;
2° "geluidzorgsysteem" : de geschreven en voor het publiek toegankelijke regels en richtlijnen met betrekking tot het uitbaten en het onderhouden van een digitale bioscoop met het oog op de zorg voor het geluid en het beheersen van de geluidsniveaus in de bioscoop, met inbegrip van de toepasselijke in de sector geldende standaarden en de bij de betrokken beroepscategorie algemeen aanvaarde regels van goed vakmanschap.
HIPPOTHERAPIE
1° hippotherapie : het doelgericht therapeutisch (be)handelen met het paard als medium.
DEFINITIES OPPERVLAKTEWATER- EN GRONDWATERBESCHERMING (INTEGRAAL WATERBELEID) (Hoofdstukken 2.3., 4.2., 5.3. en 6.2. (oppervlaktewater) en 2.4., 4.3., 5.52., 5.53., 5.54., 5.55 en 6.9 (grondwater))
INTEGRAAL WATERBELEID
(EG-richtlijn 2000/60/EG van 23 oktober 2000 tot vaststelling van een kader voor communautaire maatregelen betreffende het waterbeleid)
De begrippen en definities, vermeld in artikel 1.1.3, § 2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de definities, vermeld in artikel 2 van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer zijn ook van toepassing op dit besluit.
ALGEMEEN
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-ed299257eba36b99343b7ab7 (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2, lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
- "estuarium": het overgangsgebied aan de monding van een rivier, tussen zoet water en kustwateren;
- "hemelwater": verzamelnaam voor regen, sneeuw en hagel, met inbegrip van dooiwater;
- "bemalingswater": opgepompt grond- en bodemwater bij een bemaling;
- "bodemwater": het water aanwezig in de onverzadigde zone tussen het aardoppervlak en de grondwatertafel;
- "lozing van afvalwater": de emissie van afvalwater door daartoe bestemde afvoerkanalen;
- "gewone oppervlaktewateren": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;
- "openbare riolering": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;
- "gescheiden riolering": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;
- "collector(en)": de bovengemeentelijke openbare leidingen die bestemd zijn om de openbare riolering te verbinden met een openbare afvalwaterzuiveringsinstallatie en die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "openbare afvalwaterzuiveringsinstallatie": een openbare installatie waarin afvalwater wordt gezuiverd; hiermee worden gelijkgesteld de installaties die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "kunstmatige afvoerweg voor hemelwater": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;
- "'individuele voorbehandelingsinstallatie' : septische putten of gelijkaardige inrichtingen voor de behandeling van huishoudelijk afvalwater ter verwijdering van vetstoffen, bezinkbare en drijvende stoffen;
- "septisch materiaal: bijzondere afvalstoffen afkomstig van septische putten resulterend uit bezinkingsprocessen en biologische omzettingsprocessen;
- "eutrofiëring": aanrijking van het oppervlaktewater door voedingsstoffen, vooral stikstof- en fosforverbindingen, die leidt tot een versnelde groei van algen en hogere plantaardige levensvormen met als gevolg een ongewenste verstoring van het evenwicht tussen de verschillende in het water aanwezige organismen en verslechtering van de waterkwaliteit;
- "sanering" :
het ondernemen van alle acties nodig voor de organisatie en de uitvoering van het opvangen, transporteren, collecteren en zuiveren van afvalwater;
- "het centrale gebied" :
het deel van het gemeentelijke grondgebied dat geheel of gedeeltelijk deel uitmaakt van een of meer agglomeraties;
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-55b3df298cf7a2ab5c2b3516 (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2, lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
```

### flemish-vlarem-ii-1995 p-4a30d9fa6b37e3d2e557c4bb (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
45.16. | De bewerking en verwerking, behalve het uitsluitend verpakken, van de volgende grondstoffen, al dan niet eerder bewerkt of onbewerkt, voor de fabricage van levensmiddelen of voeder van :
1° | uitsluitend dierlijke grondstoffen (andere dan uitsluitend melk) met een productiecapaciteit van meer dan 75 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
2° | uitsluitend plantaardige grondstoffen met een productiecapaciteit van meer dan:
a) 300 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
b) 600 ton per dag eindproducten als de installatie gedurende een periode van niet meer dan 90 opeenvolgende dagen in om het even welk jaar in bedrijf is | 1 | M,X | A | M1 | O,S
3° | dierlijke en plantaardige grondstoffen, zowel in gecombineerde als in afzonderlijke producten. Deze rubriek is van toepassing indien de productiecapaciteit in ton per dag één van de volgende drempels overschrijdt: | 1 | X | A
- 75 als A gelijk is aan of hoger is dan 10,
- [300- (22,5 x A)] in alle andere gevallen, waarin "A" het aandeel dierlijk materiaal is (in gewichtspercentage) van de productiecapaciteit in eindproducten. De verpakking is niet inbegrepen in het eindgewicht van het product. Deze onderafdeling is niet van toepassing als de grondstof uitsluitend melk is. (voetnoot C zie achteraan bijlage 1)
45.17. | [...]
45.18. | dierlijke bijproducten als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen De bewerking en verwerking van dierlijke mest vallen onder de toepassing van rubriek 28.3. Voor de toepassing van deze subrubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011.
1° | op- en overslag van dierlijke bijproducten | 3
2° | opslag en activiteiten van:
| a) | categorie 3-materiaal | 2 | G,T
| b) | categorie 2-materiaal | 1 | G,M,T | B | M2
| c) | categorie 1-materiaal | 1 | G,M,T | A | M2
[RP1]Hoe verhoudt zich dit tot de installatie?
```

### flemish-vlarem-ii-1995 p-48da6d7684e6d9148a1ac489 (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995 p-1d26ed08da7f0a08e7467395 (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995 p-34cb58e4732a81f60046268c (cited by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
§ 2. In elke zone of agglomeratie waar vaste metingen de enige gegevensbron zijn ter beoordeling van de luchtkwaliteit, mag het aantal bemonsteringspunten voor elke verontreinigende stof in kwestie niet kleiner zijn dan het minimumaantal bemonsteringspunten, vermeld in bijlage 2.5.3.5, deel A.
```

### flemish-vlarem-ii-1995 p-c87ef202e8b4fb634a02091b (cited by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
§ 3. In zones en agglomeraties waar de gegevens van bemonsteringspunten voor vaste metingen worden aangevuld met door modellering of indicatieve metingen verkregen gegevens, mag het totale aantal bemonsteringspunten, vermeld in bijlage 2.5.3.5, deel A, met ten hoogste 50 % worden verminderd, als aan de volgende voorwaarden is voldaan :
1° de aanvullende methoden leveren voldoende gegevens op ter beoordeling van de luchtkwaliteit ten aanzien van grenswaarden of alarmdrempels, alsook adequate gegevens voor de bevolking;
2° het aantal op te richten bemonsteringspunten en de ruimtelijke resolutie van de andere technieken volstaan om de concentratie van de verontreinigende stof in kwestie vast te stellen overeenkomstig de gegevenskwaliteitsdoelstellingen, vermeld in bijlage 2.5.3.1, deel A, en maken beoordelingsresultaten mogelijk die voldoen aan de criteria, vermeld in bijlage 2.5.3.1, deel B.
De resultaten van modellering of indicatieve metingen worden in aanmerking genomen bij de beoordeling van de luchtkwaliteit ten opzichte van de grenswaarden.
```

### flemish-vlarem-ii-1995 p-16ec04da7077d9d30eb5bc61 (context by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
ART. 2.5.2.2.4. (vanaf 2011-02-24 tot 2026-12-10)
De referentiemeetmethoden en -criteria, vermeld in bijlage 2.5.3.6, delen A en C, worden toegepast.
Onder de voorwaarden, vermeld in bijlage 2.5.3.6, deel B, mogen andere meetmethoden worden gebruikt.
```

### flemish-vlarem-ii-1995 p-1cb871ffc6e03d921bd686c8 (context by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
ART. 2.5.2.1.3. (vanaf 2021-01-01 tot 2026-12-10)
```

### flemish-vlarem-ii-1995 p-f9043ceaf177874cb2486cca (cited by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
§ 1. De volgende instanties en organen zijn bevoegd voor de uitvoering van de afdeling 2.5.2 :
1° de Vlaamse Milieumaatschappij is belast met :
a) de beoordeling van de luchtkwaliteit;
b) het verzekeren van de nauwkeurigheid van de metingen;
c) de analyse van de beoordelingsmethoden;
d) de samenwerking met de andere lidstaten en de Europese Commissie rond beoordeling van de luchtkwaliteit en kwaliteitsborging van meetmethoden;
e) het voorstellen van maatregelen, luchtkwaliteitsplannen en kortetermijnactieplannen om de luchtkwaliteit te verbeteren aan de Vlaamse minister;
f) de samenwerking met de andere lidstaten en de Europese Commissie;
2° de Intergewestelijke Cel voor het Leefmilieu, vermeld in artikel 6 van de samenwerkingsovereenkomst tussen het Brusselse, Vlaamse en Waalse Gewest van 18 mei 1994 inzake het toezicht op emissies in de lucht en op de structurering van de gegevens, is belast met :
a) de coördinatie van de rapporteringen aan de Europese Commissie;
b) de coördinatie van eventuele door de Europese Commissie georganiseerde communautaire kwaliteitsborgingsprogramma's;
3° ...
4° de Vlaamse minister is belast met :
a) het voorleggen van maatregelen, luchtkwaliteitsplannen en kortetermijnactieplannen ter verbetering van de luchtkwaliteit aan de Vlaamse Regering;
b) de erkenning van de meetsystemen (methoden, apparaten, netwerken en laboratoria).
De bevoegde instanties en organen, vermeld in het eerste lid voldoen, indien van toepassing, aan de bepalingen van bijlage 2.5.3.1, deel C.
```

### flemish-vlarem-ii-1995 p-b7651dceecb09734a2f2faaf (context by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
§ 2. ....
```

### flemish-vlarem-ii-1995 p-c5fd037c9de0b619b1c855e4 (context by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
§ 5. Naast de beoordelingen, vermeld in paragraaf 2, 3 en 4, worden metingen uitgevoerd op achtergrondlocaties op het platteland, die zich op een zekere afstand van belangrijke bronnen van luchtverontreiniging bevinden. Die metingen leveren ten minste gegevens op over de totale massaconcentratie en de concentraties van de chemische samenstellingen van fijne zwevende deeltjes (PM2,5) in termen van het jaargemiddelde, en ze worden uitgevoerd overeenkomstig de volgende criteria :
1° er wordt per 100.000 km2 een bemonsteringspunt opgericht;
2° er is ten minste één meetstation of er mogen, bij onderlinge afspraak met aangrenzende landen, één of meer gemeenschappelijke meetstations opgericht worden die de relevante naburige zones bestrijken, om de vereiste ruimtelijke resolutie te garanderen;
3° indien van toepassing, wordt de bewaking gecoördineerd met de bewakingsstrategie en het meetprogramma van het Samenwerkingsprogramma voor de bewaking en evaluatie van het transport van luchtverontreinigende stoffen over lange afstand in Europa (EMEP);
4° deel A en C van bijlage 2.5.3.1 zijn van toepassing op de gegevenskwaliteitsdoelstellingen voor metingen van massaconcentraties van zwevende deeltjes, en bijlage 2.5.3.4 is in haar geheel van toepassing.
De Vlaamse Milieumaatschappij informeert via de geëigende kanalen de Europese Commissie over de meetmethoden die worden gebruikt om de chemische samenstelling van fijne zwevende deeltjes (PM2,5) te meten.
```

### flemish-vlarem-ii-1995 p-cccafd86058eee5903f1e9c1 (cited by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
ART. 2.5.2.2.3. (vanaf 2011-02-24 tot 2026-12-10)
```

### flemish-vlarem-ii-1995 p-7e3dba5f1ec56301cf6cc11c (cited by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
§ 1. De plaats van de bemonsteringspunten voor de meting van zwaveldioxide, stikstofdioxide en stikstofoxiden, zwevende deeltjes (PM10 en PM2,5), lood, benzeen en koolmonoxide in de lucht wordt bepaald overeenkomstig de criteria, vermeld in bijlage 2.5.3.3.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-22668f29f30c05a0f504eaf7 (context by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
ART 9. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-f4f1ec1aadccd6bc5dcb5270 (cited by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
Artikel 2.5.2.2.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Art. 2.5.2.2.3. De plaats van de bemonsteringspunten om zwaveldioxide, stikstofdioxide en stikstofoxiden, zwevende deeltjes (PM10 en PM2,5), benzeen, koolmonoxide, arseen, cadmium, lood, nikkel, benzo(a)pyreen en ozon in de lucht te meten, wordt bepaald conform bijlage 2.5.3.4, die bij dit besluit is gevoegd.
In elke zone waar het niveau van verontreinigende stoffen de beoordelingsdrempel, vermeld in bijlage 2.5.3.2, die bij dit besluit is gevoegd, overschrijdt, is het aantal bemonsteringspunten voor elke verontreinigende stof niet kleiner dan het minimumaantal bemonsteringspunten, vermeld in punt A en C van bijlage 2.5.3.3, die bij dit besluit is gevoegd.
In zones waar het niveau van verontreinigende stoffen de beoordelingsdrempel, vermeld in bijlage 2.5.3.2, die bij dit besluit is gevoegd, overschrijdt, maar niet de grenswaarden, de streefwaarden en de kritieke niveaus, vermeld in bijlage 2.5.3.1, die bij dit besluit is gevoegd, mag het minimumaantal bemonsteringspunten voor vaste metingen met ten hoogste 50% worden verminderd conform punt A en C van bijlage 2.5.3.3, die bij dit besluit is gevoegd, als aan al de volgende voorwaarden is voldaan:
1° de indicatieve metingen of modelleringstoepassingen leveren voldoende gegevens op om de luchtkwaliteit te beoordelen ten aanzien van grenswaarden, streefwaarden, kritieke niveaus, alarmdrempels en informatiedrempels, en ook adequate gegevens voor de bevolking, naast gegevens van de bemonsteringspunten voor vaste metingen;
2° het aantal bemonsteringspunten dat wordt opgericht, en de ruimtelijke resolutie van de indicatieve metingen en modelleringstoepassingen volstaan om de concentratie van de verontreinigende stof in kwestie vast te stellen conform de gegevenskwaliteitsdoelstellingen, vermeld in punt A en B van bijlage 2.5.3.5, die bij dit besluit is gevoegd, en maken beoordelingsresultaten mogelijk om te voldoen aan de vereisten, vermeld in punt E van de voormelde bijlage;
3° het aantal indicatieve metingen, als die zijn gebruikt om aan de vereisten, vermeld in dit lid, te voldoen, is ten minste gelijk aan het aantal te vervangen vaste metingen. De indicatieve metingen zijn gelijkmatig over het kalenderjaar verspreid;
4° voor ozon wordt stikstofdioxide gemeten op alle resterende bemonsteringspunten waar ozon wordt gemeten, uitgezonderd op ruraleachtergrondlocaties voor beoordelingen van ozon als vermeld in punt B, 4°, van bijlage 2.5.3.4, die bij dit besluit is gevoegd.
Er worden een of meer bemonsteringspunten geïnstalleerd die zijn aangepast aan de monitoringsdoelstelling, vermeld in punt A van afdeling 3 van bijlage 2.5.3.7, die bij dit besluit is gevoegd, om gegevens te verstrekken over de concentraties van de ozonprecursoren, vermeld in punt B van afdeling 3 van de voormelde bijlage, op locaties die conform punt C van afdeling 3 van de voormelde bijlage zijn bepaald.
Stikstofdioxide wordt gemeten op ten minste 50% van de bemonsteringspunten voor ozon die met toepassing van punt A, 1°, tabel 2, van bijlage 2.5.3.3, die bij dit besluit is gevoegd, zijn vereist. Stikstofdioxide wordt continu gemeten, behalve op de ruraleachtergrondlocaties, vermeld in punt B van bijlage 2.5.3.4, die bij dit besluit is gevoegd, waar andere meetmethoden kunnen worden gebruikt.
Conform bijlage 2.5.3.4, die bij dit besluit is gevoegd, wordt ervoor gezorgd dat de spreiding van de bemonsteringspunten die worden gebruikt om de gemiddelde-blootstellingsindexen voor PM2,5 en stikstofdioxide te meten, zodanig is dat een juist beeld wordt verkregen van de blootstelling van de bevolking in het algemeen. Het aantal bemonsteringspunten mag niet kleiner zijn dan het aantal dat wordt verkregen conform punt B van bijlage 2.5.3.3, die bij dit besluit is gevoegd.
Bemonsteringspunten waar in de voorgaande drie jaar overschrijdingen van een relevante grenswaarde of streefwaarde als vermeld in afdeling 1 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, zijn geregistreerd, mogen niet worden verplaatst, tenzij een verplaatsing nodig is door bijzondere omstandigheden. De verplaatsing van dergelijke bemonsteringspunten wordt onderbouwd door modelleringapplicaties of indicatieve metingen en waarborgt, waar mogelijk, de continuïteit van de metingen. Die bemonsteringspunten worden verplaatst binnen hun gebied van ruimtelijke representativiteit. Een gedetailleerde motivering van elke verplaatsing van dergelijke bemonsteringspunten wordt volledig gedocumenteerd conform de vereisten, vermeld in punt D van bijlage 2.5.3.4, die bij dit besluit is gevoegd.
Om de bijdrage van benzo(a)pyreen in de lucht te beoordelen, wordt er gezorgd voor monitoring van andere relevante polycyclische aromatische koolwaterstoffen op een beperkt aantal bemonsteringspunten. De polycyclische aromatische koolwaterstoffen omvatten ten minste benzo(a)antraceen, benzo(b)fluorantheen, benzo(j)fluorantheen, benzo(k)fluorantheen, indeno(1,2,3-cd)pyreen en dibenzo(a,h)antraceen. Bemonsteringspunten voor de polycyclische aromatische koolwaterstoffen worden op dezelfde locatie geplaatst als de bemonsteringspunten voor benzo(a)pyreen en worden zodanig geselecteerd dat geografische variatie en langetermijntendensen kunnen worden vastgesteld.
Naast de monitoring die met toepassing van artikel 2.5.2.2.4 is vereist, worden ook de niveaus van ultrafijne deeltjes gemonitord conform punt D van bijlage 2.5.3.3, die bij dit besluit is gevoegd, en afdeling 4 van bijlage 2.5.3.7, die bij dit besluit is gevoegd. De concentraties zwarte koolstof kunnen op dezelfde locaties worden gemonitord.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-a20e17146897f3385715580f (context by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
ART 10. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3c4530408e1592ab8dad88fb (context by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
§7. Als er regionale patronen van de invloed op ecosystemen worden beoordeeld, wordt het gebruik van bio-indicatoren overwogen, ook in overeenstemming met de monitoring in het kader van artikel 2.10.5.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-41ec355d33c7820eb041c16b (cited by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
ART. 2.5.2.2.3. (vanaf 2026-12-11)
De plaats van de bemonsteringspunten om zwaveldioxide, stikstofdioxide en stikstofoxiden, zwevende deeltjes (PM10 en PM2,5), benzeen, koolmonoxide, arseen, cadmium, lood, nikkel, benzo(a)pyreen en ozon in de lucht te meten, wordt bepaald conform bijlage 2.5.3.4, die bij dit besluit is gevoegd.
In elke zone waar het niveau van verontreinigende stoffen de beoordelingsdrempel, vermeld in bijlage 2.5.3.2, die bij dit besluit is gevoegd, overschrijdt, is het aantal bemonsteringspunten voor elke verontreinigende stof niet kleiner dan het minimumaantal bemonsteringspunten, vermeld in punt A en C van bijlage 2.5.3.3, die bij dit besluit is gevoegd.
In zones waar het niveau van verontreinigende stoffen de beoordelingsdrempel, vermeld in bijlage 2.5.3.2, die bij dit besluit is gevoegd, overschrijdt, maar niet de grenswaarden, de streefwaarden en de kritieke niveaus, vermeld in bijlage 2.5.3.1, die bij dit besluit is gevoegd, mag het minimumaantal bemonsteringspunten voor vaste metingen met ten hoogste 50% worden verminderd conform punt A en C van bijlage 2.5.3.3, die bij dit besluit is gevoegd, als aan al de volgende voorwaarden is voldaan:
1° de indicatieve metingen of modelleringstoepassingen leveren voldoende gegevens op om de luchtkwaliteit te beoordelen ten aanzien van grenswaarden, streefwaarden, kritieke niveaus, alarmdrempels en informatiedrempels, en ook adequate gegevens voor de bevolking, naast gegevens van de bemonsteringspunten voor vaste metingen;
2° het aantal bemonsteringspunten dat wordt opgericht, en de ruimtelijke resolutie van de indicatieve metingen en modelleringstoepassingen volstaan om de concentratie van de verontreinigende stof in kwestie vast te stellen conform de gegevenskwaliteitsdoelstellingen, vermeld in punt A en B van bijlage 2.5.3.5, die bij dit besluit is gevoegd, en maken beoordelingsresultaten mogelijk om te voldoen aan de vereisten, vermeld in punt E van de voormelde bijlage;
3° het aantal indicatieve metingen, als die zijn gebruikt om aan de vereisten, vermeld in dit lid, te voldoen, is ten minste gelijk aan het aantal te vervangen vaste metingen. De indicatieve metingen zijn gelijkmatig over het kalenderjaar verspreid;
4° voor ozon wordt stikstofdioxide gemeten op alle resterende bemonsteringspunten waar ozon wordt gemeten, uitgezonderd op ruraleachtergrondlocaties voor beoordelingen van ozon als vermeld in punt B, 4°, van bijlage 2.5.3.4, die bij dit besluit is gevoegd.
Er worden een of meer bemonsteringspunten geïnstalleerd die zijn aangepast aan de monitoringsdoelstelling, vermeld in punt A van afdeling 3 van bijlage 2.5.3.7, die bij dit besluit is gevoegd, om gegevens te verstrekken over de concentraties van de ozonprecursoren, vermeld in punt B van afdeling 3 van de voormelde bijlage, op locaties die conform punt C van afdeling 3 van de voormelde bijlage zijn bepaald.
Stikstofdioxide wordt gemeten op ten minste 50% van de bemonsteringspunten voor ozon die met toepassing van punt A, 1°, tabel 2, van bijlage 2.5.3.3, die bij dit besluit is gevoegd, zijn vereist. Stikstofdioxide wordt continu gemeten, behalve op de ruraleachtergrondlocaties, vermeld in punt B van bijlage 2.5.3.4, die bij dit besluit is gevoegd, waar andere meetmethoden kunnen worden gebruikt.
Conform bijlage 2.5.3.4, die bij dit besluit is gevoegd, wordt ervoor gezorgd dat de spreiding van de bemonsteringspunten die worden gebruikt om de gemiddelde-blootstellingsindexen voor PM2,5 en stikstofdioxide te meten, zodanig is dat een juist beeld wordt verkregen van de blootstelling van de bevolking in het algemeen. Het aantal bemonsteringspunten mag niet kleiner zijn dan het aantal dat wordt verkregen conform punt B van bijlage 2.5.3.3, die bij dit besluit is gevoegd.
Bemonsteringspunten waar in de voorgaande drie jaar overschrijdingen van een relevante grenswaarde of streefwaarde als vermeld in afdeling 1 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, zijn geregistreerd, mogen niet worden verplaatst, tenzij een verplaatsing nodig is door bijzondere omstandigheden. De verplaatsing van dergelijke bemonsteringspunten wordt onderbouwd door modelleringapplicaties of indicatieve metingen en waarborgt, waar mogelijk, de continuïteit van de metingen. Die bemonsteringspunten worden verplaatst binnen hun gebied van ruimtelijke representativiteit. Een gedetailleerde motivering van elke verplaatsing van dergelijke bemonsteringspunten wordt volledig gedocumenteerd conform de vereisten, vermeld in punt D van bijlage 2.5.3.4, die bij dit besluit is gevoegd.
Om de bijdrage van benzo(a)pyreen in de lucht te beoordelen, wordt er gezorgd voor monitoring van andere relevante polycyclische aromatische koolwaterstoffen op een beperkt aantal bemonsteringspunten. De polycyclische aromatische koolwaterstoffen omvatten ten minste benzo(a)antraceen, benzo(b)fluorantheen, benzo(j)fluorantheen, benzo(k)fluorantheen, indeno(1,2,3-cd)pyreen en dibenzo(a,h)antraceen. Bemonsteringspunten voor de polycyclische aromatische koolwaterstoffen worden op dezelfde locatie geplaatst als de bemonsteringspunten voor benzo(a)pyreen en worden zodanig geselecteerd dat geografische variatie en langetermijntendensen kunnen worden vastgesteld.
Naast de monitoring die met toepassing van artikel 2.5.2.2.4 is vereist, worden ook de niveaus van ultrafijne deeltjes gemonitord conform punt D van bijlage 2.5.3.3, die bij dit besluit is gevoegd, en afdeling 4 van bijlage 2.5.3.7, die bij dit besluit is gevoegd. De concentraties zwarte koolstof kunnen op dezelfde locaties worden gemonitord.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-78c36ca3ad3c462831795d53 (context by lk-c87ef202-e8b4-4b63-aa02-091bc9e62d1b)

```text
ART. 2.5.2.2.4. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-1995 p-8587a8c06742460c582ae475 (context by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
§ 2. De in artikel 4.1.9.2.4. bedoelde mi­lieuau­dit heeft be­trekking op:
1° de emissies en immissies, evenals de ge­volgen ervan voor de milieukwaliteit;
2° het energiebeheer;
3° het beheer van grondstoffen;
4° de productiemethodes en het productbe­heer;
5° de preventie en het beheer van afvalstof­fen;
6° de externe veiligheid;
7° de voorlichting, opleiding en participatie van het per­soneel in de bedrijfsinterne mi­lieuzorg;
8° de externe voorlichting;
9° de voorstellen en adviezen van de milieu­co­rdina­tor, zo­als bedoeld in § 3 van ar­tikel 4.1.9.1.3., en de opvol­ging die hier­aan gegeven is.
```

### flemish-vlarem-ii-1995 p-d0f17f65012e73a87d1e0058 (cited by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
§ 3. De in artikel 4.1.9.2.4. bedoelde milieu­audit moet wor­den gevalideerd door een mi­lieuverificateur erkend met toepassing van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
BIJLAGE 1.3.2.2. (vanaf 2011-01-01)
...
BIJLAGE 4.1.9.1.6. (vanaf 2011-01-01)
...
```

### flemish-vlarem-ii-1995 p-8985ecf48251a0ed62008897 (context by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
ART. 6.5.6.2. (vanaf 2011-01-01)
...
```

### flemish-vlarem-ii-1995 p-a1027214608eb3648a47c1da (context by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
ART. 4.1.9.2.4. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-b2095aa57ae13049f601f434 (cited by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
§ 1. Ter uitvoering van artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid worden de volgende categorieën van inrichtingen of activiteiten onderworpen aan een periodieke milieuaudit :
1° de in de eerste klasse ingedeeldeinrichtingen of activiteiten die tevens zijn opgenomen in de bijlage I van het besluit van de Vlaamse Regering van 10 december 2004 houdende vaststelling van de categorieën van projecten onderworpen aan milieueffectrapportage;
2° vermeld in indelingsrubriek 17.2.2 van de indelingslijst;
3° de inrichtingen of activiteiten die in zesde kolom van de indelingslijst met de letter "P" zijn aangeduid, evenwel enkel in zoverre deze verplichting door de vergunningverlenende overheid is opgelegd rekening houdend met de aard van de inrichting, de aard van de milieueffecten die ervan uitgaan en/of de plaats waar ze gelegen is.
Ingedeelde inrichtingen of activiteiten die over een EMAS-geregistreerd of ISO 14001-gecertificeerd milieuzorgsysteem beschikken, zijn vrijgesteld van de verplichting om een periodieke milieuaudit op te stellen mits voldaan wordt aan de volgende voorwaarden :
1° het bedrijf moet tussen de twee voorziene opeenvolgende audits onafgebroken over een gecertificeerd milieuzorgsysteem beschikken;
2° de openbaarheid van de gegevens die anders via de decretale milieuaudit gerealiseerd wordt, moet gegarandeerd blijven;
3° het voldoen aan deze voorwaarden moet worden gecontroleerd door een milieuverificateur of certificatie-instelling.
```

### flemish-vlarem-ii-1995 p-2d083c885ff44113f63dd46f (cited by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
§ 2. Ter uitvoering van artikel 3.3.2. van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid worden de volgende categorieën van inrich­tingen on­derworpen aan een éénmalige mi­lieuaudit:
de inrichtingen die in de zesde kolom van de indelingslijst met de letter "E" zijn aangeduid, evenwel enkel in zoverre deze ver­plichting door de vergunningver­lenende over­heid is opge­legd rekening houdende met de aard van de inrich­ting, de aard van de milieueffecten die ervan uitgaan en/of de plaats waar ze gelegen is.
Inrichtingen die over een EMAS-geregistreerd of ISO 14001-gecertificeerd milieuzorgsysteem beschikken, zijn vrijgesteld van de verplichting om een éénmalige milieuaudit op te stellen.
```

### flemish-vlarem-ii-1995 p-8b7ae6217e86f24e31c9bb9a (cited by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
§ 3. De in de §§ 1 en 2 bedoelde milieu­audit vindt plaats op kosten van de exploi­tant. (ing. B.V.R. 26 juni 1996, art. 9, I: 3 juli 1996)]
```

### flemish-vlarem-ii-1995 p-22a96af34aa7779253a26a02 (context by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
ART. 4.5.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-fb4a426e642c50fca3554f48 (context by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
§ 1. De volgende elementen van de in artikel 4.1.9.2.4. bedoelde milieuaudit moeten, binnen een termijn van 30 kalenderdagen na de validatie van de milieuaudit, worden meegedeeld:
1° aan de afdeling Milieu, bevoegd voor de omgevingsvergunning:
de elementen bedoeld sub 1° tot en met sub 8° van artikel 4.1.9.2.5, § 2;
2° aan de Vlaamse Milieumaatschappij:
de elementen bedoeld sub 1° tot en met sub 4° van artikel 4.1.9.2.5, § 2.
```

### flemish-vlarem-ii-1995 p-4411380cae45dd9afbe2dacc (cited by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
§ 2. De gevalideerde milieuaudit moet door de exploitant gedurende ten minste 5 jaar bewaard worden en ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-7731d5b223eff5621f830f7f (context by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
ART. 4.2.2.1. (vanaf 2017-02-23)
Het onder deze afdeling bedoelde bedrijfsafvalwater, ongeacht of het in gewone oppervlak-tewateren dan wel in de openbare riolering wordt geloosd, mag binnen de in art. 1.1.2. gegeven omschrijving, geen stoffen bevatten in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, die conform bijlage 2C als gevaarlijke stof zijn te beschouwen of die behoren tot de families en groepen van stoffen vermeld in deze bijlage 2C, noch enige andere stoffen met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, van de flora of de fauna. Hetzelfde geldt eveneens voor de lozing in oppervlaktewateren van stoffen die eutrofiring van de ontvangende wateren kunnen veroorzaken.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-9ce7dac0055dd3b12c54a413 (context by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
§2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, §1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, §1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-64369122499b8761ad741200 (cited by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
ART 15. (vanaf 2026-11-03)
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 2 mei 2025, wordt afdeling 4.1.9, die bestaat uit artikel 4.1.9.1.1 tot en met 4.1.9.3.1, vervangen door wat volgt:
“Afdeling 4.1.9 Bedrijfsinterne milieuzorg
Onderafdeling 4.1.9.1. Algemeen
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-f6b1cf003baad28340944e3f (context by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
Art. 4.1.9.1.1 De bepalingen van deze afdeling zijn genomen ter uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
Ze zijn van toepassing op de ingedeelde inrichtingen of activiteiten die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse.
Onderafdeling 4.1.9.2. De milieucoördinator
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (context by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (cited by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7e3265b63f4315364c58ce53 (context by lk-d0f17f65-012e-43a8-ad1e-0058a7c49b2c)

```text
ART 77. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-29d2d7beb1c19ebd1607500f (cited by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-1fa3e0a0ec8802f8a57443a8 (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;
- "watervoerende laag" : een of meer ondergrondse rotslagen of andere geologische lagen die voldoende poreus en doorlatend zijn voor een belangrijke grondwaterstroming of de onttrekking van aanzienlijke hoeveelheden grondwater;
- "verlaging van het grondwaterpeil bij een bemaling": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;
- "aantoonbaarheidsgrens": het uitgangssignaal of de concentratie waarboven met een vermeld betrouwbaarheidsniveau kan worden gesteld dat een monster verschilt van een blanco monster dat geen relevante te bepalen grootheid bevat;
- "bepalingsgrens": een vermeld veelvoud van de aantoonbaarheidsgrens bij een concentratie van de te bepalen grootheid die redelijkerwijs met een aanvaardbaar nauwkeurigheids- en precisieniveau kan worden bepaald. De bepalingsgrens kan met behulp van een geschikte standaard of een geschikt monster worden berekend en kan vanaf het laagste kalibratiepunt op de kalibratiecurve, met uitzondering van de blanco, worden verkregen;
- "rapportagegrens": de waarde beneden welke een component als niet kwantificeerbaar ('<') wordt gerapporteerd, deze bedraagt minimaal de bepalingsgrens;
- "referentiemeetmethode": methode die voor de bepaling van een bepaalde parameter toegepast moet worden. Deze methode wordt beschreven in het compendium voor analyse van water (WAC), tenzij anders vermeld. Het compendium is een bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het WAC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
MILIEUKWALITEITSNORMEN VOOR OPPERVLAKTEWATER (UITGEZONDERD BEHEER VAN ZWEMWATERKWALITEIT)
- "oppervlaktewater":
- het stilstaande of stromende zoet, brak of zout water dat permanent of op geregelde tijdstippen op natuurlijke of kunstmatige wijze een deel van het aardoppervlak inneemt en dat deel uitmaakt van een waterhuishoudkundig systeem;
- het stilstaande water dat permanent of op geregelde tijdstippen op natuurlijke wijze een deel van het aardoppervlak inneemt, dat niet in verbinding staat met het waterhuishoudkundig systeem maar wordt gevoed door hemelwater;
- "zoetwatergrens": de plaats in een waterloop waar bij hoog tij en in een periode met gering zoetwaterdebiet, het zout-gehalte stijgt ten gevolge van de aanwezigheid van al dan niet fossiel zeewater;
- "brak water": de wateren waarvan het chloridegehalte op natuurlijke wijze 600 mg Cl/l kan overschrijden;
- "zoet water": de oppervlaktewateren in het binnenland tot de plaats waar bij hoog tij en in een periode met gering zoet-waterdebiet, het zoutgehalte stijgt ten gevolge van de aanwezigheid van zeewater;
- "drinkwater A1, A2 en A3": de niet brakke oppervlaktewateren bestemd voor de produktie van drinkwater vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, die als dusdanig zijn aangeduid door het besluit van de Vlaamse Regering van 8 december 1998 tot aanduiding van de oppervlaktewateren bestemd voor de productie van drinkwater categorie A1, A2 en A3, zwemwater, viswater en schelpdierwater en waarbij onder de groepen A1, A2 en A3 wordt verstaan de volgende wijze van behandeling waardoor het oppervlaktewater tot drinkwater kan worden verwerkt:
a. groep A1: eenvoudige fysische behandeling en desinfectie, bij voorbeeld: snelle filtratie en desinfectie ;
b. groep A2: normale fysische en chemische behandeling en desinfectie, bij voorbeeld: voorbehandeling met chloor, coagulatie, uitvlokking, decanteren, filtratie, desinfectie (definitieve behandeling met chloor) ;
c. groep A3: grondige chemische en fysische behandeling, raffinage en desinfectie, bij voorbeeld: chloorbehandeling op het "break point", coagulatie, uitvlokking, decanteren, filtratie, raffinage (actieve kool), desinfectie (ozon, definitieve chloorbehandeling) ;
- "schelpdierwater": de oppervlaktewateren die zo zijn aangeduid door de Vlaamse Regering;
- "winplaats": de plaats waar het oppervlaktewater voor drinkwaterproduktie vóór de zuiveringsbehandeling wordt ont-trokken;
```

### flemish-vlarem-ii-1995 p-6a97b8d51be813ee378a00cc (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;
- "watervoerende laag" : een of meer ondergrondse rotslagen of andere geologische lagen die voldoende poreus en doorlatend zijn voor een belangrijke grondwaterstroming of de onttrekking van aanzienlijke hoeveelheden grondwater;
- "verlaging van het grondwaterpeil bij een bemaling": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;
- "aantoonbaarheidsgrens": het uitgangssignaal of de concentratie waarboven met een vermeld betrouwbaarheidsniveau kan worden gesteld dat een monster verschilt van een blanco monster dat geen relevante te bepalen grootheid bevat;
- "bepalingsgrens": een vermeld veelvoud van de aantoonbaarheidsgrens bij een concentratie van de te bepalen grootheid die redelijkerwijs met een aanvaardbaar nauwkeurigheids- en precisieniveau kan worden bepaald. De bepalingsgrens kan met behulp van een geschikte standaard of een geschikt monster worden berekend en kan vanaf het laagste kalibratiepunt op de kalibratiecurve, met uitzondering van de blanco, worden verkregen;
- "rapportagegrens": de waarde beneden welke een component als niet kwantificeerbaar ('<') wordt gerapporteerd, deze bedraagt minimaal de bepalingsgrens;
- "referentiemeetmethode": methode die voor de bepaling van een bepaalde parameter toegepast moet worden. Deze methode wordt beschreven in het compendium voor analyse van water (WAC), tenzij anders vermeld. Het compendium is een bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het WAC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-e4db1db6bd81d71a385fdb6b (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;
- "watervoerende laag" : een of meer ondergrondse rotslagen of andere geologische lagen die voldoende poreus en doorlatend zijn voor een belangrijke grondwaterstroming of de onttrekking van aanzienlijke hoeveelheden grondwater;
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-60d06efefe89d51c62490fb8 (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
ART 70. (vanaf 2024-10-06)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-5813ef3351198ca1c416a8a7 (cited by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
ART 1. (vanaf )
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 februari 2024, worden in DEFINITIES OPPERVLAKTEWATER- EN GRONDWATERBESCHERMING (INTEGRAAL WATERBELEID) (hoofdstuk 2.3, 4.2, 5.3 en 6.2 (oppervlaktewater) en 2.4, 4.3, 5.52, 5.53, 5.54, 5.55 en 6.9 (grondwater)) de volgende wijzigingen aangebracht:
1° onder “ALGEMEEN” worden de volgende wijzigingen aangebracht:
a) aan de definitie ““bemalingswater”: opgepompt grond- en bodemwater” worden de woorden “bij een bemaling” toegevoegd;
b) aan de definitie ““afvalwater”: het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen” wordt de zinsnede “, en water afkomstig van een drainering” toegevoegd;
c) tussen de definitie “afvalwater” en de definitie “bedrijfsafvalwater” wordt de volgende definitie ingevoegd:
“hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.”;
d) in de definitie ““bedrijfsafvalwater”: alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater of koelwater” worden de woorden “of koelwater” vervangen door de zinsnede “, koelwater of bemalingswater”;
e) de definitie ““directe lozing in grondwater” : de inleiding van stoffen, vermeld in bijlage 2 B, die bij dit besluit is gevoegd, in het grondwater zonder doorsijpeling door bodem of ondergrond” wordt vervangen door de definitie “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater”;
f) de definitie ““indirecte lozing in grondwater” : de inleiding van stoffen, vermeld in bijlage 2 B, die bij dit besluit is gevoegd, in het grondwater na doorsijpeling door bodem of ondergrond” wordt vervangen door de definitie “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater”;
g) tussen de definitie “indirecte lozing in grondwater” en de definitie “watervoerende laag” wordt de volgende definitie ingevoegd:
“potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;”;
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-aff5cef37fbb1b3a0e5c659e (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
2° onder “GRONDWATER” worden een punt 4° tot en met 16° toegevoegd, die luiden als volgt:
”4° nettodebiet of nettovolume: het volume opgepompt grond- of bemalingswater (al dan niet uitgedrukt per tijdseenheid), verminderd met het volume grond- of bemalingswater dat in dezelfde watervoerende laag wordt teruggebracht als waaruit het is opgepompt;
5° drainering: het gravitair capteren en afvoeren van grond- of bodemwater via een ondergrondse constructie;
6° historische drainering: een drainering die is aangelegd voor 1 mei 1999. Bij volledige vernieuwing van de ondergrondse constructie wordt die niet langer als historische drainering beschouwd;
7° bestaande drainering: een drainering die uiterlijk op 7 oktober 2022 zowel aangelegd is als waarvan akte genomen is. Bij volledige vernieuwing van de ondergrondse constructie wordt die niet langer als bestaande drainering beschouwd;
8° nieuwe drainering: een drainering die na 7 oktober 2022 aangelegd is;
9° infiltratievoorziening: een voorziening voor de opvang van water die geledigd wordt door de insijpeling van het opgevangen water in de bodem en de ondergrond, waarbij het water in de infiltratievoorziening niet in permanente verbinding staat met oppervlaktewater;
10° proefbemaling: pompproef die specifiek voor een bemaling is;
11° proefpomping: putproef of pompproef;
12° pompproef: tijdelijke onttrekking uit een of meer putten, al dan niet gecombineerd met terugbrenging in de ondergrond, waarbij metingen van debiet, peil, kwaliteit of zettingen worden uitgevoerd om de geohydrologische karakteristieken van de ondergrond te bepalen;
13° putproef: tijdelijke onttrekking uit een individuele grondwaterwinning om de maximale capaciteit van een winningsput en het specifieke debiet te bepalen;
14° huishoudelijke doeleinden: gebruiksdoeleinden zoals die voorkomen bij normale huishoudelijke activiteiten bij particuliere wooneenheden;
15° kunstmatig aanvullen van grondwater: het doen toenemen van de hoeveelheid grondwater, al dan niet met de bedoeling om dat grondwater later terug te winnen, als gevolg van menselijke werkzaamheden die tot doel of gevolg hebben dat de natuurlijke aanvulling en infiltratie verhogen. Het kunstmatig aanvullen van grondwater is een actieve aanvulling waarbij een pomp, een installatie of ander materiaal wordt ingezet;
16° droogleggingsproject via regelbare constructie: ingrepen aan of de inzet van ondergrondse of bovengrondse regelbare constructies om een seizoensgebonden of permanente peilverlaging te realiseren. Onder regelbare constructies vallen beweegbare installaties waarmee het peil van een waterloop gestuurd wordt, zoals een pompgemaal of een stuw;”.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-vlarem-ii-1995 p-f8f47978db8b1af2bb3208cb (context by lk-e65287e7-ce3b-4225-b490-9e40b8d51c05)

```text
§ 6. Voor arseen, cadmium, nikkel en benzo(a)pyreen in de lucht gelden de bovenste en onderste beoordelingsdrempels vermeld in bijlage 2.5.8.2, deel I. De indeling van elke zone of agglomeratie voor de toepassing van dit artikel wordt ten minste om de vijf jaar volgens de procedure vermeld in bijlage 2.5.8.2, deel II geëvalueerd. De indeling wordt eerder geëvalueerd als significante wijzigingen optreden in activiteiten die relevant zijn voor de concentraties van arseen, cadmium, nikkel en benzo(a)pyreen in de lucht.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-52c5abe688130700aa098461 (context by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
ART. 4.4.6.1.1. (vanaf 2026-12-12)
Met uitzondering van verticale bovengrondse vaste houders is deze afdeling van toepassing op proces- en op- en overslaginstallaties van al de volgende ingedeelde inrichtingen of activiteiten:
1° elke ingedeelde inrichting of activiteit met een jaarlijkse fugitieve emissie van meer dan 5 ton andere VOS dan de VOS die ingedeeld zijn als CMR 1A of 1B. De jaarlijkse fugitieve emissie wordt berekend volgens de berekeningsmethode, vermeld in hoofdstuk I van bijlage 4.4.6, die bij dit besluit is gevoegd;
2° elke ingedeelde inrichting of activiteit met een jaarlijkse fugitieve emissie van meer dan 1 ton als CMR 1A of 1B ingedeelde VOS. De jaarlijkse fugitieve emissie wordt berekend volgens de berekeningsmethode, vermeld in hoofdstuk I van bijlage 4.4.6, die bij dit besluit is gevoegd.
De bepalingen van deze afdeling zijn niet van toepassing op:
1° de activiteiten, vermeld in rubriek 59 van de indelingslijst, tenzij die activiteiten ook onder het toepassingsgebied van hoofdstuk 3.9 van titel III van het VLAREM van 16 mei 2014 vallen;
2° de koelinstallaties, vermeld in rubriek 16.3 van de indelingslijst;
3° compressiestations op het aardgasvervoersnet, opslaginstallaties voor aardgas en LNG-installaties.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b7d0adeac1d8b24afb47b304 (cited by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
ART. 4.4.6.1.3. (vanaf 2026-12-12)
Het meet- en beheersprogramma van de subafdeling 4.4.6.2 is niet van toepassing op de volgende apparaten :
1° apparaten op onderdruk;
2° bronnen in leidingen met een diameter kleiner dan 0,5" (12,7 mm);
3° ...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-80fa7baf20ca4e7ed82abae6 (context by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
ART. 4.4.6.2.3. (vanaf 2026-12-12)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-57f5622b7fe8d1087eca988c (context by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
ART. 4.4.6.2.1. (vanaf 2026-12-12)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-631a246605ee14657d65d85c (cited by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
§1. De exploitant past een meet- en beheersprogramma toe om de fugitieve emissies van de ingedeelde inrichting of activiteit te bepalen en te beperken.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-a4432eb6769a87cf9cb5c891 (context by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
§2. Als de ingedeelde inrichting of activiteit uit verschillende productie-eenheden bestaat, kan het meet- en beheersprogramma worden toegepast per individuele productie-eenheid. In dat geval worden alle apparaten van de ingedeelde inrichting of activiteit toegewezen aan een van de productie-eenheden.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-165bbbd3b992ea8cd80b89f4 (context by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
Artikel 4.4.6.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 18 maart 2016, wordt vervangen door wat volgt:
“Art. 4.4.6.1.1. Met uitzondering van verticale bovengrondse vaste houders is deze afdeling van toepassing op proces- en op- en overslaginstallaties van al de volgende ingedeelde inrichtingen of activiteiten:
1° elke ingedeelde inrichting of activiteit met een jaarlijkse fugitieve emissie van meer dan 5 ton andere VOS dan de VOS die ingedeeld zijn als CMR 1A of 1B. De jaarlijkse fugitieve emissie wordt berekend volgens de berekeningsmethode, vermeld in hoofdstuk I van bijlage 4.4.6, die bij dit besluit is gevoegd;
2° elke ingedeelde inrichting of activiteit met een jaarlijkse fugitieve emissie van meer dan 1 ton als CMR 1A of 1B ingedeelde VOS. De jaarlijkse fugitieve emissie wordt berekend volgens de berekeningsmethode, vermeld in hoofdstuk I van bijlage 4.4.6, die bij dit besluit is gevoegd.
De bepalingen van deze afdeling zijn niet van toepassing op:
1° de activiteiten, vermeld in rubriek 59 van de indelingslijst, tenzij die activiteiten ook onder het toepassingsgebied van hoofdstuk 3.9 van titel III van het VLAREM van 16 mei 2014 vallen;
2° de koelinstallaties, vermeld in rubriek 16.3 van de indelingslijst;
3° compressiestations op het aardgasvervoersnet, opslaginstallaties voor aardgas en LNG-installaties.”.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-a32bfc223e58beb42af41ae2 (cited by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
ART 6. (vanaf 2026-12-12)
In artikel 4.4.6.1.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt het woord “onderdelen” vervangen door het woord “apparaten”;
2° in punt 2° worden de woorden “en knelfittingen” opgeheven;
3° punt 3° wordt opgeheven.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-dd8575d1d4ebe918bf573f67 (context by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
ART 7. (vanaf 2026-12-12)
In subafdeling 4.4.6.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 15 mei 2014 en 3 mei 2019, wordt de zinsnede “NTA8399:2015” telkens vervangen door de zinsnede “EN 17628:2022”.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-1f71388a7e8ccff909ad58b2 (context by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
ART 100. (vanaf 2025-12-05)
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-435db22208bd8b80c6a8ab43 (cited by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-c3ae21bb0912d63254a90f05 (context by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
ART 101. (vanaf 2025-12-05)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-c0ab84de65ed28e460d5bebd (context by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
§7. In afwijking van paragraaf 4, 5 en 6, 2°, volstaat een vijfjaarlijkse meting van alle bereikbare apparaten met EN 15446:2008 en van alle overige apparaten met EN 17628:2022 als aan één van volgende voorwaarden voldaan is:
1° uit een eerste meting in één kalenderjaar van alle bereikbare apparaten met EN 15446:2008 en van alle overige apparaten met EN 17628:2022 blijkt dat al de volgende criteria zijn vervuld:
a) minder dan 0,04% van de apparaten vertoont een lek dat gedetecteerd wordt met een IR-camera of een meetwaarde boven:
1) 10.000 ppm voor veiligheidskleppen, pompen, compressoren, roerwerken en monsternamepunten die niet in contact komen met VOS die zijn ingedeeld als CMR 1A of 1B;
2) 1.000 ppm voor alle andere apparaten;
b) geen van de apparaten vertoont een meetwaarde van meer dan 100.000 ppm.
2° uit een eerste meting in één kalenderjaar van alle bereikbare apparaten met EN 15446:2008 en van alle overige apparaten met EN 17628:2022 blijkt dat de jaarlijkse fugitieve emissie berekend volgens de berekeningsmethode, vermeld in hoofdstuk V van bijlage 4.4.6, die bij dit besluit is gevoegd, de drempelwaarden van 1 ton als CMR 1A of 1B ingedeelde VOS en van 5 ton andere VOS dan de VOS die ingedeeld zijn als CMR 1A of 1B, niet overschrijdt. Als voor een apparaat meerdere meetwaarden beschikbaar zijn, met name voor en na een reparatie, wordt de totale jaaremissie van het betreffende apparaat berekend op basis van de gemeten emissie voor reparatie.
Voor onafhankelijke opslagdepots kan de eerste meting, vermeld in het eerste lid, volledig of gedeeltelijk vervangen worden door een meting met een IR-camera volgens EN 17628:2022.
Het meetprogramma, vermeld in het eerste lid, kan gevolgd worden zolang de vijfjaarlijkse meting voldoet aan één van de voorwaarden 1° of 2°, vermeld in het eerste lid.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ceddcd0fffaebd3ffd7df75a (cited by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
§8. In afwijking van paragraaf 4, 5, 6 en 7 volstaat voor technisch dichte apparaten, zoals gedefinieerd in hoofdstuk IV van bijlage 4.4.6, die bij dit besluit is gevoegd:
1° een vijfjaarlijkse meting van alle bereikbare apparaten met EN 15446:2008 en van alle overige apparaten met EN 17628:2022 als de apparaten in contact komen met VOS die ingedeeld zijn als CMR 1A of 1B;
2° een achtjaarlijkse meting van alle bereikbare apparaten met EN 15446:2008 en van alle overige apparaten met EN 17628:2022 als de apparaten in contact komen met andere VOS dan de VOS die zijn ingedeeld als CMR 1A of 1B.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0e6d30f2caf245ceceb239cd (context by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
§9. Apparaten die om praktische redenen of veiligheidsredenen onbereikbaar zijn voor metingen, worden bij elke gelegenheid waar meting met EN 15446:2008 toch mogelijk is, gemeten met die meetmethode. Het aantal onbereikbare apparaten wordt tot een minimum beperkt.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-6e06e5c98923ec5a669bca08 (context by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
- cadmium en zijn verbindingen, uitgedrukt in Cd | | 0,2 mg/Nm3
- kwik en zijn verbindingen, uitgedrukt in Hg | | 0,2 mg/Nm3
- thallium en zijn verbindingen, uitgedrukt in Tl | | 0,2 mg/Nm3
(*) Als door omstandigheden van druk en temperatuur in de afgassen deze stoffen ook in gasvorm of in druppelvorm voorkomen, gelden de massaconcentraties en de massastromen van deze rubriek voor de som van vaste, vloeibare en gasvormige emissies (**) LUC/I/002 voor de stofvormige fractie aan metalen en LUC/III/010 voor het totaalgehalte aan metalen (som van de stofvormige- en gasvormige fractie) moeten worden toegepast.
13° de volgende stofvormige anorganische stoffen bij een massastroom van 5 g/h of meer (*) (**) :
- arseen en zijn verbindingen, uitgedrukt in As | | 1 mg/Nm3
- nikkel en zijn verbindingen, uitgedrukt in Ni | | 1 mg/Nm3
- seleen en zijn verbindingen, uitgedrukt in Se | | 1 mg/Nm3
(*) Als door omstandigheden van druk en temperatuur in de afgassen deze stoffen ook in gasvorm of in druppelvorm voorkomen, gelden de massaconcentraties en de massastromen van deze rubriek voor de som van vaste, vloeibare en gasvormige emissies (**) LUC/I/002 voor de stofvormige fractie aan metalen en LUC/III/010 voor het totaalgehalte aan metalen (som van de stofvormige- en gasvormige fractie) moeten worden toegepast.
14° de volgende stofvormige anorganische stoffen bij een massastroom van 25 g/h of meer (*) (**) :
- antimoon en zijn verbindingen, uitgedrukt in Sb | | 5 mg/Nm3
- lood en zijn verbindingen, uitgedrukt in Pb | | 5 mg/Nm3
- chroom en zijn verbindingen, uitgedrukt in Cr | | 5 mg/Nm3
- kobalt en zijn verbindingen, uitgedrukt in Co | | 5 mg/Nm3
- gemakkelijk oplosbare cyaniden, uitgedrukt in CN | | 5 mg/Nm3
- gemakkelijk oplosbare fluoriden, uitgedrukt in F | | 5 mg/Nm3
- koper en zijn verbindingen, uitgedrukt in Cu | | 5 mg/Nm3
- mangaan en zijn verbindingen, uitgedrukt in Mn | | 5 mg/Nm3
- platina en zijn verbindingen, uitgedrukt in Pt | | 5 mg/Nm3
- vanadium en zijn verbindingen, uitgedrukt in V | | 5 mg/Nm3
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ebf8ca9e3255148ce6f38907 (cited by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
- tin en zijn verbindingen, uitgedrukt in Sn | | 5 mg/Nm3
(*) Als door omstandigheden van druk en temperatuur in de afgassen deze stoffen ook in gasvorm of in druppelvorm voorkomen, gelden de massaconcentraties en de massastromen van deze rubriek voor de som van vaste, vloeibare en gasvormige emissies. (**) Voor metalen moet LUC/I/002 voor de stofvormige fractie en LUC/III/010 voor het totaalgehalte (som van de stofvormige- en gasvormige fractie aan metalen) worden toegepast.
15° de volgende vezelachtige silicaten (asbest) :
- actinoliet | | | overeenkomstig de methode vastgesteld in de bijlage bij het besluit van de Vlaamse Regering van 14 december 1988 houdende vaststelling van maatregelen ter voorkoming en bestrijding van verontreiniging van de lucht door asbest
- amosiet (bruin asbest)
- anthofylliet
- chrysotiel (wit asbest)
- crocidoliet (blauw asbest)
- tremoliet
uitgedrukt in asbest, bij een afgasstroom van :
- 5000 mo/uur of meer | | 0,1 mg/Nm3
- < 5000 mo/uur | | 500 mg asbest/ uur
BIJLAGE 4.4.6. (vanaf 2026-12-12)
Productiestroom
HOOFDSTUK I
TOETSING DREMPEL MEET - EN BEHEERSPROGRAMMA
Voor de toetsing aan de drempelwaarde, vermeld in artikel 4.4.6.1.1 van afdeling 4.4.6 moet de jaarlijkse fugitieve VOS-emissie van de ingedeelde inrichting of activiteit als volgt ingeschat worden :
1° Bepaal per productstroom het aantal apparaten van elk type zoals weergegeven in tabel 1. Indien het aantal flenzen niet exact geteld wordt voor toetsing, mag dat aantal gelijkgesteld worden met viermaal het aantal overige apparaten. De overige apparaten moeten altijd exact geteld worden. (Apparaten als vermeld in artikel 4.4.6.1.3 hoeven niet meegerekend te worden.).
2° Bepaal voor elke productstroom het type : gasvormige productstromen (G) of vloeibare productstromen (LL):
a) gasvormige productstromen (G) die bestaan uit meer dan 10 vol% organische stoffen met een dampspanning groter dan 0,3 kPa bij 20 °C;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f79ef417776c86e042347081 (context by lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5)

```text
b) vloeibare productstromen die bestaan uit organische stoffen waarvan de som van de concentraties van de individuele componenten, met een dampdruk groter dan 0,3 kPa bij 20 °C groter of gelijk is aan 20 gew% (LL).
3° Bepaal voor elke productstroom van het type G of LL de gemiddelde fractie organische stoffen met een dampdruk groter dan 0,3 kPa bij 20 °C.
4° Bepaal per apparaat het jaarlijkse aantal werkingsuren.
Tabel 1
Productiestroom
Type apparaat (3) | | Emissiefactor (1) (2) EF VOS (kg/uur,apparaat) | FA (% VOS) | N | Werkingsduur (h/j) | E VOS (kg)
Klep | G | 0,55597/0,0268
LL | 0,00403/0,0109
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
```

