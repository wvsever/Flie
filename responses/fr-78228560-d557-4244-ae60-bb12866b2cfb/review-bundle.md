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
  "seconds": 16.0,
  "detail": "run by the remote factory executor at 03d77ed1972f9c7b7ed03b4d3e96bda38e0fedc3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.7,
  "detail": "run by the remote factory executor at 03d77ed1972f9c7b7ed03b4d3e96bda38e0fedc3"
 }
]
```

## lk-26e23584-94ec-4cf6-a04c-af585374b4ab

- inputSha256: `8ba21316defb3d8a2ea648ccaee6d43e4297fcfb5f3d23de9b6e2064a58c95ab`
- dependencyDigests: `{}`
- passages: pc124-cao-2021-12-16-risk-groups/p-bd5aae6591be0008cf22eafb (context), pc124-cao-2021-12-16-risk-groups/p-6b681dc62ee6d4de741d1815 (cited), pc124-cao-2021-12-16-risk-groups/p-cdfa9a81c3ca9ce69f90e45b (cited), pc124-cao-2021-12-16-risk-groups/p-33516a311fb5fc5763025bcb (context), pc124-cao-2021-12-16-risk-groups/p-3abb538ec35981f5437222c8 (context), pc124-cao-2021-12-16-risk-groups/p-1b9e124ac837140486b62231 (cited), pc124-cao-2021-12-16-risk-groups/p-040cca4c52c98578a77ea196 (context), pc124-cao-2021-12-16-risk-groups/p-975c09c8986947738398f133 (context), pc124-cao-2021-12-16-risk-groups/p-231dfe8a48c62a2a560c95d4 (cited), pc124-cao-2021-12-16-risk-groups/p-bce7ab4ee4b5f48ba717d3d0 (cited), pc124-cao-2021-12-16-risk-groups/p-790fd65d65861e4d6c11b67f (cited), pc124-cao-2021-12-16-risk-groups/p-f3d0cbb4f3121e966ef1f69e (context), pc124-cao-2021-12-16-risk-groups/p-cc15dd9001cfcc88ad9f7d7a (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-81de14b4343547a1d5163fa1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-410a1f8e4460fff1ea4b5e0f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-9d64f5e0a3db32280761db97 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-61e0d59ff182cf08b5e3cfd6 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3bfb6d98de4a02b9f4b16762 (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-8220d9e19788b00445e04ddd (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-72f270dfdf7203208cea3a5e (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-a77e2baf103be1ce379f10a1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-6fad9b5dc70a699a64b67a0b (context), pc124-cao-2021-12-16-risk-groups/p-3ecfac934007872177af1199 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26e23584-94ec-4cf6-a04c-af585374b4ab","kind":"definition","title":"PC 124 risk-groups CAO of 16 December 2021, chapter 5 (historical, 1 January 2021 to 31 December 2022): construction growth jobs (BIB) are an 18-month coaching scheme for a young worker, at most 26 when hired, on a full-time open-ended contract, paid category IA or I; EUR 1,000 employer premium and EUR 700 premium to the young person after one year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-6b681dc62ee6d4de741d1815","quote":"Artikel 12. De regeling van de ingroeibanen bouw"},{"id":"e2","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-6b681dc62ee6d4de741d1815","quote":"is een regeling van tijdelijke begeleiding van de bij"},{"id":"e3","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"door deze werkgevers met een voltijdse"},{"id":"e4","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"arbeidsovereenkomst voor onbepaalde duur in"},{"id":"e5","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"toepassing voor een periode van 18 maanden die"},{"id":"e6","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"1°) is aan geen enkele leerplicht onderworpen,"},{"id":"e7","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"2°) mag niet ouder zijn dan 26 jaar bij het sluiten van"},{"id":"e8","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"3°) mag niet als arbeider tewerkgesteld zijn geweest"},{"id":"e9","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"dan 12 maanden."},{"id":"e10","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-1b9e124ac837140486b62231","quote":"a) jongeren met een bouwopleiding: categorie IA"},{"id":"e11","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-1b9e124ac837140486b62231","quote":"b) jongeren zonder een bouwopleiding: categorie I"},{"id":"e12","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-231dfe8a48c62a2a560c95d4","quote":"januari 2021 en 31 december 2022, geniet de"},{"id":"e13","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-231dfe8a48c62a2a560c95d4","quote":"werkgever van een premie van € 1000,00 per jonge"},{"id":"e14","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"Artikel 28. Na een jaar tewerkstelling in de regeling"},{"id":"e15","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"een premie van € 700 toe aan de jongere die een"},{"id":"e16","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cc15dd9001cfcc88ad9f7d7a","quote":"een bepaalde duur. Zij treedt in werking op 1 januari"},{"id":"e17","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cc15dd9001cfcc88ad9f7d7a","quote":"2021 en verstrijkt op 31 december 2022."},{"id":"e18","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cc15dd9001cfcc88ad9f7d7a","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e19","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-81de14b4343547a1d5163fa1","quote":"Inhoudstafel van 20 september 2022"},{"id":"e20","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-9d64f5e0a3db32280761db97","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e21","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-61e0d59ff182cf08b5e3cfd6","quote":"(Overeenkomst geregistreerd op 4 januari 2022 onder het nummer 169183/CO/124)"},{"id":"e22","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-72f270dfdf7203208cea3a5e","quote":"geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider"},{"id":"e23","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-a77e2baf103be1ce379f10a1","quote":"kent Constructiv een premie van 700 EUR toe aan de jongere"},{"id":"e24","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-231dfe8a48c62a2a560c95d4","quote":"Deze premie wordt ten vroegste betaald in de loop"},{"id":"e25","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-231dfe8a48c62a2a560c95d4","quote":"grenzen van de beschikbare middelen van Constructiv."},{"id":"e26","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-790fd65d65861e4d6c11b67f","quote":"beschikbare middelen van Constructiv uitbetaald."}],"actor":{"text":"PC 124 employers and the young workers they hire on a full-time employment contract of indefinite duration under the construction growth-job scheme (ingroeibanen bouw, BIB).","evidenceIds":["e3","e4"]},"action":{"text":"HISTORICAL definition (agreement of 1 January 2021 to 31 December 2022): the BIB scheme is a temporary coaching scheme for the young workers of art. 13 aimed at their better integration in the undertaking, applying for 18 months from the start of performance of the employment contract.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The young worker is no longer subject to compulsory schooling, is not older than 26 when the employment contract is concluded, and has not been employed as a worker in a PC 124 undertaking for more than 12 months (art. 13).","evidenceIds":["e6","e7","e8","e9"]},{"text":"Pay: category IA for a young person with construction training, category I otherwise (art. 19 § 1).","evidenceIds":["e10","e11"]}],"timing":[{"text":"Agreement in force 1 January 2021 to 31 December 2022, keeping its effect for the duration of contracts concluded under chapter 5 during that period (art. 34).","evidenceIds":["e16","e17","e18"]},{"text":"The risk-groups agreement of 16 December 2021 (169183/CO/124) was made generally binding by royal decree of 1 May 2022 (Official Gazette 20 September 2022), which reproduces it as its annex.","evidenceIds":["e19","e20","e21"]}],"quantities":[{"text":"EUR 1,000 premium to the employer per young worker meeting art. 13 for BIB contracts concluded between 1 January 2021 and 31 December 2022 (art. 27). The premium is paid at the earliest in the 7th month after the contract is concluded, within the limits of Constructiv's available funds (arts. 27 and 29).","evidenceIds":["e12","e13","e22","e24","e25","e26"]},{"text":"EUR 700 from Constructiv to the young person after one year in the BIB scheme, if he followed and successfully completed a recognised alternating training before being hired on a BIB contract (art. 28). It too is paid within the limits of Constructiv's available funds (art. 29).","evidenceIds":["e14","e15","e23","e26"]}],"limitations":["Source: deposited PC 124 agreement of 16 December 2021 on risk groups (169183/CO/124, pc124-cao-2021-12-16-risk-groups, registry status SUPERSEDED); a collective agreement, not legislation. Made generally binding by royal decree of 1 May 2022 (Official Gazette 20 September 2022, numac 2022202102; archived as pc124-risk-groups-binding-royal-decree-2022-05-01), confirming FOD WASO's agreement search read 8 December 2026. A word-level comparison on 9 December 2026 of the Dutch Gazette annex with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'CAO', '1 000,00 EUR' for '€ 1000,00', '700 EUR' for '€ 700'), so the deposited-text quotes stand.","Historical: the agreement ran from 1 January 2021 to 31 December 2022; from 2023 the risk-groups agreement of 26 June 2023 (181718/CO/124, pc124-cao-2023-06-26-risk-groups) governs the growth jobs, until 31 December 2026 (premiums: lk-56491fea-1aad-4d88-b659-589244004378 and lk-737b051b-8de5-4804-84c8-c66cc06bf473); it was not compared here. Useful only for payroll and training history of BIB contracts concluded in 2021-2022.","Arts. 14-17 (the coach and the coach's pedagogical training), arts. 18 and 20-26 (training obligations, programme and reviews) were read only in part and are not proposed. Language difference noted by the research: art. 17 Dutch 'aaneengesloten periode van 6 weken' versus French 'période continue de plus de 6 semaines'. The Dutch Gazette annex keeps the Dutch reading (passage p-e24ad0d28c74cd369d3e66f1 of pc124-risk-groups-binding-royal-decree-2022-05-01: 'De werkgever moet de begeleider die gedurende een aaneengesloten periode van 6 weken afwezig is, vervangen en er Constructiv over inlichten.'); the French Gazette text was not read (ejustice rejected the scripted request on 9 December 2026).","Related propositions on the training agreement of the same date: lk-7f4c1d20 and lk-8a7c12a0 (premiums referring to the BIB).","For Flie: at most a contract-type marker (BIB) and the worker's category; premiums are paid by Constructiv, not through Flie.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments on one extracted line and keep extraction errors exactly as extracted. Check the original PDF visually before relying on numbers.","Language difference in art. 29 (documentation only, not resolved here): the Dutch text, both in the deposited agreement (passage p-790fd65d65861e4d6c11b67f) and in the Gazette annex to the royal decree of 1 May 2022 (passage p-6fad9b5dc70a699a64b67a0b), reads 'De door artikelen 27 en 27bis bepaalde premies', while the French text reads 'Les primes définies aux articles 27 et 28'. The agreement has no art. 27bis. The budget limit stated for the EUR 700 premium of art. 28 follows the French text; the Dutch text does not name art. 28. The later agreement of 26 June 2023 reads 'artikelen 27 en 28' in Dutch as well (pc124-cao-2023-06-26-risk-groups, passage p-5bb3fc7e19ea5a678ab2894b), which does not change the 2021 text.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the Dutch/French difference in art. 29 ('27 en 27bis' / '27 et 28') is recorded, not resolved."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e16","e17"],"note":"Art. 34: in force on 1 January 2021."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e17"],"note":"Exclusive: art. 34 gives 31 December 2022 as the last day."},"transitional":[{"text":"The agreement keeps its effect for the duration of contracts concluded under chapter 5 in 2021 and 2022 (art. 34, second paragraph).","evidenceIds":["e18"]}],"verifiedOn":"2026-12-25"}}
```

## lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00

- inputSha256: `84ded0ef040e49b4fc33cec39fd2b24f999eb5c5b1d70d2cedcad42650c893ca`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (cited), pc124-cao-2023-06-26-training-employment/p-17462de56474b17cf070df18 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5c92c18ff1920566e9a21bf2 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-adfc99af00704334efd41c91 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-cebf55e7cf24a249ca03bea0 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00","kind":"amendment","title":"PC 124 training CAO 2023 (181689/CO/124): registry erratum correcting art. 13 § 1 (NL), art. 48 § 2 (NL), a French chapter number and a section heading (agreement in force from 1 January 2023 until 31 December 2026)","actor":{"text":"FPS Employment registry (Directorate of the Registry) for PC 124 agreement 181689/CO/124.","evidenceIds":["e1"]},"action":{"text":"Corrects the Dutch text of art. 13 § 1 (premium after successful first year) and art. 48 § 2 (mentor absent for a continuous period of more than six weeks), renumbers the second French 'chapitre 4' of Title III as chapter 5 ('Le régime des formations ...', i.e. the chapter on in-company training with a master-mentor that follows chapter 4 on evening or Saturday training), and deletes 'Section 1' in Title IV chapter 2 in both languages.","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. The Gazette annex prints art. 48 § 2 in the wording of the erratum (the weeks as a figure). The agreements that extend the fixed-term parts after 31 December 2024 have their own binding decrees (see limitations).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"The corrected provisions (arts. 13 and 48, Title III chapter 5 and Title IV chapter 2) belong to the fixed-term parts of the agreement: in force from 1 January 2023, first until 31 December 2024 and, as extended by the agreement of 5 February 2026, until 31 December 2026 (art. 82, § 1).","evidenceIds":["e10","e15"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","The decision date of the erratum is not legible in the extraction. Evidence quotes interleave French and Dutch columns.","The erratum quotes only the opening words 'Le régime des formations ...'; that it is the master-mentor chapter follows from the body text, where the French heading before art. 44 has no legible number, the Dutch heading reads 'Hoofdstuk 5' and art. 44 § 2 refers to 'ce Chapitre 5'. The Gazette annex of the binding decree confirms it: it prints the heading before art. 44 as 'CHAPITRE V. — Le régime des formations internes en entreprise avec un maître-mentor' (passage p-ef20c3f882882d00896545ae).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"ERRATUM ERRATUM"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"L'article 48, § 2 doit être modifié comme Artikel 48, § 2 moet als volgt verbeterd wor-"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"suit: « ... die gedurende een aaneengesloten peri- den: \" ... die gedurende een aaneengesloten pe-"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-56375bf9e2c1c74657e012ea","quote":"Le 2ème chapitre 4 doit être corrigé comme suit: Het 2de hoofdstuk 4 moet als volgt verbeterd"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-56375bf9e2c1c74657e012ea","quote":"Au chapitre 2 du titre IV, « Section 1. » doit être In hoofdstuk 2 van titel IV moet \"Afdeling I.\""},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-adfc99af00704334efd41c91","quote":"De werkgever moet de meester-mentor die gedurende een aaneenge- L’employeur est tenu de remplacer le maître-mentor qui est absent de\nsloten periode van meer dan 6 weken afwezig is, vervangen en l’entreprise pendant une période continue de plus de 6 semaines et d’en"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e10","e15"],"note":"Art. 82, § 1: the corrected articles belong to the fixed-term parts of the agreement, in force from 1 January 2023. The date of the erratum itself is not legible; it corrects the text of the agreement. The agreement is generally binding only from 27 August 2023 (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e15"],"note":"Exclusive. Art. 82, § 1, as replaced by the agreement of 5 February 2026: the fixed-term parts, to which all corrected articles and headings belong, expire on 31 December 2026. What applies from 1 January 2027 is unknown."},"verifiedOn":"2026-12-25"}}
```

## lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192

- inputSha256: `0b28d28287c136a9b2bb5b7b514d50317c54781ccfcefe79d6c2eb982b580024`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8da58a11db1ffa490d618585 (context), pc124-cao-2023-06-26-training-employment/p-8258c04deb2cd7f9796c69db (cited), pc124-cao-2023-06-26-training-employment/p-58891b24c28186e374293b86 (cited), pc124-cao-2023-06-26-training-employment/p-e6612c2d5ba609ca04a2348d (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (cited), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192","kind":"threshold","title":"PC 124 individual training right, 2030 onwards: 5 days a year for a full-time worker in companies with at least 20 workers (CAO of 26 June 2023, art. 17 § 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"§ 2. Krachtens artikel53, §2 van deze wet wordt het § 2. Conformément à l'article 53, §2 de cette loi, la"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- vanaf 1 januari 2030: 5 dagen. - à partir du 1er janvier 2030 : 5 jours."},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"Voor werknemers die niet voltijds worden Pour les travailleurs qui ne sont pas occupés à"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-58891b24c28186e374293b86","quote":"Het groeipad zal maximaal worden ingevuld met La trajectoire de croissance sera réalisée au"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-5a94dd69d9d4f1ec3f394453","quote":"overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en\nwerking op 1 januari 2023."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Full-time workers of PC 124 companies with at least 20 workers (art. 17 § 1).","evidenceIds":["e1"]},"action":{"text":"Have an individual training right of 5 days a year, as a step of the sector's growth path under art. 53 § 2 of the Act of 3 October 2022.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For workers who are not full-time and/or not under contract for the whole calendar year, the right is determined under art. 50 § 3 of the Act.","evidenceIds":["e3"]},{"text":"The growth path is to be filled as far as possible with weekday training under the agreement, monitored by Constructiv's committee.","evidenceIds":["e4"]}],"timing":[{"text":"The agreement (181689/CO/124) is generally binding by the royal decree of 12 August 2024 (Gazette of 27 August 2024). A binding decree can go back at most one year before its publication (art. 32 of the Act of 5 December 1968), so the agreement binds all PC 124 employers and workers within its scope from 27 August 2023. Art. 17 is concluded for an indefinite period (art. 82 § 2).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"5 days a year.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, which joined rules with different periods. This record holds the step of 5 days. The original keeps its text and history.","All steps: lk-e14008f6-e857-4755-bb49-f61d6567a982 (2.5 days, 1 January 2023 to 31 December 2025), lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59 (3 days, 2026), lk-8b273089-e7b2-4dd2-a23b-de248cf6a789 (3.5 days, 2027), lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4 (4 days, 2028), lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f (4.5 days, 2029), lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192 (5 days, 2030 onwards).","The scope of at least 20 workers and the way the right is carried out are in lk-63c980e7-bc52-41cc-9b94-653dd26fd52c.","Art. 17 belongs to the part concluded for an indefinite period, which a party can end with six months' notice. The fixed-term parts of the agreement, which end on 31 December 2026, do not include it. Changes to the Act of 3 October 2022 after June 2023 were not checked.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48","evidenceIds":["e1","e2"],"note":"This record holds the step of 5 days."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2030-01-01","evidenceIds":["e2"],"note":"Start of this step in art. 17 § 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"Last step in the text; no end date."},"verifiedOn":"2026-12-25"}}
```

## lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f

- inputSha256: `6181107fa964593b37f5403b691a98b1348d52e7d827d106980a2c683376027b`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8da58a11db1ffa490d618585 (context), pc124-cao-2023-06-26-training-employment/p-8258c04deb2cd7f9796c69db (cited), pc124-cao-2023-06-26-training-employment/p-58891b24c28186e374293b86 (cited), pc124-cao-2023-06-26-training-employment/p-e6612c2d5ba609ca04a2348d (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (cited), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f","kind":"threshold","title":"PC 124 individual training right, 2029: 4.5 days a year for a full-time worker in companies with at least 20 workers (CAO of 26 June 2023, art. 17 § 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"§ 2. Krachtens artikel53, §2 van deze wet wordt het § 2. Conformément à l'article 53, §2 de cette loi, la"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- van 1 januari 2029 tot 31 december 2029: 4,5 - du 1er janvier 2029 au 31 décembre 2029: 4,5"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"Voor werknemers die niet voltijds worden Pour les travailleurs qui ne sont pas occupés à"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-58891b24c28186e374293b86","quote":"Het groeipad zal maximaal worden ingevuld met La trajectoire de croissance sera réalisée au"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-5a94dd69d9d4f1ec3f394453","quote":"overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en\nwerking op 1 januari 2023."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Full-time workers of PC 124 companies with at least 20 workers (art. 17 § 1).","evidenceIds":["e1"]},"action":{"text":"Have an individual training right of 4.5 days a year, as a step of the sector's growth path under art. 53 § 2 of the Act of 3 October 2022.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For workers who are not full-time and/or not under contract for the whole calendar year, the right is determined under art. 50 § 3 of the Act.","evidenceIds":["e3"]},{"text":"The growth path is to be filled as far as possible with weekday training under the agreement, monitored by Constructiv's committee.","evidenceIds":["e4"]}],"timing":[{"text":"The agreement (181689/CO/124) is generally binding by the royal decree of 12 August 2024 (Gazette of 27 August 2024). A binding decree can go back at most one year before its publication (art. 32 of the Act of 5 December 1968), so the agreement binds all PC 124 employers and workers within its scope from 27 August 2023. Art. 17 is concluded for an indefinite period (art. 82 § 2).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"4.5 days a year.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, which joined rules with different periods. This record holds the step of 4.5 days. The original keeps its text and history.","All steps: lk-e14008f6-e857-4755-bb49-f61d6567a982 (2.5 days, 1 January 2023 to 31 December 2025), lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59 (3 days, 2026), lk-8b273089-e7b2-4dd2-a23b-de248cf6a789 (3.5 days, 2027), lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4 (4 days, 2028), lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f (4.5 days, 2029), lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192 (5 days, 2030 onwards).","The scope of at least 20 workers and the way the right is carried out are in lk-63c980e7-bc52-41cc-9b94-653dd26fd52c.","Art. 17 belongs to the part concluded for an indefinite period, which a party can end with six months' notice. The fixed-term parts of the agreement, which end on 31 December 2026, do not include it. Changes to the Act of 3 October 2022 after June 2023 were not checked.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48","evidenceIds":["e1","e2"],"note":"This record holds the step of 4.5 days."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e2"],"note":"Start of this step in art. 17 § 2."},"applicationUntil":{"status":"KNOWN","value":"2030-01-01","evidenceIds":["e2"],"note":"Exclusive: the next step starts on this day."},"verifiedOn":"2026-12-25"}}
```

## lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59

- inputSha256: `bcd38312427ab87644dea3b39d0a37dd45d4741bcf817a4723a6ba2d6c18af4e`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8da58a11db1ffa490d618585 (context), pc124-cao-2023-06-26-training-employment/p-8258c04deb2cd7f9796c69db (cited), pc124-cao-2023-06-26-training-employment/p-58891b24c28186e374293b86 (cited), pc124-cao-2023-06-26-training-employment/p-e6612c2d5ba609ca04a2348d (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (cited), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59","kind":"threshold","title":"PC 124 individual training right, 2026: 3 days a year for a full-time worker in companies with at least 20 workers (CAO of 26 June 2023, art. 17 § 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"§ 2. Krachtens artikel53, §2 van deze wet wordt het § 2. Conformément à l'article 53, §2 de cette loi, la"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- van 1 januari 2026 tot 31 december 2026: 3 - du 1er janvier 2026 au 31 décembre 2026: 3 jours"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"Voor werknemers die niet voltijds worden Pour les travailleurs qui ne sont pas occupés à"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-58891b24c28186e374293b86","quote":"Het groeipad zal maximaal worden ingevuld met La trajectoire de croissance sera réalisée au"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-5a94dd69d9d4f1ec3f394453","quote":"overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en\nwerking op 1 januari 2023."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Full-time workers of PC 124 companies with at least 20 workers (art. 17 § 1).","evidenceIds":["e1"]},"action":{"text":"Have an individual training right of 3 days a year, as a step of the sector's growth path under art. 53 § 2 of the Act of 3 October 2022.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For workers who are not full-time and/or not under contract for the whole calendar year, the right is determined under art. 50 § 3 of the Act.","evidenceIds":["e3"]},{"text":"The growth path is to be filled as far as possible with weekday training under the agreement, monitored by Constructiv's committee.","evidenceIds":["e4"]}],"timing":[{"text":"The agreement (181689/CO/124) is generally binding by the royal decree of 12 August 2024 (Gazette of 27 August 2024). A binding decree can go back at most one year before its publication (art. 32 of the Act of 5 December 1968), so the agreement binds all PC 124 employers and workers within its scope from 27 August 2023. Art. 17 is concluded for an indefinite period (art. 82 § 2).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"3 days a year.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, which joined rules with different periods. This record holds the step of 3 days. The original keeps its text and history.","All steps: lk-e14008f6-e857-4755-bb49-f61d6567a982 (2.5 days, 1 January 2023 to 31 December 2025), lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59 (3 days, 2026), lk-8b273089-e7b2-4dd2-a23b-de248cf6a789 (3.5 days, 2027), lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4 (4 days, 2028), lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f (4.5 days, 2029), lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192 (5 days, 2030 onwards).","The scope of at least 20 workers and the way the right is carried out are in lk-63c980e7-bc52-41cc-9b94-653dd26fd52c.","Art. 17 belongs to the part concluded for an indefinite period, which a party can end with six months' notice. The fixed-term parts of the agreement, which end on 31 December 2026, do not include it. Changes to the Act of 3 October 2022 after June 2023 were not checked.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48","evidenceIds":["e1","e2"],"note":"This record holds the step of 3 days."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"Start of this step in art. 17 § 2."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2"],"note":"Exclusive: the next step starts on this day."},"verifiedOn":"2026-12-25"}}
```

## lk-737b051b-8de5-4804-84c8-c66cc06bf473

- inputSha256: `2646a1db536b2fb7a1c97c6dc6647683d51b47695ebbc0732ed0201b70561817`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-d7d4bc7190bf0c91070f635d (context), pc124-cao-2023-06-26-training-employment/p-0f3eed337f04bd3aa4ff9d02 (cited), pc124-cao-2023-06-26-training-employment/p-89fee623eeb0e1e808d5d714 (cited), pc124-cao-2023-06-26-training-employment/p-283e85980cab99394e63c678 (context), pc124-cao-2023-06-26-risk-groups/p-5548ed66abf404f0b8428dbc (context), pc124-cao-2023-06-26-risk-groups/p-43ad716e96479a11d93bdd36 (cited), pc124-cao-2023-06-26-risk-groups/p-b4bf6ce8ecb5e36c7e7c84d8 (cited), pc124-cao-2023-06-26-risk-groups/p-5bb3fc7e19ea5a678ab2894b (cited), pc124-cao-2023-06-26-risk-groups/p-86f75e7dcc79f7413bc9d9f0 (context), pc124-cao-2025-09-25-risk-groups-extension/p-76b22febeb043c218a2e1546 (context), pc124-cao-2025-09-25-risk-groups-extension/p-24b23a8c81657e7e781024c6 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-risk-groups/p-d9d4826d1a2f37afe8341660 (context), pc124-cao-2023-06-26-risk-groups/p-90cae342e61b52a5dee69dbb (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-737b051b-8de5-4804-84c8-c66cc06bf473","kind":"reference","title":"PC 124 training agreement 2023 art. 14 (until 31 December 2026): EUR 700 complementary premium from Constructiv for a young person after one year in a construction growth-path job (BIB), under the risk-groups agreement of 26 June 2023","actor":{"text":"Young person who received a premium under art. 13 and has worked one year under the BIB scheme.","evidenceIds":["e1","e2","e16","e17"]},"action":{"text":"Is also granted a complementary premium, whose terms are set by chapter 5 of the PC 124 CAO of 26 June 2023 on sustainable integration, reintegration and training of risk groups. In that chapter, art. 28 has Constructiv grant a premium of EUR 700 after one year of employment in the BIB scheme.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Under art. 28 of the risk-groups CAO the premium goes to the young person who followed and successfully completed an alternating training organised by the communities and regions and recognised by Constructiv's management committee, and who was then hired by a PC 124 undertaking under a construction growth-path contract (BIB).","evidenceIds":["e7","e8","e9","e10","e11","e18","e19"]}],"timing":[{"text":"After one year of employment in the BIB scheme.","evidenceIds":["e1","e5"]},{"text":"The risk-groups CAO, as last extended by the agreement of 25 September 2025, runs from 1 January 2023 and expires on 31 December 2026.","evidenceIds":["e14","e15"]},{"text":"The training agreement (181689/CO/124), which grants the premium, is extended to 31 December 2026 by the agreement of 5 February 2026.","evidenceIds":["e28"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. The agreements that extend the fixed-term parts after 31 December 2024 have their own binding decrees (see limitations).","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27"]}],"quantities":[{"text":"EUR 700 (risk-groups CAO art. 28), paid within the limits of Constructiv's available means (art. 29).","evidenceIds":["e7","e12","e13"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","The referenced risk-groups CAO of 26 June 2023 (181718/CO/124) is now archived (source pc124-cao-2023-06-26-risk-groups); its chapter 5 (arts. 12-29) is the construction growth-jobs scheme. Art. 28 is the only premium in that chapter for the young person after one year in the scheme, so it is read here as the complementary premium of training CAO art. 14; art. 28 itself does not use the word 'complementary' and is not limited to holders of an art. 13 (3-year training) premium, so this identification is a reading, not a statement of either text. Art. 28 leaves further practical payment terms to Constructiv's management committee, which were not read. Unlike the employer premium of art. 27 (proposition lk-56491fea-1aad-4d88-b659-589244004378), art. 28 contains no contract-date window. Art. 27 limits the EUR 1,000 employer premium to contracts concluded between 1 January 2023 and 31 December 2024; Constructiv's page (source constructiv-bib-growth-jobs-page, checked 8 December 2026) still offers it without a date limit, and no published source establishes that it is paid for contracts concluded in 2025 or 2026, so confirm with Constructiv; Constructiv's annual report 2025 (read in full, 43 pages; growth-job page archived as source constructiv-annual-report-2025-growth-jobs; a report, not law) counts 1,424 growth jobs started in 2025 and mentions financial support, 'bv. premies', in general terms, but nowhere gives a premium amount, a number of premiums paid or contract dates, so it does not show that the art. 27 premium was paid for a contract concluded in 2025. The report's 'premies' can equally cover this EUR 700, which it does not name either. The risk-groups CAO is a sectoral collective agreement, not legislation; it was made generally binding by royal decree of 25 January 2024 (Belgian Official Gazette 13 February 2024, source pc124-risk-groups-cao-binding-2024-01-25) and its extension 195667/CO/124 by royal decree of 23 January 2026 (Gazette 16 February 2026, source pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23), both now archived with the agreement annexed. The decrees name no start date of their own, so art. 32 of the Act of 5 December 1968 on collective labour agreements (source collective-agreements-act-1968; proposition lk-3c96b801-afdb-44a2-b792-8c48a0704b56): a decree declaring an agreement generally binding takes effect from the date on which the agreement enters into force, but can never reach back more than one year before the decree's publication. On that rule 181718/CO/124 (in force 1 January 2023, Gazette 13 February 2024) is generally binding from 13 February 2023, not from 1 January 2023, and its extension 195667/CO/124 (in force 1 January 2026, Gazette 16 February 2026) from 1 January 2026. The extension in between, 194542/CO/124 (in force 1 January 2025; royal decree of 11 January 2026, Gazette 23 January 2026, source pc124-extension-cao-2025-07-03-binding-2026-01-11), is on the same rule generally binding from 23 January 2025, not from 1 January 2025. The cap is counted here as publication date minus one year; no archived authority confirms the day count (13 or 14 February 2023; 23 or 24 January 2025). Before or without a decree, the organisations that concluded the agreement and their member employers are bound from the agreement's own entry into force (art. 19 of the Act), and other employers in the committee's remit only by the clauses on individual employment relations, unless a written clause in the individual contract departs from them, from fifteen days after the Gazette notice of deposit (art. 26; the notice dates are not archived).","Validity: art. 34 first paragraph of the risk-groups CAO (originally 1 January 2023-31 December 2024) was replaced by the agreement of 3 July 2025 (194542/CO/124, art. 9: to 31 December 2025) and again by the agreement of 25 September 2025 (195667/CO/124, source pc124-cao-2025-09-25-risk-groups-extension, in force 1 January 2026 to 31 December 2026: to 31 December 2026). Both this premium's basis and the training CAO (art. 82 § 1) therefore run to 31 December 2026 and now line up; what applies from 1 January 2027 is unknown. Under art. 34 second paragraph the risk-groups CAO keeps its effect during the term of contracts concluded under chapter 5 within its validity period. Art. 14 refers only to a premium under art. 13 (3-year training), not art. 12; premiums are paid within Constructiv's budget (art. 15).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-0f3eed337f04bd3aa4ff9d02","quote":"Artikel 14. Na een jaar tewerkstelling in het kader Article 14. Après un an d'occupation dans le cadre"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-0f3eed337f04bd3aa4ff9d02","quote":"wordt ook een aanvullende premie toegekend aan une prime complémentaire est également accordée"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-89fee623eeb0e1e808d5d714","quote":"aanvullende premie wordt bepaald door de complémentaire est déterminée par les dispositions"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-89fee623eeb0e1e808d5d714","quote":"bepalingen van Hoofdstuk 5 van de cao van 26 juni du Chapitre 5 de la CCT du 26 juin 2023 relative à"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"Artikel28. Na een jaar tewerkstelling in de regeling"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"van de bouwingroeibaan (BIB), kent Constructiv"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-b4bf6ce8ecb5e36c7e7c84d8","quote":"een premie van € 700 toe aan de jongere die een"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-b4bf6ce8ecb5e36c7e7c84d8","quote":"georganiseerde alternerende opleiding heeft"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-b4bf6ce8ecb5e36c7e7c84d8","quote":"gevolgd en met succes heeft voltooid, die door het"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-b4bf6ce8ecb5e36c7e7c84d8","quote":"bedoelde Beheerscomité is erkend en die daarna"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-b4bf6ce8ecb5e36c7e7c84d8","quote":"kader van een bouwingroeibaanovereenkomst"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-5bb3fc7e19ea5a678ab2894b","quote":"Artikel 29. De door artikelen 27 en 28 bepaalde"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-5bb3fc7e19ea5a678ab2894b","quote":"beschikbare middelen van Constructiv uitbetaald."},{"id":"e14","sourceId":"pc124-cao-2025-09-25-risk-groups-extension","passageId":"p-24b23a8c81657e7e781024c6","quote":"werking op 1 januari 2023 en verstrijkt op 31"},{"id":"e15","sourceId":"pc124-cao-2025-09-25-risk-groups-extension","passageId":"p-24b23a8c81657e7e781024c6","quote":"december 2026.\""},{"id":"e16","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-0f3eed337f04bd3aa4ff9d02","quote":"de jongere die een premie genoot overeenkomstig"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-89fee623eeb0e1e808d5d714","quote":"artikel 13 van deze overeenkomst. Deze"},{"id":"e18","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-b4bf6ce8ecb5e36c7e7c84d8","quote":"door de gemeenschappen en gewesten"},{"id":"e19","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-b4bf6ce8ecb5e36c7e7c84d8","quote":"werd aangeworven door een onderneming"},{"id":"e20","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e21","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e22","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e23","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e24","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124)"},{"id":"e29","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-90cae342e61b52a5dee69dbb","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e30","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-90cae342e61b52a5dee69dbb","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e31","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-90cae342e61b52a5dee69dbb","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e32","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-90cae342e61b52a5dee69dbb","quote":"gesloten overeenkomstig de bepalingen van"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e24","e14"],"note":"Art. 82, § 1, of the training agreement and art. 34 of the risk-groups agreement: both in force on 1 January 2023. Generally binding later: see timing."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e14","e15","e28"],"note":"Exclusive: both agreements run until 31 December 2026 as last extended. No extension for 2027 is archived."},"transitional":[{"text":"After 31 December 2026: under art. 34, second paragraph, the risk-groups agreement keeps its effect during the term of contracts concluded under its chapter 5 within its validity period. The training agreement itself is recorded only until 31 December 2026.","evidenceIds":["e29","e30","e31","e32"]}],"verifiedOn":"2026-12-25"}}
```

## lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4

- inputSha256: `4500a4e5a0a4b67046991387d6232c7e561b1127072137ed7219054b0b93f834`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8da58a11db1ffa490d618585 (context), pc124-cao-2023-06-26-training-employment/p-8258c04deb2cd7f9796c69db (cited), pc124-cao-2023-06-26-training-employment/p-58891b24c28186e374293b86 (cited), pc124-cao-2023-06-26-training-employment/p-e6612c2d5ba609ca04a2348d (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (cited), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4","kind":"threshold","title":"PC 124 individual training right, 2028: 4 days a year for a full-time worker in companies with at least 20 workers (CAO of 26 June 2023, art. 17 § 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"§ 2. Krachtens artikel53, §2 van deze wet wordt het § 2. Conformément à l'article 53, §2 de cette loi, la"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- van 1 januari 2028 tot 31 december 2028: 4 - du 1er janvier 2028 au 31 décembre 2028: 4 jours"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"Voor werknemers die niet voltijds worden Pour les travailleurs qui ne sont pas occupés à"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-58891b24c28186e374293b86","quote":"Het groeipad zal maximaal worden ingevuld met La trajectoire de croissance sera réalisée au"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-5a94dd69d9d4f1ec3f394453","quote":"overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en\nwerking op 1 januari 2023."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Full-time workers of PC 124 companies with at least 20 workers (art. 17 § 1).","evidenceIds":["e1"]},"action":{"text":"Have an individual training right of 4 days a year, as a step of the sector's growth path under art. 53 § 2 of the Act of 3 October 2022.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For workers who are not full-time and/or not under contract for the whole calendar year, the right is determined under art. 50 § 3 of the Act.","evidenceIds":["e3"]},{"text":"The growth path is to be filled as far as possible with weekday training under the agreement, monitored by Constructiv's committee.","evidenceIds":["e4"]}],"timing":[{"text":"The agreement (181689/CO/124) is generally binding by the royal decree of 12 August 2024 (Gazette of 27 August 2024). A binding decree can go back at most one year before its publication (art. 32 of the Act of 5 December 1968), so the agreement binds all PC 124 employers and workers within its scope from 27 August 2023. Art. 17 is concluded for an indefinite period (art. 82 § 2).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"4 days a year.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, which joined rules with different periods. This record holds the step of 4 days. The original keeps its text and history.","All steps: lk-e14008f6-e857-4755-bb49-f61d6567a982 (2.5 days, 1 January 2023 to 31 December 2025), lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59 (3 days, 2026), lk-8b273089-e7b2-4dd2-a23b-de248cf6a789 (3.5 days, 2027), lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4 (4 days, 2028), lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f (4.5 days, 2029), lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192 (5 days, 2030 onwards).","The scope of at least 20 workers and the way the right is carried out are in lk-63c980e7-bc52-41cc-9b94-653dd26fd52c.","Art. 17 belongs to the part concluded for an indefinite period, which a party can end with six months' notice. The fixed-term parts of the agreement, which end on 31 December 2026, do not include it. Changes to the Act of 3 October 2022 after June 2023 were not checked.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48","evidenceIds":["e1","e2"],"note":"This record holds the step of 4 days."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e2"],"note":"Start of this step in art. 17 § 2."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e2"],"note":"Exclusive: the next step starts on this day."},"verifiedOn":"2026-12-25"}}
```

## lk-8b273089-e7b2-4dd2-a23b-de248cf6a789

- inputSha256: `fe7e0abdd2e5ffd2bd86bf8dce80db7e588eb52562f7eb703ef8d715c44696e8`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8da58a11db1ffa490d618585 (context), pc124-cao-2023-06-26-training-employment/p-8258c04deb2cd7f9796c69db (cited), pc124-cao-2023-06-26-training-employment/p-58891b24c28186e374293b86 (cited), pc124-cao-2023-06-26-training-employment/p-e6612c2d5ba609ca04a2348d (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (cited), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8b273089-e7b2-4dd2-a23b-de248cf6a789","kind":"threshold","title":"PC 124 individual training right, 2027: 3.5 days a year for a full-time worker in companies with at least 20 workers (CAO of 26 June 2023, art. 17 § 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"§ 2. Krachtens artikel53, §2 van deze wet wordt het § 2. Conformément à l'article 53, §2 de cette loi, la"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- van 1 januari 2027 tot 31 december 2027: 3,5 - du 1er janvier 2027 au 31 décembre 2027 : 3,5"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"Voor werknemers die niet voltijds worden Pour les travailleurs qui ne sont pas occupés à"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-58891b24c28186e374293b86","quote":"Het groeipad zal maximaal worden ingevuld met La trajectoire de croissance sera réalisée au"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-5a94dd69d9d4f1ec3f394453","quote":"overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en\nwerking op 1 januari 2023."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Full-time workers of PC 124 companies with at least 20 workers (art. 17 § 1).","evidenceIds":["e1"]},"action":{"text":"Have an individual training right of 3.5 days a year, as a step of the sector's growth path under art. 53 § 2 of the Act of 3 October 2022.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For workers who are not full-time and/or not under contract for the whole calendar year, the right is determined under art. 50 § 3 of the Act.","evidenceIds":["e3"]},{"text":"The growth path is to be filled as far as possible with weekday training under the agreement, monitored by Constructiv's committee.","evidenceIds":["e4"]}],"timing":[{"text":"The agreement (181689/CO/124) is generally binding by the royal decree of 12 August 2024 (Gazette of 27 August 2024). A binding decree can go back at most one year before its publication (art. 32 of the Act of 5 December 1968), so the agreement binds all PC 124 employers and workers within its scope from 27 August 2023. Art. 17 is concluded for an indefinite period (art. 82 § 2).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"3.5 days a year.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, which joined rules with different periods. This record holds the step of 3.5 days. The original keeps its text and history.","All steps: lk-e14008f6-e857-4755-bb49-f61d6567a982 (2.5 days, 1 January 2023 to 31 December 2025), lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59 (3 days, 2026), lk-8b273089-e7b2-4dd2-a23b-de248cf6a789 (3.5 days, 2027), lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4 (4 days, 2028), lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f (4.5 days, 2029), lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192 (5 days, 2030 onwards).","The scope of at least 20 workers and the way the right is carried out are in lk-63c980e7-bc52-41cc-9b94-653dd26fd52c.","Art. 17 belongs to the part concluded for an indefinite period, which a party can end with six months' notice. The fixed-term parts of the agreement, which end on 31 December 2026, do not include it. Changes to the Act of 3 October 2022 after June 2023 were not checked.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48","evidenceIds":["e1","e2"],"note":"This record holds the step of 3.5 days."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2"],"note":"Start of this step in art. 17 § 2."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e2"],"note":"Exclusive: the next step starts on this day."},"verifiedOn":"2026-12-25"}}
```

## lk-e14008f6-e857-4755-bb49-f61d6567a982

- inputSha256: `a2247cc812162beecfa292281164b847466e5ae0d0761bed0ce75c9085d210c3`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8da58a11db1ffa490d618585 (context), pc124-cao-2023-06-26-training-employment/p-8258c04deb2cd7f9796c69db (cited), pc124-cao-2023-06-26-training-employment/p-58891b24c28186e374293b86 (cited), pc124-cao-2023-06-26-training-employment/p-e6612c2d5ba609ca04a2348d (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (cited), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e14008f6-e857-4755-bb49-f61d6567a982","kind":"threshold","title":"PC 124 individual training right, 1 January 2023 to 31 December 2025: 2.5 days a year for a full-time worker in companies with at least 20 workers (CAO of 26 June 2023, art. 17 § 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"§ 2. Krachtens artikel53, §2 van deze wet wordt het § 2. Conformément à l'article 53, §2 de cette loi, la"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- van 1 januari 2023 tot 31 december 2025: 2,5 - du 1er janvier 2023 au 31 décembre 2025: 2,5"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"Voor werknemers die niet voltijds worden Pour les travailleurs qui ne sont pas occupés à"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-58891b24c28186e374293b86","quote":"Het groeipad zal maximaal worden ingevuld met La trajectoire de croissance sera réalisée au"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-5a94dd69d9d4f1ec3f394453","quote":"overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en\nwerking op 1 januari 2023."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Full-time workers of PC 124 companies with at least 20 workers (art. 17 § 1).","evidenceIds":["e1"]},"action":{"text":"Have an individual training right of 2.5 days a year, as a step of the sector's growth path under art. 53 § 2 of the Act of 3 October 2022.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For workers who are not full-time and/or not under contract for the whole calendar year, the right is determined under art. 50 § 3 of the Act.","evidenceIds":["e3"]},{"text":"The growth path is to be filled as far as possible with weekday training under the agreement, monitored by Constructiv's committee.","evidenceIds":["e4"]}],"timing":[{"text":"The agreement (181689/CO/124) is generally binding by the royal decree of 12 August 2024 (Gazette of 27 August 2024). A binding decree can go back at most one year before its publication (art. 32 of the Act of 5 December 1968), so the agreement binds all PC 124 employers and workers within its scope from 27 August 2023. Art. 17 is concluded for an indefinite period (art. 82 § 2).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"2.5 days a year.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, which joined rules with different periods. This record holds the step of 2.5 days. The original keeps its text and history.","All steps: lk-e14008f6-e857-4755-bb49-f61d6567a982 (2.5 days, 1 January 2023 to 31 December 2025), lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59 (3 days, 2026), lk-8b273089-e7b2-4dd2-a23b-de248cf6a789 (3.5 days, 2027), lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4 (4 days, 2028), lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f (4.5 days, 2029), lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192 (5 days, 2030 onwards).","The scope of at least 20 workers and the way the right is carried out are in lk-63c980e7-bc52-41cc-9b94-653dd26fd52c.","Art. 17 belongs to the part concluded for an indefinite period, which a party can end with six months' notice. The fixed-term parts of the agreement, which end on 31 December 2026, do not include it. Changes to the Act of 3 October 2022 after June 2023 were not checked.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48","evidenceIds":["e1","e2"],"note":"This record holds the step of 2.5 days."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e2"],"note":"Start of this step in art. 17 § 2. Generally binding on all PC 124 employers only from 27 August 2023 (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"Exclusive: the next step starts on this day."},"verifiedOn":"2026-12-25"}}
```

## lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a

- inputSha256: `133f80e142c0d301b2698d49b4854e201a7ae9031bb90128002f8550fcc81252`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-fa46cbee50d2ae885929526b (context), pc124-cao-2023-06-26-training-employment/p-cf39f09ed427c49b601cdcd2 (cited), pc124-cao-2023-06-26-training-employment/p-dde4b794acaa9f932734d747 (context), pc124-cao-2023-06-26-training-employment/p-c56e65ae6cf9d2cbfbdb2c0a (cited), pc124-cao-2023-06-26-training-employment/p-a30926d0d57a846bf15aa443 (context), pc124-cao-2023-06-26-training-employment/p-6b7e2af6ff3ae44ea396e65a (context), pc124-cao-2023-06-26-training-employment/p-d7d4bc7190bf0c91070f635d (cited), pc124-cao-2023-06-26-training-employment/p-0f3eed337f04bd3aa4ff9d02 (context), pc124-cao-2023-06-26-training-employment/p-89fee623eeb0e1e808d5d714 (context), pc124-cao-2023-06-26-training-employment/p-283e85980cab99394e63c678 (cited), pc124-cao-2023-06-26-training-employment/p-111b0a2835a309c10601b91a (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-risk-groups/p-0d443e34da35e0c67f7cf9ee (context), pc124-cao-2023-06-26-risk-groups/p-80a14d2850dd43e079fe9cd8 (cited), pc124-cao-2023-06-26-risk-groups/p-e4646ed262f868bd208eb6a9 (cited), pc124-cao-2023-06-26-risk-groups/p-822cbb11aab28b48b6016b78 (context), pc124-cao-2025-09-25-risk-groups-extension/p-76b22febeb043c218a2e1546 (context), pc124-cao-2025-09-25-risk-groups-extension/p-24b23a8c81657e7e781024c6 (cited), constructiv-bib-growth-jobs-page/p-348d93cc279a971b078d3810 (context), constructiv-bib-growth-jobs-page/p-d52b6dec0c4696a11a3c567a (cited), constructiv-bib-growth-jobs-page/p-acc77c030c96fadb81cc4ef0 (context), pc124-risk-groups-project-2022-2023-interim-report/p-50e13060f2a3238e254e3f4d (cited), pc124-risk-groups-project-2022-2023-interim-report/p-7895989651c844a32b896aa7 (cited), pc124-risk-groups-project-2022-2023-interim-report/p-54cf18bd56f48578d23a0006 (context), pc124-risk-groups-cao-binding-2024-01-25/p-65c1d07edcbe73d640c3d66d (context), pc124-risk-groups-cao-binding-2024-01-25/p-8c7805e72dcf562ed0f384d3 (cited), pc124-risk-groups-cao-binding-2024-01-25/p-510004ed0c6a21c0c2078ca1 (context), research-risk-groups-royal-decree-2013-02-19-art-189-4/p-716b5626e4992c22b9b423c7 (cited), research-risk-groups-royal-decree-2013-02-19-art-189-4/p-b214824d56bee09f12edd1bc (cited), research-risk-groups-royal-decree-2013-02-19-art-189-4/p-1a2f984b91859ddad67bdafb (context), research-risk-groups-royal-decree-2013-02-19-art-189-4/p-d53eb93eaaca4b4d8f34df91 (cited), diverse-provisions-act-2006-12-27-i/p-16b4a3361fcc2a71681672f8 (context), diverse-provisions-act-2006-12-27-i/p-caa7f428c03d0b47c716371a (cited), diverse-provisions-act-2006-12-27-i/p-6631ec8f40c1d033e4fe3c75 (context), diverse-provisions-act-2006-12-27-i/p-a3d68839f36f579d443862a2 (cited), diverse-provisions-act-2006-12-27-i/p-4a474c81f35e3a57cc450f0d (context), risk-groups-royal-decree-2013-11-26-art-191-3/p-5e96fa22b6ab8798c2662104 (context), risk-groups-royal-decree-2013-11-26-art-191-3/p-8ce2cba87c5ff006130c095f (cited), risk-groups-royal-decree-2013-11-26-art-191-3/p-68804330f526c7afae3fcf4d (cited), risk-groups-royal-decree-2013-11-26-art-191-3/p-498ad707767bf5c378b9f4f3 (context), research-risk-groups-royal-decree-2013-02-19-art-189-4/p-b5ee6f54185391632d41e809 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a","kind":"financial","title":"PC 124 training agreement 2023 arts. 11, 12 § 2 and 13 § 3 (until 31 December 2026): EUR 700 encouragement premium from Constructiv to a young person hired on a construction growth-path contract (BIB) after recognised alternating training","actor":{"text":"Young person who successfully completed an alternating training of at least one year organised by the communities or regions and recognised by Constructiv's management committee (art. 2 § 3), including the 2- and 3-year trainings of arts. 12-13.","evidenceIds":["e1","e2","e5","e6"]},"action":{"text":"Receives from Constructiv an encouragement premium when hired by a PC 124 company under a construction growth-path contract (BIB/ETC) as defined in chapter 5 of the PC 124 CAO of 26 June 2023 on risk groups.","evidenceIds":["e1","e3","e5","e6"]},"conditions":[{"text":"Growth-path job as defined in chapter 5 of the risk-groups CAO (art. 12): a scheme of temporary guidance for young workers hired by a PC 124 employer on a full-time employment contract of indefinite duration; the scheme applies for 18 months from the start of performance of the contract.","evidenceIds":["e9","e10","e11","e12","e13"]},{"text":"Young worker under that scheme (risk-groups CAO art. 13): no longer subject to any compulsory schooling, 'niet ouder ... dan 26 jaar bij het sluiten' of the employment contract (not older than 26 years when it is concluded), and not previously employed as a worker in a PC 124 undertaking for more than 12 months. That is all the agreement's text says on age; it does not say whether 'not older than 26' ends at the 26th or at the 27th birthday. Guidance, not law: Constructiv's page addresses young people 'van minder dan 27 jaar' and the sector's interim report 2022-2023 to the FPS Employment (a report, not law) describes the young person as 'jonger dan 27 ... wanneer de arbeidsovereenkomst afgesloten wordt', reading the condition as met up to the day before the 27th birthday; that reading rests on administrative practice, and a strict reading (until the 26th birthday) is not excluded by the wording.","evidenceIds":["e14","e15","e16","e17","e18","e21","e22"]}],"timing":[{"text":"Paid at the earliest at the end of the first quarter following the hiring under a BIB.","evidenceIds":["e4"]},{"text":"Valid from 1 January 2023 until 31 December 2026, the end of the agreement as last extended.","evidenceIds":["e47","e8"]},{"text":"The risk-groups CAO that defines the growth-path job runs, as last extended by the agreement of 25 September 2025, from 1 January 2023 to 31 December 2026.","evidenceIds":["e19","e20"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. The agreements that extend the fixed-term parts after 31 December 2024 have their own binding decrees (see limitations).","evidenceIds":["e43","e44","e45","e46","e47","e48","e49","e50"]}],"quantities":[{"text":"EUR 700, paid within Constructiv's available budget.","evidenceIds":["e1","e7"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","The premium is paid by Constructiv to the young person, not by the employer; on the text it has no payroll impact for the employer. The agreement does not say whether the premium is still paid in 2027 for a young person hired by 31 December 2026. The meaning of 'successfully completed' and payment modalities are set by the management committee (art. 15).","The construction growth-path contract (BIB/ETC) is defined in chapter 5 (arts. 12-29) of the PC 124 agreement of 26 June 2023 on risk groups (181718/CO/124), now archived (source pc124-cao-2023-06-26-risk-groups); the conditions above give only arts. 12-13. Not covered here: the qualified-worker guide (arts. 14-17), the wage category I or IA (art. 19), the complementary theoretical training including at least 8 hours of basic safety training (arts. 20-25), the appraisal interview (art. 26), the employer premium of art. 27 (on the texts only for contracts concluded between 1 January 2023 and 31 December 2024; Constructiv's page, checked 8 December 2026, still offers it without a date limit and no published source establishes that it is paid for contracts concluded in 2025 or 2026, so confirm with Constructiv; Constructiv's annual report 2025 (read in full, 43 pages; growth-job page archived as source constructiv-annual-report-2025-growth-jobs; a report, not law) counts 1,424 growth jobs started in 2025 and mentions financial support, 'bv. premies', in general terms, but nowhere gives a premium amount, a number of premiums paid or contract dates, so it does not show that the art. 27 premium was paid for a contract concluded in 2025; see proposition lk-56491fea-1aad-4d88-b659-589244004378) and the further EUR 700 that Constructiv grants the young person after one year in the scheme (art. 28; see proposition lk-737b051b-8de5-4804-84c8-c66cc06bf473). The age condition is quoted from an OCR'd PDF with a damaged list layout; the clean Gazette text annexed to the royal decree of 25 January 2024 (source pc124-risk-groups-cao-binding-2024-01-25, art. 13) confirms it: 'mag niet ouder zijn dan 26 jaar bij het sluiten van de arbeidsovereenkomst'. Constructiv's web page on growth jobs (source constructiv-bib-growth-jobs-page; guidance, not law) says 'minder dan 27 jaar', and the sector's interim report 2022-2023 to the FPS Employment (source pc124-risk-groups-project-2022-2023-interim-report; a report, not law) says 'jonger dan 27' when the contract is concluded: the sector reads 'not older than 26' in completed years, up to the day before the 27th birthday. That is an interpretation resting on administrative practice; no statute, ruling or official note settling the phrase was found, and a strict reading (until the 26th birthday) is not excluded by the wording. The same report limits the subsidised supplementary project to young people under 26 at the start, a limit on that project's funding, not a condition of this premium (see applicability); the under-26 line is that of art. 33 § 3 of the agreement and of the royal decree of 19 February 2013 it cites, and art. 1 of the royal decree of 26 November 2013 applies it to the projects (see the limitation on the under-26 target group). Art. 34 first paragraph of that agreement was replaced by the agreement of 3 July 2025 (to 31 December 2025) and by the agreement of 25 September 2025 (195667/CO/124, source pc124-cao-2025-09-25-risk-groups-extension, in force 1 January 2026 to 31 December 2026: to 31 December 2026), so the BIB scheme and the training CAO both run to 31 December 2026; what applies from 1 January 2027 is unknown. The risk-groups CAO is a sectoral collective agreement, not legislation; it was made generally binding by royal decree of 25 January 2024 (Belgian Official Gazette 13 February 2024, source pc124-risk-groups-cao-binding-2024-01-25) and its extension 195667/CO/124 by royal decree of 23 January 2026 (Gazette 16 February 2026, source pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23), both now archived with the agreement annexed. The decrees name no start date of their own, so art. 32 of the Act of 5 December 1968 on collective labour agreements (source collective-agreements-act-1968; proposition lk-3c96b801-afdb-44a2-b792-8c48a0704b56): a decree declaring an agreement generally binding takes effect from the date on which the agreement enters into force, but can never reach back more than one year before the decree's publication. On that rule 181718/CO/124 (in force 1 January 2023, Gazette 13 February 2024) is generally binding from 13 February 2023, not from 1 January 2023, and its extension 195667/CO/124 (in force 1 January 2026, Gazette 16 February 2026) from 1 January 2026. The extension in between, 194542/CO/124 (in force 1 January 2025; royal decree of 11 January 2026, Gazette 23 January 2026, source pc124-extension-cao-2025-07-03-binding-2026-01-11), is on the same rule generally binding from 23 January 2025, not from 1 January 2025. The cap is counted here as publication date minus one year; no archived authority confirms the day count (13 or 14 February 2023; 23 or 24 January 2025). Before or without a decree, the organisations that concluded the agreement and their member employers are bound from the agreement's own entry into force (art. 19 of the Act), and other employers in the committee's remit only by the clauses on individual employment relations, unless a written clause in the individual contract departs from them, from fifteen days after the Gazette notice of deposit (art. 26; the notice dates are not archived).","Under-26 target group, sources: the royal decree of 19 February 2013 implementing art. 189, fourth paragraph (source research-risk-groups-royal-decree-2013-02-19-art-189-4) is quoted from the Justel consolidation updated to 6 May 2014; whether it was amended later was not checked, and the Justel HTML is extracted with damaged characters for 'é', '°' and '§', which the quotes avoid. Art. 1, 3°, h (jobseekers under 26) and art. 2bis were inserted by the royal decree of 19 April 2014. The companion decree of the same date implementing art. 189, second paragraph (source research-risk-groups-royal-decree-2013-02-19-art-189-2) only lists the employers excluded from the effort (public sector, sheltered workshops, rehabilitation centres) and says nothing about the target group. Arts. 189 and 191 § 3 are quoted from the Act of 27 December 2006 containing various provisions (I) (source diverse-provisions-act-2006-12-27-i, numac 2006021363, Justel consolidation updated to 20 March 2023), not from source programme-act-2006-12-27, the Programme Act (I) of the same date, whose art. 189 concerns fundamental research. Art. 189, fourth paragraph, was inserted by the Act of 30 December 2009 (in force 1 January 2011) and completed by the Act of 26 December 2013 (in force 1 January 2014); art. 191 § 3, third paragraph, in its current wording ('die de Koning aanwijst onder deze') was inserted by the Act of 26 December 2013 with effect from 1 November 2013. The royal decree of 26 November 2013 implementing art. 191 § 3 (source risk-groups-royal-decree-2013-11-26-art-191-3, numac 2013206367, Gazette 3 December 2013, in force 1 November 2013) is quoted from the Justel consolidation updated to 7 May 2026. It sets the under-26 limit for the projects itself: art. 1, in its original wording, and, as inserted or replaced by later amending decrees, art. 2, 1° (from 31 August 2015) and art. 5 (from 1 October 2019). The 19 February 2013 decree defines the risk groups; the 26 November 2013 decree narrows the projects to the under-26s among them. In its opinion 54.369/1 the Council of State found the under-26 restriction incompatible with art. 191 § 3, third paragraph, as then worded (projects 'zich richten tot de risicogroepen zoals bepaald door de Koning op grond van artikel 189, vierde lid'); the minister's report to the King kept it, relying on the King's power to select the projects, and the paragraph was then reworded with effect from 1 November 2013 so that the projects serve the risk groups the King designates among those of art. 189, fourth paragraph. Whether that settles the Council of State's objection was not researched further, and no court ruling on the decree was looked for. The decree gives no moment at which the age is assessed; 'aan het begin van hun MMT of BIB' is the sector's own formulation. The yearly funding amount, the selection of the PC 124 project and the project file are not archived. The Justel HTML of both texts is extracted with damaged characters for 'é', 'ë', '°' and '§', which the quotes avoid.","Research proposition based on the saved texts, not validated; not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","LR5 improvement 2026-12-11: the reading of the age condition by Constructiv and the sector's report was merged into the art. 13 condition and labelled guidance, not law (art. 13, 2° states only 'niet ouder ... dan 26 jaar bij het sluiten'); the under-26 limit of the FPS-subsidised risk-groups project was moved out of conditions into applicability (limits, evidence e23 to e42 unchanged) because it does not limit eligibility for this premium; schema 1.2.0 for that field."],"jurisdiction":"BE","applicability":{"status":"PARTIAL","jurisdiction":"BE","evidenceIds":["e23","e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e42"],"limits":"Not a condition of this premium: the under-26 limit of the supplementary risk-groups project subsidised through the FPS Employment, aimed only at young people under 26 at the start of their growth job or master-mentor track, concerns the funding of that sector project. On the texts it does not limit access to the growth job or to this premium, whose age condition is art. 13, 2° of the risk-groups agreement ('niet ouder ... dan 26 jaar bij het sluiten'), so it does not exclude a young person aged 26 whom art. 13 admits. Its legal basis: art. 189 of the Act of 27 December 2006 containing various provisions (I) destines the risk-groups effort for persons in the risk groups and has the King determine the risk groups for which employers bound by a risk-groups agreement must reserve at least 0.05 % of the wage mass (fourth paragraph); art. 191 § 3 lets the King finance risk-group projects submitted by joint committees from part of the contribution, for the risk groups the King designates among those of art. 189, fourth paragraph. The royal decree of 26 November 2013 implementing art. 191 § 3 sets the under-26 limit itself: art. 1 allows projects only for persons 'die nog geen 26 jaar oud zijn en tot de risicogroepen behoren' as defined by the royal decree of 19 February 2013; art. 2, 1° requires the committee's agreement to reserve at least 0.05 % of the wage mass for those under-26s; art. 2, 3°/1 requires the project to lead to work for young people through growth jobs ('ingroeibanen'). The limit is at the 26th birthday ('nog geen 26 jaar oud'), the wording of the decree of 19 February 2013, which has at least half of the 0.05 % effort spent on one or more of two groups (art. 2): young people under 26 in training (alternating learning, individual vocational training in an undertaking, full-time education other than programmes leading to a bachelor's or master's degree, or an entry traineeship; art. 1, 5°), and persons under 26 among the non-working (including those working for less than a year who were non-working when hired) or the persons with reduced work capacity (art. 1, 3° and 4°); art. 33 § 3 of 181718/CO/124 cites that art. 2 and destines the agreement's risk-groups effort of its chapters II and III to young people under 26 in training. Neither decree says at what moment the age is assessed; 'at the start' is the sector's formulation."},"regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-cf39f09ed427c49b601cdcd2","quote":"Artikel 11. Een aanmoedigingspremie van € 700 Article 11. Une prime d'encouragement de 700 €"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-cf39f09ed427c49b601cdcd2","quote":"met een minimale duur van ten minste één jaar par les communautés et les régions qui a été"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-cf39f09ed427c49b601cdcd2","quote":"bouwingroeibaanovereenkomst (BIB), zoals définie par le Chapitre 5 de la CCT du 26 juin 2023"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-cf39f09ed427c49b601cdcd2","quote":"de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-c56e65ae6cf9d2cbfbdb2c0a","quote":"11 van deze overeenkomst hem door Constructiv cette convention lui est octroyée par Constructiv."},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d7d4bc7190bf0c91070f635d","quote":"11 van deze overeenkomst hem door Constructiv cette convention lui est octroyée par Constructiv."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-283e85980cab99394e63c678","quote":"Deze premies worden binnen de grenzen van de Ces primes sont payées dans les limites des"},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-80a14d2850dd43e079fe9cd8","quote":"Artikel 12. De regeling van de ingroeibanen bouw"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-80a14d2850dd43e079fe9cd8","quote":"is een regeling van tijdelijke begeleiding van de bij"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-80a14d2850dd43e079fe9cd8","quote":"door deze werkgevers met een voltijdse"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-80a14d2850dd43e079fe9cd8","quote":"arbeidsovereenkomst voor onbepaalde duur in"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-80a14d2850dd43e079fe9cd8","quote":"toepassing voor een periode van 18 maanden die"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-80a14d2850dd43e079fe9cd8","quote":"is aan geen enkele leerplicht onderworpen,"},{"id":"e15","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-80a14d2850dd43e079fe9cd8","quote":"mag niet ouder zijn dan 26 jaar bij het sluiten"},{"id":"e16","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-e4646ed262f868bd208eb6a9","quote":"mag niet als arbeider tewerkgesteld"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-e4646ed262f868bd208eb6a9","quote":"geweest in een onderneming bedoeld in artikel 1"},{"id":"e18","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-e4646ed262f868bd208eb6a9","quote":"van meer dan 12 maanden."},{"id":"e19","sourceId":"pc124-cao-2025-09-25-risk-groups-extension","passageId":"p-24b23a8c81657e7e781024c6","quote":"werking op 1 januari 2023 en verstrijkt op 31"},{"id":"e20","sourceId":"pc124-cao-2025-09-25-risk-groups-extension","passageId":"p-24b23a8c81657e7e781024c6","quote":"december 2026.\""},{"id":"e21","sourceId":"constructiv-bib-growth-jobs-page","passageId":"p-d52b6dec0c4696a11a3c567a","quote":"De BIB richt zich op jongeren van minder dan 27 jaar met minder dan een jaar ervaring in de bouwsector."},{"id":"e22","sourceId":"pc124-risk-groups-project-2022-2023-interim-report","passageId":"p-7895989651c844a32b896aa7","quote":"- die jonger dan 27 is wanneer de arbeidsovereenkomst afgesloten wordt;"},{"id":"e23","sourceId":"pc124-risk-groups-project-2022-2023-interim-report","passageId":"p-50e13060f2a3238e254e3f4d","quote":"Specifieker is deze actie enkel gericht op jongeren van minder dan 26 jaar aan het begin van hun MMT of BIB."},{"id":"e24","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-8c7805e72dcf562ed0f384d3","quote":"zijn bestemd voor jongeren die nog geen 26 zijn en die een opleiding volgen"},{"id":"e25","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-b214824d56bee09f12edd1bc","quote":"bedoelde inspanning moet minstens de helft besteed worden aan initiatieven ten voordele van"},{"id":"e26","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-b214824d56bee09f12edd1bc","quote":"bedoelde personen die nog geen 26 jaar oud zijn."},{"id":"e27","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-716b5626e4992c22b9b423c7","quote":"de jongeren die nog geen 26 jaar oud zijn en opgeleid worden, hetzij in een stelsel van alternerend leren, hetzij in het kader van een individuele beroepsopleiding in een onderneming"},{"id":"e28","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-caa7f428c03d0b47c716371a","quote":"De in het eerste lid bedoelde inspanning is bestemd voor de personen die behoren tot de risicogroepen."},{"id":"e29","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-caa7f428c03d0b47c716371a","quote":"bepaalt de Koning de risicogroepen voor dewelke de werkgevers, die gebonden zijn door een collectieve arbeidsovereenkomst, bedoeld in artikel 190,"},{"id":"e30","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-caa7f428c03d0b47c716371a","quote":"een inspanning van ten minste 0,05 % van de loonmassa zoals voorzien in het eerste lid moeten voorbehouden."},{"id":"e31","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-a3d68839f36f579d443862a2","quote":"bepalen dat projecten gericht op risicogroepen en die worden ingediend door de paritaire comit"},{"id":"e32","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-a3d68839f36f579d443862a2","quote":"worden gefinancierd met een gedeelte van de bijdrage bedoeld in paragraaf 1."},{"id":"e33","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-a3d68839f36f579d443862a2","quote":"De projecten bedoeld in het eerste lid zijn bestemd voor de risicogroepen die de Koning aanwijst onder deze bedoeld in artikel 189, vierde lid."},{"id":"e34","sourceId":"risk-groups-royal-decree-2013-11-26-art-191-3","passageId":"p-8ce2cba87c5ff006130c095f","quote":"Artikel 1. Onder de voorwaarden bepaald in artikel 191,"},{"id":"e35","sourceId":"risk-groups-royal-decree-2013-11-26-art-191-3","passageId":"p-8ce2cba87c5ff006130c095f","quote":"nieuwe projecten uitwerken ten voordele van de personen die nog geen 26 jaar oud zijn en tot de risicogroepen behoren, bepaald in het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, vierde lid, van de wet van 27 december 2006 houdende diverse bepalingen"},{"id":"e36","sourceId":"risk-groups-royal-decree-2013-11-26-art-191-3","passageId":"p-68804330f526c7afae3fcf4d","quote":"In deze collectieve arbeidsovereenkomst moet een inspanning van ten minste 0,05 % van de loonmassa, bedoeld in artikel 189, eerste en vierde lid van dezelfde wet van 27 december 2006 voorbehouden worden aan personen die nog geen 26 jaar oud zijn en tot de risicogroepen behoren"},{"id":"e37","sourceId":"risk-groups-royal-decree-2013-11-26-art-191-3","passageId":"p-68804330f526c7afae3fcf4d","quote":"moet rechtstreeks of onrechtstreeks leiden tot werk voor jongeren via het aanbod van ingroeibanen. Voor toepassing van deze bepaling wordt onder ingroeibanen verstaan de combinatie op de werkplek van een praktijkopleiding met een werkervaring."},{"id":"e38","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-716b5626e4992c22b9b423c7","quote":"hetzij een voltijdse onderwijsopleiding, met uitzondering van opleidingen die leiden tot de graad van bachelor of master"},{"id":"e39","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-716b5626e4992c22b9b423c7","quote":"hetzij in het kader van een instapstage"},{"id":"e40","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-d53eb93eaaca4b4d8f34df91","quote":"de niet-werkenden en de personen die sinds minder dan een jaar werken en niet-werkend waren op het ogenblik van hun indiensttreding"},{"id":"e41","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-d53eb93eaaca4b4d8f34df91","quote":"de personen met een verminderde arbeidsgeschiktheid"},{"id":"e42","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-8c7805e72dcf562ed0f384d3","quote":"Overeenkomstig artikel 2 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) bedragen de inspanningen voor risicogroepen bedoeld in hoofdstuk II en III van deze overeenkomst minstens 0,05 pct."},{"id":"e43","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e44","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e45","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e46","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e47","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e48","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e49","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e50","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e47"],"note":"Art. 82, § 1, of the training agreement: in force on 1 January 2023. Generally binding later: see timing."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8","e19","e20"],"note":"Exclusive: the training agreement and the risk-groups agreement that defines the growth-path job both run until 31 December 2026 as last extended. No extension for 2027 is archived."},"verifiedOn":"2026-12-25"}}
```

## lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4

- inputSha256: `be12e08d116da7dc492b7ab2268340ab2444a8503663ed082e1ca1191c54f176`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-d87d4aada5ae01d33d9bd49d (context), pc124-cao-2023-06-26-training-employment/p-d31e7c07ee34d06eeeadc61c (cited), pc124-cao-2023-06-26-training-employment/p-2a293d3b0c9d6abdd33584d2 (cited), pc124-cao-2023-06-26-training-employment/p-7c4916a697ae1524159d220e (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-cao-2023-06-26-risk-groups/p-5548ed66abf404f0b8428dbc (context), pc124-cao-2023-06-26-risk-groups/p-43ad716e96479a11d93bdd36 (cited), pc124-cao-2023-06-26-risk-groups/p-b4bf6ce8ecb5e36c7e7c84d8 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b7635140a570fbebcfed27eb (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-ca304a997dca7daff3ae5a48 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-381facbd2526f592906fc688 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-2c11c245fd0ffe5975492a2d (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4","kind":"financial","title":"Until 31 December 2026: PC 124 mentor scheme: Constructiv premium of EUR 1,000 per year per master-mentor (CAO 26 June 2023 art. 55)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"Artikel55. Binnen de grenzen van de beschikbare"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"middelen van Constructiv geniet de werkgever een"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"premie die jaarlijks 1.000,00 euro per meester-"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"betaald in de loop van de 13de maand volgend op"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"cumuleerbaar met de door artikel27 van de cao van"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"Bij voortijdig vertrek van de arbeider wordt het"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"bedrag van de jaarlijkse premie berekend op basis"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-2a293d3b0c9d6abdd33584d2","quote":"mentorperiode overeengekomen in de bij artikel 49"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"Artikel 27. Voor zover de overeenkomst bedoeld"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"arbeidsovereenkomst, afgesloten wordt tussen 1"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"januari 2023 en 31 december 2024, geniet de"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"werkgevervan een premie van € 1000,00 per jonge"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"het afsluiten van de bij artikel 49 van deze"},{"id":"e15","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"bij artikel 12 van deze collectieve"},{"id":"e16","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"13 van deze collectieve arbeidsovereenkomst"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e18","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e19","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e20","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e21","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e25","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-ca304a997dca7daff3ae5a48","quote":"§ 2. Werkgevers die nog betalingen verschuldigd zijn aan Constructiv, § 2. Les employeurs qui sont débiteurs envers Constructiv, en ce\nmet inbegrip van het stelsel van de getrouwheids- en weerverletzegels, compris le régime des timbres fidélité et intempéries, sont exclus de\nworden uitgesloten van de toepassing van deze sectorale regeling."},{"id":"e26","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-ca304a997dca7daff3ae5a48","quote":"staat de betaling van de sectorale tussenkomst toe aan werkgevers die, vention sectorielle aux employeurs qui, devenus débiteurs envers\nnadat ze bedragen verschuldigd waren aan Constructiv, hun situatie Constructiv, ont régularisé leur situation.\ngeregulariseerd hebben."},{"id":"e27","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-b7635140a570fbebcfed27eb","quote":"overheden wordt de sectorale regeling van ″terugbetaling- ″remboursement-subrogation″ prévu par l’article 39, § 2 de cette"},{"id":"e28","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026."}],"actor":{"text":"PC 124 employer with a master-mentor who has provided in-company training under the mentoring track.","evidenceIds":["e2","e3"]},"action":{"text":"Receives from Constructiv an annual premium per master-mentor, within the limits of Constructiv's available budget.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Paid at the earliest during the 13th month after the annex to the employment contract (art. 49) was concluded.","evidenceIds":["e4","e14"]}],"exceptions":[{"text":"Not cumulable with the EUR 1,000 premium of art. 27 of the CAO of 26 June 2023 on sustainable integration, reintegration and training of risk groups. Under that art. 27 the employer receives EUR 1,000.00 per young worker meeting the conditions of its art. 13, in so far as the construction growth-job contract of its art. 12 is concluded between 1 January 2023 and 31 December 2024.","evidenceIds":["e5","e10","e11","e12","e13","e15","e16"]},{"text":"If the worker leaves early, the annual premium is calculated on the months elapsed of the mentoring period agreed in the annex.","evidenceIds":["e6","e7","e8"]},{"text":"Employers who still owe payments to Constructiv, including under the loyalty and bad-weather stamps scheme, are excluded from the application of 'this sector scheme'; the management committee allows payment of the sector intervention to employers who have regularised their situation (art. 56 § 2). Art. 56 follows art. 55 in the same section on financial interventions, but the text does not say expressly that the exclusion covers the art. 55 premium: 'this sector scheme' can also be read as only the refund and subrogation scheme named in art. 56 § 1.","evidenceIds":["e25","e26","e27"]}],"timing":[{"text":"Term of this part of the agreement: 1 January 2023 to 31 December 2026. The original end date of 31 December 2024 was moved by later agreements, last by the agreement of 5 February 2026.","evidenceIds":["e9","e21","e28"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. The agreements that extend the fixed-term parts after 31 December 2024 have their own binding decrees (see limitations).","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24"]}],"quantities":[{"text":"EUR 1,000.00 per master-mentor per year; pro rata by months on early departure.","evidenceIds":["e3","e7"]}],"limitations":["Research package rq-b6c5cf0701ddeb8b5e3efb36124ab91a. Index label \"Art. 48 § 3\" is mechanical; the text is art. 55.","CAO of 26 June 2023 (181689/CO/124): art. 82 § 1 originally set a fixed term from 1 January 2023 to 31 December 2024, except art. 1 and Title III chapter 1, which are open-ended (art. 82 § 2). Art. 82 § 1 was then replaced three times, each time keeping the start of 1 January 2023: end date 31 December 2025 (CAO of 3 July 2025, 194542/CO/124, in force 1 January 2025), 31 March 2026 (CAO of 11 December 2025, 197114/CO/124) and 31 December 2026 (CAO of 5 February 2026, 198497/CO/124, which otherwise only adds art. 42/1 on monitoring of winter training). These three agreements were read in the Gazette texts of the royal decrees declaring them generally binding (archived as pc124-extension-cao-2025-07-03-binding-2026-01-11, pc124-extension-cao-2025-12-11-binding-2026-03-30 and pc124-training-extension-cao-2026-02-05-binding-2026-08-27); they do not change the article cited here. The provision therefore runs to 31 December 2026; any extension beyond that date was not found in the repository (research date 8 December 2026).","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 26 June 2023 itself was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing); the three extension agreements are generally binding too (royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026, archived).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","This is a sector-fund subsidy to the employer, not a payroll element; Constructiv procedures and budget limits were not verified. The risk-groups CAO of 26 June 2023 (181718/CO/124) named in the non-cumulation rule is now archived (source pc124-cao-2023-06-26-risk-groups). Its art. 27 premium is paid at the earliest in the 7th month after the growth-job contract is concluded, within Constructiv's available means (arts. 27 and 29). The agreement was extended to 31 December 2025 (CAO of 3 July 2025, art. 9) and to 31 December 2026 (CAO of 25 September 2025, 195667/CO/124, source pc124-cao-2025-09-25-risk-groups-extension), but both extensions replace only art. 34 first paragraph and leave the wording of art. 27 unchanged. On the texts the art. 27 premium therefore applies only to growth-job contracts concluded between 1 January 2023 and 31 December 2024 (such a contract keeps the premium even if it is paid later) and not to contracts concluded in 2025 or 2026, although those fall under chapter 5 (art. 34 second paragraph); see proposition lk-56491fea-1aad-4d88-b659-589244004378. Constructiv's web page (source constructiv-bib-growth-jobs-page; guidance, not law; checked again on 8 December 2026) still offers EUR 1,000 per hired worker without a date limit. No published source establishes that the fund pays, or refuses, the art. 27 premium for contracts concluded in 2025 or 2026: the sector's reports to the FPS Employment stop at 31 July 2024, the final report on the 2024-2025 project was not published, and Constructiv's annual report 2025 (read in full, 43 pages; growth-job page archived as source constructiv-annual-report-2025-growth-jobs; a report, not law) counts 1,424 growth jobs started in 2025 and mentions financial support, 'bv. premies', in general terms, without giving anywhere a premium amount, a number of premiums paid or contract dates. Confirm with Constructiv before relying on either premium for such a contract, also for the non-cumulation rule. The risk-groups CAO is a sectoral collective agreement, not legislation; it was made generally binding by royal decree of 25 January 2024 (Belgian Official Gazette 13 February 2024, source pc124-risk-groups-cao-binding-2024-01-25) and its extension 195667/CO/124 by royal decree of 23 January 2026 (Gazette 16 February 2026, source pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23), both now archived with the agreement annexed. The decrees name no start date of their own, so art. 32 of the Act of 5 December 1968 on collective labour agreements (source collective-agreements-act-1968; proposition lk-3c96b801-afdb-44a2-b792-8c48a0704b56): a decree declaring an agreement generally binding takes effect from the date on which the agreement enters into force, but can never reach back more than one year before the decree's publication. On that rule 181718/CO/124 (in force 1 January 2023, Gazette 13 February 2024) is generally binding from 13 February 2023, not from 1 January 2023, and its extension 195667/CO/124 (in force 1 January 2026, Gazette 16 February 2026) from 1 January 2026. The extension in between, 194542/CO/124 (in force 1 January 2025; royal decree of 11 January 2026, Gazette 23 January 2026, source pc124-extension-cao-2025-07-03-binding-2026-01-11), is on the same rule generally binding from 23 January 2025, not from 1 January 2025. The cap is counted here as publication date minus one year; no archived authority confirms the day count (13 or 14 February 2023; 23 or 24 January 2025). Before or without a decree, the organisations that concluded the agreement and their member employers are bound from the agreement's own entry into force (art. 19 of the Act), and other employers in the committee's remit only by the clauses on individual employment relations, unless a written clause in the individual contract departs from them, from fifteen days after the Gazette notice of deposit (art. 26; the notice dates are not archived).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-25: the premium now has an end date. No agreement that extends it after 31 December 2026 is archived. The texts read do not say whether a mentoring track started before that date still gives the premium in 2027; ask Constructiv."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e21"],"note":"The agreement enters into force on 1 January 2023. It is generally binding on all PC 124 employers only from 27 August 2023 (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e28"],"note":"Exclusive: this part of the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-25"}}
```

## lk-e9dedc08-1130-4333-abc7-d584374248db

- inputSha256: `0f27346830ba267e94bab932dcace2bbd01d6869417216986464880f9680fdc3`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-03-19-meal-vouchers/p-ede5a0255c31b9a7998f1d27 (context), pc124-cao-2026-03-19-meal-vouchers/p-b919cb7c294c935b78f4f332 (cited), pc124-cao-2026-03-19-meal-vouchers/p-5b5eac86861813ca585da0f3 (context), pc124-cao-2026-03-19-meal-vouchers/p-43ea2a4498700484299dfdf7 (context), pc124-cao-2026-03-19-meal-vouchers/p-ab4817b012e34dacb7443158 (cited), pc124-cao-2026-03-19-meal-vouchers/p-dd02a9367621b1d1f7cb9244 (context), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-e8f5f1553fec815a47af6ab8 (cited), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-80309bb56400d815c1c068ce (cited), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-28311c79025ee52a5fd76aec (context), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-dc753975eb51a3289d19163a (context), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-28af610c7b3ce185411d1c60 (cited), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-b010d23c7acd569b3a72f127 (cited), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-60a9023b1c6a9e53ba90be9f (cited), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-6cce5f283d164755dde683a7 (cited), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-2dbb14e86194f571c99da733 (cited), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-e15e6f136771be92bc1f1948 (context), pc124-cao-2023-06-26-eco-cheques/p-28cdbb386474b982a4f02e31 (cited), pc124-cao-2023-06-26-eco-cheques/p-e269330f656a9aa3a3456a4b (cited), pc124-cao-2023-06-26-eco-cheques/p-ad9befa4d3d5d6c21d82601c (context), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-01269a6685de20e2bb76ca34 (context), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-97d87831ac965dcc3634b940 (cited), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-2904324fdd116c37300531ac (context), pc124-cao-2023-06-26-eco-cheques/p-3aef368af39e64e11e8635bc (context), pc124-cao-2023-06-26-eco-cheques/p-98b78b49996861d63907eb1d (cited), pc124-cao-2023-06-26-eco-cheques/p-08c6b750217c7bf3f02bbd94 (context), pc124-cao-2023-06-26-eco-cheques/p-9e7594336ed309f25dd010b2 (cited), pc124-cao-2023-06-26-eco-cheques/p-9ed716953e3c81368f579bcb (context), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-2e0c0932186699d55cc274b5 (cited), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-2a88e9c550f8ef739d31f61a (cited), pc124-cao-2026-03-19-meal-vouchers/p-6ff802cbccae0be6559a8738 (context), pc124-cao-2026-03-19-meal-vouchers/p-070263b7ddaf80b02f649dce (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e9dedc08-1130-4333-abc7-d584374248db","kind":"obligation","title":"PC 124 construction workers: last sector eco-cheques, granted in May 2026 for the reference period 1 April 2025 to 31 March 2026 (EUR 115 for a full year)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-b919cb7c294c935b78f4f332","quote":"collectieve arbeidsovereenkomst, nog een"},{"id":"e2","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-b919cb7c294c935b78f4f332","quote":"laatste keer ecocheques moeten worden"},{"id":"e3","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-b919cb7c294c935b78f4f332","quote":"toegekend voor de referteperiode gaande van"},{"id":"e4","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-b919cb7c294c935b78f4f332","quote":"1 april 2025 tôt 31 maart 2026 in de loop van de"},{"id":"e5","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-b919cb7c294c935b78f4f332","quote":"maand mei 2026. Vanaf 1 april 2026 worden er"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-ab4817b012e34dacb7443158","quote":"komst is van toepassing op de werkgevers van"},{"id":"e7","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-ab4817b012e34dacb7443158","quote":"Paritair Comité voor het Bouwbedrijf en op de"},{"id":"e8","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-ab4817b012e34dacb7443158","quote":"arbeiders die zij tewerkstellen."},{"id":"e9","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-80309bb56400d815c1c068ce","quote":"De omzetting moet gebeuren v"},{"id":"e10","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-28af610c7b3ce185411d1c60","quote":"De referteperiode is de periode van 12 maanden die loopt vanaf 1 april van het kalenderjaar voorafgaand aan het jaar waarin de ecocheques worden toegekend tot 31 maart van het kalenderjaar waarin de ecocheques worden toegekend."},{"id":"e11","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-60a9023b1c6a9e53ba90be9f","quote":"Inhoudstafel van 7 oktober 2024"},{"id":"e12","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-2dbb14e86194f571c99da733","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e13","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-6cce5f283d164755dde683a7","quote":"12 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-eco-cheques","passageId":"p-e269330f656a9aa3a3456a4b","quote":"N\": 181687/CO/124"},{"id":"e15","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-97d87831ac965dcc3634b940","quote":"Art. 14. Deze collectieve arbeidsovereenkomst treedt in werking op 1 april 2024"},{"id":"e16","sourceId":"pc124-cao-2023-06-26-eco-cheques","passageId":"p-98b78b49996861d63907eb1d","quote":"2024 en vervangt de cao van 15 december 2015"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-eco-cheques","passageId":"p-28cdbb386474b982a4f02e31","quote":"- In artikel 14, eerste lid, moet de datum van"},{"id":"e18","sourceId":"pc124-cao-2023-06-26-eco-cheques","passageId":"p-9e7594336ed309f25dd010b2","quote":"één keer per jaar in de loop van de maand mei"},{"id":"e19","sourceId":"pc124-cao-2023-06-26-eco-cheques","passageId":"p-9e7594336ed309f25dd010b2","quote":"ecocheques toegekend ter waarde van 115 euro."},{"id":"e20","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-28af610c7b3ce185411d1c60","quote":"ecocheques toegekend ter waarde van 115 EUR."},{"id":"e21","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-2a88e9c550f8ef739d31f61a","quote":"Art. 6. De hoogste nominale waarde van de ecocheque bedraagt 10 EUR per ecocheque."},{"id":"e22","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-e8f5f1553fec815a47af6ab8","quote":"Art. 7. De ecocheques kunnen enkel in elektronische vorm afgeleverd worden."},{"id":"e23","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-b010d23c7acd569b3a72f127","quote":"- Per volledige maand in actieve dienst : 115 EUR/12;"},{"id":"e24","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-b010d23c7acd569b3a72f127","quote":"- Per onvolledige maand in actieve dienst : (aantal kalenderdagen in actieve dienst/aantal kalenderdagen van de betreffende maand) x (115 EUR/12)."},{"id":"e25","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-b010d23c7acd569b3a72f127","quote":"- de wettelijke vakantiedagen;"},{"id":"e26","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-b010d23c7acd569b3a72f127","quote":"- de rustdagen toegekend in het kader van de arbeidsduurvermindering;"},{"id":"e27","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-b010d23c7acd569b3a72f127","quote":"- de dagen tijdelijke werkloosheid."},{"id":"e28","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-2e0c0932186699d55cc274b5","quote":"Art. 5. Voor de deeltijdse arbeiders wordt het bedrag van de toe te kennen ecocheques berekend pro rata hun tewerkstellingsregime."},{"id":"e29","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-070263b7ddaf80b02f649dce","quote":"komst treedt in werking op 1 april 2026."}],"actor":{"text":"PC 124 employers and the manual workers they employ.","evidenceIds":["e6","e7","e8"]},"action":{"text":"Had to grant eco-cheques a last time in the course of May 2026, for the reference period 1 April 2025 to 31 March 2026.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"A company could have converted the eco-cheques into an equivalent benefit; that had to be done before the end of January of the year of grant.","evidenceIds":["e9"]}],"timing":[{"text":"Reference period of the 2023 agreement: 1 April of the previous calendar year to 31 March of the year of grant. The 2023 agreement (181687/CO/124, in force 1 April 2024) was made generally binding by the royal decree of 12 September 2024 (Gazette of 7 October 2024), so the last grant bound every PC 124 employer.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17"]}],"quantities":[{"text":"EUR 115 for a full-time worker in active service for the whole reference period, in cheques of at most EUR 10, electronic only.","evidenceIds":["e18","e19","e20","e21","e22"]},{"text":"Pro rata for a worker not in active service for the whole period: EUR 115/12 per full month; for an incomplete month (calendar days in active service / calendar days of the month) x EUR 115/12. Besides paid days, days assimilated under art. 6, § 3 of CAO 98, statutory holidays, working-time-reduction rest days and days of temporary unemployment count as active service. Part-time workers: pro rata of their work schedule.","evidenceIds":["e23","e24","e25","e26","e27","e28"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa, which joined rules with different periods. This record holds the last grant of May 2026. The original keeps its text and history.","The end of the scheme from 1 April 2026, and for whom that end is certain, are in lk-ea55c739-28c0-4845-8c6a-e9726c630be5. Meal vouchers from 1 April 2026: lk-ed9c1317-4a97-4e9a-b129-df522db1d617. Use and validity of eco-cheques already granted: lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad and lk-d3b40283-fe16-4362-945e-4a141fbf269f.","The agreement of 19 March 2026 excludes students, and flexi-job workers once these are allowed in the sector, from its scope. The 2023 agreement had no such exclusion. Whether students were entitled to the last grant is not settled by the texts read.","How long a missed grant can still be claimed was not examined. Arts. 18 and 19 of the agreement are read with its erratum ('article 17' instead of 'article 16'). The deposited 2023 agreement says in art. 14 that the EUR 115 first applies to cheques 'toe te kennen in april 2024', while art. 3 sets the grant in May.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa","evidenceIds":["e1","e2"],"note":"This record holds the last grant of May 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e29"],"note":"The agreement of 19 March 2026 that orders the last grant is in force from 1 April 2026. The right itself was built up from 1 April 2025 under the 2023 agreement."},"applicationUntil":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e4","e5"],"note":"Exclusive: the last grant was due in the course of May 2026. A grant that was missed remains owed."},"verifiedOn":"2026-12-25"}}
```

## lk-ea55c739-28c0-4845-8c6a-e9726c630be5

- inputSha256: `79b9e872b15fda8c9d0040374856450cd78f1a0e41f55cef97042004c3a61566`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-03-19-meal-vouchers/p-52d8dcbaa9b4068ee33f9e24 (cited), pc124-cao-2026-03-19-meal-vouchers/p-43ea2a4498700484299dfdf7 (cited), pc124-cao-2026-03-19-meal-vouchers/p-ab4817b012e34dacb7443158 (cited), pc124-cao-2026-03-19-meal-vouchers/p-647fbb9024f784c915911cd3 (context), pc124-cao-2026-03-19-meal-vouchers/p-7e80f050e6ad9a880abbbc8a (cited), pc124-cao-2026-03-19-meal-vouchers/p-c35679c5a8d7c9f05b2ecb99 (context), pc124-cao-2026-03-19-meal-vouchers/p-87c98342b93d743b467cc51a (context), pc124-cao-2026-03-19-meal-vouchers/p-ede5a0255c31b9a7998f1d27 (cited), pc124-cao-2026-03-19-meal-vouchers/p-b919cb7c294c935b78f4f332 (cited), pc124-cao-2026-03-19-meal-vouchers/p-5b5eac86861813ca585da0f3 (cited), pc124-cao-2026-07-02-meal-vouchers/p-a1947da78afec2c870728e14 (cited), pc124-cao-2026-07-02-meal-vouchers/p-eec5075ba403689eb191ed54 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-cao-2026-03-19-meal-vouchers/p-dd02a9367621b1d1f7cb9244 (cited), pc124-cao-2026-03-19-meal-vouchers/p-4b091c15fbf32185936574f9 (context), pc124-cao-2026-03-19-meal-vouchers/p-6ff802cbccae0be6559a8738 (cited), collective-agreements-act-1968/p-e64f2b303cd1218bcf6c32ec (context), collective-agreements-act-1968/p-03e4b22bcc9d54648c854b1d (cited), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (cited), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), cao-deposit-notice-2026-04-23/p-4bb5229775520e720cd4d5be (cited), cao-deposit-notice-2026-04-23/p-aba2670475c88fdb75e3ad84 (context), cao-deposit-notice-2026-04-23/p-84e7a997708db3c0f5b5373e (context), cao-deposit-notice-2026-04-23/p-c4ed2da57cb0153f1f146da6 (cited), cao-deposit-notice-2026-04-23/p-6d2c84fc3e7501fffe8a074b (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (context), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-6cce5f283d164755dde683a7 (cited), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-2dbb14e86194f571c99da733 (cited), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-e15e6f136771be92bc1f1948 (context), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-60a9023b1c6a9e53ba90be9f (context), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-01269a6685de20e2bb76ca34 (context), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-97d87831ac965dcc3634b940 (cited), pc124-eco-cheques-binding-royal-decree-2024-09-12/p-2904324fdd116c37300531ac (context), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-cao-2026-03-19-meal-vouchers/p-070263b7ddaf80b02f649dce (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-ea55c739-28c0-4845-8c6a-e9726c630be5","kind":"amendment","title":"PC 124 construction workers: the sector eco-cheques end on 31 March 2026 and no rights build up from 1 April 2026 (agreement of 19 March 2026, 199088/CO/124); certain for employers bound under art. 19 of the Act of 5 December 1968, unknown for other PC 124 employers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-43ea2a4498700484299dfdf7","quote":"en opheffing van de sectorale"},{"id":"e2","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-7e80f050e6ad9a880abbbc8a","quote":"Artikel 3. Deze collectieve arbeidsovereen-"},{"id":"e3","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-7e80f050e6ad9a880abbbc8a","quote":"arbeidsovereenkomst van 26 juni 2023"},{"id":"e4","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-7e80f050e6ad9a880abbbc8a","quote":"beëindigen op 31 maart 2026."},{"id":"e5","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-ede5a0255c31b9a7998f1d27","quote":"Artikel 17. De ondertekenende partijen komen"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-ede5a0255c31b9a7998f1d27","quote":"181687/CO/124), te beëindigen op 31 maart"},{"id":"e7","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-b919cb7c294c935b78f4f332","quote":"maand mei 2026. Vanaf 1 april 2026 worden er"},{"id":"e8","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-b919cb7c294c935b78f4f332","quote":"geen rechten op ecocheques meer opgebouwd"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-meal-vouchers","passageId":"p-a1947da78afec2c870728e14","quote":"van de sectorale ecocheques éco-chèques sectoriels"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e11","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-ab4817b012e34dacb7443158","quote":"komst is van toepassing op de werkgevers van"},{"id":"e12","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-ab4817b012e34dacb7443158","quote":"Paritair Comité voor het Bouwbedrijf en op de"},{"id":"e13","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-ab4817b012e34dacb7443158","quote":"arbeiders die zij tewerkstellen."},{"id":"e14","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-ab4817b012e34dacb7443158","quote":"evenwel niet van toepassing op de studenten die"},{"id":"e15","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-dd02a9367621b1d1f7cb9244","quote":"flexi-jobarbeidsovereenkomst."},{"id":"e16","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-5b5eac86861813ca585da0f3","quote":"Artikel 19. Het principe van de voortgezette"},{"id":"e17","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-5b5eac86861813ca585da0f3","quote":"incorporatie tôt gevolg in de individuele"},{"id":"e18","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-52d8dcbaa9b4068ee33f9e24","quote":"- A l’article 18 et l’article 19, la référence à l’“ar- - In artikel 18 en artikel 19, moet de verwijzing"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-03e4b22bcc9d54648c854b1d","quote":"blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"4. alle werknemers van een gebonden werkgever."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-a7c2d9a5af38a3a91bca6f70","quote":"moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e25","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-4bb5229775520e720cd4d5be","quote":"Inhoudstafel van 23 april 2026"},{"id":"e26","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-c4ed2da57cb0153f1f146da6","quote":"- opheffing van overeenkomst nummer 181687 van 26/06/2023"},{"id":"e27","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-c4ed2da57cb0153f1f146da6","quote":"- registratienummer : 199088/CO/1240000."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e29","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-2dbb14e86194f571c99da733","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e30","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-6cce5f283d164755dde683a7","quote":"12 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard"},{"id":"e31","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-97d87831ac965dcc3634b940","quote":"Zij wordt gesloten voor een onbepaalde tijd"},{"id":"e32","sourceId":"pc124-eco-cheques-binding-royal-decree-2024-09-12","passageId":"p-97d87831ac965dcc3634b940","quote":"worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven"},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt."},{"id":"e34","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-5b5eac86861813ca585da0f3","quote":"Artikel20. De ondernemingen die, in toepassing"},{"id":"e35","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-5b5eac86861813ca585da0f3","quote":"geheel of gedeeltelijk hebben omgezet in een"},{"id":"e36","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-6ff802cbccae0be6559a8738","quote":"voordeel integraal behouden, dit aanrekenen op"},{"id":"e37","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-6ff802cbccae0be6559a8738","quote":"maaltijdcheque op 1 april 2026 te beperken tôt"},{"id":"e38","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-6ff802cbccae0be6559a8738","quote":"1,00 euro per chèque."},{"id":"e39","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-52d8dcbaa9b4068ee33f9e24","quote":"N°: 199088/CO/124"},{"id":"e40","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-52d8dcbaa9b4068ee33f9e24","quote":"Regist.-Enregistr.: 07/04/2026"},{"id":"e41","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-070263b7ddaf80b02f649dce","quote":"komst treedt in werking op 1 april 2026."}],"actor":{"text":"Employers within PC 124 (construction) and the manual workers they employ. The 2026 agreement does not apply to students, or to flexi-job workers once flexi-jobs are allowed in the sector.","evidenceIds":["e11","e12","e13","e14","e15"]},"action":{"text":"Ends the sector agreement of 26 June 2023 on eco-cheques (181687/CO/124) on 31 March 2026; from 1 April 2026 no further eco-cheque rights build up under it. This is established for the employers bound by 199088 under art. 19 of the Act of 5 December 1968; for other PC 124 employers it is unknown (see the conditions).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Art. 19 of agreement 199088 states that the principle of continued effect of an expired agreement (art. 23 of the Act of 5 December 1968) does not apply to this termination, so the eco-cheque entitlement is not incorporated in individual employment contracts. Art. 23 of the Act keeps an individual contract tacitly changed by a collective agreement unchanged when the agreement ceases to have effect, 'tenzij het anders wordt bedongen in de overeenkomst zelf'; here the exclusion stands in the later agreement 199088, not in the 2023 agreement itself, and whether that is enough is not settled by the texts read. Arts. 18 and 19 are read with the erratum that replaces their reference to 'article 16' by 'article 17'.","evidenceIds":["e16","e17","e18","e19"]},{"text":"Whom the end binds. Agreement 199088 binds, from its entry into force on 1 April 2026, the organisations that concluded it, the employers that are members of them, and all workers of a bound employer (art. 19 of the Act of 5 December 1968); in a joint committee an agreement is concluded by all organisations represented in it (art. 24). Other PC 124 employers are bound only by its clauses on individual relations between employer and worker, fifteen days after the Gazette deposit notice (art. 26; notice in the Gazette table of contents of 23 April 2026, so from 8 May 2026 by this reader's count), unless the individual contract contains a contrary written clause; whether the terminating clauses (arts. 3, 17 to 19) are such clauses is not settled here. The 2023 agreement, by contrast, is generally binding by the royal decree of 12 September 2024 and as such binds all employers and workers of the joint committee (art. 31). It was concluded for an indefinite period and could be ended by one party with six months' notice by registered letter (its art. 14); art. 33, second paragraph, of the Act has the King repeal the binding decree from the date an indefinite agreement ends after regular notice ('regelmatig wordt opgezegd'). The 2023 agreement was ended by a later agreement of the parties, not by notice, which art. 33 does not expressly cover, and no royal decree repealing the decree of 12 September 2024, nor one making 199088 generally binding, is archived. So for an employer that is not a member of a signatory organisation, whether the generally binding eco-cheque duty ended on 31 March 2026 is unknown (not shown to be false).","evidenceIds":["e10","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30","e31","e32","e33"]}],"exceptions":[{"text":"Companies that had converted the eco-cheques wholly or partly into an equivalent benefit under the 2023 agreement, and keep that benefit in full, may offset it: the employer's share of the meal vouchers introduced or added on 1 April 2026 is then limited to EUR 1.00 a voucher instead of EUR 1.50.","evidenceIds":["e34","e35","e36","e37","e38"]}],"timing":[{"text":"Agreement of 19 March 2026, registered on 7 April 2026 under 199088/CO/124, in force 1 April 2026; Gazette deposit notice in the table of contents of 23 April 2026.","evidenceIds":["e39","e40","e41","e25","e27"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa, which joined rules with different periods. This record holds the end of the sector eco-cheques from 1 April 2026 and whom it binds. The original keeps its text and history.","The last grant of May 2026, with amount and calculation, is in lk-e9dedc08-1130-4333-abc7-d584374248db. The meal vouchers that replace the eco-cheques, and the EUR 1.00 limit for companies that keep an equivalent benefit, are in lk-ed9c1317-4a97-4e9a-b129-df522db1d617.","No royal decree making 199088 generally binding, and none repealing the decree of 12 September 2024, is archived (HTML and text sources searched on 11 December 2026; archived PDFs were not text-searched). Do not state as a fact that the sector duty ended for employers that are not members of a signatory organisation.","Arts. 18 and 19 are read with the erratum on the first page of the deposited copy: the reference to 'article 16' must read 'article 17'.","White-collar staff under PC 200 are not affected (lk-2e2aca63-c412-4f4c-877f-2a95b418d83a). A company agreement may still grant eco-cheques. Flie does not grant eco-cheques. The Gazette deposit notices are in lk-2ea600c0-942b-45ed-8db8-b2770dcc9c5e and lk-a8c03d1f-31c9-4c12-8d35-af3754bce2cc.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa","evidenceIds":["e1","e2"],"note":"This record holds the end of the sector eco-cheques from 1 April 2026 and whom it binds."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e41","e7","e8"],"note":"The agreement is in force from 1 April 2026 and no rights build up from that day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2021-12-16-risk-groups p-bd5aae6591be0008cf22eafb (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 11. In het kader van de in dit hoofdstuk Article 11. Dans le cadre des actions définies par
omschreven acties, hebben de regiomanagers, in ce chapitre, les managers de régions, dans le cadre
het kader van de opdrachten die hen worden des missions qui leur sont dévolues par l'article 74,
gegeven door artikel74, § 4 van de kader-cao onder § 4 de la CCT-cadre sont notamment chargés:
meer de taak:
1° de schoolplichtige jongeren te oriënteren naar 1° d'orienter les jeunes soumis à l'obligation
het bouwonderwijs of naar alternerende scolaire vers l'enseignement construction ou
trajecten; vers des trajets d'alternance;
2° bedrijfsstages te zoeken voor jongeren uit het 2° de reehereher des stages en entreprises pour
voltijds onderwijs; les jeunes de l'enseignement de plein exercice;
3° de jongeren te informeren over de 3° d'informer les jeunes sur les métiers de la
bouwberoepen; construction;
4° de overgang van afgestudeerden van het 4° d'organiser le passage vers les entreprises des
voltijds bouwonderwijs naar de ondernemingen diplômés de l'enseignement construction de
te organiseren. plein exercice.
Hoofdstuk 5 - Bijkomende acties ter Chapitre 5 - Actions complémentaires de
ondersteuning en bevordering van de soutien et de promotion de l'emploi des
tewerkstelling van de jongeren: jeunes: emplois-tremplin construction
ingroeibanen bouw
Afdeling 1. Definitie en toepassingsgebied Section 1. Définition et champ d'application
```

### pc124-cao-2021-12-16-risk-groups p-6b681dc62ee6d4de741d1815 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 12. De regeling van de ingroeibanen bouw Article 12. Le régime des emplois-tremplin
is een regeling van tijdelijke begeleiding van de bij construction est un régime d'accompagnement
```

### pc124-cao-2021-12-16-risk-groups p-cdfa9a81c3ca9ce69f90e45b (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
artikel 13 bedoelde jonge arbeiders die een betere temporaire des jeunes ouvriers visés à l'article 13
integratie van deze jongeren in de onderneming qui a pour objet de faciliter leur intégration dans
beoogt. l'entreprise.
Deze regeling is van toepassing op de bij artikel 1 Ce régime est applicable aux employeurs visés à
bedoelde werkgevers en op de jonge arbeiders die l'article 1er et aux jeunes ouvriers que ces
door deze werkgevers met een voltijdse employeurs engagent dans les liens d'un contrat de
arbeidsovereenkomst voor onbepaalde duur in travail à temps plein conclu pour une durée
dienst worden genomen. De regeling is van indéterminée. Ce régime est d'application pour une
toepassing voor een periode van 18 maanden die période de 18 mois qui prend cours à la date de
aanvangt bij het begin van de uitvoering van de début d'exécution du contrat de travail.
arbeidsovereenkomst.
Risicogroepen - CAO - 16/12/2021 - CCT - Groupes à risque - 5
Artikel13. De jonge arbeider Article 13. Le jeune ouvrier
1°) is aan geen enkele leerplicht onderworpen, 1°) n'est plus soumis à aucune obligation scolaire;
2°) mag niet ouder zijn dan 26 jaar bij het sluiten van 2°) ne peut pas être âgé de plus de 26 ans au
de arbeidsovereenkomst. moment de la conclusion du contrat de travail.
3°) mag niet als arbeider tewerkgesteld zijn geweest 3°) ne peut pas avoir été occupé en qualité d'ouvrier
in een onderneming bedoeld in artikel t van deze dans une entreprise visée à l'article 1er de cette
overeenkomst gedurende een periode van meer convention pendant une période qui excède 12
dan 12 maanden. mois.
```

### pc124-cao-2021-12-16-risk-groups p-33516a311fb5fc5763025bcb (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Afdeling 2. De begeleider Section 2. L'accompagnant
```

### pc124-cao-2021-12-16-risk-groups p-3abb538ec35981f5437222c8 (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 17. De werkgever ziet erop toe dat de Article 17. L'employeur veille à ce que
begeleider op dezelfde arbeidsplaats wordt l'accompagnant soit occupé sur le même lieu de
tewerkgesteld als de jonge arbeider waarvoor hij travail que le jeune ouvrier dont il a la responsabilité.
instaat. De werkgever moet de begeleider die L'employeur est tenu de remplacer l'accompagnant
gedurende een aaneengesloten periode van 6 qui est absent de l'entreprise pendant une période
weken afwezig is, vervangen en er Constructivover continue de plus de 6 semaines et d'en informer
inlichten. Constructiv.
Risicogroepen - CAO -16/12/2021 - CCT - Groupes à risque - 6
Afdeling 3. Rechten en plichten van de partijen Section 3. Droits et obligations des parties
```

### pc124-cao-2021-12-16-risk-groups p-1b9e124ac837140486b62231 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 18. De regeling van de ingroeibanen bouw Article 18. Le régime des emplois-tremplin
verplicht: construction comporte l'obligation:
II de werkgever erover te waken dat de jonge Il pour l'employeur, de veiller à ce que le jeune
arbeider de nodige begeleiding en opleiding ouvrier bénéficie de l'encadrement et de la
krijgt om de specifieke beroepstechnieken formation nécessaires à l'acquisition des
en -procédés aan te leren; techniques et procédés propres à l'exercice de
son métier;
II de jonge arbeider een aanvullende theoretische Il pour le jeune ouvrier, de suivre une formation
opleiding te volgen die verband houdt met de théorique complémentaire en rapport avec
uitoefening van zijn beroep. l'exercice de son métier.
Artikel19. §1. Het loon van de jonge arbeider wordt Article 19. §1er• Le salaire du jeune ouvrier est
als volgt vastgesteld: déterminé comme suit:
a) jongeren met een bouwopleiding: categorie IA a) jeune qui dispose d'une formation construction:
conform artikel 5 van de cao van 12 juni 2014 - catégorie lA conformément à l'article 5 de la CCT
arbeiderscategorieën (registratienummer: du 12 juin 2014 - catégories d'ouvriers
123570/CO/124), (na d'enregistrement: 123570/CO/124),
b) jongeren zonder een bouwopleiding: categorie I b) jeune qui ne dispose pas d'une formation
conform artikel 4 van de cao van 12 juni 2014 - construction: catégorie I conformément à l'article 4
arbeiderscategorieën, de la CCT du 12 juin 2014 - catégories d'ouvriers;
```

### pc124-cao-2021-12-16-risk-groups p-040cca4c52c98578a77ea196 (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
§ 2. Het Beheerscomité bedoeld in artikel 23 van de §2. Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv bepaalt wat onder statuts de Constructiv détermine ce qu'il y a lieu
bouwopleiding wordt verstaan. d'entendre par formation construction.
Afdeling 4. Organisatie van de aanvullende Section 4. Organisation de la formation
theoretische opleiding théorique complémentaire
```

### pc124-cao-2021-12-16-risk-groups p-975c09c8986947738398f133 (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 26. Uiterlijk op het einde van de 6de maand, Article 26. Au plus tard à la fin du 6éme mois,
zal de werkgever een functionneringsgesprek met l'employeur aura un entretien de fonctionnement
de jonge arbeider hebben op basis van een model avec le jeune ouvrier sur la base d'un modèle établi
dat door Constructiv werd opgesteld. par Constructiv.
Artikel27. Voor zover de overeenkomst bedoeld bij Article 27. Pour autant que le contrat visé à l'article
```

### pc124-cao-2021-12-16-risk-groups p-231dfe8a48c62a2a560c95d4 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
artikel 12 van deze collectieve 12 de cette convention collective de travail ait été
arbeidsovereenkomst, afgesloten wordt tussen 1 conclu entre le 1er janvier 2021 et le 31 décembre
januari 2021 en 31 december 2022, geniet de 2022, l'employeur bénéficie d'une prime de
werkgever van een premie van € 1000,00 per jonge 1.000,00 € par jeune ouvrier répondant aux
arbeider die de voorwaarden bepaald door artikel conditions fixées par l'article 13 de cette convention
13 van deze collectieve arbeidsovereenkomst collective de travail.
vervult.
Deze premie wordt ten vroegste betaald in de loop Cette prime est payée, au plus tôt dans le courant
van de 7de maand volgend op het afsluiten van de du 7ème mois qui suit la conclusion du contrat visé à
overeenkomst bedoeld bij artikel 12 van deze l'article 12 de cette convention collective de travail,
collectieve arbeidsovereenkomst, binnen de dans les limites des disponibilités budgétaires de
grenzen van de beschikbare middelen van Constructiv.
Constructiv.
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des statuts
statuten van Constructiv bepaalt de de Constructiv détermine les modalités de paiement
betalingsmodaliteiten van deze premie. de cette prime.
```

### pc124-cao-2021-12-16-risk-groups p-bce7ab4ee4b5f48ba717d3d0 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 28. Na een jaar tewerkstelling in de regeling Article 28. Après un an d'occupation dans le cadre
van de bouwingroeibaan (BI B), kent Constructiv du régime de l'emploi-tremplin construction (ETC),
een premie van € 700 toe aan de jongere die een Constructiv octroie une prime de 700 € au jeune qui
door de gemeenschappen en gewesten a suivi et terminé avec succès un régime de
georganiseerde alternerende opleiding heeft formation en alternance organise par les
gevolgd en met succes heeft voltooid, die door het communautés et les régions qui a été reconnu par
in artikel 23 van de statuten van Constructiv le Comité de gestion prévu à l'article 23 des statuts
bedoelde Beheerscomité is erkend en die daarna de Constructiv et qui a ensuite été embauché dans
werd aangeworven door een onderneming bedoeld une entreprise visée à l'article 1er de cette
bij artikel1 van deze overeenkomst in het kader van convention dans le cadre d'une convention
een bouwingroeibaanovereenkomst (BIB). d'emploi-tremplin construction (ETC).
Risicogroepen - CAO - 16/12/2021 - CCT - Groupes à risque - 8
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des statuts
statuten van Constructiv bepaalt, zo nodiq, de de Constructiv détermine, si nécessaire, les
aanvullende praktische modaliteiten voor de modalités pratiques complémentaires pour le
betaling van deze premie." paiement de cette prime
```

### pc124-cao-2021-12-16-risk-groups p-790fd65d65861e4d6c11b67f (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 29. De door artikelen 27 en 27bis bepaalde Article 29. Les primes définies aux articles 27 et 28
premies worden binnen de grenzen van de sont payées dans les limites des disponibilités
beschikbare middelen van Constructiv uitbetaald. budgétaires de Constructiv.
Hoofdstuk 6 - Algemene steunmaatregel Chapitre 6 - Mesure générale de soutien à
voor alle acties ten bate van de toutes les actions en faveur des groupes
doelgroepen bedoeld in de hoofdstukken 2 cibles visés aux chapitres 2 à 5 de cette
tot 5 van deze overeenkomst convention
```

### pc124-cao-2021-12-16-risk-groups p-f3d0cbb4f3121e966ef1f69e (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
§ 4. Met naleving van de percentages die zijn § 4. Dans le respect des pourcentages fixés dans
vastgesteld in de paragrafen 2 en 3 kan het les paragraphes 2 et 3, le Comité de gestion prévu
Beheerscomité bedoeld in artikel23 van de statuten à l'article 23 des statuts de Constructiv peut
van Constructiv bepalen welke doelgroepen déterminer un ordre de priorité dans les différents
bedoeld bij de artikelen 1 en 2 van het koninklijk groupes-cibles visés par les articles 1 et 2 de l'arrêté
besluit van 19 februari 2013 tot uitvoering van artikel royal du 19 février 2013 d'exécution de l'article 189,
189, vierde lid, van de wet van 27 december 2006 alinéa 4, de la loi du 27 décembre 2006 portant des
houdende diverse bepalingen (I) voorrang moeten dispositions diverses (I).
krijgen.
```

### pc124-cao-2021-12-16-risk-groups p-cc15dd9001cfcc88ad9f7d7a (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 34. Deze overeenkomst wordt gesloten voor Article 34. Cette convention est conclue pour une
een bepaalde duur. Zij treedt in werking op 1 januari durée déterminée. Elle entre en vigueur le 1er
2021 en verstrijkt op 31 december 2022. janvier 2021 et expire le 31 décembre 2022.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Chapitre 5 pendant la période
gesloten overeenkomstig de bepalingen van de validité déterminée à l'alinéa 1er.
Hoofdstuk 5.
Risicogroepen - CAO - 16/12/2021 - CCT - Groupes à risque - 11
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-81de14b4343547a1d5163fa1 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 20 september 2022
Numac : 2022202102
2022202102
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-410a1f8e4460fff1ea4b5e0f (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 MEI 2022. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-9d64f5e0a3db32280761db97 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-61e0d59ff182cf08b5e3cfd6 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 mei 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (Overeenkomst geregistreerd op 4 januari 2022 onder het nummer 169183/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-3bfb6d98de4a02b9f4b16762 (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-8220d9e19788b00445e04ddd (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Art. 26. Uiterlijk op het einde van de 6de maand, zal de werkgever een functionneringsgesprek met de jonge arbeider hebben op basis van een model dat door Constructiv werd opgesteld.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-72f270dfdf7203208cea3a5e (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Art. 27. Voor zover de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, afgesloten wordt tussen 1 januari 2021 en 31 december 2022, geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider die de voorwaarden bepaald door artikel 13 van deze collectieve arbeidsovereenkomst vervult.
Deze premie wordt ten vroegste betaald in de loop van de 7de maand volgend op het afsluiten van de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, binnen de grenzen van de beschikbare middelen van Constructiv.
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt de betalingsmodaliteiten van deze premie.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-a77e2baf103be1ce379f10a1 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Art. 28. Na een jaar tewerkstelling in de regeling van de bouwingroeibaan (BIB), kent Constructiv een premie van 700 EUR toe aan de jongere die een door de gemeenschappen en gewesten georganiseerde alternerende opleiding heeft gevolgd en met succes heeft voltooid, die door het in artikel 23 van de statuten van Constructiv bedoelde Beheerscomité is erkend en die daarna werd aangeworven door een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB).
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt, zo nodig, de aanvullende praktische modaliteiten voor de betaling van deze premie.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-6fad9b5dc70a699a64b67a0b (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Art. 29. De door artikelen 27 en 27bis bepaalde premies worden binnen de grenzen van de beschikbare middelen van Constructiv uitbetaald.
HOOFDSTUK VI. - Algemene steunmaatregel voor alle acties ten bate
van de doelgroepen bedoeld in de hoofdstukken II tot V van deze overeenkomst
```

### pc124-cao-2021-12-16-risk-groups p-3ecfac934007872177af1199 (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 30. Voor de verwezenlijking van de in deze Article 30. Pour la réalisation des objectifs visés par
overeenkomst beoogde doelstellingen kan cette convention, Constructiv peut intervenir:
Constructiv bijdragen:
1° tot de financiering van een specifiek collectief 1° dans le financement d'un programme collectif
steunprogramma ten bate van de spécifique d'aide en faveur des centres de
opleidingscentra; formation;
2° tot het medebeheer en de cofinanciering van de 2° dans la cogestion et le cofinancement des
opleidingsacties verduidelijkt in de actions de formation précisées dans les
samenwerkingsovereenkomsten met de VDAB, conventions de collaboration avec Ie FOREm,
de FOREm, Bruxelles-Formation en het le VDAB, Bruxelles-Formation et le Arbeitsamt;
Arbeitsamt;
3° tot de oprichting van een netwerk van punten 3° dans la création d'un réseau de points de
waar de vraag en het aanbod van rencontre entre l'offre et la demande de main-
arbeidskrachten elkaar kunnen vinden. d'œuvre.
Constructiv kan bijdragen tot de financiering: Constructiv peut intervenir dans le financement:
1° van een specifiek steunprogramma; 1° d'un programme spécifique d'aide;
2° van didactisch materiaal; 2° du matériel didactique;
3° van bouwmaterialen; 3° des matériaux de construction;
4° van premies voor tewerkstelling en opleiding, 4° des primes à l'emploi et à la formation définies,
omschreven, krachtens artikel 55 van de en application de l'article 55 de la CCT-cadre,
```

### pc124-cao-2023-06-26-training-employment p-9e70c505d1ebf27a9aeb4366 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Service public fédéral Emploi, Travail et Federale overheidsdienst
Concertation sociale Werkgelegenheid, Arbeid
en SociaalOverleg
DIRECTION GÉNÉRALE ALGEMENE DIRECTIE
RELATIONS COLLECTIVES DU COLLECTIEVE ARBEIDSBE-
TRAVAIL TREKKINGEN
Direction du Greffe Directie van de Griffie
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n? 181689/CO/124 CAO nr. 181689/CO/124
du 26/06/2023 van 26/06/2023
Correction du texte néerlandais : Verbetering van de Nederlandstalige tekst:
Le 1er alinéa de l' article 13, § 1er doit être modifié - Het 1ste lid van artikel 13, § 1 moet als volgt
comme suit: « ... een aanmoedigingspremie van verbeterd worden : " ... een aanmoedigingspre-
€ 400 toegekend aan de jongere die met succes mie van € 400 toegekend aan de jongere die
zijn eerste opleidingsjaar heeft voltooid op met succes zijn eerste opleidingajaar heeft
voorwaarde dat ... ». voltooid op voorwaarde dat ... ".
L'article 48, § 2 doit être modifié comme Artikel 48, § 2 moet als volgt verbeterd wor-
suit: « ... die gedurende een aaneengesloten peri- den: " ... die gedurende een aaneengesloten pe-
ode van meer dan zes weken afwezig is, ... ». riode van meer dan zes weken afwezig is, ... ".
```

### pc124-cao-2023-06-26-training-employment p-56375bf9e2c1c74657e012ea (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Correction du texte français : Verbetering van de Franstalige tekst:
Le 2ème chapitre 4 doit être corrigé comme suit: Het 2de hoofdstuk 4 moet als volgt verbeterd
« Chapitre-4 5. Le régime des formations ... ». worden: "Chapitre-4 5. Le régime des forma-
tions ... ".
Correction dans les deux langues : Verbetering van beide talen:
Au chapitre 2 du titre IV, « Section 1. » doit être In hoofdstuk 2 van titel IV moet "Afdeling I."
supprimée. geschrapt worden."
Décision du Beslissing van
n :.l
Neerlegging-Dépôt: 24107/2023
Regisl.-Enregistr.: 21/08/2023
W: 181689/CO/124
PARITAIR COMITÉ VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 26 juni 2023 CCT du 26 juin 2023
Organisatie van opleidings- en Organisation des régimes de
tewerkstellingsstelsels formation et d'emploi
Titel I. Algemene bepalingen Titre 1er• Dispositions générales
Hoofdstuk 1. Toepassingsgebied, Chapitre 1er• Champ d'application,
referenties en definities références et définitions
```

### pc124-cao-2023-06-26-training-employment p-17462de56474b17cf070df18 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Artikel 1. Deze overeenkomst is van toepassing op Article 1er• Cette convention est applicable aux
de werkgevers van de ondernemingen die onder employeurs et aux ouvriers des entreprises qui
het Paritair Comité voor het Bouwbedrijf ressortissent à la Commission Paritaire de la
ressorteren en op de arbeiders die zij tewerkstellen. Construction.
Onder arbeiders wordt verstaan de arbeiders en ar- Par ouvriers, on entend les ouvriers et ouvrières.
beidsters.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-6fb6f9b06cf3b552c9993be8 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE
WETTEN, DECRETEN, ORDONNANTIES EN VERORDENINGEN
LOIS, DECRETS, ORDONNANCES ET REGLEMENTS
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2024/202832] [2024/202832]
12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 juin 2023, conclue au sein de la
26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à l’organisation
betreffende de organisatie van opleidings- en tewerkstellingsstel- des régimes de formation et d’emploi (1)
sels (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b36aa9abe8b2f8d01317d50b (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0c8e2ed747542323c4706280 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie paritaire de la construction, relative à l’organisation des régimes de
van opleidings- en tewerkstellingsstelsels. formation et d’emploi.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-3af220cdf5396c6fc0236d2c (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te L’lle-d’Yeu, 12 augustus 2024. Donné à L’lle-d’Yeu, le 12 aoù̂t 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2023 Convention collective de travail du 26 juin 2023
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst Organisation des régimes de formation et d’emploi (Convention
geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)
TITEL I. — Algemene bepalingen TITRE I. — Dispositions générales
HOOFDSTUK I. — Toepassingsgebied, referenties en definities CHAPITRE Ier. — Champ d’application, références et définitions
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-8068c2dc14a2949aa9da50f5 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers Article 1er. Cette convention est applicable aux employeurs et aux
van de ondernemingen die onder het Paritair Comité voor het ouvriers des entreprises qui ressortissent à la Commission paritaire de
bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen. la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en arbeidsters. Par ″ouvriers″, on entend : les ouvriers et ouvrières.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0fc40ce24092c291da26dd52 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
§ 4. Het uitvoerend bureau van het regionale platform van Constructiv § 4. Le bureau exécutif de la plateforme régionale de Constructiv
Building on People (BOP) is paritair samengesteld uit vertegenwoor- Building on People (BOP), composé, de manière paritaire, de représen-
digers van de patronale en syndicale organisaties van de bouwsector. tants des organisations patronales et syndicales du secteur de la
Het spant zich over het algemeen in om : construction s’efforce de manière générale :
- bouwopleidingen te bevorderen; - de promouvoir la formation dans les métiers de la construction;
- de beroepsoriëntatie van met name de jongeren naar de bouwsector - de stimuler l’orientation professionnelle, notamment des jeunes,
te stimuleren; vers les emplois dans le secteur de la construction;
- de bijzonderheden van de plaatselijke arbeidsmarkt te analyseren - d’analyser les particularités du marché local du travail et d’en tirer
en er de lessen uit te trekken voor de volbrenging van de algemene les enseignements pour l’accomplissement de l’action générale de
promotieactie. promotion.
TITEL VI. — Slotbepalingen TITRE VI. — Dispositions finales
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-25ced9cd9132df652cf7c6dd (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Art. 82. § 1. Onder voorbehoud van artikel 1 en van hoofdstuk I van Art. 82. § 1er. Sous réserve de l’article 1er et du chapitre Ier du titre
titel III die worden onderworpen aan afzonderlijke bepalingen met III qui font l’objet de dispositions distinctes quant à leur durée de
betrekking tot hun geldigheidsduur, wordt deze collectieve arbeids- validité, cette convention collective de travail est conclue pour une
overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin
1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-5a94dd69d9d4f1ec3f394453 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
§ 2. Artikel 1 en de bepalingen van hoofdstuk I van titel III van deze § 2. L’article 1er et les dispositions du chapitre Ier du titre III de cette
overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en
werking op 1 januari 2023. Dit onderdeel van deze overeenkomst kan vigueur le 1er janvier 2023. Cette partie de la convention peut être
worden opgezegd door één der partijen met een opzegtermijn van dénoncée par chacune des parties moyennant un préavis de six mois,
zes maanden betekend bij een ter post aangetekende brief gericht aan notifié par lettre recommandée à la poste adressée au président de la
de voorzitter van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 12 aoù̂t 2024.
12 augustus 2024.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-5c92c18ff1920566e9a21bf2 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Art. 48. § 1. De meester-mentor is verplicht alle noodzakelijke Art. 48. § 1er. Le maître-mentor est tenu de développer toutes les
initiatieven te nemen voor de praktische en theoretische opleiding van actions nécessaires à la formation pratique et théorique de l’ouvrier
de arbeider waarvoor hij instaat. dont il a la responsabilité.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-adfc99af00704334efd41c91 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
§ 2. De werkgever ziet erop toe dat de meester-mentor op dezelfde § 2. L’employeur veille à ce que le maître-mentor soit occupé sur le
arbeidsplaats wordt tewerkgesteld als de arbeider waarvoor hij instaat. même lieu de travail que l’ouvrier dont il a la responsabilité.
De werkgever moet de meester-mentor die gedurende een aaneenge- L’employeur est tenu de remplacer le maître-mentor qui est absent de
sloten periode van meer dan 6 weken afwezig is, vervangen en l’entreprise pendant une période continue de plus de 6 semaines et d’en
Constructiv erover inlichten. informer Constructiv.
Afdeling 3. — Bijlage bij de arbeidsovereenkomst Section 3. — Annexe au contrat de travail
er
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-cebf55e7cf24a249ca03bea0 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Art. 49. §1. Ten laatste binnen de 30 dagen vanaf het begin van het Art. 49. § 1 . Une annexe au contrat de travail est établie au plus
mentortraject wordt een bijlage bij de arbeidsovereenkomst opgemaakt. tard dans les 30 jours du début du trajet d’accompagnement. Cette
Deze bijlage wordt door de werkgever, de arbeider en Constructiv annexe est signée par l’employeur, l’ouvrier et Constructiv.
ondertekend.
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-cao-2023-06-26-training-employment p-8da58a11db1ffa490d618585 (context by lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982)

```text
1 van deze overeenkomst de drempel van 20 de cette convention atteint le seuil de 20
werknemers bereikt, moet worden verwezen naar travailleurs, il y a lieu de se référer aux règles
de regels van artikel 50 , § 2, van deze wet. fixées par l'article 50 , § 2 de cette loi.
```

### pc124-cao-2023-06-26-training-employment p-8258c04deb2cd7f9796c69db (cited by lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982)

```text
§ 2. Krachtens artikel53, §2 van deze wet wordt het § 2. Conformément à l'article 53, §2 de cette loi, la
groeipad in de zin van artikel 50 van deze wet om trajectoire de croissance au sens de l'article 50 de
een individueel recht op opleiding van 5 dagen te cette loi pour arriver à un droit individuel à la
bereiken voor een voltijdse tewerkgestelde formation de 5 jours pour un travailleur occupé à
werknemer als volgt gedefinieerd: temps plein est définie comme suit:
- van 1 januari 2023 tot 31 december 2025: 2,5 - du 1er janvier 2023 au 31 décembre 2025: 2,5
dagen per jaar, jours par an,
- van 1 januari 2026 tot 31 december 2026: 3 - du 1er janvier 2026 au 31 décembre 2026: 3 jours
dagen per jaar, par an,
- van 1 januari 2027 tot 31 december 2027: 3,5 - du 1er janvier 2027 au 31 décembre 2027 : 3,5
dagen per jaar, jours par an,
- van 1 januari 2028 tot 31 december 2028: 4 - du 1er janvier 2028 au 31 décembre 2028: 4 jours
dagen per jaar, par an,
- van 1 januari 2029 tot 31 december 2029: 4,5 - du 1er janvier 2029 au 31 décembre 2029: 4,5
dagen per jaar, jours par an,
- vanaf 1 januari 2030: 5 dagen. - à partir du 1er janvier 2030 : 5 jours.
Voor werknemers die niet voltijds worden Pour les travailleurs qui ne sont pas occupés à
tewerkgesteld en/of die niet door een temps plein et/ou qui ne sont pas couverts par un
arbeidsovereenkomst zijn verbonden gedurende contrat de travail pendant toute l'année calendrier,
het ganse kalenderjaar, wordt het recht op opleiding le droit à la formation est déterminé conformément
```

### pc124-cao-2023-06-26-training-employment p-58891b24c28186e374293b86 (cited by lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982)

```text
vastgesteld overeenkomstig artikel50, §3 van deze à l'article 50, §3 de cette loi.
wet.
Het groeipad zal maximaal worden ingevuld met La trajectoire de croissance sera réalisée au
weekdagopleidingen in de zin van deze maximum par des formations en semaine au sens
overeenkomst. Hiertoe zal een continue monitoring de cette convention. A cette fin, un monitoring
gebeuren door het Beheerscomité bedoeld in artikel continu sera assuré par le comité de gestion prévu
23 van de statuten van Constructiv. à l'article 23 des statuts de Constructiv.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi -7
```

### pc124-cao-2023-06-26-training-employment p-e6612c2d5ba609ca04a2348d (context by lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59, lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4, lk-8b273089-e7b2-4dd2-a23b-de248cf6a789, lk-e14008f6-e857-4755-bb49-f61d6567a982)

```text
§ 3. Voor de toepassing van Titelill van deze CAO § 3. Pour l'application du Titre III de cette CCT, on
wordt verstaan onder: entend par:
a) formele opleiding: door lesgevers of sprekers a) formation formelle: les cours et stages conçus
ontwikkelde cursussen en stages. Deze par des formateurs ou des orateurs. Ces
opleidingen worden gekenmerkt door een hoge formations sont caractérisées par un haut degré
graad van organisatie van de opleider of d'organisation du formateur ou de l'institution de
opleidingsinstelling. Ze gaan door op een plaats die formation. Elles se déroulent dans un lieu
duidelijk van de werkplek gescheiden is. Ze richten nettement séparé du lieu de travail. Ces formations
zich tot een groep cursisten. Die opleidingen s'adressent à un groupe d'apprenants. Ces
kunnen ontwikkeld en beheerd worden door de formations peuvent être conçues et gérées par
onderneming zelf of door een externe instelling; l'entreprise elle-même ou par un organisme
extérieur à l'entreprise;
b) informele opleiding: de opleidingsactiviteiten, b) formation informelle: les activités de formation,
andere dan deze bedoeld onder a) die rechtstreeks autres que celles visées sous a), et qui sont en
betrekking hebben op het werk. Deze opleidingen relation directe avec le travail. Ces formations sont
worden gekenmerkt door een hoge graad van caractérisées par un haut degré d'auto-
zelforganisatie door de individuele leerling of door organisation par l'apprenant individuel ou par un
een groep leerlingen met betrekking tot de tijd, de groupe d'apprenants en ce qui concerne l'horaire,
plaats en de inhoud, een inhoud die gekozen wordt le lieu et le contenu, un contenu déterminé en
volgens de individuele behoeften van de cursist op fonction des besoins individuels de l'apprenant sur
```

### pc124-cao-2023-06-26-training-employment p-d7d4bc7190bf0c91070f635d (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 3. Wanneer een jongere met succes een § 3. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bedoeld bij paragraaf 1 van dit conditions prévues par le paragraphe 1er de cet
artikel wordt aangeworven in een onderneming article est embauché dans une entreprise visée à
bedoeld bij artikel 1 van deze overeenkomst in het l'article 1er de cette convention dans le cadre d'une
kader van een bouwingroeibaanovereenkomst convention d'emploi-tremplin construction (ETC),
(BIB), zoals bepaald bij Hoofdstuk 5 van de cao van telle que définie par le Chapitre 5 de la CCT du 26
26 juni 2023 over de duurzame beroepsintegratie, juin 2023 relative à l'insertion durable, réinsertion et
herintegratie en opleiding van risicogroepen, dan formation professionnelle des groupes à risque, la
wordt de aanmoedigingspremie bepaald bij artikel prime d'encouragement prévue par l'article 11 de
11 van deze overeenkomst hem door Constructiv cette convention lui est octroyée par Constructiv.
toegekend.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-cao-2023-06-26-training-employment p-0f3eed337f04bd3aa4ff9d02 (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 14. Na een jaar tewerkstelling in het kader Article 14. Après un an d'occupation dans le cadre
van de bouwingroeibaanregeling (BIB-regeling) du régime de l'emploi-tremplin construction (ETC),
wordt ook een aanvullende premie toegekend aan une prime complémentaire est également accordée
de jongere die een premie genoot overeenkomstig au jeune qui a bénéficié d'une prime conformément
```

### pc124-cao-2023-06-26-training-employment p-89fee623eeb0e1e808d5d714 (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
artikel 13 van deze overeenkomst. Deze à l'article 13 de cette convention. Cette prime
aanvullende premie wordt bepaald door de complémentaire est déterminée par les dispositions
bepalingen van Hoofdstuk 5 van de cao van 26 juni du Chapitre 5 de la CCT du 26 juin 2023 relative à
2023 over de duurzame beroepsintegratie, l'insertion durable, réinsertion et formation
herintegratie en opleiding van risicogroepen. professionnelle des groupes à risque.
```

### pc124-cao-2023-06-26-training-employment p-283e85980cab99394e63c678 (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 15. Het Beheerscomité bedoeld in artikel 23 Article 15. Le Comité de gestion prévu à l'article 23
van de statuten van Constructiv bepaalt, zo nodig, des statuts de Constructiv détermine, si nécessaire,
• wat bedoeld wordt onder "jongere die met • ce qu'il y a lieu d'entendre par "jeune qui a
succes een alternerende opleiding heeft terminé avec succès une formation en
voltooid", alternance",
• aanvullende praktische modaliteiten voor de • des modalités pratiques complémentaires pour
betaling van de door artikelen 11 tot 14 van le paiement des primes définies aux articles 11
deze overeenkomst bepaalde premies. à 14 de cette convention.
Deze premies worden binnen de grenzen van de Ces primes sont payées dans les limites des
beschikbare middelen van Constructiv uitbetaald. disponibilités budgétaires de Constructiv.
Hoofdstuk 3. Andere maatregelen Chapitre 3. Autres dispositifs
Artikel16. De regimes van alternerende opleiding Article 16. Les régimes de formation en alternance
ontwikkeld door de gemeenschappen en gewesten organisés par les communautés et les régions et
en erkend op basis van artikel 2, § 3 van deze reconnus sur la base de l'article 2, § 3 de cette
overeenkomst beletten niet dat andere regelingen of convention ne font pas obstacle à l'application par
instrumenten ter bevordering van de opleiding en de les entreprises visées à l'article 1er d'autres régimes
tewerkstelling van jongeren die aan de deeltijdse ou instruments en faveur de l'emploi et de la
leerplicht zijn onderworpen, worden toegepast door formation des jeunes soumis à l'obligation scolaire
de ondernemingen bedoeld in artikel 1. à temps partiel.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi -6
```

### pc124-cao-2023-06-26-risk-groups p-5548ed66abf404f0b8428dbc (context by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Artikel 26. Uiterlijk op het einde van de 6de maand, Article 26. Au plus tard à la fin du 6éme mois,
zal de werkgever een functionneringsgesprek met l'employeur aura un entretien de fonctionnement
de jonge arbeider hebben op basis van een model avec le jeune ouvrier sur la base d'un modèle établi
dat door Constructiv werd opgesteld. par Constructiv.
```

### pc124-cao-2023-06-26-risk-groups p-43ad716e96479a11d93bdd36 (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Artikel 27. Voor zover de overeenkomst bedoeld Article 27. Pour autant que le contrat visé à l'article
bij artikel 12 van deze collectieve 12 de cette convention collective de travail ait été
arbeidsovereenkomst, afgesloten wordt tussen 1 conclu entre le L" janvier 2023 et le 31 décembre
januari 2023 en 31 december 2024, geniet de 2024, l'employeur bénéficie d'une prime de
werkgevervan een premie van € 1000,00 per jonge 1.000,00 € par jeune ouvrier répondant aux
arbeider die de voorwaarden bepaald door artikel conditions fixées par l'article 13 de cette
13 van deze collectieve arbeidsovereenkomst convention collective de travail.
vervult.
Deze premie wordt ten vroegste betaald in de loop Cette prime est payée, au plus tôt dans le courant
van de 7de maand volgend op het afsluiten van de du r= mois qui suit la conclusion du contrat visé
overeenkomst bedoeld bij artikel 12 van deze à l'article 12 de cette convention collective de
Risicogroepen - CAO - 26/06/2023 - CCT - Groupes à risque - 8
collectieve arbeidsovereenkomst, binnen de travail, dans les limites des disponibilités
grenzen van de beschikbare middelen van budgétaires de Constructiv.
Constructiv.
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des statuts
statuten van Constructiv bepaalt de de Constructiv détermine les modalités de
betalingsmodaliteiten van deze premie. paiement de cette prime.
Artikel28. Na een jaar tewerkstelling in de regeling Article 28. Après un an d'occupation dans le cadre
van de bouwingroeibaan (BIB), kent Constructiv du régime de l'emploi-tremplin construction (ETC),
```

### pc124-cao-2023-06-26-risk-groups p-b4bf6ce8ecb5e36c7e7c84d8 (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
een premie van € 700 toe aan de jongere die een Constructiv octroie une prime de 700 € au jeune
door de gemeenschappen en gewesten qui a suivi et terminé avec succès un régime de
georganiseerde alternerende opleiding heeft formation en alternance organisé par les
gevolgd en met succes heeft voltooid, die door het communautés et les régions qui a été reconnu par
in artikel 23 van de statuten van Constructiv le Comité de gestion prévu à l'article 23 des statuts
bedoelde Beheerscomité is erkend en die daarna de Constructiv et qui a ensuite été embauché dans
werd aangeworven door een onderneming une entreprise visée à l'article 1er de cette
bedoeld bij artikel1 van deze overeenkomst in het convention dans le cadre d'une convention
kader van een bouwingroeibaanovereenkomst d'emploi-tremplin construction (ETC).
(BIB).
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des statuts
statuten van Constructiv bepaalt, zo nodig, de de Constructiv détermine, si nécessaire, les
aanvullende praktische modaliteiten voor de modalités pratiques complémentaires pour le
betaling van deze premie." paiement de cette prime
```

### pc124-cao-2023-06-26-risk-groups p-5bb3fc7e19ea5a678ab2894b (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473)

```text
Artikel 29. De door artikelen 27 en 28 bepaalde Article 29. Les primes définies aux articles 27 et 28
premies worden binnen de grenzen van de sont payées dans les limites des disponibilités
beschikbare middelen van Constructiv uitbetaald. budgétaires de Constructiv.
Hoofdstuk 6 - Algemene steunmaatregel Chapitre 6 - Mesure générale de soutien à
voor alle acties ten bate van de doelgroepen toutes les actions en faveur des groupes
bedoeld in de hoofdstukken 2 tot 5 van deze cibles visés aUK chapitres 2 à 5 de cette
overeenkomst convention
```

### pc124-cao-2023-06-26-risk-groups p-86f75e7dcc79f7413bc9d9f0 (context by lk-737b051b-8de5-4804-84c8-c66cc06bf473)

```text
Artikel 30. § 1. Voor de verwezenlijking van de in Article 30. § L". Pour la réalisation des objectifs
deze overeenkomst beoogde doelstellingen kan visés par cette convention, Constructiv peut
Constructiv bijdragen: intervenir:
0
1 tot de financiering van een specifiek collectief 1° dans le financement d'un programme collectif
steunprogramma ten bate van de spécifique d'aide en faveur des centres de
opleidingscentra; formation;
2° tot het medebeheer en de cofinanciering van 2° dans la cogestion et le cofinancement des
de opleidingsacties verduidelijkt in de actions de formation précisées dans les
samenwerkingsovereenkomsten met de conventions de collaboration avec Ie FOREm,
VDAB, de FOREm, Bruxelles-Formation en het le VDAB, Bruxelles-Formation et le Arbeitsamt;
Arbeitsamt;
3° tot de oprichting van een netwerk van punten 30
dans la création d'un réseau de points de
waar de vraag en het aanbod van rencontre entre l'offre et la demande de main-
arbeidskrachten elkaar kunnen vinden. d'œuvre.
```

### pc124-cao-2025-09-25-risk-groups-extension p-76b22febeb043c218a2e1546 (context by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
de arbeidsters. ouvrières.
Artil<el 2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
kornst heeft tot doel de geldigheidsduur te a pour objet de prolonger la durée de validité de
verlengen van de collectieve arbeidsovereen- la convention collective de travail du 26 juin
komstvan 26 juni 2023 betreffende de duurzame 2023 relative à l'insertion durable, la réinsertion
beroepsintegratie, herintegratie en opleidingvan et la formation professionnelle des groupes à
nsrcogrcepen (registratienummer: 181718/ risque (numéro d'enregistrement: 181718/CO/
CO/124). De geldigheidsduur van deze collee- 124). La durée de validité de cette convention
tieve arbeidsovereenkomst werd verlengd tot collective de travail a été prolongée jusqu'à la fin
eind 2025 door de collectieve arbeidsovereen- de 2025 par la convention collective de travail du
kornst van 3 juli 2025 houdende verlenglng van 3 juillet 2025 prolongeant certaines conventions
bepaalde collectieve arbeidsovereenkomsten collectives de travail conclues en exécution de
afgesloten in uitvoering van het sectoraal l'accord sectoriel 2023-2024 (numéro d'enre-
akkoord 2023-2024 (registratienummer: gistrement: 194542/CO/124). La présente
194542/CO/124). De huidige collectieve convention collective de travail prolonge la
arbeidsovereenkomst verlengt de geldigheids- durée de validité jusqu'à la fin de 2026.
duur tot eind 2026.
CAO verlenging cao risicogroepen - 25.09.2025 - CCT prolongation CCT groupes à risque - 1
Hoofdstul< 2 - Verlengingsbepaling Chapitre 2 - Disposition de prolongation
```

### pc124-cao-2025-09-25-risk-groups-extension p-24b23a8c81657e7e781024c6 (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 3. Artikel 34, 1e lid van de voormelde Article 3.L'article 34, alinéa 1er, de la
collectieve arbeidsovereenkomst van 26 juni convention collective de travail précitée du 26
2023 betreffende de duurzame beroeps- juin 2023 relative à l'insertion durable, la
integratie, herintegratie en opleiding van réinsertion et la formation professionnelle des
risicogroepen, zoals gewijzigd door de groupes à risque, tel que modifié par la
voormelde collectieve arbeidsovereenkomst convention collective de travail précitée du 3
van 3 juli 2025, wordt vervangen door de juillet 2025, est remplacé par le disposition
volgende bepaling: suivante:
"Deze collectieve arbeidsovereenkomst wordt "Cette convention collective de travail est
gesloten voor een bepaalde duur. Zij treedt in conclue pour une durée déterminée. Elle entre
werking op 1 januari 2023 en verstrijkt op 31 en vigueur le 1er janvier 2023 et expire le 31
december 2026." décembre 2026."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
Artlkel 4. Deze collectieve arbeidsovereen- Article 4. Cette convention collective de travail
kornst is gesloten voor een bepaalde duur. Ze est conclue pour une durée déterminée. Elle
treedt in werking op 1 januari 2026 en houdt op entre en vigueur le 'l " janvier 2026 et expire le 31
van kracht te zijn op 31 december 2026. décembre 2026.
CAO verlenging cao risicogroepen - 25.09.2025 - CCT prolongation CCT groupes à risque - 2
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b5198522dfd29a11290768f2 (context by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 2. De geldigheidsduur van deze verschillende overeenkomsten was aanvankelijk verlengd tot eind 2025 door de collectieve arbeidsovereenkomst van 3 juli 2025 (registratienummer : 194542/CO/124) en tot 31 maart 2026 door de collectieve arbeidsovereenkomst van 11 december 2025 (registratienummer : 197114/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-2c100c88cccbc40878edc7d1 (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst.
Zij verlengt daarnaast de geldigheidsduur nogmaals tot 31 december 2026 van de volgende collectieve arbeidsovereenkomsten :
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van een opleidingspremie (registratienummer : 181720/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van de toepassingsprocedures voor de opleidings- en tewerkstellingsregelingen voor werknemers (registratienummer : 181722/CO/124);
- De collectieve arbeidsovereenkomst van 17 november 2022 betreffende de uitvoering van hoofdstuk 9 - Opleidingsplannen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen (registratienummer : 176761/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-5d5f9851b9e9c4b65444fe68 (context by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 3. De huidige overeenkomst heeft ook tot doel de geldigheidsduur van de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectorale outplacement (registratienummer : 183902/CO/124) nogmaals te verlengen tot 31 december 2026 en te wijzigen naar aanleiding van de opheffing van afdeling 3 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers door artikel 165 van de programmawet van 26 december 2022.
HOOFDSTUK II. - Verlenging van collectieve arbeidsovereenkomsten betreffende opleiding en tewerkstelling
```

### pc124-cao-2023-06-26-risk-groups p-d9d4826d1a2f37afe8341660 (context by lk-737b051b-8de5-4804-84c8-c66cc06bf473)

```text
§ 4. Met naleving van de percentages die zijn § 4. Dans le respect des pourcentages fixés dans les
vastgesteld in de paragrafen 2 en 3 kan het paragraphes 2 et 3, le Comité de gestion prévu à
Beheerscomité bedoeld in artikel 23 van de l'article 23 des statuts de Constructiv peut
statuten van Constructiv bepalen welke déterminer un ordre de priorité dans les différents
doelgroepen bedoeld bij de artikelen 1 en 2 van het groupes-cibles visés par les articles 1 et 2 de
koninklijk besluit van 19 februari 2013 tot l'arrêté royal du 19 février 2013 d'exécution de
uitvoering van artikel 189, vierde lid, van de wet l'article 189, alinéa 4, de la loi du 27 décembre
van 27 december 2006 houdende diverse 2006 portant des dispositions diverses (I).
bepalingen (I) voorrang moeten krijgen.
```

### pc124-cao-2023-06-26-risk-groups p-90cae342e61b52a5dee69dbb (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473)

```text
Artikel 34. Deze overeenkomst wordt gesloten Article 34. Cette convention est conclue pour une
voor een bepaalde duur. Zij treedt in werking op 1 durée déterminée. Elle entre en vigueur le L"
januari 2023 en verstrijkt op 31 december 2024. janvier 2023 et expire le 31 décembre 2024.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Chapitre 5 pendant la période
gesloten overeenkomstig de bepalingen van de validité déterminée à l'alinéa L",
Hoofdstuk 5.
Risicogroepen - CAO - 26(06(2023 - CCT - Groupes à risque - 11
```

### pc124-cao-2023-06-26-training-employment p-fa46cbee50d2ae885929526b (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Hoofdstuk 2. Aanmoedigingspremies voor Chapitre 2. Primes d'encouragement aux
alternerende jongeren jeunes en alternance
```

### pc124-cao-2023-06-26-training-employment p-cf39f09ed427c49b601cdcd2 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 11. Een aanmoedigingspremie van € 700 Article 11. Une prime d'encouragement de 700 €
wordt door Constructiv toegekend aan de jongere est octroyée par Constructiv au jeune qui, après
die met succes een door de gemeenschappen en avoir terminé avec succès une formation en
gewesten georganiseerde alternerende opleiding alternance d'une durée minimale d'1 an organisée
met een minimale duur van ten minste één jaar par les communautés et les régions qui a été
heeft voltooid, die door het in artikel 23 van de reconnue par le Comité de gestion prévu à l'article
statuten van Constructiv overeenkomstig artikel 23 des statuts de Constructiv conformément à
2, § 3 van deze overeenkomst bedoelde l'article 2, § 3 de cette convention, est embauché
Beheerscomité is erkend wordt aangeworven in een dans une entreprise visée à l'article t= de cette
onderneming bedoeld bij artikel 1 van deze convention dans le cadre d'une convention
overeenkomst in het kader van een d'emploi-tremplin construction (ETC) telle que
bouwingroeibaanovereenkomst (BIB), zoals définie par le Chapitre 5 de la CCT du 26 juin 2023
bepaald bij Hoofdstuk 5 van de cao van 26 juni 2023 relative à l'insertion durable, réinsertion et
over duurzame beroepsintegratie, herintegratie en formation professionnelle des groupes à risque.
opleiding van risicogroepen.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-cao-2023-06-26-training-employment p-dde4b794acaa9f932734d747 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 12. § 1. Wanneer een door de Article 12. § 1 er. Lorsqu'une formation en
gemeenschappen en gewesten georganiseerde alternance organisée par les communautés et les
alternerende opleiding die door het in artikel 23 van régions et reconnue par le Comité de gestion prévu
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26106/2023 - CCT - Organisation régimes formation/emploi -4
de statuten van Constructiv overeenkomstig artikel à l'article 23 des statuts de Constructiv
2, § 3 van deze overeenkomst bedoelde conformément à l'article 2, § 3 de cette convention
Beheerscomité is erkend, over een duurtijd van se déroule sur une durée de 2 ans, une prime
twee jaar wordt georganiseerd, dan wordt door d'encouragement de 400 € est octroyée par
Constructiveen aanmoedigingspremie van € 400 Constructiv au jeune qui a terminé avec succès sa
toegekend aan de jongere die met succes zijn première année pour autant qu'il soit toujours actif
eerste jaar heeft voltooid, op voorwaarde dat hij aan à la fin du premier trimestre de sa deuxième année
het einde van het eerste kwartaal van zijn tweede de formation.
opleidingsjaar nog actief is.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald de tweede maand payée au plus tôt le deuxième mois du premier
van het eerste trimester dat aansluit op het einde trimestre qui suit la première année de formation.
van het eerste opleidingsjaar.
```

### pc124-cao-2023-06-26-training-employment p-c56e65ae6cf9d2cbfbdb2c0a (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 2. Wanneer een jongere die met succes een § 2. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bepaald bij § 1 van dit artikel conditions prévues par le § 1er de cet article est
wordt aangeworven in een onderneming bedoeld bij embauché dans une entreprise visée à l'article 1er
artikelivan deze overeenkomst in het kader van de cette convention dans le cadre d'une convention
een bouwingroeibaanovereenkomst (BIB), zoals d'emploi-tremplin construction (ETC), telle que
bepaald bij Hoofdstuk 5 van de cao van 26 juni 2023 définie par le Chapitre 5 de la CCT du 26 juin 2023,
wordt de aanmoedigingspremie bedoeld bij artikel la prime d'encouragement prévue par l'article 11 de
11 van deze overeenkomst hem door Constructiv cette convention lui est octroyée par Constructiv.
toegekend.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-cao-2023-06-26-training-employment p-a30926d0d57a846bf15aa443 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 13. § 1. Wanneer een door de Article 13. § 1er. Lorsqu'une formation en
gemeenschappen en gewesten georganiseerde alternance organisée par les communautés et les
alternerende opleiding die door het in artikel 23 van régions et reconnue par le Comité de gestion prévu
de statuten van Constructiv overeenkomstig artikel à l'article 23 des statuts de Constructiv
2, § 3 van deze overeenkomst bedoelde conformément à l'article 2, § 3 de cette convention
Beheerscomité is erkend, over een duurtijd van drie se déroule sur une durée de 3 ans, une prime
jaar wordt georganiseerd, wordt door Constructiv d'encouragement de 400 € est octroyée par
een aanmoedigingspremie van € 400 toegekend Constructiv au jeune qui a terminé avec succès sa
aan de [onqere'op voorwaarde dat hij aan het einde première année pour autant qu'il soit toujours actif
van het eerste kwartaal van zijn tweede à la fin du premier trimestre de sa deuxième année
opleidingsjaar nog actief is. de formation.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald de tweede maand payée au plus tôt le deuxième mois du premier
van het eerste trimester dat aansluit op het einde trimestre qui suit la deuxième année de formation.
van het tweede opleidingsjaar.
```

### pc124-cao-2023-06-26-training-employment p-6b7e2af6ff3ae44ea396e65a (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 2. Wanneer de jongere met succes zijn tweede § 2. Lorsque le jeune a terminé avec succès sa
opleidingsjaar heeft voltooid, dan wordt door deuxième année de formation, une prime
Constructiv een aanmoedigingspremie van € 500 d'encouragement de 500 € est octroyée par
toegekend aan de jongere op voorwaarde dat hij Constructiv au jeune pour autant qu'il soit toujours
aan het einde van het eerste kwartaal van zijn derde actif à la fin du premier trimestre de sa troisième
opleidingsjaar nog actief is. année de formation.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi -5
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald eind december van payée au plus tôt à la fin du mois de décembre de
het derde opleidingsjaar. la troisième année de formation.
```

### pc124-cao-2023-06-26-training-employment p-111b0a2835a309c10601b91a (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Het verdient aanbeveling dat die andere stelsels of II est recommandé que ces autres régimes ou
instrumenten ter bevordering van de opleiding en de instruments en faveur de l'emploi et de la formation
tewerkstelling van jongeren voldoen aan de des jeunes rencontrent les objectifs fixés dans le
doelstellingen die in het sectoraal referentiekader cadre de référence sectoriel.
zijn vastgelegd.
Titel III. Opleidings- en Titre III. Régimes de formation et
tewerkstellingsregelingen voor d'emploi des ouvriers
arbeiders
Hoofdstuk 1. Algemene bepalingen Chapitre 1er. Dispositions générales
Artikel17. § 1. In de ondernemingen bedoeld in Article 17. § 1er. Dans les entreprises visées à
artikel t van deze overeenkomst die minstens 20 l'article 1er de cette convention qui occupent au
werknemers tewerkstellen, wordt het individueel moins 20 travailleurs, le droit individuel à la
recht op opleiding, ingevoerd door hoofdstuk 12 van formation, instauré par le Chapitre 12 de la loi du 3
de wet van 3 oktober 2022 houdende diverse
octobre 2022 portant des dispositions diverses
arbeidsbepalingen, toegepast overeenkomstig de
relatives au travail, est mis en œuvre
bepalingen van deze titellil.
conformément aux dispositions de ce Titre III.
Om te bepalen of de onderneming bedoeld in artikel Pour déterminer si l'entreprise visée à l'article 1er
```

### pc124-cao-2023-06-26-risk-groups p-0d443e34da35e0c67f7cf9ee (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 11. In het kader van de in dit hoofdstuk Article 11. Dans le cadre des actions définies par ce
omschreven acties, hebben de regiomanagers, in chapitre, les managers de régions, dans le cadre
het kader van de opdrachten die hen worden des missions qui leur sont dévolues par l'article 81,
gegeven door artikel 81, § 2 van de kader-cao § 2 de la CCT-cadre sont notamment chargés:
onder meer de taaie
1° de schoolplichtige jongeren te oriënteren naar 1° d'orienter les jeunes soumis à l'obligation
het bouwonderwijs of naar alternerende scolaire vers l'enseignement construction ou
trajecten; vers des trajets d'alternance;
2° bedrijfsstages te zoeken voor jongeren uit het 2° de reehereher des stages en entreprises pour
voltijds onderwijs; les jeunes de l'enseignement de plein exercice;
3° de jongeren te informeren over de 3° d'informer les jeunes sur les métiers de la
bouwberoepen; construction;
4° de overgang van afgestudeerden van het 4° d'organiser le passage vers les entreprises des
voltijds bouwonderwijs naar de diplômés de l'enseignement construction de
ondernemingen te organiseren. plein exercice.
Hoofdstuk 5 - Bijkomende acties ter Chapitre 5 - Actions complémentaires de
ondersteuning en bevordering van de soutien et de promotion de l' emploi des
tewerkstelling van de jongeren: jeunes: emplois-tremplin construction
ingroeibanen bouw
Afdeling 1. Definitie en toepassingsgebied Section 1. Définition et champ d'application
```

### pc124-cao-2023-06-26-risk-groups p-80a14d2850dd43e079fe9cd8 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 12. De regeling van de ingroeibanen bouw Article 12. Le régime des emplois-tremplin
is een regeling van tijdelijke begeleiding van de bij construction est un régime d'accompagnement
artikel13 bedoelde jonge arbeiders die een betere temporaire des jeunes ouvriers visés à l'article 13
integratie van deze jongeren in de onderneming qui a pour objet de faciliter leur intégration dans
beoogt. l'entreprise.
Deze regeling is van toepassing op de bij artikel 1 Ce régime est applicable aux employeurs visés à
bedoelde werkgevers en op de jonge arbeiders die l'article L" et aux jeunes ouvriers que ces
door deze werkgevers met een voltijdse employeurs engagent dans les liens d'un contrat de
arbeidsovereenkomst voor onbepaalde duur in travail à temps plein conclu pour une durée
dienst worden genomen. De regeling is van indéterminée. Ce régime est d'application pour
toepassing voor een periode van 18 maanden die une période de 18 mois qui prend cours à la date
aanvangt bij het begin van de uitvoering van de de début d'exécution du contrat de travail.
arbeidsovereenkomst.
Artikel13. De jonge arbeider Article 13. Le jeune ouvrier
I") is aan geen enkele leerplicht onderworpen, la) n'est plus soumis à aucune obligation scolaire;
0
2 mag niet ouder zijn dan 26 jaar bij het sluiten
) 2 ne peut pas être âgé de plus de 26 ans au
0
)
```

### pc124-cao-2023-06-26-risk-groups p-e4646ed262f868bd208eb6a9 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
van de arbeidsovereenkomst. moment de la conclusion du contrat de travail.
0 0
3 mag niet als arbeider tewerkgesteld
) zijn 3 ne peut pas avoir été occupé en qualité
)
geweest in een onderneming bedoeld in artikel 1 d'ouvrier dans une entreprise visée à l'article L" de
van deze overeenkomst gedurende een periode cette convention pendant une période qui excède
van meer dan 12 maanden. 12 mois.
Afdeling 2. De begeleider Section 2. L'accompagnant
```

### pc124-cao-2023-06-26-risk-groups p-822cbb11aab28b48b6016b78 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 14. De verantwoordelijkheid voor de Article 14. La responsabilité de l'encadrement et
begeleiding van de jonge arbeider wordt du suivi du jeune ouvrier est confiée à un ouvrier
toevertrouwd aan een geschoolde arbeider van de qualifié de l'entreprise qui agit en qualité
onderneming die als begeleider van de jonge d'accompagnant du jeune ouvrier.
arbeider optreedt.
De begeleider moet een door Constructiv erkende L'accompagnant doit avoir suivi une formation
pedagogische opleidingvan een minimale duurvan pédagogique d'une durée minimale de 8 heures
8 uur hebben gevolgd of een ervaringsbewijs of reconnue par Constructiv ou avoir un titre de
een pedagogisch diploma hebben. validation de compétences ou encore un diplôme
pédagogique.
ArtikellS. De bij artikell van deze overeenkomst Article 15. L'employeur visé à l'article L" de cette
bedoelde werkgever, die voldoet aan de convention, qui satisfait aux conditions
voorwaarden, bepaald in artikel14, kan de functie déterminées par l'article 14, peut exercer la
van begeleider van de jonge arbeider op zich fonction d'accompagnant du jeune ouvrier dans les
nemen ingeval: cas où:
II de onderneming geen geschoolde arbeider Il l'entreprise ne compte pas d'ouvrier qualifié
heeft die voldoet aan de voorwaarden van § 1 satisfaisant aux conditions du § L" ou désireux
of die de functie van peter op zich wenst te d'exercer la fonction de tuteur;
nemen;
II de jonge arbeider de eerste werknemer van de Il le jeune ouvrier est le premier travailleur
```

### constructiv-bib-growth-jobs-page p-348d93cc279a971b078d3810 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Belangrijke melding!
Cyber security incident Constructiv
Meer info
Home
Opleiding
Instroomtrajecten en bijhorende premies
BouwIngroeiBanen (BIB)
```

### constructiv-bib-growth-jobs-page p-d52b6dec0c4696a11a3c567a (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
BouwIngroeiBanen (BIB)
Ben je een arbeider van minder dan 27 jaar met minder dan een jaar ervaring in de bouwsector, of wil je zo’n arbeider aanwerven?
Dankzij de BouwIngroeiBaan (BIB) is het eenvoudiger dan ooit om jonge arbeiders aan te werven! De BIB richt zich op jongeren van minder dan 27 jaar met minder dan een jaar ervaring in de bouwsector.
De BIB is gekoppeld aan een arbeidsovereenkomst van onbepaalde tijd met een bouwonderneming en de ontwikkeling van een persoonlijk opleidingsplan voor de 18 maanden na de aanwerving.
Constructiv begeleidt de arbeider en het bedrijf in het proces en biedt de werkgever € 1.000 financiële steun per aangeworven arbeider.
Stappenplan voor een BouwIngroeiBaan (BIB)
Om je te helpen bij een beter begrip van het BIB-proces, heeft Constructiv een compleet stappenplan samengesteld dat je hieronder kunt ontdekken.
Stap 1: Contact opnemen met je Constructiv-adviseur
De Constructiv-adviseur is het aanspreekpunt voor de overeenkomst voor onbepaalde tijd en de BIB. Hij of zij verstrekt je advies tijdens het hele begeleidings- en opleidingsproces.
Stap 2: De overeenkomst en het BIB-beding ondertekenen met de onderneming
De ondertekening van de overeenkomst van onbepaalde tijd met het BIB-beding is een belangrijke stap in het proces.
Het BIB-beding moet bij de arbeidsovereenkomst worden gevoegd. Het wordt ondertekend door de arbeider, de werkgever, de mentor binnen de onderneming en je Constructiv-adviseur.
Soms kan ook een vakbondsvertegenwoordiger het beding ondertekenen.
Stap 3: Het persoonlijk opleidingsplan (POP) volgen
Bijzonder aan de BIB is het opstellen van een POP, dat bedoeld is om arbeiders in staat te stellen hun vaardigheden te ontwikkelen en nog meer te leren over de job waarvoor ze zijn aangeworven.
Het POP is een programma met verschillende opleidingen, dat aangepast is aan de vaardigheden die de arbeider al bezit en de vaardigheden die de werkgever nodig acht om te zorgen dat de arbeider zelfstandig kan werken.
Het omvat minstens 8 uur basisveiligheidsopleiding en wordt aangevuld met praktijkgerichte bedrijfsinterne opleidingen en verplichte opleidingen (bijvoorbeeld: veilig werken op hoogte, EHBO). Het POP wordt opgesteld door de onderneming en de mentor.
Stap 4: Deelnemen aan het functioneringsgesprek
Het functioneringsgesprek vindt plaats tijdens de zesde maand van de opleiding en biedt de gelegenheid voor een formele uitwisseling van zowel positieve punten als verbeterpunten, zodat de relatie tussen arbeider en werkgever zo soepel mogelijk kan blijven verlopen.
Na de evaluatie van het gesprek kan de onderneming € 1.000 aan financiële steun ontvangen per aangeworven werknemer.
```

### constructiv-bib-growth-jobs-page p-acc77c030c96fadb81cc4ef0 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Download hier het document voor het functioneringsgesprek.
Stap 5: Einde van de BIB
De BIB eindigt na 18 maanden tewerkstelling en de arbeidsovereenkomst voor onbepaalde tijd loopt door als een gewone overeenkomst voor onbepaalde tijd.
Heb je nog vragen over dit stappenplan? Neem dan gerust contact op met je Constructiv-adviseur voor meer informatie!
Gerelateerde informatie
Meester-Mentor Traject (MMT)
Financieringen voor opleidingen
Constructiv
Koningsstraat 132 bus 1
1000 Brussel
+32 (0)2 209 65 65
BE 0406.466.622
info@constructiv.be
Schrijf je in voor onze nieuwsbrief
E-mailadres
Gegevensverwerking
Ik ga akkoord met het privacybeleid.
Recaptcha
This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
Inschrijven
```

### pc124-risk-groups-project-2022-2023-interim-report p-50e13060f2a3238e254e3f4d (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Deel I: de uitgevoerde acties en activiteiten
Actie/activiteit 1:
Ter kennisneming willen we graag een aantal punten verduidelijken:
 Ten eerste is het budget dat toegewezen werd aan de uitvoering van het bijkomende project
risicogroepen, zoals aangegeven in onze brief van 02/05/2022, bestemd voor de omkaderende
maatregelen van de BouwIngroeiBaan, in het bijzonder het bepalen van het bedrag van de premies
die uitbetaald geweest zullen zijn in het kader van een meester-mentortraject of een BouwIngroeiBaan
(zie hieronder voor de gedetailleerde toelichting).
 In het kader van het tussentijdse verslag dat hieronder volgt en dat betrekking heeft op de periode van
01/04/2022 tot en met 31/12/2022, konden enkel bedragen bepaald worden van de premies die
uitbetaald werden in het kader van een BIB. We vestigen uw aandacht op het feit dat het eindverslag
zowel MMT-premies als BIB-premies zal bevatten.
1. Geplande actie/activiteit en de bijhorende doelstelling(en) (+ doelgroep en aantal deelnemers)
In het kader van de gevoerde actie wordt een premie van € 1.000 aangeboden aan de bedrijven die hun
arbeiders een meester-mentortraject laten volgen en/of iemand aanwerven via een BouwIngroeiBaan (als het
bedrijf de twee acties uitvoert, worden er twee premies gestort) en die voldoen aan de uitbetalingscriteria.
Specifieker is deze actie enkel gericht op jongeren van minder dan 26 jaar aan het begin van hun MMT of BIB.
2. Uitgevoerde actie / activiteit
Zoals hierboven aangegeven, konden enkel bedragen bepaald worden van de premies die uitbetaald werden
in het kader van een BIB. In de volgende punten worden evenwel kwalitatieve en (waar dat van toepassing is)
```

### pc124-risk-groups-project-2022-2023-interim-report p-7895989651c844a32b896aa7 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
kwantitatieve gegevens voorgesteld voor elk van de twee omkaderende maatregelen.
1. De BouwIngroeiBaan
Bij de BIB-regeling is het belangrijk dat de werkgever ervoor zorgt dat de jonge arbeider gebruik kan maken
van de omkadering en de opleiding die vereist zijn om de technieken en werkwijzes aan te leren die specifiek
zijn voor de uitoefening van het beroep.
Om een BIB af te sluiten, moet het bedrijf een voltijdse arbeidsovereenkomst van onbepaalde duur
ondertekenen met een arbeider:
- die niet langer leerplichtig is;
- die jonger dan 27 is wanneer de arbeidsovereenkomst afgesloten wordt;
- die minder dan een jaar ervaring heeft als arbeider PC 124 in de bouwsector.
De arbeider wordt bovendien opgevolgd door een mentor (een geschoolde arbeider die aangeduid wordt
door de werkgever), die hem omkadert en opvolgt.
In het kader van de BIB kunnen bedrijven aanspraak maken op een premie van € 1.000 als ze voldoen aan de
volgende cumulatieve voorwaarden:
a. Het BIB-beding werd ondertekend.
b. De mentor kan een pedagogisch attest aanleveren.
c. Het opleidingsplan wordt opgesteld en nageleefd.
d. Het evaluatiegesprek heeft plaatsgevonden.
2
Met een opvolgingssysteem kan bijgehouden worden welke BouwIngroeiBaan al dan niet voldoet aan de
```

### pc124-risk-groups-project-2022-2023-interim-report p-54cf18bd56f48578d23a0006 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
voorwaarden om de premie te ontvangen. Wanneer er voldaan is aan de vier bovenstaande voorwaarden,
wordt er een betalingsorder opgesteld en ontvangt de werkgever de premie. Daarvoor worden de volgende
acties ondernomen:
a. Ondertekening van het BIB-beding
Op basis van lijsten die de studiedienst voorziet, versturen de regionale kantoren e-mails aan de bedrijven
die een jongere aangeworven hebben die minder dan een jaar ervaring in de sector heeft.
De geïnteresseerde bedrijven bezorgen het BIB-beding en de arbeidsovereenkomst van de jongere aan
Constructiv. De documenten worden geüpload in het opvolgingssysteem. De bedrijven die niet gereageerd
hebben op de eerste e-mail, ontvangen een herinneringsmail en worden opgebeld als ze geen gevolg geven
aan deze mail. De bedrijven die aangeven niet geïnteresseerd te zijn, worden niet meer gecontacteerd.
b. Pedagogisch attest
Als de mentor niet over een pedagogisch attest beschikt, moet hij de sectorale mentoropleiding volgen. Deze
opleiding wordt ook gegeven op provinciaal niveau en wordt geüpload in het opvolgingssysteem. Als een
bedrijf de opleiding niet wenst te volgen, wordt er een einde gesteld aan de BouwIngroeiBaan en kan het
bedrijf geen aanspraak maken op de premie.
c. Naleving van het opleidingsplan
De provinciale medewerkers gaan na of de jongere die aangeworven werd in het kader van een
BouwIngroeiBaan, de vereiste veiligheidsopleiding volgt. Ook dit getuigschrift (of de gelijkstelling) wordt
geüpload in het opvolgingssysteem.
d. Functioneringsgesprek
```

### pc124-risk-groups-cao-binding-2024-01-25 p-65c1d07edcbe73d640c3d66d (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 2. Overeenkomstig artikel 1 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) bedragen de inspanningen voor de risicogroepen bedoeld in hoofdstuk II en III van deze overeenkomst minstens 0,05 pct. van de jaarlijkse loonmassa van de sector tijdens de geldigheidsduur van deze overeenkomst.
```

### pc124-risk-groups-cao-binding-2024-01-25 p-8c7805e72dcf562ed0f384d3 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 3. Overeenkomstig artikel 2 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) bedragen de inspanningen voor risicogroepen bedoeld in hoofdstuk II en III van deze overeenkomst minstens 0,05 pct. van de jaarlijkse loonmassa van de sector tijdens de geldigheidsduur van deze overeenkomst en zijn bestemd voor jongeren die nog geen 26 zijn en die een opleiding volgen, hetzij in een systeem van alternerend leren, hetzij in het kader van een individuele beroepsopleiding.
```

### pc124-risk-groups-cao-binding-2024-01-25 p-510004ed0c6a21c0c2078ca1 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 4. Met naleving van de percentages die zijn vastgesteld in de paragrafen 2 en 3 kan het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepalen welke doelgroepen bedoeld bij de artikelen 1 en 2 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) voorrang moeten krijgen.
```

### research-risk-groups-royal-decree-2013-02-19-art-189-4 p-716b5626e4992c22b9b423c7 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
- de gehandicapte die het recht op verhoogde kinderbijslag opent op basis van een lichamelijke of geestelijke ongeschiktheid van minstens 66 %;
- de personen die in het bezit zijn van een attest afgeleverd door de Algemene Directie Personen met een Handicap van de Federale Overheidsdienst Sociale Zekerheid voor het verstrekken van sociale en fiscale voordelen;
- de persoon met een invaliditeitsuitkering of een uitkering voor arbeidsongevallen of beroepsziekten in het kader van programma's tot werkhervatting;
5° de jongeren die nog geen 26 jaar oud zijn en opgeleid worden, hetzij in een stelsel van alternerend leren, hetzij in het kader van een individuele beroepsopleiding in een onderneming, bedoeld in artikel 27, 6°, van het [2 koninklijk besluit van 25 november 1991, hetzij een voltijdse onderwijsopleiding, met uitzondering van opleidingen die leiden tot de graad van bachelor of master]2 houdende de werkloosheidsreglementering, hetzij in het kader van een instapstage, bedoeld in artikel 36quater van hetzelfde koninklijk besluit van 25 november 1991.
Voor de toepassing van het vorig lid wordt verstaan onder "sector", het geheel van werkgevers die onder een zelfde paritair comité of autonoom paritair subcomité ressorteren.
----------
(1)<KB 2014-04-19/06, art. 1, 002; Inwerkingtreding : 01-01-2014; zie ook de afwijking in art. 4, L2 voor de inwerkingtreding op 01-01-2015>
(2)<KB 2014-04-19/06, art. 2, 002; Inwerkingtreding : 01-01-2014; zie ook de afwijking in art. 4, L2 voor de inwerkingtreding op 01-01-2015>
```

### research-risk-groups-royal-decree-2013-02-19-art-189-4 p-b214824d56bee09f12edd1bc (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 2. Van de in artikel één bedoelde inspanning moet minstens de helft besteed worden aan initiatieven ten voordele van één of meerdere van de volgende groepen :
a) de in artikel 1, 5°, bedoelde jongeren;
b) de in artikel 1, 3° en 4°, bedoelde personen die nog geen 26 jaar oud zijn.
In zover het paritair comité voorafgaandelijk het akkoord van de Minister van Werk verkrijgt en in haar collectieve arbeidsovereenkomst betreffende de risicogroepen aantoont dat het gaat om een sector in moeilijkheden waar de aanwerving grotendeels is stilgevallen, tellen de initiatieven ten voordele van één of meer van de hieronder vermelde groepen mee voor het bepalen van de helft van de middelen bedoeld in het eerste lid :
a) de onder artikel 1, 2°, bedoelde werknemers;
b) de volledig werklozen van minstens 40 jaar oud.
De vraag om akkoord bedoeld in het voorgaande lid, wordt vergezeld van een omstandige motivering die aantoont dat het gaat om een sector in moeilijkheden waar de aanwerving grotendeels is stilgevallen. De Minister kan een advies vragen aan de adviescommissie bedoeld in artikel 18, § 1 van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.
```

### research-risk-groups-royal-decree-2013-02-19-art-189-4 p-1a2f984b91859ddad67bdafb (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 2bis.[1 § 1. De in artikel 2, eerste lid, bedoelde inspanningen worden geconcretiseerd door het sluiten van één of meerdere partnerschapsovereeenkomsten tussen de voor deze projecten, op het niveau van de sector, bevoegde instelling en de ondernemingen, de onderwijs- of vormingsinstellingen of de gewestelijke arbeidsbemiddelings- of opleidingdiensten.
§ 2. De in artikel 2, eerste lid, bedoelde inspanningen worden uitgevoerd door :
- het stageaanbod in de onderneming;
- de aanwerving in het kader van een arbeidsovereenkomst voor bepaalde of onbepaalde duur of voor een duidelijk omschreven werk zoals bedoeld in artikel 7 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
- het opleidingsaanbod in ondernemingen of in externe instellingen;
- de vorming van opleiders;
- de investering in het technologisch materiaal;
- het gezamenlijk gebruik van opleidingsmateriaal.]1
----------
(1)<Ingevoegd bij KB 2014-04-19/06, art. 3, 002; Inwerkingtreding : 01-01-2014; zie ook de afwijking in art. 4, L2 voor de inwerkingtreding op 01-01-2015>
```

### research-risk-groups-royal-decree-2013-02-19-art-189-4 p-d53eb93eaaca4b4d8f34df91 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 1.De werkgevers die gebonden zijn door een collectieve arbeidsovereenkomst, bedoeld in artikel 190, § 1, van de wet van 27 december 2006 houdende diverse bepalingen (I), moeten een inspanning van ten minste 0,05 % van de loonmassa, bedoeld in artikel 189, eerste en vierde lid, van dezelfde wet, voorbehouden aan één of meerdere van de volgende risicogroepen :
1° de werknemers van minstens 50 jaar oud die in de sector werken;
2° de werknemers van minstens 40 jaar oud die in de sector werken en bedreigd zijn met ontslag :
a) hetzij doordat hun arbeidsovereenkomst werd opgezegd en de opzeggingstermijn loopt;
b) hetzij doordat zij tewerkgesteld zijn in een onderneming die erkend is als onderneming in moeilijkheden of in herstructurering;
c) hetzij doordat zij tewerkgesteld zijn in een onderneming waar een collectief ontslag werd aangekondigd;
3° de niet-werkenden en de personen die sinds minder dan een jaar werken en niet-werkend waren op het ogenblik van hun indiensttreding. Onder niet-werkenden wordt verstaan :
a) de langdurig werkzoekenden, zijnde de personen in het bezit zijn van een werkkaart, bedoeld in artikel 13 van het koninklijk besluit van 19 december 2001 tot bevordering van de tewerkstelling van langdurig werkzoekenden;
b) de uitkeringsgerechtigde werklozen;
c) de werkzoekenden die laaggeschoold of erg-laaggeschoold zijn in de zin van artikel 24 van de wet van 24 december 1999 ter bevordering van de tewerkstelling;
d) de herintreders, zijnde de personen die zich na een onderbreking van minstens één jaar terug op de arbeidsmarkt begeven;
e) de personen die gerechtigd zijn op maatschappelijke integratie in toepassing van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie en personen die gerechtigd zijn op maatschappelijke hulp in toepassing van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn;
f) de werknemers die in het bezit zijn van een verminderingskaart herstructureringen in de zin van het koninklijk besluit van 9 maart 2006 betreffende het activerend beleid bij herstructureringen;
g) de werkzoekenden die niet de nationaliteit van een lidstaat van de Europese Unie bezitten, of van wie minstens één van de ouders deze nationaliteit niet bezit of niet bezat bij overlijden, of van wie minstens twee van de grootouders deze nationaliteit niet bezitten of niet bezaten bij overlijden;
[1 h) de werkzoekenden die nog geen 26 jaar oud zijn;]1
4° de personen met een verminderde arbeidsgeschiktheid, namelijk :
- de personen die voldoen aan de voorwaarden om ingeschreven te worden in een regionaal agentschap voor personen met een handicap;
- de personen met een definitieve arbeidsongeschiktheid van minstens 33 %;
- de personen die voldoen aan de medische voorwaarden om recht te hebben op een inkomensvervangende of een integratietegemoetkoming ingevolge de wet van 27 februari 1987 op de tegemoetkomingen aan personen met een handicap ;
- de personen die als doelgroepwerknemer tewerkgesteld zijn of waren bij een werkgever die valt onder het toepassingsgebied van het Paritair Comité voor de beschutte en de sociale werkplaatsen;
```

### diverse-provisions-act-2006-12-27-i p-16b4a3361fcc2a71681672f8 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 188. Deze afdeling is van toepassing op de werkgevers die onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders of aan de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij.
(De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de werkgevers van de sectoren die gelegenheidswerknemers tewerkstellen in de zin van de uitvoeringsbesluiten van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die onderworpen zijn aan het geheel der regelingen als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 en voor de categorieën werknemers die Hij bepaalt, onttrekken aan de toepassing van de bepalingen van deze afdeling.) <W 2007-04-27/35, art. 44, 003; Inwerkingtreding : 01-04-2007>
```

### diverse-provisions-act-2006-12-27-i p-caa7f428c03d0b47c716371a (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 189.De in artikel 188 bedoelde werkgevers zijn een bijdrage van 0,10 % verschuldigd, berekend op grond van het volledige loon van de werknemers tewerkgesteld op grond van een overeenkomst in de zin van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, zoals bedoeld in artikel 23 van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers en de uitvoeringsbesluiten van deze wet.
De Koning kan de categorieën van werkgevers die Hij bepaalt geheel of gedeeltelijk aan het toepassingsgebied van deze afdeling onttrekken.
De in het eerste lid bedoelde inspanning is bestemd voor de personen die behoren tot de risicogroepen. Het begrip risicogroepen wordt bepaald bij de in artikel 190 bedoelde collectieve arbeidsovereenkomst.
[1 In afwijking van de tweede zin van het derde lid, bepaalt de Koning de risicogroepen voor dewelke de werkgevers, die gebonden zijn door een collectieve arbeidsovereenkomst, bedoeld in artikel 190, § 1, een inspanning van ten minste 0,05 % van de loonmassa zoals voorzien in het eerste lid moeten voorbehouden.]1 [2 De Koning kan daarbij voor een of meerdere van de risicogroepen die Hij bepaalt, de wijze van uitvoering van de in het eerste lid bedoelde inspanningen bepalen.]2
----------
(1)<W 2009-12-30/02, art. 3, 008; Inwerkingtreding : 01-01-2011>
(2)<W 2013-12-26/09, art. 13, 022; Inwerkingtreding : 01-01-2014>
```

### diverse-provisions-act-2006-12-27-i p-6631ec8f40c1d033e4fe3c75 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 190.§ 1. De in artikel 189 bedoelde inspanning wordt geconcretiseerd door middel van een nieuwe of voortgezette collectieve arbeidsovereenkomst, gesloten in een paritair orgaan of gesloten voor een onderneming of een groep van ondernemingen.
§ 2. De in § 1 bedoelde collectieve arbeidsovereenkomst moet gesloten worden overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
[Tweede lid opgeheven] <W 2008-07-24/35, art. 80, 006; Inwerkingtreding : 17-08-2008>
Zij moet neergelegd worden op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, uiterlijk op 1 oktober van het jaar waarop ze betrekking heeft of tegen een andere, door de Koning bepaalde datum.
§ 3. De partijen die de collectieve arbeidsovereenkomst hebben ondertekend, moeten jaarlijks een evaluatieverslag en een financieel overzicht van de uitvoering van de in § 1 bedoelde collectieve arbeidsovereenkomst neerleggen op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg tegen uiterlijk 1 juli van het jaar volgend op het jaar waarop de collectieve arbeidsovereenkomst betrekking heeft.
[1 Wanneer een koninklijk besluit in uitvoering van artikel 189, laatste lid, werd genomen, hebben de in het eerste lid bedoelde evaluatieverslag en financieel overzicht eveneens betrekking op de in dit besluit omschreven risicogroepen.]1
De Koning kan de nadere regelen en voorwaarden vastleggen waaraan het evaluatieverslag en het financieel overzicht moeten voldoen. Deze evaluatieverslagen worden overgezonden aan de Kamer van volksvertegenwoordigers.
[2 De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, administratieve sancties instellen van 10 euro tot 3.000 euro. Deze administratieve sancties hebben de aard van een administratieve geldboete zoals bedoeld in artikel 101 van het Sociaal Strafwetboek van 6 juni 2010.
De administratieve sanctie is onderworpen aan dezelfde voorwaarden voor zover de regels bedoeld in het 1ste boek van het Sociaal Strafwetboek van 6 juni 2010 nageleefd worden :
1) ten laste van de instellingen die in de in § 1 bedoelde collectieve arbeidsovereenkomst zijn aangeduid en die belast zijn met de besteding en het gebruik van de gelden van de in § 1 bedoelde inspanning, wanneer het evaluatieverslag en het financieel overzicht van de uitvoering van de in § 1 bedoelde collectieve arbeidsovereenkomst niet werden neergelegd, wanneer deze, na het verstrijken van de in § 2 vermelde uiterste datum van neerlegging, niet werden neergelegd of wanneer deze onvolledig werden opgemaakt;
2) ten laste van ondernemingen wanneer het evaluatieverslag en het financieel overzicht van de uitvoering van de in § 1 bedoelde collectieve arbeidsovereenkomst niet werden neergelegd, wanneer deze, na het verstrijken van de in § 2 vermelde uiterste datum van neerlegging, niet werden neergelegd of wanneer deze onvolledig werden opgemaakt.
De ambtenaren die aangeduid werden door de Koning houden toezicht op de naleving van de verplichtingen van dit artikel.]2
----------
(1)<W 2009-12-30/02, art. 4, 008; Inwerkingtreding : 01-01-2011>
(2)<W 2011-07-04/03, art. 9, 015; Inwerkingtreding : 19-07-2011>
```

### diverse-provisions-act-2006-12-27-i p-a3d68839f36f579d443862a2 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 191.§ 1. De werkgevers die niet of slechts voor een gedeelte van hun werknemers onder het toepassingsgebied van een in artikel 190, § 1, bedoelde collectieve arbeidsovereenkomst vallen, zijn gehouden tot de betaling van de in artikel 189, eerste lid, bedoelde bijdrage van 0,10 % voor het gedeelte van de werknemers dat niet onder het toepassingsgebied valt van een dergelijke collectieve arbeidsovereenkomst, overeenkomstig de bepalingen van § 2.
§ 2. De instellingen belast met de inning en de invordering van de socialezekerheidsbijdragen zijn, ieder wat hen betreft, belast met de inning en de invordering van de in § 1 bedoelde bijdrage, alsook met de overdracht daarvan aan de RSZ-Globaal beheer, bedoeld in artikel 5, 2°, van voornoemde wet van 27 juni 1969.
Deze bijdrage wordt gelijkgesteld met een socialezekerheidsbijdrage, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instellingen belast met de inning en de invordering van de bijdragen.
[1 § 3. [2 De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na het advies te hebben ingewonnen van de Nationale Arbeidsraad, bepalen dat projecten gericht op risicogroepen en die worden ingediend door de paritaire comités of paritaire subcomités, worden gefinancierd met een gedeelte van de bijdrage bedoeld in paragraaf 1.
Deze projecten kunnen enkel worden ingediend door de paritaire comités en paritaire subcomités die een collectieve arbeidsovereenkomst hebben gesloten bedoeld in artikel 190, § 1 en die voor de twee voorgaande jaren voldaan hebben aan de verplichting bedoeld in artikel 190, § 3.
[3 De projecten bedoeld in het eerste lid zijn bestemd voor de risicogroepen die de Koning aanwijst onder deze bedoeld in artikel 189, vierde lid.]3
[5 De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na het advies te hebben ingewonnen van de Nationale Arbeidsraad, bepalen dat projecten gericht op de preventie van burn-out en op toekomstgerichte arbeidsorganisatie, voor zover die worden ingediend door de paritaire comités of paritaire subcomités of door ondernemingen, worden gefinancierd met een gedeelte van de bijdrage bedoeld in paragraaf 1.]5
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad en na het advies te hebben ingewonnen van de Nationale Arbeidsraad, de wijze, de termijn en de selectie van de ingediende projecten. [5 Voor de projecten gericht op de preventie van burn-out en op toekomstgerichte arbeidsorganisatie, verduidelijkt hij de opdrachten van de Nationale Arbeidsraad en van de experten die hem bijstaan in het kader van de indiening, de selectie en de evaluatie van de projecten.]5 Hij bepaalt tevens de wijze waarop de middelen worden toegewezen en de controle op het gebruik van deze middelen. Hij bepaalt jaarlijks het bedrag aan middelen die aan nieuwe projecten kunnen worden besteed. [5 Hij kan daarbij afzonderlijk een bedrag bepalen voor de projecten gericht op risicogroepen, de projecten gericht op de preventie van burn-out en de projecten gericht op de toekomstgerichte arbeidsorganisatie.]5]2
§ 4. [2 ...]2]1
----------
(1)<W 2009-12-30/02, art. 5, 008; Inwerkingtreding : 01-01-2010>
(2)<W 2012-12-27/13, art. 13, 019; Inwerkingtreding : 01-01-2013>
(3)<W 2013-12-26/09, art. 14, 022; Inwerkingtreding : 01-11-2013>
(4)<W 2018-03-26/01, art. 13, 031; Inwerkingtreding : 01-01-2018>
(5)<W 2018-12-14/02, art. 7, 033; Inwerkingtreding : 01-07-2018>
Afdeling 2. - Actieve begeleiding en opvolging van werklozen.
```

### diverse-provisions-act-2006-12-27-i p-4a474c81f35e3a57cc450f0d (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 192. § 1. De werkgevers op wie de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid van de arbeiders of de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij toepasselijk zijn, zijn een bijdrage van 0,05 % verschuldigd, berekend op grond van het volledige loon van de werknemers, tewerkgesteld op grond van een overeenkomst in de zin van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, zoals bedoeld in artikel 23 van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
(De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de werkgevers van de sectoren die gelegenheidswerknemers tewerkstellen in de zin van de uitvoeringsbesluiten van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die onderworpen zijn aan het geheel der regelingen als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 en voor de categorieën werknemers die Hij bepaalt, onttrekken aan de toepassing van de bepalingen van deze afdeling.) <W 2007-04-27/35, art. 45, 003; Inwerkingtreding : 01-04-2007>
§ 2. De instellingen belast met de inning en de invordering van de socialezekerheidsbijdragen zijn, ieder wat hen betreft, belast met de inning en de invordering van de in § 1 bedoelde bijdrage, alsook met de overdracht daarvan aan de RSZ-Globaal beheer, bedoeld in artikel 5, 2°, van voornoemde wet van 27 juni 1969.
Deze bijdrage wordt gelijkgesteld met een sociale zekerheidsbijdrage, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de bevoegde rechter in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instellingen belast met de inning en de invordering van de bijdragen.
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-5e96fa22b6ab8798c2662104 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Tekst
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-8ce2cba87c5ff006130c095f (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 1. Onder de voorwaarden bepaald in artikel 191, § 3, van de wet van 27 december 2006 houdende diverse bepalingen (1), en in dit besluit, kunnen paritaire comités en subcomités nieuwe projecten uitwerken ten voordele van de personen die nog geen 26 jaar oud zijn en tot de risicogroepen behoren, bepaald in het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, vierde lid, van de wet van 27 december 2006 houdende diverse bepalingen (1) en hiervoor bijkomende financiële middelen vragen.
Hoofdstuk 1. [1 - Projecten voor risicogroepen]1
----------
(1)<Ingevoegd bij KB 2018-07-30/31, art. 1, 004; Inwerkingtreding : 01-11-2013>
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-68804330f526c7afae3fcf4d (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 2.Wanneer een paritair comité of subcomité een aanvraag indient voor bijkomende financiële middelen ten voordele van de in artikel 1 bedoelde projecten, gelden de volgende voorwaarden en nadere regels :
1° in dit paritair comité of subcomité moet een collectieve arbeidsovereenkomst gesloten zijn in uitvoering van artikel 190, § 1, van voornoemde wet van 27 december 2006, met inachtneming van de bepalingen van artikel 190, § 2, van dezelfde wet van 27 december 2006; deze collectieve arbeidsovereenkomst moet geldig zijn gedurende de termijn bedoeld in artikel 195 [5 ...]5 van dezelfde wet van 27 december 2006. [1 In deze collectieve arbeidsovereenkomst moet een inspanning van ten minste 0,05 % van de loonmassa, bedoeld in artikel 189, eerste en vierde lid van dezelfde wet van 27 december 2006 voorbehouden worden aan personen die nog geen 26 jaar oud zijn en tot de risicogroepen behoren, bepaald in het vermelde koninklijk besluit van 19 februari 2013]1;
2° het in artikel 190, § 3, van voornoemde wet van 27 december 2006 bedoeld evaluatieverslag en financieel overzicht moeten beide neergelegd zijn overeenkomstig de bepalingen van artikel 190, § 3, eerste tot derde lid, van dezelfde wet van 27 december 2006;
3° voor elk project sluit de instelling die op het niveau van de sector verantwoordelijk is voor deze projecten een of meer partnerschapsakkoorden met ondernemingen, onderwijs- of opleidingsinstellingen, en al dan niet met gewestelijke bemiddelings- of opleidingsdiensten met het oog op de concretisering van de inspanningen ten voordele van de jongeren die tot de risicogroepen behoren;
[2 3°/1. Het project bedoeld in 3° moet rechtstreeks of onrechtstreeks leiden tot werk voor jongeren via het aanbod van ingroeibanen. Voor toepassing van deze bepaling wordt onder ingroeibanen verstaan de combinatie op de werkplek van een praktijkopleiding met een werkervaring. Dit kan de vorm aannemen van een arbeidsovereenkomst, een startbaanovereenkomst, een individuele beroepsopleiding in de onderneming, een instapstage of elke andere vorm van combinatie op de werkplek van een praktijkopleiding en werkervaring geregeld door een normatief kader op het federale, gewestelijke of gemeenschapsniveau;]2
4° de aanvraag omvat een gedetailleerde beschrijving van de doelstellingen van de projecten, de doelgroepen, de acties en activiteiten die concreet zullen uitgevoerd worden, de voorziene begin- en einddatum van deze acties en activiteiten, de gegevens van de instelling die op het niveau van de sector verantwoordelijk is voor de projecten en van de verantwoordelijke van die instelling, de partnerschapsakkoorden die deze instelling heeft gesloten overeenkomstig de bepaling onder 3°, de eventuele andere samenwerkingen met nog andere instellingen of instanties, een gedetailleerde, opgesplitste opgave van de budgetten die voor elke actie of activiteit voorzien worden, alsook het totaal bedrag van de gevraagde bijkomende financiële middelen;
Wat de in het vorig lid bedoelde partnerschapsakkoorden betreft, volstaat het, in afwijking van het vorig lid, dat de in 2013 ingediende aanvragen de intentie bevatten om dergelijke partnerschapsakkoorden te sluiten en dat zij bij het verslag gevoegd worden, bedoeld in artikel 5, 4°, eerste streepje;
5° de aanvraag vermeldt duidelijk het nummer van de bankrekening waarop de gevraagde bijkomende financiële middelen overgeschreven moeten worden, alsook de volledige identificatiegegevens van de titularis van die rekening;
6° [3 de aanvraag wordt goedgekeurd]3 door het betrokken paritaire comité of subcomité en ingediend door de voorzitter ervan bij [4 de voorzitter van het Directiecomité van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg of zijn gemachtigde]4;
7° de aanvraag moet bij de onder 6° bedoelde ambtenaar toekomen, uiterlijk op 1 oktober of op de datum bepaald door de Koning, bedoeld in artikel 190, § 2, tweede lid van voornoemde wet van 27 december 2006, van het eerste jaar van de termijn bedoeld in artikel 195 [5 ...]5 van voornoemde wet van 27 december 2006;
[5 ...]5
8° [3 In afwijking van 6° kunnen verschillende paritaire comités en subcomités gezamenlijk een aanvraag indienen. Deze aanvraag wordt ingediend bij [4 de onder 6° bedoelde ambtenaar]4 door de voorzitter van één van de betrokken paritaire comités of subcomités.
De aanvraag bevat een duidelijke oplijsting van de betrokken paritaire comités of subcomités en moet door elk van deze worden goedgekeurd.
De voorwaarden uit artikel 2 zijn van toepassing op alle paritaire comités of subcomités die samen de aanvraag hebben ingediend.]3.
[3 9° Ingeval zowel een paritair comité als één of meerdere onderliggende paritaire subcomités een afzonderlijke aanvraag bezorgen of ingeval meerdere paritaire subcomités van eenzelfde paritair subcomité een afzonderlijke aanvraag bezorgen, wordt er bij de beoordeling van de ontvankelijkheid van de aanvraag enkel rekening gehouden met de afzonderlijke aanvraag van het desbetreffend paritair comité of subcomité.]3
----------
(1)<KB 2015-08-23/11, art. 1, 003; Inwerkingtreding : 31-08-2015>
(2)<KB 2015-08-23/11, art. 2, 003; Inwerkingtreding : 31-08-2015>
(3)<KB 2019-02-05/10, art. 1, 005; Inwerkingtreding : 01-10-2019>
(4)<KB 2019-11-03/03, art. 5, 006; Inwerkingtreding : 01-10-2019>
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-498ad707767bf5c378b9f4f3 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
(5)<KB 2021-02-12/12, art. 1, 008; Inwerkingtreding : 26-02-2021>
```

### research-risk-groups-royal-decree-2013-02-19-art-189-4 p-b5ee6f54185391632d41e809 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Tekst
```

### pc124-cao-2023-06-26-training-employment p-d87d4aada5ae01d33d9bd49d (context by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
§ 2. Voor het deel van het opleidingsprogrammadat § 2. Pour la partie du programme de formation qui
betrekking heeft op de aanvullende theoretische concerne la formation théorique complémentaire
opleiding aangepast aan het beroep mag een adaptée au métier, un maître-mentor peut assurer
meester-mentor gelijktijdig maximaal 9 arbeiders simultanément l'accompagnement de maximum
begeleiden 9 ouvriers.
```

### pc124-cao-2023-06-26-training-employment p-d31e7c07ee34d06eeeadc61c (cited by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
§ 3. Voor de uren bedrijfsinterne opleiding heeft de § 3. L'ouvrier a droit à sa rémunération normale à
arbeider recht op de betaling, door de werkgever, charge de l'employeur pour les heures de
van zijn normale loon. formation interne en entreprise.
Afdeiing 6. Financiële tussenkomsten Section 6. Interventions financières
Artikel55. Binnen de grenzen van de beschikbare Article 55. Dans les limites des disponibilités
middelen van Constructiv geniet de werkgever een budgétaires de Constructiv, l'employeur bénéficie
premie die jaarlijks 1.000,00 euro per meester- d'une prime d'un montant annuel de 1.000,00 € par
mentor die een bedrijfsinterne opleiding op zich un maître-mentor qui a assuré une formation
heeft genomen. Deze premie wordt ten vroegste interne en entreprise. Cette prime est payée, au
betaald in de loop van de 13de maand volgend op plus tôt dans le courant du 13ème mois qui suit la
het afsluiten van de bij artikel 49 van deze conclusion de l'annexe visée à l'article 49 de cette
overeenkomst bedoelde bijlage. Deze premie is niet convention. Cette prime n'est pas cumulable avec
cumuleerbaar met de door artikel27 van de cao van la prime de 1.000,00 € visée par l'article 27 de la
26 juni 2023 over duurzame beroepsintegratie, cet du 26 juin 2023 relative à l'insertion durable,
herintegratie en opleiding van risicogroepen réinsertion et formation professionnelle des
bepaalde premie van € 1.000,00. groupes à risque.
Bij voortijdig vertrek van de arbeider wordt het En cas de départ anticipé de l'ouvrier, le montant
bedrag van de jaarlijkse premie berekend op basis de la prime annuelle est calculé en fonction du
van het aantal verstreken maanden van de nombre de mois écoulés de la période
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 20
```

### pc124-cao-2023-06-26-training-employment p-2a293d3b0c9d6abdd33584d2 (cited by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
mentorperiode overeengekomen in de bij artikel 49 d'accompagnement convenue dans l'annexe visée
van deze overeenkomst bedoelde bijlage. à l'article 49 de cette convention.
Artikel56. § 1. Onverminderd de tussenkomsten Article 56. § 1er• Sans préjudice des interventions
bedoeld in de artikelen 38 en 39 van deze prévues aux articles 38 et 39 de cette convention,
overeenkomst, en binnen de grenzen van de dans les limites des disponibilités budgétaires,
beschikbare middelen, betaalt Constructiv aan de Constructiv paie à l'employeur un montant
werkgever een forfaitair bedrag van € 25,00 per forfaitaire de 25,00 € par heure de formation
effectief gevolgd opleidingsuur. Voor de effectivement suivie. Pour les heures de formation
opleidingsuren in de onderneming die in en entreprise qui peuvent bénéficier d'une
aanmerking kunnen komen voor een tussenkomst intervention des autorités régionales ou
van de gewestelijke of gemeenschapsoverheden communautaires, le système sectoriel de
wordt de sectorale regeling van "terugbetaling- "remboursement-subrogation" prévu par l'article
indeplaatsstelling" bepaald bij artikel 39, § 2 in 39, § 2 de cette convention est mis en œuvre dans
werking gesteld in het kader van de toepassing van le cadre de l'application de ce chapitre 5.
dit hoofdstuk 5.
```

### pc124-cao-2023-06-26-training-employment p-7c4916a697ae1524159d220e (context by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
§ 2. Werkgevers die nog betalingen verschuldigd § 2. Les employeurs qui sont débiteurs envers
zijn aan Constructiv, met inbegrip van het stelsel Constructiv, en ce compris le régime des timbres
van de getrouwheids- en weerverletzegels, worden fidélité et intempéries, sont exclus de l'application
uitgesloten van de toepassing van deze sectorale de ce système sectoriel. Le Comité de gestion
regeling. Het in artikel 23 van de statuten van prévu à l'article 23 des statuts de Constructiv
Constructiv bedoelde Beheerscomité staat de autorise le paiement de l'intervention sectorielle
betaling van de sectorale tussenkomst toe aan aux employeurs qui, devenus débiteurs envers
werkgevers die, nadat ze bedragen verschuldigd Constructiv, ont régularisé leur situation.
waren aan Constructiv, hun situatie geregulariseerd
hebben.
Hoofdstuk 6. Gemeenschappelijke Chapitre 6. Dispositions communes
bepalingen
Artikel57. Constructiv is belast met de organisatie Article 57. Constructiv est chargé de
van en de controle op de toepassing van de door l'organisation et du contrôle de l'application des
deze titel georganiseerde opleidingsstelsels. régimes de formation organisés par ce titre.
Artikel58. Het Beheerscomité bedoeld in artikel 23 Article 58. Le Comité de gestion prévu à l'article
van de statuten van Constructiv stelt jaarlijks een 23 des statuts de Constructiv établira un rapport
evaluatieverslag op met de volgende gegevens: d'évaluation annuel qui contiendra les données
suivantes:
• de deelname van alle looncategorieën en leef- • la participation de toutes les catégories
```

### pc124-cao-2023-06-26-training-employment p-1cf8d2a2b908a6fecc3002d6 (context by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People (BOP) de Constructiv Building on People (BOP),
is paritair samengesteld uit vertegenwoordigers van composé, de manière paritaire, de représentants
de patronale en syndicale organisaties van de des organisations patronales et syndicales du
bouwsector. Het spant zich over het algemeen in secteur de la construction s'efforce de manière
om: générale:
" bouwopleidingen te bevorderen; " de promouvoir la formation dans les métiers
de la construction;
" de beroepsoriëntatie van met name de " de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
le secteur de la construction;
" de bijzonderheden van de plaatselijke " d'analyser les particularités du marché local
arbeidsmarkt te analyseren en er de lessen uit du travail et d'en tirer les enseignements pour
te trekken voor de volbrenging van de l'accomplissement de l'action générale de
algemene promotieactie. promotion.
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-cao-2023-06-26-training-employment p-1f69a1b81527a627d3ce11ab (cited by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Artikel 82. § 1. Onder voorbehoud van artikel 1 en Article 82. § 1. Sous réserve de l'article 1er et du
van Hoofdstuk 1 van Titel III die worden Chapitre 1 du Titre III qui font l'objet de dispositions
onderworpen aan afzonderlijke bepalingen met distinctes quant à leur durée de validité, cette
betrekking tot hun geldigheidsduur, wordt deze convention collective de travail est conclue pour
collectieve arbeidsovereenkomst gesloten voor une durée déterminée. Elle entre en vigueur le 1er
bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.
2023 en verstrijkt op 31 december 2024.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 29
```

### pc124-cao-2023-06-26-training-employment p-50c3905ee5bfae91ddbb233f (context by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
§ 2. Artikel 1 en de bepalingen van Hoofdstuk 1 van § 2. L'article 1er et les dispositions du Chapitre 1 du
Titel III van deze overeenkomst worden voor Titre III de cette convention sont conclus pour une
onbepaalde duur afgesloten. Zij treden in werking durée indéterminée et entrent en vigueur le 1er
op 1 januari 2023. Dit onderdeel van deze janvier 2023. Cette partie de la convention peut
overeenkomst kan worden opgezegd door één der être dénoncée par chacune des parties moyennant
partijen met een opzegtermijn van zes maanden un préavis de six mois notifié par lettre
betekend bij een ter post aangetekende brief recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la construction.
voor het Bouwbedrijf.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 30
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b7635140a570fbebcfed27eb (cited by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Art. 56. § 1. Onverminderd de tussenkomsten bedoeld in de Art. 56. § 1er. Sans préjudice des interventions prévues aux articles
artikelen 38 en 39 van deze overeenkomst, en binnen de grenzen van de 38 et 39 de cette convention, dans les limites des disponibilités
beschikbare middelen, betaalt Constructiv aan de werkgever een budgétaires, Constructiv paie à l’employeur un montant forfaitaire de
forfaitair bedrag van 25,00 EUR per effectief gevolgd opleidingsuur. 25,00 EUR par heure de formation effectivement suivie. Pour les heures
Voor de opleidingsuren in de onderneming die in aanmerking kunnen de formation en entreprise qui peuvent bénéficier d’une intervention
komen voor een tussenkomst van de gewestelijke of gemeenschaps- des autorités régionales ou communautaires, le système sectoriel de
overheden wordt de sectorale regeling van ″terugbetaling- ″remboursement-subrogation″ prévu par l’article 39, § 2 de cette
indeplaatsstelling″ bepaald bij artikel 39, § 2 in werking gesteld in het convention est mis en œuvre dans le cadre de l’application de ce
kader van de toepassing van dit hoofdstuk V. chapitre V.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-ca304a997dca7daff3ae5a48 (cited by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
§ 2. Werkgevers die nog betalingen verschuldigd zijn aan Constructiv, § 2. Les employeurs qui sont débiteurs envers Constructiv, en ce
met inbegrip van het stelsel van de getrouwheids- en weerverletzegels, compris le régime des timbres fidélité et intempéries, sont exclus de
worden uitgesloten van de toepassing van deze sectorale regeling. Het l’application de ce système sectoriel. Le comité de gestion prévu à
in artikel 23 van de statuten van Constructiv bedoelde beheerscomité l’article 23 des statuts de Constructiv autorise le paiement de l’inter-
staat de betaling van de sectorale tussenkomst toe aan werkgevers die, vention sectorielle aux employeurs qui, devenus débiteurs envers
nadat ze bedragen verschuldigd waren aan Constructiv, hun situatie Constructiv, ont régularisé leur situation.
geregulariseerd hebben.
HOOFDSTUK VI. — Gemeenschappelijke bepalingen CHAPITRE VI. — Dispositions communes
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-381facbd2526f592906fc688 (context by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Art. 57. Constructiv is belast met de organisatie van en de controle Art. 57. Constructiv est chargé de l’organisation et du contrôle de
op de toepassing van de door deze titel georganiseerde opleidingsstel- l’application des régimes de formation organisés par ce titre.
sels.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-2c11c245fd0ffe5975492a2d (context by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Art. 55. Binnen de grenzen van de beschikbare middelen van Art. 55. Dans les limites des disponibilités budgétaires de Cons-
Constructiv geniet de werkgever een premie die jaarlijks 1 000,00 EUR tructiv, l’employeur bénéficie d’une prime d’un montant annuel
per meester-mentor die een bedrijfsinterne opleiding op zich heeft de 1000,00 EUR par un maître-mentor qui a assuré une formation
genomen. Deze premie wordt ten vroegste betaald in de loop van de interne en entreprise. Cette prime est payée, au plus tôt dans le courant
13de maand volgend op het afsluiten van de bij artikel 49 van deze du 13ème mois qui suit la conclusion de l’annexe visée à l’article 49 de
overeenkomst bedoelde bijlage. Deze premie is niet cumuleerbaar met cette convention. Cette prime n’est pas cumulable avec la prime de
de door artikel 27 van de collectieve arbeidsovereenkomst van 1 000,00 EUR visée par l’article 27 de la convention collective de travail
26 juni 2023 over duurzame beroepsintegratie, herintegratie en oplei- du 26 juin 2023 relative à l’insertion durable, la réinsertion et la
ding van risicogroepen bepaalde premie van 1 000,00 EUR. formation professionnelle des groupes à risque.
Bij voortijdig vertrek van de arbeider wordt het bedrag van de En cas de départ anticipé de l’ouvrier, le montant de la prime
jaarlijkse premie berekend op basis van het aantal verstreken maanden annuelle est calculé en fonction du nombre de mois écoulés de la
van de mentorperiode overeengekomen in de bij artikel 49 van deze période d’accompagnement convenue dans l’annexe visée à l’article 49
overeenkomst bedoelde bijlage. de cette convention.
```

### pc124-cao-2026-03-19-meal-vouchers p-ede5a0255c31b9a7998f1d27 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Artikel 17. De ondertekenende partijen komen Article 17. Les parties signataires conviennent
overeen om de collectieve arbeidsovereen- de mettre fin à la convention collective de travail
komst betreffende de toekenning van relative à l'octroi d'éco-chèques, conclue le 26
ecocheques, afgesloten op 26 juni 2023 in het juin 2023 au sein de la commission paritaire de
paritair comité voor het Bouwbedrijf voor een la construction pour une durée indéterminée
onbepaalde duur (registratienummer: (numéro d'enregistrement : 181687/CO/124), au
181687/CO/124), te beëindigen op 31 maart 31 mars 2026
2026.
```

### pc124-cao-2026-03-19-meal-vouchers p-b919cb7c294c935b78f4f332 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Artikel 18. De beëindiging van de in artikel 16 df Article 18. La résiliation de la convention
bedoelde collectieve arbeidsovereenkomst collective de travail visée à l'article 16 signifie
betekent concreet dat, in toepassing van deze concrètement que, en application de cette
collectieve arbeidsovereenkomst, nog een convention collective de travail, des éco-
laatste keer ecocheques moeten worden chèques doivent encore être attribués une
toegekend voor de referteperiode gaande van dernière fois pour la période de référence allant
1 april 2025 tôt 31 maart 2026 in de loop van de du 1er avril 2025 au 31 mars 2026 dans le courant
maand mei 2026. Vanaf 1 april 2026 worden er du mois de mai 2026. À partir du 1er avril 2026,
geen rechten op ecocheques meer opgebouwd aucun droit à des éco-chèques ne sera plus
op basis van deze collectieve arbeids­ constitué sur la base de cette convention
overeenkomst. collective de travail.
```

### pc124-cao-2026-03-19-meal-vouchers p-5b5eac86861813ca585da0f3 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Artikel 19. Het principe van de voortgezette Article 19. Le principe de la continuation des
binding van een collectieve arbeids­ effets d'une convention collective de travail qui
overeenkomst die ophoudt uitwerking te cesse de produire ses effets, tel que prévu à
hebben, zoals bepaald in artikel 23 van de wet l'article 23 de la loi du 5 décembre 1968 sur les
van 5 december 1968 betreffende de collectieve conventions collectives de travail et les
arbeidsovereenkomsten en de paritaire commissions paritaires, ne s'applique pas à la
comités, vindt geen toepassing bij de résiliation de la convention collective de travail
beëindiging van de in artikel 16’ bedoelde visée à l'article W. La résiliation de cette
HT H
Maaltijdcheques - cao - 19/03/2026 - CCT - Chèques repas - 6
collectieve arbeidsovereenkomst. De convention collective n'entraîne donc pas le
beëindiging van deze collectieve arbeids­ maintien de ses effets ou son incorporation dans
overeenkomst heeft dus geen doorwerking of les contrats de travail individuels.
incorporatie tôt gevolg in de individuele
arbeidsovereenkomsten.
Artikel20. De ondernemingen die, in toepassing Article 20. Les entreprises qui, en application de
van de voormelde collectieve arbeids­ la convention collective de travail précitée du 26
overeenkomst van 26 juni 2023 betreffende de juin 2023 relative à l’octroi des écochèques, ont
toekenning van ecocheques, de ecocheques converti entièrement ou partiellement les
geheel of gedeeltelijk hebben omgezet in een écochèques en un avantage équivalent,
```

### pc124-cao-2026-03-19-meal-vouchers p-43ea2a4498700484299dfdf7 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Collectieve arbeidsovereenkomst Convention collective de travail
van 19 maart2026 du 19 mars 2026
Toekenning van maaltijdcheques Octroi des chèques-repas et
en opheffing van de sectorale abrogation des éco-chèques
ecocheques sectoriels
Hoofdstukl -Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-03-19-meal-vouchers p-ab4817b012e34dacb7443158 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van travail s'applique aux employeurs des
de ondernemingen die ressorteren onder het entreprises ressortissant à la Commission
Paritair Comité voor het Bouwbedrijf en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een ouvrières occupés en vertu d'un contrat de
arbeidsovereenkomst voor werklieden, bedoeld travail d'ouvrier, visé à l'article 2 de la loi du 3
in artikel 2 van de wet van 3 juli 1978 betreffende juillet 1978 relative aux contrats de travail.
de arbeidsovereenkomsten.
Deze collectieve arbeidsovereenkomst is La présente convention collective de travail ne
evenwel niet van toepassing op de studenten die s’applique pas aux étudiants occupés dans le
tewerkgesteld zijn in het kader van een cadre d'un contrat d’étudiants, visé au titre VII
overeenkomst voor studenten, bedoeld bij titel de la loi du 3 juillet 1978 relative aux contrats de
Vil van de wet 3 juli 1978 op de travail.
arbeidsovereenkomsten.
Wanneer het mogelijk wordt om flexi- Lorsqu'il sera possible de conclure des contrats
jobarbeidsovereenkomsten af te sluiten in de de travail flexi-job dans le secteur, la présente
sector, zal deze collectieve arbeidsovereen­ convention collective de travail ne s'appliquera
komst evenmin van toepassing zijn op de pas non plus aux travailleurs occupés dans le
```

### pc124-cao-2026-03-19-meal-vouchers p-dd02a9367621b1d1f7cb9244 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
arbeiders tewerkgesteld in het kader van een cadre d'un contrat de travail flexi-job.
flexi-jobarbeidsovereenkomst.
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-e8f5f1553fec815a47af6ab8 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
Art. 7. De ecocheques kunnen enkel in elektronische vorm afgeleverd worden.
HOOFDSTUK III. - Omzetting in de ondernemingen
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-80309bb56400d815c1c068ce (cited by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
Art. 8. Het bij deze collectieve arbeidsovereenkomst bepaalde voordeel van de ecocheques kan worden omgezet op ondernemingsvlak in een gelijkwaardig voordeel. De omzetting moet gebeuren vóór eind januari van het jaar waarin het voordeel wordt toegekend.
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-28311c79025ee52a5fd76aec (context by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
Art. 9. In de ondernemingen met een syndicale afvaardiging gebeurt de omzetting met een schriftelijk akkoord van de syndicale afvaardiging.
De ondernemingen zonder syndicale afvaardiging melden de omzetting aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-dc753975eb51a3289d19163a (context by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
Art. 2. Deze collectieve arbeidsovereenkomst wordt gesloten in overeenstemming met de collectieve arbeidsovereenkomst nr. 98 betreffende de ecocheques, gesloten in de Nationale Arbeidsraad op 20 februari 2009 en met de latere wijzigingen ervan.
Conform de voormelde collectieve arbeidsovereenkomst nr. 98, wordt voor de toepassing van deze collectieve arbeidsovereenkomst onder "ecocheques" verstaan : het voordeel bij de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de bij de voormelde collectieve arbeidsovereenkomst nr. 98 gevoegde lijst.
Deze collectieve arbeidsovereenkomst wordt gesloten ter vervanging van de collectieve arbeidsovereenkomst van 10 december 2015 betreffende de toekenning van ecocheques (registratienummer : 132263/CO/124). Gelet op de evolutie van de afgevlakte gezondheidsindex sinds het sluiten van deze collectieve arbeidsovereenkomst van 10 december 2015, komen de organisaties die de huidige collectieve arbeidsovereenkomst ondertekenen overeen om, binnen deze marge, het bedrag van de ecocheques te verhogen tot 115 EUR.
HOOFDSTUK II. - Toekenningsmodaliteiten van de ecocheques
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-28af610c7b3ce185411d1c60 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
Art. 3. Aan elke voltijds tewerkgestelde arbeider met een volledige referteperiode worden één keer per jaar in de loop van de maand mei ecocheques toegekend ter waarde van 115 EUR.
De referteperiode is de periode van 12 maanden die loopt vanaf 1 april van het kalenderjaar voorafgaand aan het jaar waarin de ecocheques worden toegekend tot 31 maart van het kalenderjaar waarin de ecocheques worden toegekend.
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-b010d23c7acd569b3a72f127 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
Art. 4. Wanneer de arbeider niet in actieve dienst is gedurende de volledige referteperiode, wordt het bedrag pro rata berekend op basis van de volgende regels :
- Per volledige maand in actieve dienst : 115 EUR/12;
- Per onvolledige maand in actieve dienst : (aantal kalenderdagen in actieve dienst/aantal kalenderdagen van de betreffende maand) x (115 EUR/12).
In geval van schorsing van de arbeidsovereenkomst worden, naast de dagen waarvoor de arbeider loon heeft gekregen, ook de volgende dagen als actieve dienst beschouwd :
- de dagen die door artikel 6, § 3 van de vermelde collectieve arbeidsovereenkomst nr. 98 gelijkgesteld worden met dagen waarvoor de arbeider loon heeft gekregen;
- de wettelijke vakantiedagen;
- de rustdagen toegekend in het kader van de arbeidsduurvermindering;
- de dagen tijdelijke werkloosheid.
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-60a9023b1c6a9e53ba90be9f (cited by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 7 oktober 2024
Numac : 2024204310
2024204310
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-6cce5f283d164755dde683a7 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
12 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-2dbb14e86194f571c99da733 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van ecocheques.
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-e15e6f136771be92bc1f1948 (context by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 12 september 2024.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad:
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 26 juni 2023
Toekenning van ecocheques (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181687/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-cao-2023-06-26-eco-cheques p-28cdbb386474b982a4f02e31 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
FEDERALE OVERHEIDSDIENST SERVICE PUBLIC FEDERAL
werkgeLegenheid, Arbeid ,EmpLoi, TravaiL et
en SociaalOverleg Concertation sociaLe
Algemene Directie coll.ectieve Arbeidsbetrekkingen Direction générale Relations collectives de travail
Afdeling van het sectoraaloverleg Division de la concertation sectorielle
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n? l8l687/CO/124 CAO nr. l8l687/CO/124
du 26/06/2023 van 26/06/2023
Correction du texte français: Verbetering van de Franse tekst:
- A l' article 2, troisième alinéa la date du "15 dé- - In artikel2, derde lid, moet de datum van
cembre 2015" doit être remplacée par "10 dé- "15 décembre 2015" vervangen worden door
cembre 2015", "10 décembre 2015",
Correction dans les deux langues : Verbetering in beide talen:
- A I'article 14, premier alinéa, la date du "15 dé- - In artikel 14, eerste lid, moet de datum van
cembre 2015" doit être remplacée par "10 dé- "15 december 2015" vervangen worden door
cembre 2015", "10 december 2015",
Décision du Beslissing van
Neerlegging-Dépôt: 24/07/2023
Regist.-Enregistr.: 21/08/2023
```

### pc124-cao-2023-06-26-eco-cheques p-e269330f656a9aa3a3456a4b (cited by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
N": 181687/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 26 juni 2023 CCT du 26 juin 2023
Toekenning ecocheques Octroi des éco-chèques
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2023-06-26-eco-cheques p-ad9befa4d3d5d6c21d82601c (context by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
Artikel 1. Deze cao is van toepassing op de werk- Article ler• Cette convention collective de travail
gevers van de ondernemingen die ressorteren s'applique aux employeurs des entreprises res-
onder het Paritair Comité voor het Bouwbedrijf en sortissant à la Commission paritaire de la Construc-
op de arbeiders die zij tewerkstellen. tion et aux ouvriers qu'ils occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters. ouvrières.
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-01269a6685de20e2bb76ca34 (context by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 13. Bij uitdiensttreding van een arbeider informeert de werkgever de arbeider over het nog verschuldigde bedrag aan ecocheques en van het ogenblik waarop deze ecocheques hem effectief zullen afgegeven worden.
HOOFDSTUK V. - Geldigheidsduur
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-97d87831ac965dcc3634b940 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 14. Deze collectieve arbeidsovereenkomst treedt in werking op 1 april 2024 en vervangt de collectieve arbeidsovereenkomst van 10 december 2015 betreffende de toekenning van ecocheques (registratienummer : 132263/CO/124). Het nieuwe bedrag aan ecocheques is voor het eerst toepasselijk op de ecocheques toe te kennen in april 2024 voor de referteperiode 1 april 2023 tot en met 31 maart 2024.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 12 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-2904324fdd116c37300531ac (context by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-10-07&lg_txt=n&numac_search=2024204310 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2024
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-cao-2023-06-26-eco-cheques p-3aef368af39e64e11e8635bc (context by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
Artikel 13. Bij uitdiensttreding van een arbeider Article 13. En cas de départ d'un ouvrier,
informeert de werkgever de arbeider over het nog l'employeur informe l'ouvrier du montant encore
verschuldigde bedrag aan ecocheques en van het dû en eco-chèques et du moment auquel ces éco-
ogenblik waarop deze ecocheques hem effectief chèques lui seront effectivement remis.
zullen afgegeven worden.
Ecocheques - CAO - 26/06/2023 - CCT- Eco-chèques - 3
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
```

### pc124-cao-2023-06-26-eco-cheques p-98b78b49996861d63907eb1d (cited by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
Artikel 14. Deze cao treedt in werking op 1 april Article 14. Cette CCT entre en vigueur le L" avril
c c
2024 en vervangt de cao van 15 december 2015 2024 et remplace la CCT du 1li) décembre 2015
betreffende de toekenning van ecocheques relative à l'octroi des éco-chèques (n°
(registratienummer: 132263/CO/1240000). Het d'enregistrement: 132263/CO/1240000). Le
nieuwe bedrag aan ecocheques is voor het eerst nouveau montant des éco-chèques s'applique pour
toepasselijk op de ecocheques toe te kennen in la première fois sur les éco-chèques à octroyer en
april 2024 voor de referteperiode 1 april 2023 tot avril 2024 pour la période de référence du I'" avril
en met 31 maart 2024. 2023 au 31 mars 2024 inclus.
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peut, en tout temps, être
aangepast aan bepalingen van andere in het mise en concordance avec les dispositions d'autres
Paritair Comité voor het Bouwbedrijf gesloten CCT conclues au sein de la Commission paritaire de
cao's. la Construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties,
in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois. La dénonciation
maanden. De opzegging wordt betekend bij est signifiée par lettre recommandée, adressée au
aangetekend schrijven, gericht aan de Voorzitter Président de la Commission paritaire de la
van het Paritair Comité voor het Bouwbedrijf. Construction.
Ecocheques - CAO - 26/06/2023 - CCT- Eco-chèques - 4
```

### pc124-cao-2023-06-26-eco-cheques p-08c6b750217c7bf3f02bbd94 (context by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
overeen om, binnen deze marge, het bedrag van montant des éco-chèques à 115 euros.
de ecocheques te verhogen tot 115 euro.
Hoofdstuk 2 - Toekenningsmodaliteiten van Chapitre 2 - Modalités d'octroi des éco-
de ecocheques chèques
```

### pc124-cao-2023-06-26-eco-cheques p-9e7594336ed309f25dd010b2 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
Artikel 3. Aan elke voltijds tewerkgestelde Article 3. II est octroyé, un fois par an au mois de
arbeider met een volledige referteperiode worden mai, des eco-chèques d'une valeur de 115 euros à
één keer per jaar in de loop van de maand mei chaque ouvrier occupé à temps plein avec un
ecocheques toegekend ter waarde van 115 euro. période de référence complète.
Ecocheques - CAO - 26/06/2023 - CCT- Eco-chèques-l
De referteperiode is de periode van 12 maanden La période de référence est la période de 12 mois
die loopt vanaf 1 april van het kalenderjaar qui court du L" avril de l'année calendrier qui
voorafgaand aan het jaar waarin de ecocheques précède l'année où les éco-chèques sont octroyés
worden toegekend tot 31 maart van het jusqu'au 31 mars de l'année calendrier dans
kalenderjaar waarin de ecocheques worden laquelle les éco-chèques sont octroyés.
toegekend.
```

### pc124-cao-2023-06-26-eco-cheques p-9ed716953e3c81368f579bcb (context by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
Artikel 4. Wanneer de arbeider niet in actieve Article 4. Si l'ouvrier n'est pas en service actif
dienst is gedurende de volledige referteperiode, pendant la période de référence complète, le
wordt het bedrag pro rata berekend op basis van montant est calculé au prorata sur la base des
de volgende regels: règles suivantes:
Per volledige maand in actieve dienst: Par mois complet en service actif:
115 euro/12 115 euros/12
Per onvolledige maand in actieve dienst: Par mois incomplet de service actif: (nombre
(aantal kalenderdagen in actieve dienst/aantal de jours calendrier en service actif/nombre de
kalenderdagen van de betreffende maand) x jours calendrier du mois concerné) x (115
(115 euro/12) euros/12)
In geval van schorsing van de En cas de suspension du contrat de travail, il
arbeidsovereenkomst worden, naast de dagen convient de considérer également, en plus des
waarvoor de arbeider loon heeft gekregen, ook de jours pour lesquels l'ouvrier a perçu une
volgende dagen als actieve dienst beschouwd: rémunération, les jours suivants comme service
actif:
de dagen die door artikel 6, § 3 van de les jours qui sont assimilés par l'article 6, § 3 da
vermelde cao nr. 98 gelijkgesteld worden met CCT n° 98 précitée à des jours pour lesquels le
dagen waarvoor de arbeider loon heeft travailleur a perçu une rémunération;
gekregen;
de wettelijke vakantiedagen; les jours de vacances légaux;
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-2e0c0932186699d55cc274b5 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
Art. 5. Voor de deeltijdse arbeiders wordt het bedrag van de toe te kennen ecocheques berekend pro rata hun tewerkstellingsregime.
```

### pc124-eco-cheques-binding-royal-decree-2024-09-12 p-2a88e9c550f8ef739d31f61a (cited by lk-e9dedc08-1130-4333-abc7-d584374248db)

```text
Art. 6. De hoogste nominale waarde van de ecocheque bedraagt 10 EUR per ecocheque.
De ecocheques worden op naam van de arbeider afgeleverd en hun geldigheid is beperkt tot 24 maanden, vanaf de datum van hun terbeschikkingstelling aan de arbeider, onverminderd de reactiveringsprocedure zoals bepaald in het koninklijk besluit van 22 november 2022 tot wijziging van het uitvoeringsbesluit van de RSZ-wet.
De ecocheques kunnen slechts aangewend worden voor de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de bij de voormelde collectieve arbeidsovereenkomst nr. 98 gevoegde lijst.
```

### pc124-cao-2026-03-19-meal-vouchers p-6ff802cbccae0be6559a8738 (cited by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
gelijkwaardig voordeel, kunnen, als zij dit peuvent, si elles conservent intégralement cet
voordeel integraal behouden, dit aanrekenen op avantage, l'imputer sur l'introduction ou
de invoering of verhoging van de l'augmentation des chèques-repas, comme
maaltijdcheques, zoals bepaald in hoofdstuk 2. prévu au chapitre 2. Cette imputation s'effectue
Deze aanrekening gebeurt forfaitair door de de manière forfaitaire en limitant l'introduction
invoering of verhoging van de tussenkomst van ou l'augmentation de l’intervention patronale
de werkgever in het bedrag van de dans le montant des chèques-repas au 1er avril
maaltijdcheque op 1 april 2026 te beperken tôt 2026 à 1,00 euros par chèque.
1,00 euro per chèque.
Hoofdstuk4- Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-03-19-meal-vouchers p-070263b7ddaf80b02f649dce (cited by lk-e9dedc08-1130-4333-abc7-d584374248db, lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Artikel 21. Deze collectieve arbeidsovereen­ Article 21. La présente convention collective de
komst treedt in werking op 1 april 2026. travail entre en vigueur le 1er avril 2026.
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peutêtre adaptée à tout
aangepast aan bepalingen van andere in het moment aux dispositions d'autres conventions
Paritair Comité voor het Bouwbedrijf gesloten collectives conclues au sein de la Commission
collectieve arbeidsovereenkomsten. paritaire de la construction.
Zij kan door één der partijen worden opgezegd Elle peut être dénoncée par une des parties,
met in achtneming van een opzeggingstermijn moyennant un préavis de six mois. La
van zes maanden. De opzegging wordt betekend dénonciation est signifiée par lettre
bij aangetekend schrijven, gericht aan de recommandée, adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la Construction.
Bouwbedrijf.
Maaltijdcheques - cao -19/03/2026 - CCT - Chèques repas - 7
```

### pc124-cao-2026-03-19-meal-vouchers p-52d8dcbaa9b4068ee33f9e24 (cited by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
S?
FEDERALE OVERH El DSDI ENST SERVICE PUBLIC FEDERAL
Werkgelegenheid, Arbeid Emploi, Travail et
en Sociaal Overleg Concertation sociale
Algemene Directie Collectieve Arbeidsbetrekkingen Direction générale Relations collectives de travail
Afdeling van het sectoraal overleg Division de la concertation sectorielle
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n° 199088/CO/124 CAO nr. 199088/CO/124
du 19/03/2026 van 19/03/2026
Correction dans les deux langues : Verbetering in beide talen :
- A l’article 18 et l’article 19, la référence à l’“ar- - In artikel 18 en artikel 19, moet de verwijzing
ticle 16” doit être remplacée par “article 17”. naar “artikel 16” vervangen worden door “ar­
tikel 17”.
Décision du Beslissing van
Neerlegging-Dépôt: 25/03/2026
Regist.-Enregistr.: 07/04/2026
N°: 199088/CO/124
PARITAIR COMITE VOO R HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
```

### pc124-cao-2026-03-19-meal-vouchers p-647fbb9024f784c915911cd3 (context by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
artikel 10, 9° van de wet van 26 juli 1996 tôt 9° de la loi du 26 juillet 1996 relative à la
bevordering van de werkgelegenheid en tôt promotion de l'emploi et à la sauvegarde
preventieve vrijwaring van het concurrentie- préventive de la compétitivité, telle que modifiée
vermogen, zoals gewijzigd door de wet van 19 par la loi du 19 novembre 2025. Elle a pour but
november 2025. Zij heeft tôt doel om met ingang d’introduire des chèques-repas ou, pour les
van 1 april 2026 maaltijdcheques in te voeren of, ouvriers qui reçoivent déjà des chèques-repas
voor de arbeiders die op ondernemingsniveau al au niveau de l’entreprise, d’augmenter
maaltijdcheques ontvangen, de tussenkomst l’intervention patronale dans leur montant à
van de werkgever in het bedrag ervan te partir du 1er avril 2026.
verhogen.
Maaltijdcheques - cao -19/03/2026 - CCT - Chèques repas -1
```

### pc124-cao-2026-03-19-meal-vouchers p-7e80f050e6ad9a880abbbc8a (cited by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Artikel 3. Deze collectieve arbeidsovereen- Article 3. La présente convention collective de
komst heeft eveneens tôt doel de collectieve travail a également pour but de mettre fin à la
arbeidsovereenkomst van 26 juni 2023 convention collective de travail du 26 juin 2023
betreffende de toekenning van ecocheques relative à l’octroi des éco-chèques (numéro
(registratienummer: 181687/CO/124) te d’enregistrement: 181687/CO/124) au 31 mars
beëindigen op 31 maart 2026. 2026.
Hoofdstuk 2 - Toekennningsmodaliteiten Chapitre 2 - Modalités d’octroi des
van de maaltijdcheques chèques-repas
Afdeling 1. Ondernemingen die nog geen Section 1ère. Entreprises qui n’octroient pas
maaltijdcheques toekennen encore des chèques-repas
```

### pc124-cao-2026-03-19-meal-vouchers p-c35679c5a8d7c9f05b2ecb99 (context by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Artikel 4. De ondernemingen bedoeld in artikel 1 Article 4. Les entreprises visées à l'article 1er qui,
die op het ogenblik van de inwerkingtreding van au moment de l'entrée en vigueur de la présente
deze collectieve arbeidsovereenkomst nog geen convention collective de travail, n'accordent pas
maaltijdcheques toekennen aan hun arbeiders, encore de chèques-repas à leurs ouvriers,
kennen vanaf 1 april 2026 maaltijdcheques toe octroient des chèques-repas à leurs ouvriers à
aan hun arbeiders. De tussenkomst van de partir du 1er avril 2026. L’intervention patronale
werkgever in het bedrag van de maaltijdcheque dans le montant du chèque-repas s'élève à 1,50
bedraagt 1,50 euro per chèque. De tussenkomst euros par chèque. L’intervention de l’ouvrier est
van de arbeider bedraagt minstens 1,09 euro per d’au moins 1,09 euros par chèque. La valeur
chèque. De totale nominale waarde van elke nominale totale de chaque chèque-repas est
maaltijdcheque bedraagt bijgevolg minimaal donc de 2,59 euros au minimum.
2,59 euro.
```

### pc124-cao-2026-03-19-meal-vouchers p-87c98342b93d743b467cc51a (context by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Artikel 16. Voor aile andere punten niet geregeld Article 16. Pourtous les autres points non réglés
of overgenomen in deze collectieve arbeids- ou repris dans la présente convention collective
overeenkomst gelden de voorwaarden en de travail, les conditions et modalités prévues à
modaliteiten bepaald in het voormelde artikel l'article 19bis précité de l'arrêté royal du 28
19bis van het koninklijk besluit van 28 november novembre 1969 sont applicables.
1969.
Hoofdstuk 3 - Opheffing sectorale Chapitre 3 - Abrogation des éco-chèques
ecocheques sectoriels
```

### pc124-cao-2026-07-02-meal-vouchers p-a1947da78afec2c870728e14 (cited by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Neerlegging-Dépôt: 09/07/2026
Regist.-Enregistr.: 16/07/2026
N°: 200904/CO/124
PARITAIR COMITE VOO.R HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 2 juli 2026 du 2 juillet 2026
Uitvoering van de collectieve Exécution de la convention
arbeidsovereenkomst van 19 maart collective de travail du 19 mars
2026 betreffende de toekenning van 2026 relative à l’octroi des
maaltijdcheques en de opheffing chèques-repas et l’abrogation des
van de sectorale ecocheques éco-chèques sectoriels
Hoofdstukl -Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-07-02-meal-vouchers p-eec5075ba403689eb191ed54 (context by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van travail s'applique aux employeurs des
de ondernemingen die ressorteren onder het entreprises ressortissant à la Commission
Paritair Comité voor het Bouwbedrijf en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een ouvrières occupés en vertu d'un contrat de
arbeidsovereenkomst voor werklieden, bedoeld travail d'ouvrier, visé à l'article 2 de la loi du 3
in artikel 2 van de wet van 3 juli 1978 betreffende juillet 1978 relative aux contrats de travail.
de arbeidsovereenkomsten.
Deze collectieve arbeidsovereenkomst is La présente convention collective de travail ne
evenwel niet van toepassing op de studenten die s’applique pas aux étudiants occupés dans le
tewerkgesteld zijn in het kader van een cadre d'un contrat d’étudiants, visé au titre VII
overeenkomst voor studenten, bedoeld bij titel de la loi du 3 juillet 1978 relative aux contrats de
VII van de wet 3 juli 1978 op de travail.
arbeidsovereenkomsten.
Deze collectieve arbeidsovereenkomst is La présente convention collective de travail ne
evenmin van toepassing zijn op de arbeiders s'applique pas non plus aux travailleurs occupés
tewerkgesteld in het kader van een flexi- dans le cadre d'un contrat de travail flexi-job.
jobarbeidsovereenkomst.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-cao-2026-03-19-meal-vouchers p-4b091c15fbf32185936574f9 (context by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Artikel 2. Deze collectieve arbeidsovereen­ Article 2. La présente convention collective de
komst wordt gesloten in overeenstemming met travail est conclue conformément à l'article 10,
```

### collective-agreements-act-1968 p-e64f2b303cd1218bcf6c32ec (context by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 22. Wanneer een door een overeenkomst gebonden organisatie ontbonden wordt, blijven de ingevolge die overeenkomst geregelde individuele betrekkingen tussen werkgever en werknemer van toepassing op de leden van die organisatie, totdat een wijziging in de overeenkomst wordt aangebracht die een aanmerkelijke verandering in die betrekkingen tot gevolg heeft.
```

### collective-agreements-act-1968 p-03e4b22bcc9d54648c854b1d (cited by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 23. De individuele arbeidsovereenkomst die door een collectieve arbeidsovereenkomst stilzwijgend werd gewijzigd, blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf.
AFDELING IV. _ IN EEN PARITAIR ORGAAN GESLOTEN OVEREENKOMSTEN.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (cited by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### cao-deposit-notice-2026-04-23 p-4bb5229775520e720cd4d5be (cited by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 23 april 2026
Numac : 2026201144
2026201144
```

### cao-deposit-notice-2026-04-23 p-aba2670475c88fdb75e3ad84 (context by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
Neerlegging van collectieve arbeidsovereenkomsten
De hierna vermelde collectieve arbeidsovereenkomsten werden geregistreerd door de Algemene Directie Collectieve arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Deze collectieve arbeidsovereenkomsten zijn te raadplegen en te downloaden op de volgende website: http://www.werk.belgie.be via de module 'CAO zoeken'.
PARITAIR COMITE VOOR DE TEXTIELVERZORGING
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 02/03/2026 en geregistreerd op 19/03/2026.
- onderwerp : Akkoord van sociale vrede 2025-2026
- verlenging van overeenkomst nummer 193068 van 12/03/2025
- geldigheidsduur : van 01/01/2025 tot 31/12/2026, behoudens andersluidende bepalingen
- registratienummer : 198672/CO/1100000.
PARITAIR COMITE VOOR DE BANKEN
Collectieve arbeidsovereenkomst gesloten op 02/02/2026, neergelegd op 11/02/2026 en geregistreerd op 19/03/2026.
- onderwerp : cao voor de periode 2025-2026
- wijziging van overeenkomst nummer 028280 van 21/06/1991
- wijziging van overeenkomst nummer 144655 van 05/02/2018
- geldigheidsduur : van 01/01/2025 tot 31/12/2026, behoudens andersluidende bepalingen
- registratienummer : 198673/CO/3100000.
PARITAIR COMITE VOOR HET TABAKSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 21/01/2026, neergelegd op 04/02/2026 en geregistreerd op 19/03/2026.
- toepassingsgebied :
```

### cao-deposit-notice-2026-04-23 p-84e7a997708db3c0f5b5373e (context by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
- registratienummer : 199084/CO/1020600.
PARITAIR SUBCOMITE VOOR HET WEGVERVOER EN DE LOGISTIEK VOOR REKENING VAN DERDEN
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Arbeiders en arbeidsters met uitzondering van de studenten aangegeven onder de werknemerscode 840, behorende tot het niet-rijdend personeel, met inbegrip van het garagepersoneel
- onderwerp : Invoering en verhoging van een maaltijdcheque en omzetting van de ecocheques
- vervanging van overeenkomst nummer 171618 van 20/01/2022
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199085/CO/1400300.
PARITAIR SUBCOMITE VOOR DE VERHUIZING
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Sectorale invoering of verhoging van de maaltijdcheque
- vervanging van overeenkomst nummer 197104 van 18/12/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199086/CO/1400500.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Aanvullende vergoeding ten laste van Constructiv bij een landingsbaan met 1/5de tijdskrediet
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
```

### cao-deposit-notice-2026-04-23 p-c4ed2da57cb0153f1f146da6 (cited by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
- registratienummer : 199087/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- Studenten en arbeiders tewerkgesteld in het kader van een flexi-jobarbeidsovereenkomst
- onderwerp : Toekenning van maaltijdcheques en opheffing van de sectorale ecocheques
- opheffing van overeenkomst nummer 181687 van 26/06/2023
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199088/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 juni 2014 betreffende de sectorale loonschalen
- wijziging van overeenkomst nummer 123027 van 12/06/2014
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199089/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 mei 2022 over de basisveiligheidsopleidingen
- wijziging van overeenkomst nummer 174204 van 12/05/2022
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
```

### cao-deposit-notice-2026-04-23 p-6d2c84fc3e7501fffe8a074b (context by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
- registratienummer : 199090/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Ondernemingen die stortklaar beton produceren en/of leveren
- onderwerp : Wijziging van de cao van 22 juni 2006 tot uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorteren onder het PC voor het bouwbedrijf
- wijziging van overeenkomst nummer 080435 van 22/06/2006
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 199091/CO/1240000.
PARITAIR COMITE VOOR HET DRUKKERIJ-, GRAFISCHE KUNST- EN DAGBLADBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 26/02/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- ondernemingen die onder de toepassing vallen van de cao van 18/10/2007 (ondernemingen van de dagbladpers)
- onderwerp : Tijdskrediet voor zorgmotieven
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2026 tot 31/12/2026, met opzeggingsbeding
- registratienummer : 199092/CO/1300000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : anciënniteitsverlof
```

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-ea55c739-28c0-4845-8c6a-e9726c630be5)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

