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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.9,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 }
]
```

## lk-8787ca72-6e5b-46a3-928e-f9467b5b474e

- inputSha256: `9da1eecfc377dbf6ef89a6632018e84a3b2942f0f0c587593da1322a84e6e118`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-c13565f3000b6ac114f8a196 (context), flemish-vlarebo-2007/p-01a9e18589a3176ed5a71227 (cited), flemish-vlarebo-2007/p-9f7513715f9a14aa43a23a8e (cited), flemish-vlarebo-2007/p-016b0e140bfb2035e850a47b (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8787ca72-6e5b-46a3-928e-f9467b5b474e","kind":"reference","title":"VLAREBO Annex I: historical rubric 27.1. category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-01a9e18589a3176ed5a71227","versionId":"1356683","versionStart":"2019-04-01","quote":"27.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-01a9e18589a3176ed5a71227","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichtingen voor het vervaardigen van lucifers, toortsen en analoge producten"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-9f7513715f9a14aa43a23a8e","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."}],"actor":{"text":"Installation matching archived rubric 27.1.: Inrichtingen voor het vervaardigen van lucifers, toortsen en analoge producten","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category O for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (VLAREBO art. 21, first paragraph, 2°, version 1494946 in force since 12 February 2024); that column was not read, so this record states nothing about such establishments.","evidenceIds":["e4","e6"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the description of the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. That list is not archived, so those rubric-specific exceptions are UNKNOWN in this record.","evidenceIds":["e12"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 24, row 1 (global row 553); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w19-4983-a and -b, MINOR; rated MAJOR on twin Annex I row records in wave 18) found that the record omitted the VLAREBO art. 21, second-paragraph exclusions and the Annex I footnote (4) import of VLAREM I (31 May 2015) rubric exceptions. Verified in art. 21 version 1494946 (from 12 February 2024, open-ended) and the consolidated Annex I 1356683 (footnote (4)); added the five exclusions as exceptions, the footnote (4) import as UNKNOWN because that VLAREM I list is not archived, and the art. 21, first paragraph, 2° condition that establishments begun after 31 May 2015 fall under column 8 of the DABM classification list instead. The row (rubric 27.1) and its category were not changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e6"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd

- inputSha256: `e512705ac23b30bad93d2c0f1095e6de24e7ec26f7aa364d3c9469f7df064b27`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-b36ac06a44a7fc0b04408e1b (context), flemish-vlarebo-2007/p-75a3705da6fb6336f7edd42d (cited), flemish-vlarebo-2007/p-e0b513b80139d5c91fff9601 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd","kind":"reference","title":"VLAREBO Annex I: historical rubric 2.3.9. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-75a3705da6fb6336f7edd42d","versionId":"1356683","versionStart":"2019-04-01","quote":"2.3.9."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-75a3705da6fb6336f7edd42d","versionId":"1356683","versionStart":"2019-04-01","quote":"Installaties voor de verwijdering van niet-gevaarlijke afvalstoffen, met een capaciteit van meer dan 50 ton per dag, met uitzondering van de installaties, vermeld in 2.4.3, a), i en ii."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-75a3705da6fb6336f7edd42d","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."}],"actor":{"text":"Installation described by historical rubric 2.3.9. (Installaties voor de verwijdering van niet-gevaarlijke afvalstoffen, met een capaciteit van meer dan 50 ton per dag, met uitzondering van de installaties, vermeld in 2.4.3, a), i en ii.)","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Archived Annex I assigns category A.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Match actual installation, historical definitions and applicable exceptions.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (VLAREBO art. 21, first paragraph, 2°, version 1494946 in force since 12 February 2024); that column was not read, so this record states nothing about such establishments.","evidenceIds":["e4","e6"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the description of the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. That list is not archived, so those rubric-specific exceptions are UNKNOWN in this record.","evidenceIds":["e12"]}],"timing":[{"text":"Legend: exploratory soil investigation on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1356683. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","The historical category alone does not determine the actual investigation due date or whether a new investigation is required; no generic construction-site obligation is inferred. The cross-reference in the row to '2.4.3, a), i en ii' is, under Annex I footnote (3), to the VLAREM I list as in force on 31 May 2015, which is not archived; the excluded installations stay UNKNOWN here.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w19-4983-a and -b, MINOR; rated MAJOR on twin Annex I row records in wave 18) found that the record omitted the VLAREBO art. 21, second-paragraph exclusions and the Annex I footnote (4) import of VLAREM I (31 May 2015) rubric exceptions. Verified in art. 21 version 1494946 (from 12 February 2024, open-ended) and the consolidated Annex I 1356683 (footnote (4)); added the five exclusions as exceptions, the footnote (4) import as UNKNOWN because that VLAREM I list is not archived, and the art. 21, first paragraph, 2° condition that establishments begun after 31 May 2015 fall under column 8 of the DABM classification list instead. The row (rubric 2.3.9) and its category were not changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e6"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-88716755-3149-41ac-a093-3d06318d9cfb

- inputSha256: `f32441907775ce1c4591cf084c7008705e7399a21234f763d490670f7d8f5257`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-068d7820ee369a04e469000a (context), flemish-vlarebo-2007/p-d94f80cf0710c7d5819ef11b (cited), flemish-vlarebo-2007/p-014329f0bb5614ce959f38b0 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (context), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (cited), flemish-vlarebo-2007/p-a5a6deb19383915e82380568 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-88716755-3149-41ac-a093-3d06318d9cfb","kind":"reference","title":"VLAREBO Annex I: historical rubric 4.2 category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d94f80cf0710c7d5819ef11b","versionId":"1356683","versionStart":"2019-04-01","quote":"4.2"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d94f80cf0710c7d5819ef11b","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d94f80cf0710c7d5819ef11b","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-6eb8cbd8867e4d5b38d788c1","versionId":"1540435","versionStart":"2016-02-01","quote":"4.2 Inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling B"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"2° vervolgens periodiek om de tien jaar."}],"actor":{"text":"Installation matching archived rubric 4.2: Inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (VLAREBO art. 21, first paragraph, 2°, version 1494946 in force since 12 February 2024); that column was not read, so this record states nothing about such establishments.","evidenceIds":["e4","e6"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the description of the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. That list is not archived, so those rubric-specific exceptions are UNKNOWN in this record.","evidenceIds":["e12"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Operative periodic duty: VLAREBO art. 61 (Codex version 1310285, in force since 23 February 2017; no later or future version archived). Operators of installations marked B in the Annex I 'Categorie' column carry out an exploratory soil investigation at their own cost, a first time on the art. 61, 1° schedule (stated in lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a), then periodically every ten years. Art. 62 (category A, amended from 6 December 2026) does not apply to category B.","evidenceIds":["e5","e14","e15"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 5, row 4 (global row 183); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w19-4983-a and -b, MINOR; rated MAJOR on twin Annex I row records in wave 18) found that the record omitted the VLAREBO art. 21, second-paragraph exclusions and the Annex I footnote (4) import of VLAREM I (31 May 2015) rubric exceptions. Verified in art. 21 version 1494946 (from 12 February 2024, open-ended) and the consolidated Annex I 1356683 (footnote (4)); added the five exclusions as exceptions, the footnote (4) import as UNKNOWN because that VLAREM I list is not archived, and the art. 21, first paragraph, 2° condition that establishments begun after 31 May 2015 fall under column 8 of the DABM classification list instead. The row (rubric 4.2) and its category were not changed.","The historical category alone does not determine a site's actual investigation due date or whether a transfer needs a new investigation: apply art. 61 on the site's history and the art. 64, § 1 transfer cases (Codex version 1520649, from 23 January 2025; lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad). No generic construction-site obligation is inferred; temporary and mobile site installations are excluded by art. 21, second paragraph.","LR5 improvement 2026-12-16: merged lk-7016b71a-2f4a-42a2-af92-000000000146 into this record after the final blind Opus reviews run-lr5-opus-w19-g1-fa and -fb (MAJOR, duplicate). Both state Annex I row 4.2, category B; verified in the consolidated Annex I 1356683 and the per-rubric Codex piece 1540435, which read the same. Carried over that record's quotation (it had no quantity or other claim); added VLAREBO art. 61 (version 1310285) as the operative category B schedule and an art. 64, § 1 pointer (MINOR finding of -fb). Row and category unchanged."],"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000146","evidenceIds":["e1","e2","e3","e13"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000146 stated the same Annex I row 4.2 and category B from the per-rubric Codex piece; its quotation is carried over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e6"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. Art. 61 (periodic duty for category B) is archived from 23 February 2017. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64

- inputSha256: `bacf681c95a82fb026f9c30f4d0776bc3dc4ac5c7dbeb3267d4b174159e2a949`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (context), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (cited), flemish-vlarebo-2007/p-7b077a657b0a9a711f186c18 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64","kind":"reference","title":"VLAREBO Annex I: historical rubric 17.2.1. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"17.2.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 2, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Industriële activiteiten en opslagplaatsen met risico's van zware ongevallen (EU-richtlijn 96/82/EG van 9 december 1996 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken) :"}],"actor":{"text":"Installation matching archived rubric 17.2.1. (under heading 17.2, industrial activities and storage with major-accident risks, Directive 96/82/EC): inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 2, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]","evidenceIds":["e1","e2","e3","e4","e5","e16"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015 (Annex I footnote (4)); the VLAREM title I annex 6 quantities referred to in the rubric are read as in force on 31 May 2015 (Annex I footnote (2)). The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row but column 8 of the classification list (Article 21, first paragraph, 2°).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4","e15"]}],"exceptions":[{"text":"Article 21, second paragraph, excludes installations closed before 11 February 1946, temporary installations and activities (DABM art. 5.1.1, 11°), mobile or movable installations or activities (DABM art. 5.1.1, 10°), the use of waste for functional paving on top of existing soil where the waste is clearly distinguishable from the soil material, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit. These exclusions matter for temporary or mobile installations on construction sites.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 15, row 2 (global row 343); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check the operative schedule (Articles 61–62 as applicable; Article 62 was amended by the Flemish government decree of 16 October 2026, whose start date for that change is not verified here), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred.","LR5 improvement 2026-12-16: added the Article 21 second-paragraph exclusions (version 1494946, from 12 February 2024) and Annex I footnotes (1), (2) and (4) (historical VLAREM I rubric descriptions, notes and exceptions as in force on 31 May 2015), as on the twin records of this table. Named the 17.2 major-accident heading; the archived rubric text is itself truncated ('[...]') and the omitted wording stays unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8e6e16e6-d1a0-4b73-834f-d776835a5935

- inputSha256: `61a8f5d75e4de6ae905efe9a605783af1548898938504bd602da2b48e134d46c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-bebc3d888a9c61ad817d7a90 (context), flemish-vlarebo-2007/p-fe1280d007e83e5ce2779b9e (cited), flemish-vlarebo-2007/p-cf622d7d058916cb5ee273a9 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-a5a6deb19383915e82380568 (cited), flemish-vlarebo-2007/p-8c970f8239eebca5fe51c974 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e6e16e6-d1a0-4b73-834f-d776835a5935","kind":"reference","title":"VLAREBO Annex I: historical rubric 4.6. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fe1280d007e83e5ce2779b9e","versionId":"1356683","versionStart":"2019-04-01","quote":"4.6."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fe1280d007e83e5ce2779b9e","versionId":"1356683","versionStart":"2019-04-01","quote":"De oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven, reinigen of impregneren, met een verbruikscapaciteit van meer dan 150 kg organisch oplosmiddel per uur, of meer dan 200 ton per jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-fe1280d007e83e5ce2779b9e","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-a5a6deb19383915e82380568","versionId":"1540435","versionStart":"2016-02-01","quote":"4.6. De oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven, reinigen of impregneren, met een verbruikscapaciteit van meer dan 150 kg organisch oplosmiddel per uur, of meer dan 200 ton per jaar. B"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"2° vervolgens periodiek om de tien jaar."}],"actor":{"text":"Installation matching archived rubric 4.6.: De oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven, reinigen of impregneren, met een verbruikscapaciteit van meer dan 150 kg organisch oplosmiddel per uur, of meer dan 200 ton per jaar.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015 (Annex I footnote (4)). The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row but column 8 of the classification list (Article 21, first paragraph, 2°).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21, second paragraph, excludes installations closed before 11 February 1946, temporary installations and activities (DABM art. 5.1.1, 11°), mobile or movable installations or activities (DABM art. 5.1.1, 10°), the use of waste for functional paving on top of existing soil where the waste is clearly distinguishable from the soil material, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit. These exclusions matter for temporary or mobile installations on construction sites.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Operative periodic duty: VLAREBO art. 61 (Codex version 1310285, in force since 23 February 2017; no later or future version archived). Operators of installations marked B in the Annex I 'Categorie' column carry out an exploratory soil investigation at their own cost, a first time on the art. 61, 1° schedule (stated in lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a), then periodically every ten years. Art. 62 (category A, amended from 6 December 2026) does not apply to category B.","evidenceIds":["e5","e16","e17"]}],"quantities":[{"text":"Consumption capacity strictly above 150 kg of organic solvent per hour OR strictly above 200 tonnes per year; the two thresholds are alternatives, not cumulative.","evidenceIds":["e2","e15"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 5, row 26 (global row 205); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine a site's actual investigation due date or whether a transfer needs a new investigation: apply art. 61 on the site's history and the art. 64, § 1 transfer cases (Codex version 1520649, from 23 January 2025; lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad). No generic construction-site obligation is inferred; temporary and mobile site installations are excluded by art. 21, second paragraph.","LR5 improvement 2026-12-16: added the Article 21 second-paragraph exclusions (version 1494946, from 12 February 2024) and Annex I footnotes (1) and (4) (historical VLAREM I rubric descriptions, notes and exceptions as in force on 31 May 2015), as on the twin records of this table.","LR5 improvement 2026-12-16: merged lk-7016b71a-2f4a-42a2-af92-000000000152 into this record after the final blind Opus reviews run-lr5-opus-w19-g1-fa and -fb (MAJOR, duplicate). Both state Annex I row 4.6., category B; verified in the consolidated Annex I 1356683 and the per-rubric Codex piece 1540435, which read the same. Carried over that record's quotation and its alternative quantities (above 150 kg/h or above 200 t/year); added VLAREBO art. 61 (version 1310285) as the operative category B schedule. The limitation that the start date of the art. 62 amendment was not verified was replaced (MINOR finding of -fa): art. 62 version 1553778 applies from 6 December 2026 and concerns category A only. Row and category unchanged."],"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000152","evidenceIds":["e1","e2","e3","e15"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000152 stated the same Annex I row 4.6. and category B from the per-rubric Codex piece; its quotation and quantities are carried over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. Art. 61 (periodic duty for category B) is archived from 23 February 2017. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0

- inputSha256: `356430e9c8ff9cfe66904547217a7d2648a9b9de5341805defe383baa9439f73`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (cited), flemish-vlarebo-2007/p-7b077a657b0a9a711f186c18 (cited), flemish-vlarebo-2007/p-c738070ec088542e20539abf (cited), flemish-vlarebo-2007/p-33fe09129896e671a9323da2 (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 17.3.3, storage of oxidising, harmful, corrosive and irritating substances, categories A and B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-7b077a657b0a9a711f186c18","versionId":"1356683","versionStart":"2019-04-01","quote":"17.3.3."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-7b077a657b0a9a711f186c18","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslagplaatsen voor oxiderende, schadelijke, corrosieve en irriterende stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-7b077a657b0a9a711f186c18","versionId":"1356683","versionStart":"2019-04-01","quote":"2°"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 10.000 kg tot en met 50.000 kg wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 kg tot en met 50.000 kg, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"3°"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 50.000 kg"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Voor de toepassing van deze rubriek worden als \"gevaarlijke producten\" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 17.3.3. The table classifies installations; it does not name a contractor.","evidenceIds":["e1","e2","e12"]},"action":{"text":"The archived table lists category A for the two bands of 2° and category B for 3°.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e12","e19","e20"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e15","e16","e17","e18"]},{"text":"The row is part of rubric 17.3: installations or storage places for dangerous products that do not fall under 17.2 or 17.4. Dangerous products are the substances of annex 7 to title I of VLAREM.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e21","e22","e23","e24","e25"]},{"text":"Storage places covered by rubric 48 are excluded from the row.","evidenceIds":["e2"]}],"timing":[{"text":"Annex I legend: category A: exploratory soil investigation at transfer, closure and bankruptcy and every twenty years; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"More than 10,000 kg up to and including 50,000 kg, installation entirely in an industrial area: category A.","evidenceIds":["e3","e4","e6"]},{"text":"More than 1,000 kg up to and including 50,000 kg, installation wholly or partly outside an industrial area: category A.","evidenceIds":["e3","e5","e6"]},{"text":"More than 50,000 kg: category B.","evidenceIds":["e7","e8","e9"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 351 to 354).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is not in the archive, so its notes and exceptions for this rubric are unknown. No general duty for a construction site or a contractor follows from this row.","Annex 7 to title I of VLAREM as in force on 31 May 2015 is not in the archive, so which products fall in the listed hazard classes is not settled here. A current CLP label does not by itself decide it.","The same row appears in another archived version of the annex for rubric 17 (from 4 October 2014).","No band 1° is listed in the archived table, so smaller stores are not classified by this row."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e19"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-93fe33b2-6e29-4891-b425-b574fc979746

- inputSha256: `5acbdeeb4f4f0cd785ef31793835904ad3302b96ad7bbb7caca833e417701c4b`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0b564fa0820959decd886341 (context), flemish-vlarebo-2007/p-e6a6b51961651870335f8bc3 (cited), flemish-vlarebo-2007/p-b294012d1bf4cfa391bfff1b (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (context), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (cited), flemish-vlarebo-2007/p-e78024e88973c006c6f50e9b (context), flemish-vlarebo-2007/p-2427ff72d41cb373a2815a98 (cited), flemish-vlarebo-2007/p-49187057208961b4566085e9 (cited), flemish-vlarebo-2007/p-8d5f231af0e1173990f091ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93fe33b2-6e29-4891-b425-b574fc979746","kind":"reference","title":"VLAREBO Annex I: historical rubric 30.9. category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"30.9."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"Steenbakkerijen"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-e4eade3c2e83b957d11b808d","versionId":"1356683","versionStart":"2019-04-01","quote":"zie ook rubriek 20.3"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-e4eade3c2e83b957d11b808d","versionId":"1356683","versionStart":"2019-04-01","quote":"voorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-2427ff72d41cb373a2815a98","versionId":"1356683","versionStart":"2019-04-01","quote":"Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-2427ff72d41cb373a2815a98","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-2427ff72d41cb373a2815a98","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-2427ff72d41cb373a2815a98","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-2427ff72d41cb373a2815a98","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-49187057208961b4566085e9","versionId":"1356683","versionStart":"2019-04-01","quote":"een productiecapaciteit in gewicht van meer dan 75 ton per dag"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-49187057208961b4566085e9","versionId":"1356683","versionStart":"2019-04-01","quote":"een ovencapaciteit van meer dan 4 m3 en met een plaatsingsdichtheid per oven van meer dan 300 kg/m3"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."}],"actor":{"text":"Installation matching archived rubric 30.9.: Steenbakkerijen","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category O for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e7"]},{"text":"Row 30.9 is not the only Annex I row that can cover brickworks. The rubric 30 heading adds 'zie ook rubriek 20.3', and Annex I row 20.3.5 (same version 1356683) lists the manufacture of ceramic products by heating, expressly including bricks (bakstenen), in category A (exploratory soil investigation also every twenty years) where installed motive power exceeds 200 kW (installation wholly in an industrial area) or 100 kW (wholly or partly elsewhere), production capacity exceeds 75 tonnes a day, or kiln capacity exceeds 4 m3 with a setting density per kiln above 300 kg/m3; see lk-7016b71a-2f4a-42a2-af92-000000000154. A brickworks meeting one of those thresholds is therefore also listed in category A. The archived Annex I does not say how such a double listing is resolved; that stays UNKNOWN, and category O must not be assumed to be the only category for such a brickworks.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21","e22","e23"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e9","e10"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. That list is not archived, so those rubric-specific exceptions are UNKNOWN in this record.","evidenceIds":["e13"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 27, row 13 (global row 665); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w18-3bdc-a and -b) found that lk-7016b71a-2f4a-42a2-af92-000000000102 duplicated this record; the archived Annex I row (rubric 30.9, category O) is the same in the consolidated version 1356683 cited here and in the fragment 1540326 cited there. That record is merged into this one (MERGED_FROM). Carried over, because missing here: the VLAREBO art. 21 scope for later establishments (column 8 of the DABM classification list, art. 21, first paragraph, 2°), the five art. 21, second-paragraph exclusions (closed before 11 February 1946; temporary; mobile or movable; functional paving with distinguishable waste; establishments within soil-remediation works) and the Annex I footnote (4) import of VLAREM I (31 May 2015) exceptions as unknown, all quoted from art. 21 version 1494946 (from 12 February 2024) and the consolidated Annex I 1356683. Brickworks are also expressly excluded from rubric 30.2, 1° (lk-7016b71a-2f4a-42a2-af92-000000000097), so no second classification follows from that rubric's general installed-power thresholds; this does not exclude row 20.3.5 (see the condition added on 2026-12-16).","LR5 improvement 2026-12-16 (final review run-lr5-opus-w18-g2-fa, MAJOR): the record gave category O as if it were the only Annex I classification for brickworks. Verified in the consolidated Annex I 1356683: the rubric 30 heading says 'zie ook rubriek 20.3', rubric 30.2, 1° excludes the products of 20.3.5 and 30.9 only from 30.2, 1°, and row 20.3.5 lists the manufacture of ceramic products by heating, expressly including bricks, in category A above stated power, output or kiln thresholds. A condition now states the possible double listing with those thresholds, and leaves its resolution UNKNOWN because the archived text does not settle it; the earlier sentence 'no second classification follows' is confined to rubric 30.2, 1°. Under footnote (3) the cross-reference in the heading is to rubric 20.3 of the VLAREM I list as in force on 31 May 2015, which is not archived; only the archived Annex I row 20.3.5 is relied on."],"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000102","evidenceIds":["e1","e2","e3"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000102 stated the same Annex I row (rubric 30.9, category O) from the Codex fragment version 1540326 with identical wording; merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e6"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9e899ce8-d7f2-432d-868b-54ae9a513844

- inputSha256: `39de1f8ae53c8fd60ec0bab10ecf1f1c10f90ba52a81b42cc890ec85d45cd77c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0178266e854de0f1dfe6a67a (context), flemish-vlarebo-2007/p-c13565f3000b6ac114f8a196 (cited), flemish-vlarebo-2007/p-01a9e18589a3176ed5a71227 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e899ce8-d7f2-432d-868b-54ae9a513844","kind":"reference","title":"VLAREBO Annex I: historical rubric 26.2. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-c13565f3000b6ac114f8a196","versionId":"1356683","versionStart":"2019-04-01","quote":"26.2."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-c13565f3000b6ac114f8a196","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslagplaatsen voor lijmen en niet voor consumptie bestemde gelatine, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 10 ton"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-c13565f3000b6ac114f8a196","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."}],"actor":{"text":"Installation matching archived rubric 26.2.: Opslagplaatsen voor lijmen en niet voor consumptie bestemde gelatine, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 10 ton","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e7"]}],"exceptions":[{"text":"Not this rubric: storage covered by rubric 48 (read, under Annex I footnote (3), as rubric 48 of the VLAREM I Annex 1 list as in force on 31 May 2015, which is not archived; its scope is UNKNOWN here).","evidenceIds":["e2","e13"]},{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e9","e10"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. That list is not archived, so those rubric-specific exceptions are UNKNOWN in this record.","evidenceIds":["e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 23, row 8 (global row 544); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w18-3bdc-a and -b) found that lk-7016b71a-2f4a-42a2-af92-000000000096 duplicated this record; the archived Annex I row (rubric 26.2, category A) is the same in the consolidated version 1356683 cited here and in the fragment 1540322 cited there. That record is merged into this one (MERGED_FROM). Carried over, because missing here: the VLAREBO art. 21 scope for later establishments (column 8 of the DABM classification list, art. 21, first paragraph, 2°), the five art. 21, second-paragraph exclusions (closed before 11 February 1946; temporary; mobile or movable; functional paving with distinguishable waste; establishments within soil-remediation works) and the Annex I footnote (4) import of VLAREM I (31 May 2015) exceptions as unknown, all quoted from art. 21 version 1494946 (from 12 February 2024) and the consolidated Annex I 1356683, and the rubric 48 exclusion as an exception."],"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000096","evidenceIds":["e1","e2","e3"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000096 stated the same Annex I row (rubric 26.2, category A) from the Codex fragment version 1540322 with identical wording; merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e6"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133

- inputSha256: `71b65ff4d724e6eddad3f0974fda12542efb4b454c47d4a6677fed67afd24998`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (cited), flemish-vlarebo-2007/p-3aef641f254c64256eea8db5 (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-c46ec4e4f05399fc1732b2a6 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133","kind":"reference","title":"VLAREBO Annex I: historical rubric 2.1.1. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"2.1.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo."},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"met een capaciteit van maximaal 10.000 m3"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"met een capaciteit van meer dan 10.000 m3"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e24","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e25","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"}],"actor":{"text":"The operator (exploitant) of an installation within archived historical rubric 2.1.1 (Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden) whose operation began before 1 June 2015, and the transferor (overdrager) of the land concerned: Annex I footnote (1) refers to the obligations of the operator and transferor that follow from the Soil Decree or VLAREBO.","evidenceIds":["e1","e2","e4","e14"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"Row 2.1.1 sits in Annex I rubric 2 (Afvalstoffen), whose description reads 'inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten'. Under Annex I footnote (2) that referenced legislation is read as in force on 31 May 2015, unless expressly stated otherwise; that legislation is not archived for this record, so what counts as waste and waste processing for this rubric is UNKNOWN here.","evidenceIds":["e15","e16"]},{"text":"Row 2.1.1 is not the only Annex I row for waste storage not linked to processing. In the same group 2.1 (consolidated version 1356683), row 2.1.2 lists storage and transfer (overslag) of waste not linked to processing with a storage capacity above 1 tonne of waste that may also include asbestos waste (b) or of bonded asbestos-cement or other bonded asbestos building-material waste (c) in category A (see lk-7016b71a-2f4a-42a2-af92-000000000106), and row 2.1.3 lists an intermediate storage site for excavated soil that does not meet a use under the Soil Decree and VLAREBO in category O up to 10,000 m3 capacity (exploratory soil investigation at transfer, closure and bankruptcy only) and category A above 10,000 m3 (see lk-7016b71a-2f4a-42a2-af92-000000000107). An installation may therefore match both row 2.1.1 and a more specific row. The archived Annex I does not say how such an overlap is resolved, and the VLAREM I (31 May 2015) remarks imported by footnote (4) are not archived; the resolution is UNKNOWN, and category A must not be assumed to be the only category for such storage, in particular for an excavated-soil depot of at most 10,000 m3.","evidenceIds":["e2","e3","e5","e13","e17","e18","e19","e20","e21","e22","e23"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e7"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities as referred to in DABM art. 5.1.1, 11° (establishments and activities designated by the Flemish Government that are used temporarily, for at most one year when linked to a construction site or at most three months otherwise, and whose operation has no lasting effects on people and the environment) and mobile or movable establishments or activities as referred to in DABM art. 5.1.1, 10° (establishments or activities designated by the Flemish Government that by their nature can be used at different locations, whether or not within a permitted establishment). Which establishments the Flemish Government has designated is not stated in these definitions and was not read for this record, so it is UNKNOWN here.","evidenceIds":["e9","e10","e24","e25"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. That list is not archived, so those rubric-specific exceptions are UNKNOWN in this record.","evidenceIds":["e13"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 3, row 3 (global row 9); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","Historical applicability warning: under Annex I footnote (4) the explanations, remarks and exceptions of rubric 2.1.1 in the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly to this row. That list is not archived, so what rubric 2.1.1 contained, including whether it excluded any storage of construction or demolition waste or storage linked to a permitted project, is UNKNOWN; no such exclusion may be assumed until that list is archived and read.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w18-3bdc-a and -b) found that lk-7016b71a-2f4a-42a2-af92-000000000105 duplicated this record; the archived Annex I row (rubric 2.1.1, category A) is the same in the consolidated version 1356683 cited here and in the fragment 1540429 cited there. That record is merged into this one (MERGED_FROM). Carried over, because missing here: the VLAREBO art. 21 scope for later establishments (column 8 of the DABM classification list, art. 21, first paragraph, 2°), the five art. 21, second-paragraph exclusions (closed before 11 February 1946; temporary; mobile or movable; functional paving with distinguishable waste; establishments within soil-remediation works) and the Annex I footnote (4) import of VLAREM I (31 May 2015) exceptions as unknown, all quoted from art. 21 version 1494946 (from 12 February 2024) and the consolidated Annex I 1356683.","LR5 improvement 2026-12-16 (final reviews run-lr5-opus-w18-g2-fa and -fb, MAJOR): the historical applicability warning stated as law the content of VLAREM I rubric 2.1.1 as in force on 31 May 2015 (exclusions for certain inert construction and demolition waste storage and for storage supporting a permitted project), taken from an unarchived external copy and a research note. That list is not in the archive, and the record's own footnote (4) exception says its rubric exceptions are UNKNOWN. The warning now states only the footnote (4) import and keeps the content UNKNOWN; the external copy and research note are no longer relied on.","LR5 improvement 2026-12-16 (final reviews run-lr5-opus-w18-g4-fa, MAJOR, and -fb, MINOR): verified in the consolidated Annex I 1356683 that group 2.1 also contains rows 2.1.2 b) and c) (category A, above 1 tonne) and 2.1.3 (excavated-soil intermediate storage: 1° up to 10,000 m3 category O, 2° above 10,000 m3 category A). A condition now states this possible overlap with row 2.1.1 and leaves its resolution UNKNOWN; a condition states the rubric 2 heading and footnote (2) (referenced legislation as in force on 31 May 2015, not archived). The actor is now the operator and transferor named in footnote (1), not the installation. The DABM art. 5.1.1, 10° and 11° definitions (version from 3 November 2026) are now quoted; the Flemish Government designations they refer to remain UNKNOWN."],"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000105","evidenceIds":["e1","e2","e3"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000105 stated the same Annex I row (rubric 2.1.1, category A) from the Codex fragment version 1540429 with identical wording; merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e24"],"note":"Latest start among the quoted parts: art. 5.1.1 of the Flemish decree of 5 April 1995 on environmental policy, which defines the excluded temporary and mobile installations, is archived in the version from 3 November 2026. The quoted parts of VLAREBO start earlier (annex I at the latest on 1 April 2019, art. 21 on 12 February 2024), so the classification itself probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c127ceea-166a-42a6-9518-e5dc3d65e106

- inputSha256: `b8712d893e273af6fe5bcc158f89dcf527b808bb44f5c406d6cae9825fa01659`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-65bea184d5d14c0141525a99 (context), flemish-vlarebo-2007/p-6c42be50ae432ae1e943743f (cited), flemish-vlarebo-2007/p-068d7820ee369a04e469000a (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c127ceea-166a-42a6-9518-e5dc3d65e106","kind":"reference","title":"VLAREBO Annex I: historical rubric 2.4.7. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"2.4.7."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 2.4.7.: De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and, under Annex I note (4), to the explanations, remarks and exceptions in the VLAREM I rubric descriptions as in force on 31 May 2015 (that historical list is not archived). The rubric number is indicative under note (1); the description controls. For operations begun after 31 May 2015 the risk-installation list is column 8 of the DABM classification list, not this historical Annex I row.","evidenceIds":["e4","e6","e7","e8","e9"]}],"exceptions":[{"text":"Article 21, second paragraph (version from 12 February 2024): not risk installations are installations closed before 11 February 1946, temporary installations and activities (DABM art. 5.1.1, 11°), mobile or movable installations or activities (DABM art. 5.1.1, 10°), the use of waste for functional paving on top of existing soil where the waste is clearly distinguishable from the soil material, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 0, row 18 (global row 169); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w19-c4c2-a and -b, package lp-c4c26a36f17ed1d901e77ee0) (MINOR EXCEPTIONS on both) asked for the Article 21, second-paragraph exclusions and Annex I note (4); added as an exception and a condition with quotations from art. 21 (version 1494946 from 12 February 2024, open-ended) and Annex I notes (1) and (4) (version 1540429 from 1 February 2016), as on the twin records of this table. The archived decree of 16 October 2026 amends VLAREBO art. 62 (investigation schedule) but not art. 21 or Annex I. The historical category alone does not determine the investigation due date; check the operative schedule and transfer rules. Relevance to construction companies is indirect (land acquisition or transfer)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d0d3230a-93fc-4d61-af26-68042c0197e9

- inputSha256: `ed3cbc2a3b1ee4b8a0554ff8425bf72f4cb8cab229ce8c5da4fb67f03c2f73f4`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (cited), flemish-vlarebo-2007/p-3aef641f254c64256eea8db5 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d0d3230a-93fc-4d61-af26-68042c0197e9","kind":"reference","title":"VLAREBO Annex I: historical rubric 1.4. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"1.4."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"2° vervolgens periodiek om de tien jaar."}],"actor":{"text":"Installation matching archived rubric 1.4.: Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. The actual installation must match the full historical rubric description.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Annex I applies only to risk installations whose operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°); for operation begun after 31 May 2015 the risk-installation list is column 8 of the DABM classification list (art. 21, first paragraph, 2°), not this historical row. The rubric number is indicative (Annex I footnote (1)); the explanations, remarks and exceptions in the VLAREM I annex 1 rubric description as in force on 31 May 2015 apply correspondingly to this row (Annex I footnote (4)).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"VLAREBO art. 21, second paragraph (version in force since 12 February 2024), excludes from the risk-installation concept, for the Soil Decree and VLAREBO: installations closed before 11 February 1946; temporary installations and activities (DABM art. 5.1.1, 11°); mobile or movable installations or activities (DABM art. 5.1.1, 10°); the use of waste for functional paving on existing soil where the waste is clearly distinguishable from the soil material; and installations within soil-remediation works whose remediation-project conformity certificate counts as notification or environmental permit. Such an installation is not a risk installation even if its activity matches this rubric.","evidenceIds":["e8","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years. The operative periodic duty is VLAREBO art. 61 (version in force since 23 February 2017): operators of installations marked B in the Annex I 'Categorie' column carry out an exploratory soil investigation at their own cost on the art. 61 schedule, then periodically every ten years.","evidenceIds":["e1","e2","e3","e4","e5","e15","e16"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 2, row 4 (global row 5); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required: check the first-time schedule in the operative article (art. 61), the art. 64 transfer exemptions, site history and the full VLAREM I rubric text as in force on 31 May 2015, which is not archived here. No generic construction-site obligation is inferred.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w19-fdaa-a and -b) found that the record omitted the VLAREBO art. 21 second-paragraph exclusions and the Annex I footnotes on the historical VLAREM I rubric. Added the art. 21 scope (first paragraph, 1° and 2°) and the five exclusions (version 1494946), Annex I footnotes (1) and (4), and VLAREBO art. 61 (version 1310285) as the operative ten-yearly duty, as on the twin records fixed in wave 18. The classification row itself was re-verified unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. Art. 61 (periodic duty for category B) is archived from 23 February 2017. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215

- inputSha256: `41d14be5f4b45e70e8e60bdf4c182f0611a33ec1b541e8047f4ade2a7640067c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (cited), flemish-vlarebo-2007/p-3aef641f254c64256eea8db5 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215","kind":"reference","title":"VLAREBO Annex I: historical rubric 1.5. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"1.5."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"2° vervolgens periodiek om de tien jaar."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015."}],"actor":{"text":"Installation matching archived rubric 1.5.: Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. The actual installation must match the full historical rubric description.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Annex I applies only to risk installations whose operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°); for operation begun after 31 May 2015 the risk-installation list is column 8 of the DABM classification list (art. 21, first paragraph, 2°), not this historical row. The rubric number is indicative (Annex I footnote (1)); the explanations, remarks and exceptions in the VLAREM I annex 1 rubric description as in force on 31 May 2015 apply correspondingly to this row (Annex I footnote (4)). Legislation referred to in the rubric description (here the decree of 8 May 2009 on the deep subsurface) is read as in force on 31 May 2015 unless stated otherwise (Annex I footnote (2)); that decree is not archived, so its definition stays unverified.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4","e17"]}],"exceptions":[{"text":"VLAREBO art. 21, second paragraph (version in force since 12 February 2024), excludes from the risk-installation concept, for the Soil Decree and VLAREBO: installations closed before 11 February 1946; temporary installations and activities (DABM art. 5.1.1, 11°); mobile or movable installations or activities (DABM art. 5.1.1, 10°); the use of waste for functional paving on existing soil where the waste is clearly distinguishable from the soil material; and installations within soil-remediation works whose remediation-project conformity certificate counts as notification or environmental permit. Such an installation is not a risk installation even if its activity matches this rubric.","evidenceIds":["e8","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years. The operative periodic duty is VLAREBO art. 61 (version in force since 23 February 2017): operators of installations marked B in the Annex I 'Categorie' column carry out an exploratory soil investigation at their own cost on the art. 61 schedule, then periodically every ten years.","evidenceIds":["e1","e2","e3","e4","e5","e15","e16"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 2, row 5 (global row 6); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required: check the first-time schedule in the operative article (art. 61), the art. 64 transfer exemptions, site history and the full VLAREM I rubric text as in force on 31 May 2015, which is not archived here. No generic construction-site obligation is inferred.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w19-fdaa-a and -b) found that the record omitted the VLAREBO art. 21 second-paragraph exclusions and the Annex I footnotes on the historical VLAREM I rubric. Added the art. 21 scope (first paragraph, 1° and 2°) and the five exclusions (version 1494946), Annex I footnotes (1) and (4) and (2), and VLAREBO art. 61 (version 1310285) as the operative ten-yearly duty, as on the twin records fixed in wave 18. The classification row itself was re-verified unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. Art. 61 (periodic duty for category B) is archived from 23 February 2017. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ed9def83-1338-43e6-b900-539fe0271a47

- inputSha256: `9cbf308f19c5c52ef83b17c29201bc764aae08946c4845a76ec3f33c14220034`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e114546b40af6dafc01fc0d3 (context), flemish-vlarebo-2007/p-0bb9f624e3c974ca2b55b4a9 (cited), flemish-vlarebo-2007/p-19ec668b8dd7e3f32ed9153f (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed9def83-1338-43e6-b900-539fe0271a47","kind":"reference","title":"VLAREBO Annex I: historical rubric 42.1. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"42.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"Automobielfabrieken en assemblagebedrijven en fabrieken van automobielmotoren (transportmiddelen, zoals auto's, autobussen, tractoren, opleggers)"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"2° vervolgens periodiek om de twintig jaar."}],"actor":{"text":"Installation matching archived rubric 42.1.: Automobielfabrieken en assemblagebedrijven en fabrieken van automobielmotoren (transportmiddelen, zoals auto's, autobussen, tractoren, opleggers)","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. The actual installation must match the full historical rubric description.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Annex I applies only to risk installations whose operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°); for operation begun after 31 May 2015 the risk-installation list is column 8 of the DABM classification list (art. 21, first paragraph, 2°), not this historical row. The rubric number is indicative (Annex I footnote (1)); the explanations, remarks and exceptions in the VLAREM I annex 1 rubric description as in force on 31 May 2015 apply correspondingly to this row (Annex I footnote (4)).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"VLAREBO art. 21, second paragraph (version in force since 12 February 2024), excludes from the risk-installation concept, for the Soil Decree and VLAREBO: installations closed before 11 February 1946; temporary installations and activities (DABM art. 5.1.1, 11°); mobile or movable installations or activities (DABM art. 5.1.1, 10°); the use of waste for functional paving on existing soil where the waste is clearly distinguishable from the soil material; and installations within soil-remediation works whose remediation-project conformity certificate counts as notification or environmental permit. Such an installation is not a risk installation even if its activity matches this rubric.","evidenceIds":["e8","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years. The operative periodic duty is VLAREBO art. 62 (version in force since 6 December 2026, which keeps the Annex I category A reference and the twenty-year period of the version that applied from 23 February 2017 to 5 December 2026): operators of installations marked A in the Annex I 'Categorie' column carry out an exploratory soil investigation at their own cost on the art. 62 schedule, then periodically every twenty years.","evidenceIds":["e1","e2","e3","e4","e5","e15","e16"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 35, row 1 (global row 753); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required: check the first-time schedule in the operative article (art. 62), the art. 64 transfer exemptions, site history and the full VLAREM I rubric text as in force on 31 May 2015, which is not archived here. No generic construction-site obligation is inferred.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w19-fdaa-a and -b) found that the record omitted the VLAREBO art. 21 second-paragraph exclusions and the Annex I footnotes on the historical VLAREM I rubric. Added the art. 21 scope (first paragraph, 1° and 2°) and the five exclusions (version 1494946), Annex I footnotes (1) and (4), and VLAREBO art. 62 in the version in force since 6 December 2026 (1553778) as the operative twenty-yearly duty, as on the twin records fixed in wave 18. The classification row itself was re-verified unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e15"],"note":"Latest start among the quoted parts: art. 62 of VLAREBO, which sets the periodic duty for category A, is archived in the version from 6 December 2026. The quoted annex I row starts on 1 April 2019 and art. 21 on 12 February 2024. The previous version of art. 62 (23 February 2017 to 5 December 2026) already had the same first investigation dates and twenty-year cycle."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ef94152b-f3af-4198-bba0-ca99287bef19

- inputSha256: `b468b1308de3bc911976a7ffd378c1b61bdbae010e5f218aa0a45df2b9060ddf`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-57d6aa2d8ec269ac464ec189 (context), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (cited), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef94152b-f3af-4198-bba0-ca99287bef19","kind":"reference","title":"VLAREBO Annex I: historical rubric 29.5.8. category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"29.5.8."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichting voor het uitstampen van metalen door middel van springstoffen"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 29.5.8.: Inrichting voor het uitstampen van metalen door middel van springstoffen","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category O for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. The actual installation must match the full historical rubric description.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Annex I applies only to risk installations whose operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°); for operation begun after 31 May 2015 the risk-installation list is column 8 of the DABM classification list (art. 21, first paragraph, 2°), not this historical row. The rubric number is indicative (Annex I footnote (1)); the explanations, remarks and exceptions in the VLAREM I annex 1 rubric description as in force on 31 May 2015 apply correspondingly to this row (Annex I footnote (4)).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"VLAREBO art. 21, second paragraph (version in force since 12 February 2024), excludes from the risk-installation concept, for the Soil Decree and VLAREBO: installations closed before 11 February 1946; temporary installations and activities (DABM art. 5.1.1, 11°); mobile or movable installations or activities (DABM art. 5.1.1, 10°); the use of waste for functional paving on existing soil where the waste is clearly distinguishable from the soil material; and installations within soil-remediation works whose remediation-project conformity certificate counts as notification or environmental permit. Such an installation is not a risk installation even if its activity matches this rubric.","evidenceIds":["e8","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 26, row 74 (global row 643); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required: check the first-time schedule in the operative article (category O has no periodic duty under arts. 61-62), the art. 64 transfer exemptions, site history and the full VLAREM I rubric text as in force on 31 May 2015, which is not archived here. No generic construction-site obligation is inferred.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w19-fdaa-a and -b) found that the record omitted the VLAREBO art. 21 second-paragraph exclusions and the Annex I footnotes on the historical VLAREM I rubric. Added the art. 21 scope (first paragraph, 1° and 2°) and the five exclusions (version 1494946), Annex I footnotes (1) and (4); category O carries no periodic duty under arts. 61-62, as on the twin records fixed in wave 18. The classification row itself was re-verified unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f62dcc4d-c964-417d-a245-760779bbb859

- inputSha256: `5988243b711ab6acdd2e80397bde3ac4113e0b227ba99f6db7d0a80059284e27`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f62dcc4d-c964-417d-a245-760779bbb859","kind":"reference","title":"VLAREBO Annex I: historical rubric 1.1. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"1.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :"}],"actor":{"text":"Installation matching archived rubric 1.1.: Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°; Annex I applies only to those installations). For operations begun after 31 May 2015 the classification is column 8 of the DABM classification list (art. 21, first paragraph, 2°), not this historical row. The actual installation must match the rubric description.","evidenceIds":["e4","e8","e9"]},{"text":"The rubric number is indicative; the explanations, remarks and exceptions in the description of the rubric in the VLAREM I classification list as in force on 31 May 2015 apply to this row (Annex I footnotes (1) and (4)). That historical list is not archived, so those rubric exceptions are unknown here.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"VLAREBO art. 21, second paragraph: for the Soil Decree and VLAREBO the following are not risk installations: 1° installations closed before 11 February 1946; 2° temporary installations and activities (DABM art. 5.1.1, 11°); 3° mobile or movable installations or activities (DABM art. 5.1.1, 10°); 4° the use of waste for a functional paving on top of existing soil where the waste is clearly distinguishable from the soil material; 5° installations within soil remediation works for which the conformity certificate of the (limited) soil remediation project counts as notification or environmental permit.","evidenceIds":["e15","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 2, row 1 (global row 2); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required at transfer: the category B periodic schedule is set by VLAREBO art. 61 (lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a) and the transfer cases without a new investigation by art. 64 (lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad). No generic construction-site obligation is inferred; temporary and mobile installations on a site are excluded by art. 21, second paragraph.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w19-55e7-a and -b) found the art. 21, second paragraph exclusions missing; they were added as exceptions with quotations from art. 21 (version 1494946, from 12 February 2024, the only archived version), art. 21, first paragraph, 1° and 2° was added as the basis of the pre-1 June 2015 condition, Annex I footnotes (1) and (4) were quoted, the unarchived VLAREM I list of 31 May 2015 is marked unknown, and art. 61 and art. 64 are referenced for the schedule and transfer exemptions. Row 1.1., category B and the legend were re-checked in Annex I version 1356683 (from 1 April 2019); no future version of Annex I, art. 21 or art. 61 is archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f6833558-a77e-4aa5-9831-5d8fafef075c

- inputSha256: `be5b0d45423382afbe9e115a7f7bd15ef331116c6cb7811461193aab1a6c8bc5`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-f656a73c5cf267456112483f (context), flemish-vlarebo-2007/p-482caa96ceb70fe7742c87a3 (cited), flemish-vlarebo-2007/p-a357403f827100c18cab4487 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6833558-a77e-4aa5-9831-5d8fafef075c","kind":"financial","title":"VLAREBO: remediation cofinancing eligible works and exclusions","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-482caa96ceb70fe7742c87a3","versionId":"1520628","versionStart":"2025-01-23","quote":"De uitvoering van bodemsaneringswerken komt in aanmerking voor cofinanciering als aan al de volgende voorwaarden voldaan is :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-482caa96ceb70fe7742c87a3","versionId":"1520628","versionStart":"2025-01-23","quote":"1° de bodemsaneringswerken worden uitgevoerd op basis van een bodemsaneringsproject of beperkt bodemsaneringsproject waarvoor de OVAM na 31 mei 2008 een conformiteitsattest heeft afgeleverd;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-482caa96ceb70fe7742c87a3","versionId":"1520628","versionStart":"2025-01-23","quote":"2° de bodemsaneringswerken worden uitgevoerd op kosten van de persoon, vermeld in artikel 54/2, eerste lid;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-482caa96ceb70fe7742c87a3","versionId":"1520628","versionStart":"2025-01-23","quote":"3° de bodemsaneringswerken hebben betrekking op de volgende aard van bodemverontreiniging :"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-482caa96ceb70fe7742c87a3","versionId":"1520628","versionStart":"2025-01-23","quote":"a) een historische bodemverontreiniging waarvoor de OVAM op basis van een beschrijvend bodemonderzoek of een oriënterend en beschrijvend bodemonderzoek heeft beslist dat er sprake is van een ernstige bodemverontreiniging;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-482caa96ceb70fe7742c87a3","versionId":"1520628","versionStart":"2025-01-23","quote":"b) een gemengde bodemverontreiniging waarvoor de OVAM op basis van een beschrijvend bodemonderzoek of een oriënterend en beschrijvend bodemonderzoek heeft beslist dat conform het Bodemdecreet moet worden overgegaan tot bodemsanering."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-482caa96ceb70fe7742c87a3","versionId":"1520628","versionStart":"2025-01-23","quote":"De uitvoering van de bodemsaneringswerken, vermeld in het eerste lid, komt niet in aanmerking voor cofinanciering als de werken betrekking hebben op een van de volgende bodemverontreinigingen :"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-482caa96ceb70fe7742c87a3","versionId":"1520628","versionStart":"2025-01-23","quote":"1° een bodemverontreiniging die het gevolg is van de exploitatie van een tankstation of een gasolietank als vermeld in respectievelijk artikel 2, 3°, of artikel 2, 5°, van het samenwerkingsakkoord van 25 juli 2018 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de uitvoering en financiering van de bodemsanering van tankstations en gasolietanks voor verwarmingsdoeleinden;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-482caa96ceb70fe7742c87a3","versionId":"1520628","versionStart":"2025-01-23","quote":"2° een bodemverontreiniging die het gevolg is van een activiteit waarvoor een bodemsaneringsorganisatie als vermeld in artikel 95, § 1, van het Bodemdecreet, is erkend;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-482caa96ceb70fe7742c87a3","versionId":"1520628","versionStart":"2025-01-23","quote":"3° een bodemverontreiniging waarvan de bodemsaneringswerken al het voorwerp hebben uitgemaakt van cofinanciering als vermeld in dit besluit of van een andere financiële tegemoetkoming van een overheidsinstantie voor dezelfde kosten als de kosten die op basis van artikel 54/4 in aanmerking komen voor cofinanciering."}],"actor":{"text":"Person under article 54/2 first paragraph","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"action":{"text":"Works must be carried out at applicant cost, under a project whose conformity certificate OVAM delivered after 31 May 2008, and concern qualifying historical serious or mixed contamination requiring remediation.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"exceptions":[{"text":"Specified fuel station/heating gasoil tank contamination; activity with recognised remediation organisation; already cofinanced works or same eligible costs receiving another public financial contribution.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Unreviewed research from archived Codex version 1520628. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 54/3 of VLAREBO. The amending decree, with any transitional rule for pending applications, is not archived. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-c13565f3000b6ac114f8a196 (cited by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-9e899ce8-d7f2-432d-868b-54ae9a513844)

```text
B
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
26.2.
Opslagplaatsen voor lijmen en niet voor consumptie bestemde gelatine, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 10 ton
A
26.3.
Inrichtingen voor de productie van gelatine en osseïne met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
```

### flemish-vlarebo-2007 p-01a9e18589a3176ed5a71227 (cited by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-9e899ce8-d7f2-432d-868b-54ae9a513844)

```text
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
Rubriek27. LUCIFERS, TOORTSEN EN ANALOGE PRODUCTEN
27.1.
Inrichtingen voor het vervaardigen van lucifers, toortsen en analoge producten
```

### flemish-vlarebo-2007 p-9f7513715f9a14aa43a23a8e (cited by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e)

```text
O
Rubriek28. MEST OF MESTSTOFFEN
28.1.
Kunstmest, waaronder verstaan elke speciaal vervaardigde één of meer mineralen bevattende stof die wordt aangebracht ter bevordering van de gewasgroei, andere dan dierlijke mest
a)
Productie van fosfaatmeststoffen, superfosfaten, fosforzuren en technische fosfaten met een geïnstalleerde totale drijfkracht van:
1°
5 kW tot en met 200 kW
A
2°
meer dan 200 kW
B
b)
Productie van stikstofmeststoffen met een geïnstalleerde totale drijfkracht van:
1°
5 kW tot en met 200 kW
A
2°
meer dan 200 kW
B
```

### flemish-vlarebo-2007 p-016b0e140bfb2035e850a47b (context by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e)

```text
c)
Productie van samengestelde meststoffen met een geïnstalleerde totale drijfkracht van:
1°
5 kW tot en met 200 kW
A
2°
meer dan 200 kW
B
d)
Productie verbonden aan of aanverwant met deze van de subrubrieken a), b) of c) die wegens hun speciaal of afwijkend karakter er niet mee kunnen gelijkgesteld worden met een geïnstalleerde totale drijfkracht van:
1°
5 kW tot en met 200 kW
A
2°
meer dan 200 kW
B
28.3.
Inrichtingen waar dierlijke mest bewerkt of verwerkt wordt, met uitzondering van de installaties voor de bewerking en/of verwerking van dierlijke mest zoals bedoeld in de rubrieken 9.3 tot en met 9.8, met een bewerkings- of verwerkingscapaciteit op jaarbasis van:
b)
1.000 ton tot en met 25.000 ton mest
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-8e6e16e6-d1a0-4b73-834f-d776835a5935, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106, lk-d0d3230a-93fc-4d61-af26-68042c0197e9, lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215, lk-ed9def83-1338-43e6-b900-539fe0271a47, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-f62dcc4d-c964-417d-a245-760779bbb859)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-8e6e16e6-d1a0-4b73-834f-d776835a5935, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106, lk-d0d3230a-93fc-4d61-af26-68042c0197e9, lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215, lk-ed9def83-1338-43e6-b900-539fe0271a47, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-f62dcc4d-c964-417d-a245-760779bbb859)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (cited by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-8e6e16e6-d1a0-4b73-834f-d776835a5935, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106, lk-d0d3230a-93fc-4d61-af26-68042c0197e9, lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215, lk-ed9def83-1338-43e6-b900-539fe0271a47, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-f62dcc4d-c964-417d-a245-760779bbb859)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-8e6e16e6-d1a0-4b73-834f-d776835a5935, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106, lk-d0d3230a-93fc-4d61-af26-68042c0197e9, lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215, lk-ed9def83-1338-43e6-b900-539fe0271a47, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-f62dcc4d-c964-417d-a245-760779bbb859)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-8e6e16e6-d1a0-4b73-834f-d776835a5935, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106, lk-d0d3230a-93fc-4d61-af26-68042c0197e9, lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215, lk-ed9def83-1338-43e6-b900-539fe0271a47, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-f62dcc4d-c964-417d-a245-760779bbb859)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-8e6e16e6-d1a0-4b73-834f-d776835a5935, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-c127ceea-166a-42a6-9518-e5dc3d65e106, lk-d0d3230a-93fc-4d61-af26-68042c0197e9, lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215, lk-ed9def83-1338-43e6-b900-539fe0271a47, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-f62dcc4d-c964-417d-a245-760779bbb859)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-8787ca72-6e5b-46a3-928e-f9467b5b474e, lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd, lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-b36ac06a44a7fc0b04408e1b (context by lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd)

```text
B,I
2)
monostortplaats voor gevaarlijke afvalstoffen
B,I
3)
monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
B,I
4)
Ondergrondse opslagplaats voor gevaarlijke afvalstoffen
B,I
2.3.7.
Opslag, behandeling en verwijdering van baggerspecie met uitzondering van het ter plaatse uitspreiden van niet-verontreinigde ruimingsspecie
a)
monostortplaatsen voor baggerspecie en/of ruimingsspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur
A,I
c)
opslag van sub a) bedoelde baggerspecie en/of ruimingsspecie in afwachting van behandeling
A,I
d)
mechanische, fysisch-chemische en/of biologische behandeling van sub a) bedoelde baggerspecie en/of ruimingsspecie
```

### flemish-vlarebo-2007 p-75a3705da6fb6336f7edd42d (cited by lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd)

```text
A,I
2.3.9.
Installaties voor de verwijdering van niet-gevaarlijke afvalstoffen, met een capaciteit van meer dan 50 ton per dag, met uitzondering van de installaties, vermeld in 2.4.3, a), i en ii.
A
2.3.11.
Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:
a)
geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval;
A,I
b)
een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd;
A,I
2.4.
Afvalbeheer in het kader van industriële emissies
2.4.1.
De verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten:
a)
biologische behandeling;
b)
fysisch-chemische behandeling;
```

### flemish-vlarebo-2007 p-e0b513b80139d5c91fff9601 (context by lk-87b478c4-8d8a-4821-bb54-b398eaaa42bd)

```text
c)
mengen of vermengen voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
d)
herverpakking voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
e)
terugwinning/regeneratie van oplosmiddelen;
f)
recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen;
g)
regeneratie van zuren of basen;
h)
terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan;
i)
terugwinning van bestanddelen uit katalysatoren;
j)
herraffinage van olie en ander hergebruik van olie;
k)
opslag in waterbekkens.
B
2.4.2.
```

### flemish-vlarebo-2007 p-068d7820ee369a04e469000a (context by lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
3°
van meer dan 50 m3/h
B
4.
voor de behandeling van afvalwater aangevoerd via openbare riolen en/of collectoren met een zuiveringscapaciteit :
3°
met een capaciteit van 500 tot 100.000 inwonerequivalenten
O
4°
met een capaciteit van 100.000 inwonerequivalenten of meer
A
6.
onafhankelijk geëxploiteerde installaties voor de behandeling van industrieel afvalwater ten dienste van een of meer activiteiten, aangeduid met een “R” in de zevende kolom van deze lijst, met een capaciteit van 10.000 m3 per dag of meer
A
7.
Een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van de indelingslijst van Vlarem I, bijlage I dd 20/09/2013
A
Rubriek 4. BEDEKKINGSMIDDELEN (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
4.1.
Inrichtingen voor de productie van lak, verf, drukinkten en/of pigmenten alsmede voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarebo-2007 p-d94f80cf0710c7d5819ef11b (cited by lk-88716755-3149-41ac-a093-3d06318d9cfb)

```text
2°
meer dan 10 kW tot en met 200 kW
B,I
3°
meer dan 200 kW
B,I
4.2
Inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling
B
4.3.
Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen
a)
Inrichtingen voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsmede inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
1°
i)
5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
ii)
5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied
A
```

### flemish-vlarebo-2007 p-014329f0bb5614ce959f38b0 (context by lk-88716755-3149-41ac-a093-3d06318d9cfb)

```text
2°
i)
meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
ii)
meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied
A
3°
meer dan 200 kW
A
b)
Inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen, met een geïnstalleerde totale drijfkracht van:
1)
i)
5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
ii)
5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied
A
2)
```

### flemish-vlarebo-2007 p-4b62adab5e717eb82d53e244 (cited by lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-8e6e16e6-d1a0-4b73-834f-d776835a5935, lk-c127ceea-166a-42a6-9518-e5dc3d65e106, lk-d0d3230a-93fc-4d61-af26-68042c0197e9, lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215, lk-ed9def83-1338-43e6-b900-539fe0271a47, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-f62dcc4d-c964-417d-a245-760779bbb859)

```text
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (cited by lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-8e6e16e6-d1a0-4b73-834f-d776835a5935, lk-c127ceea-166a-42a6-9518-e5dc3d65e106, lk-d0d3230a-93fc-4d61-af26-68042c0197e9, lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215, lk-ed9def83-1338-43e6-b900-539fe0271a47, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-f62dcc4d-c964-417d-a245-760779bbb859)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 4. BEDEKKINGSMIDDELEN (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
4.1. Inrichtingen voor de productie van lak, verf, drukinkten en/of pigmenten alsmede voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
2° meer dan 10 kW tot en met 200 kW B, I
3° meer dan 200 kW B, I
4.2 Inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling B
4.3. Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen
a) Inrichtingen voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsmede inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
1° i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
2° i) meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
3° meer dan 200 kW A
b) Inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen, met een geïnstalleerde totale drijfkracht van:
1) i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
```

### flemish-vlarebo-2007 p-a5a6deb19383915e82380568 (cited by lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-8e6e16e6-d1a0-4b73-834f-d776835a5935)

```text
2) i) meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
3) meer dan 200 kW A
c) Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen, andere dan onder sub a) en sub b) bedoelde inrichtingen met een geïnstalleerde totale drijfkracht van:
1) i) 5 kW tot en met 25 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 10 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
2) i) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) meer dan 10 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
3) meer dan 200 kW A
4.4. Inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen bedekt met bedekkingsmiddelen, wanneer het inwendig volume van de ovens groter is dan 0,25 m3 A
4.5. Opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen met uitzondering van deze bedoeld in rubrieken 17 en 48. A
4.6. De oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven, reinigen of impregneren, met een verbruikscapaciteit van meer dan 150 kg organisch oplosmiddel per uur, of meer dan 200 ton per jaar. B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context by lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-8e6e16e6-d1a0-4b73-834f-d776835a5935, lk-d0d3230a-93fc-4d61-af26-68042c0197e9, lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (cited by lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-8e6e16e6-d1a0-4b73-834f-d776835a5935, lk-d0d3230a-93fc-4d61-af26-68042c0197e9, lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context by lk-88716755-3149-41ac-a093-3d06318d9cfb, lk-8e6e16e6-d1a0-4b73-834f-d776835a5935, lk-d0d3230a-93fc-4d61-af26-68042c0197e9, lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-73f4066aabe0c68c1915ab42 (context by lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
A
15.3.
Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.5, met gebruik van meer dan:
1°
10 schouwputten of hefbruggen, wanneer de inrichting volledig is gelegen in een industriegebied
A
2°
4 schouwputten of hefbruggen, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub 1° vermelde industriegebied
A
15.5.
STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN
A
15.6.
Het al dan niet overdekt stallen van geaccidenteerde voertuigen van:
1°
maximaal 25 geaccidenteerde voertuigen
A
2°
meer dan 25 geaccidenteerde voertuigen
B
```

### flemish-vlarebo-2007 p-667a627ee408a6e85ee980a6 (cited by lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
Rubriek 16. GASSEN
16.1.
De productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
b)
Overige (dan gasrafinaderijen), met een productiecapaciteit van:
3°
meer dan 100 Nm³/h
B,I
Rubriek 17. GEVAARLIJKE PRODUCTEN
17.2.
Industriële activiteiten en opslagplaatsen met risico's van zware ongevallen (EU-richtlijn 96/82/EG van 9 december 1996 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken) :
17.2.1.
inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 2, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]
B
17.2.2.
VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 3, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]
B
17.3.
Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten.
Voor de toepassing van deze rubriek worden als "gevaarlijke producten" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM
```

### flemish-vlarebo-2007 p-7b077a657b0a9a711f186c18 (cited by lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
17.3.1.
Inrichtingen voor de industriële productie van zeer giftige, giftige, zeer licht ontvlambare, licht ontvlambare, ontplofbare of milieugevaarlijke stoffen met een jaarcapaciteit:
1°
tot en met 10 ton
A
2°
van meer dan 10 ton
B
17.3.2.
Inrichtingen voor de opslag voor zeer giftige, giftige en ontplofbare stoffen met uitzondering van deze bedoeld onder rubriek 48, met een opslagcapaciteit van:
2°
meer dan 100 kg tot en met 1 ton
A
3°
meer dan 1 ton
B
17.3.3.
Opslagplaatsen voor oxiderende, schadelijke, corrosieve en irriterende stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2°
a)
```

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (context by lk-8c5ae707-74cb-48f1-8681-eab8a2ae8b64, lk-8e6e16e6-d1a0-4b73-834f-d776835a5935, lk-c127ceea-166a-42a6-9518-e5dc3d65e106, lk-d0d3230a-93fc-4d61-af26-68042c0197e9, lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215, lk-ed9def83-1338-43e6-b900-539fe0271a47, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-f62dcc4d-c964-417d-a245-760779bbb859)

```text
B
2.4.2. De verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
a) niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur; A
b) gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag. B
2.4.3. a) de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
1° biologische behandeling; A
2° fysisch-chemische behandeling; A
3° voorbehandeling van afval voor verbranding of meeverbranding; A
4° behandeling van slakken en as; B
5° behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan. B
b) nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
(Als de behandeling van het afval beperkt blijft tot anaërobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
1° biologische behandeling; A
2° voorbehandeling van afval voor verbranding of meeverbranding; A
3° behandeling van slakken en as; B
4° behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan. B
2.4.4. Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen. B
2.4.5. Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat. B
2.4.6. Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton. B
2.4.7. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag. A
```

### flemish-vlarebo-2007 p-bebc3d888a9c61ad817d7a90 (context by lk-8e6e16e6-d1a0-4b73-834f-d776835a5935)

```text
i)
meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
ii)
meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied
A
3)
meer dan 200 kW
A
c)
Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen, andere dan onder sub a) en sub b) bedoelde inrichtingen met een geïnstalleerde totale drijfkracht van:
1)
i)
5 kW tot en met 25 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
ii)
5 kW tot en met 10 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied
A
2)
i)
```

### flemish-vlarebo-2007 p-fe1280d007e83e5ce2779b9e (cited by lk-8e6e16e6-d1a0-4b73-834f-d776835a5935)

```text
meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
ii)
meer dan 10 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied
A
3)
meer dan 200 kW
A
4.4.
Inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen bedekt met bedekkingsmiddelen, wanneer het inwendig volume van de ovens groter is dan 0,25 m3
A
4.5.
Opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen met uitzondering van deze bedoeld in rubrieken 17 en 48.
A
4.6.
De oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven, reinigen of impregneren, met een verbruikscapaciteit van meer dan 150 kg organisch oplosmiddel per uur, of meer dan 200 ton per jaar.
B
Rubriek 5. PESTICIDEN (biociden en gewasbeschermingsmiddelen)
5.1.
Inrichtingen voor het bereiden of het formuleren van pesticiden, andere dan die, vermeld in rubriek 5.4
```

### flemish-vlarebo-2007 p-cf622d7d058916cb5ee273a9 (context by lk-8e6e16e6-d1a0-4b73-834f-d776835a5935)

```text
B
5.2.
Inrichtingen voor het verpakken van pesticiden
B
5.3.
Opslagplaatsen, met uitzondering van die, vermeld in rubrieken 17 en 48, voor pesticiden van:
1°
b)
meer dan 1 ton tot en met 2 ton
A
2°
meer dan 2 ton
A
5.4.
Productie van pesticiden met een jaarcapaciteit:
1°
tot en met 30.000 ton
B
2°
meer dan 30.000 ton
```

### flemish-vlarebo-2007 p-8c970f8239eebca5fe51c974 (context by lk-8e6e16e6-d1a0-4b73-834f-d776835a5935)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 7. CHEMICALIËN (zie ook rubrieken 17 en 20.4)
7.1 Niet elders ingedeelde inrichtingen, voor de productie of behandeling van organische of anorganische chemicaliën waarbij, gebruik gemaakt wordt van:
• alkylering
• aminering met ammoniak
• carbonylering
• condensatie
• dehydrogenering
• verestering
• halogenering en fabricage van halogenen
• hydrogenering
• hydrolyse
• oxidatie
• polymerisatie
• ontzwaveling, synthese en omzetting van zwavelhoudende verbindingen
• nitrering en synthese van stikstofhoudende verbindingen
```

### flemish-vlarebo-2007 p-c738070ec088542e20539abf (cited by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
meer dan 10.000 kg tot en met 50.000 kg wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 1.000 kg tot en met 50.000 kg, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
meer dan 50.000 kg
B
17.3.4.
Opslagplaatsen voor zeer licht ontvlambare en licht ontvlambare vloeistoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2°
a)
bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag
1)
meer dan 1 000 l tot en met 30 000 l wanneer de inrichting volledig is gelegen in een industriegebied
A
2)
meer dan 500 l tot en met 30 000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3)
```

### flemish-vlarebo-2007 p-33fe09129896e671a9323da2 (context by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
meer dan 30 000 l
B
b)
bij uitsluitend bovengrondse opslag
1)
meer dan 1 000 l tot en met 30 000 l wanneer de inrichting volledig is gelegen in een industriegebied
O
2)
meer dan 500 l tot en met 30 000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
3)
meer dan 30 000 l
A
17.3.5.
Opslagplaatsen voor ontvlambare vloeistoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2°
a)
meer dan 5 000 l tot en met 100 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag
A
b)
```

### flemish-vlarebo-2007 p-0b564fa0820959decd886341 (context by lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
O
2°
cementklinkers in draaiovens met een productiecapaciteit van meer dan 500 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag
O
3°
kalk of het calcineren van dolomiet of magnesiet, in draaiovens met een productiecapaciteit van meer dan 50 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag
O
4°
magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag
O
30.4.
Asfaltbetoncentrales
A
30.5.
Inrichtingen voor het verwerken van vrij asbest
B
30.6.
Inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
2.
meer dan 10 kW tot en met 200 kW
```

### flemish-vlarebo-2007 p-e6a6b51961651870335f8bc3 (cited by lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
A
3.
meer dan 200 kW
B
30.9.
Steenbakkerijen
O
Rubriek 32. ONTSPANNINGSINRICHTINGEN EN SCHIETSTANDEN
32.7.
Schietstanden
2°
voor kleiduifschieten met vuurwapens
O
3°
voor vuurwapens, uitgezonderd paintball shooting en kleiduifschieten
O
Rubriek33. PAPIER (papierdeeg, papier, karton en soortgelijke materialen)
33.1.
De fabricage, in industriële installaties, van papierpulp uit hout of uit andere vezelstoffen
O
```

### flemish-vlarebo-2007 p-b294012d1bf4cfa391bfff1b (context by lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
33.2.
Papier- en kartonfabrieken:
a)
Vervaardigen van papier met minder dan 15 % as van kraft-liner en edele verpakkingen en/of van tissues met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
a)
```

### flemish-vlarebo-2007 p-4c26cbbf4b8071721c8ef43e (cited by lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-ef94152b-f3af-4198-bba0-ca99287bef19)

```text
meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
c)
meer dan 5.000 l
B
29.5.8.
Inrichting voor het uitstampen van metalen door middel van springstoffen
O
29.5.9.
Installaties voor de verwerking van ferrometalen door:
-
warmwalsen;
-
koudwalsen van vlakke platen;
-
smeden met hamers;
-
het aanbrengen van deklagen van gesmolten metaal;
met een productiecapaciteit van 100.000 ton per jaar of meer.
B
```

### flemish-vlarebo-2007 p-e4eade3c2e83b957d11b808d (cited by lk-93fe33b2-6e29-4891-b425-b574fc979746, lk-ef94152b-f3af-4198-bba0-ca99287bef19)

```text
29.5.10.
Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2°
Overige:
a)
tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden;
O
b)
meer dan 0,2 MW.
A
Rubriek30. MINERALE INDUSTRIE (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.2.
De productie van:
1°
voorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :
b)
meer dan 10 kW tot en met 200 kW
O
c)
meer dan 200 kW
```

### flemish-vlarebo-2007 p-e78024e88973c006c6f50e9b (context by lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
A
3°
alsmede- voor andere toepassingsmogelijkheden van asbest- met een gebruik van:
a)
minder dan 100 ton per jaar
O
b)
100 ton per jaar en meer
A
20.3.4.
De fabricage van glas:
1°
de fabricage van glas, met inbegrip van installaties voor de fabricage van glasvezels,
met een smeltcapaciteit per dag van:
a)
4 ton tot en met 20 ton
O
b)
meer dan 20 ton
A
```

### flemish-vlarebo-2007 p-2427ff72d41cb373a2815a98 (cited by lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
2°
installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer.
A
20.3.5.
Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:
a)
een totaal geïnstalleerde drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt
A
b)
meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
A
3°
a)
meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt
A
b)
meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
```

### flemish-vlarebo-2007 p-49187057208961b4566085e9 (cited by lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
A
b)
een productiecapaciteit in gewicht van meer dan 75 ton per dag
A
c)
een ovencapaciteit van meer dan 4 m3 en met een plaatsingsdichtheid per oven van meer dan 300 kg/m3
A
20.3.8.
Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt
A
20.4.
Chemische industrie (zie ook rubriek 7)
20.4.1.
Chemische inrichtingen voor de productie van alkenen, alkeenderivaten, monomeren en polymeren, niet begrepen in rubriek 7.3):
1°
met een productiecapaciteit van minder dan 10 ton per jaar
A,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
```

### flemish-vlarebo-2007 p-8d5f231af0e1173990f091ea (context by lk-93fe33b2-6e29-4891-b425-b574fc979746)

```text
20.4.2.
Chemische inrichtingen voor de fabricage van organische tussenproducten, niet begrepen in rubriek 7:
1°
met een productiecapaciteit van minder dan 10 ton per jaar
B,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
20.4.3.
Inrichtingen voor de fabricage van anorganische chemische basisproducten, niet begrepen in rubriek 7:
1°
met een productiecapaciteit van minder dan 10 ton per jaar
B,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
20.5.
Diverse industrieën: Inrichtingen voor de chemische fabricage van papierpap met een productiecapaciteit van:
1°
1.000 ton tot en met 25.000 ton per jaar
```

### flemish-vlarebo-2007 p-0178266e854de0f1dfe6a67a (context by lk-9e899ce8-d7f2-432d-868b-54ae9a513844)

```text
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
Rubriek26. LIJMEN EN NIET VOOR CONSUMPTIE BESTEMDE GELATINE
26.1.
Inrichtingen voor het bereiden van lijmen met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
```

### flemish-vlarebo-2007 p-3aef641f254c64256eea8db5 (cited by lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133, lk-d0d3230a-93fc-4d61-af26-68042c0197e9, lk-d51349c2-0acb-4fcc-ab76-850a2ff2b215)

```text
A
2.1.3.
Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo.
1°
met een capaciteit van maximaal 10.000 m3
O
2°
met een capaciteit van meer dan 10.000 m3
A
2.2
Opslag en nuttige toepassing van afvalstoffen
2.2.1.
Opslag en sortering van:
a)
inerte afvalstoffen
A
b)
selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (containerpark).
Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen
A
```

### flemish-vlarebo-2007 p-c46ec4e4f05399fc1732b2a6 (context by lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
c)
niet gevaarlijke afvalstoffen bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw en sloopafval, met een opslagcapaciteit van:
1°
maximaal 100 ton
A
2°
meer dan 100 ton
B
d)
andere niet gevaarlijke afvalstoffen, met een opslagcapaciteit van :
1°
maximaal 100 ton
A
2°
meer dan 100 ton
A
e)
gevaarlijke afvalstoffen, uitgezonderd de in subrubriek 2.2.1, b) ingedeelde inrichtingen, met een opslagcapaciteit van:
2°
meer dan 1 ton voor afvalstoffen andere dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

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

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-9ffa8263-0bfb-45b5-aa76-f21f2c1e5133)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-vlarebo-2007 p-65bea184d5d14c0141525a99 (context by lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
behandeling van slakken en as;
B
5°
behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan.
B
b)
nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
(Als de behandeling van het afval beperkt blijft tot anaërobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
1°
biologische behandeling;
A
2°
voorbehandeling van afval voor verbranding of meeverbranding;
A
3°
behandeling van slakken en as;
B
4°
behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan.
B
```

### flemish-vlarebo-2007 p-6c42be50ae432ae1e943743f (cited by lk-c127ceea-166a-42a6-9518-e5dc3d65e106)

```text
2.4.4.
Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen.
B
2.4.5.
Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat.
B
2.4.6.
Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton.
B
2.4.7.
De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag.
A
Rubriek 3. AFVALWATER EN KOELWATER
3.6.
Afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijhorende slibproductie:
3.
voor de behandeling van bedrijfsafvalwater dat al of niet één of meer van de in bijlage 2C bij titel I van het VLAREM bedoelde gevaarlijke stoffen bevat in concentraties hoger dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van titel II van het Vlarem, met uitzondering van de in rubriek 3.6.5 ingedeelde inrichtingen, met een effluent:
2°
van meer dan 5 m3/h tot en met 50 m3/h
A
```

### flemish-vlarebo-2007 p-e114546b40af6dafc01fc0d3 (context by lk-ed9def83-1338-43e6-b900-539fe0271a47)

```text
Productie van viscose (cellulosenatriumxanthogenaat) voor vezels, filamentgaren, film, sponsen, kunstdarmen, enzovoort, alsook installaties voor het produceren en bewerken van celstof met een geïnstalleerde totale drijfkracht van :
1°
a)
5 kW tot en met 200 kW, als de inrichting volledig ligt in een industriegebied
A
b)
5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
A
2°
a)
meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt
B
b)
meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt
B
3°
a)
meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt
B
b)
```

### flemish-vlarebo-2007 p-0bb9f624e3c974ca2b55b4a9 (cited by lk-ed9def83-1338-43e6-b900-539fe0271a47)

```text
meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
B
41.10.
De voorbehandeling (zoals wassen, bleken, merceriseren) of het verven van textielvezels of textiel met een verwerkingscapaciteit van meer dan 10 ton per dag
B
41.11.
Installaties voor het produceren en bewerken van celstof met een productiecapaciteit van 100 ton per dag en meer.
B
Rubriek42. TRANSPORTMIDDELENFABRIEKEN
42.1.
Automobielfabrieken en assemblagebedrijven en fabrieken van automobielmotoren (transportmiddelen, zoals auto's, autobussen, tractoren, opleggers)
A
42.2.
Scheepswerven
42.2.1
Scheepswerven
A
42.2.2
Installaties voor het bouwen van, en het verven of de verwijdering van verf van schepen met een capaciteit voor schepen van 100 m lang of langer.
Er kan een overlapping zijn met subrubriek 42.2.1.
```

### flemish-vlarebo-2007 p-19ec668b8dd7e3f32ed9153f (context by lk-ed9def83-1338-43e6-b900-539fe0271a47)

```text
A
42.3.
Installaties voor de bouw en reparatie van luchtvaartuigen
A
42.4.
Inrichtingen voor het vervaardigen en assembleren van rijwielen en motorrijwielen met een geïnstalleerde totale drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
```

### flemish-vlarebo-2007 p-3cd2049d10a34e66593de49b (context by lk-ed9def83-1338-43e6-b900-539fe0271a47)

```text
29.5.8. Inrichting voor het uitstampen van metalen door middel van springstoffen O
29.5.9. Installaties voor de verwerking van ferrometalen door:
- warmwalsen;
- koudwalsen van vlakke platen;
- smeden met hamers;
- het aanbrengen van deklagen van gesmolten metaal;
met een productiecapaciteit van 100.000 ton per jaar of meer. B
29.5.10. Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2° Overige:
a) tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden; O
b) meer dan 0,2 MW. A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (cited by lk-ed9def83-1338-43e6-b900-539fe0271a47)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (context by lk-ed9def83-1338-43e6-b900-539fe0271a47)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-57d6aa2d8ec269ac464ec189 (context by lk-ef94152b-f3af-4198-bba0-ca99287bef19)

```text
2)
10 l tot en met 300 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
b)
1)
meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied
B
2)
meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
c)
meer dan 5.000 l
B
2°
andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
b)
1)
meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied
B
2)
```

### flemish-vlarebo-2007 p-f656a73c5cf267456112483f (context by lk-f6833558-a77e-4aa5-9831-5d8fafef075c)

```text
De volgende personen komen in aanmerking voor cofinanciering :
1° de eigenaar van de grond waarop de bodemverontreiniging tot stand gekomen is, op voorwaarde dat hij vóór 1 juni 2008 eigenaar van de grond is geworden;
2° een vroegere eigenaar van de grond waarop de bodemverontreiniging tot stand gekomen is, op voorwaarde dat hij vóór 1 juni 2008 eigenaar van de grond is geworden en mits voldaan is aan één van de volgende voorwaarden :
a) als het gaat om een risicogrond : hij heeft in de hoedanigheid van eigenaar-overdrager van die grond jegens de OVAM de verbintenis aangegaan tot uitvoering van bodemsaneringswerken voor die bodemverontreiniging;
b) als het gaat om een niet-risicogrond : hij voert de bodemsaneringswerken uit waartoe hij verplicht is krachtens het Bodemdecreet;
3° de eigenaar die na 31 maart 2019 de grond waarop de bodemverontreiniging tot stand gekomen is, heeft verworven van een eigenaar als vermeld in punt 1° en 2°, die met toepassing van het tweede lid, 1° tot en met 3°, niet van cofinanciering uitgesloten is, als hij overeenkomstig het Bodemdecreet en dit besluit tegenover de OVAM de verbintenis is aangegaan tot uitvoering van de bodemsaneringswerken voor die bodemverontreiniging;
4° de eigenaar die bij beslissing of van rechtswege vrijgesteld is van saneringsplicht.
De volgende eigenaars, vermeld in het eerste lid, komen niet in aanmerking voor cofinanciering :
1° ...;
2° de eigenaar die zelf of van wie de rechtsvoorganger de bodemverontreiniging heeft veroorzaakt minder dan dertig jaar voor de datum van ontvangst van de ontvankelijke aanvraag tot cofinanciering;
3° de eigenaar ten laste van wie een proces-verbaal of een verslag van vaststelling werd opgesteld wegens schending van het Bodemdecreet of dit besluit;
4° de eigenaar die als onderneming niet voldoet aan de voorwaarden voor de-minimissteunverlening.
```

### flemish-vlarebo-2007 p-482caa96ceb70fe7742c87a3 (cited by lk-f6833558-a77e-4aa5-9831-5d8fafef075c)

```text
De uitvoering van bodemsaneringswerken komt in aanmerking voor cofinanciering als aan al de volgende voorwaarden voldaan is :
1° de bodemsaneringswerken worden uitgevoerd op basis van een bodemsaneringsproject of beperkt bodemsaneringsproject waarvoor de OVAM na 31 mei 2008 een conformiteitsattest heeft afgeleverd;
2° de bodemsaneringswerken worden uitgevoerd op kosten van de persoon, vermeld in artikel 54/2, eerste lid;
3° de bodemsaneringswerken hebben betrekking op de volgende aard van bodemverontreiniging :
a) een historische bodemverontreiniging waarvoor de OVAM op basis van een beschrijvend bodemonderzoek of een oriënterend en beschrijvend bodemonderzoek heeft beslist dat er sprake is van een ernstige bodemverontreiniging;
b) een gemengde bodemverontreiniging waarvoor de OVAM op basis van een beschrijvend bodemonderzoek of een oriënterend en beschrijvend bodemonderzoek heeft beslist dat conform het Bodemdecreet moet worden overgegaan tot bodemsanering.
De uitvoering van de bodemsaneringswerken, vermeld in het eerste lid, komt niet in aanmerking voor cofinanciering als de werken betrekking hebben op een van de volgende bodemverontreinigingen :
1° een bodemverontreiniging die het gevolg is van de exploitatie van een tankstation of een gasolietank als vermeld in respectievelijk artikel 2, 3°, of artikel 2, 5°, van het samenwerkingsakkoord van 25 juli 2018 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de uitvoering en financiering van de bodemsanering van tankstations en gasolietanks voor verwarmingsdoeleinden;
2° een bodemverontreiniging die het gevolg is van een activiteit waarvoor een bodemsaneringsorganisatie als vermeld in artikel 95, § 1, van het Bodemdecreet, is erkend;
3° een bodemverontreiniging waarvan de bodemsaneringswerken al het voorwerp hebben uitgemaakt van cofinanciering als vermeld in dit besluit of van een andere financiële tegemoetkoming van een overheidsinstantie voor dezelfde kosten als de kosten die op basis van artikel 54/4 in aanmerking komen voor cofinanciering.
```

### flemish-vlarebo-2007 p-a357403f827100c18cab4487 (context by lk-f6833558-a77e-4aa5-9831-5d8fafef075c)

```text
De minister stelt het percentage van de cofinanciering vast.
Het percentage van de cofinanciering bedraagt minimaal 20 % en maximaal 80 %.
De minister kan in het percentage van de cofinanciering variëren naargelang de begunstigde al dan niet een onderneming of van saneringsplicht vrijgesteld is.
```

