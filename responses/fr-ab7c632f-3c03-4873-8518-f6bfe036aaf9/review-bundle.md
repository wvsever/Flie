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
  "seconds": 11.2,
  "detail": "run by the remote factory executor at 9de208526f0dba115128471d08f089577621b602"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.0,
  "detail": "run by the remote factory executor at 9de208526f0dba115128471d08f089577621b602"
 }
]
```

## lk-1241ac74-12bd-45b8-9241-925e1d39cefe

- inputSha256: `932e6147a5620fd8c5879da4517a8b32f05680061b9502163e0f91d21bbacfa6`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-5f83ff6dde1a5a1aef8be61f (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (cited), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-f9c84475edb48ed67ae4e308 (context), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (cited), flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1241ac74-12bd-45b8-9241-925e1d39cefe","kind":"reference","title":"VLAREBO Annex I: historical rubric 15.5. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"15.5."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-8321c7c4196dfeb5727f7fc3","versionId":"1540305","versionStart":"2014-10-04","quote":"15.5. STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN A"}],"actor":{"text":"Installation described by historical rubric 15.5. (STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN)","evidenceIds":["e1","e2","e3","e4","e5","e15"]},"action":{"text":"Archived Annex I assigns category A.","evidenceIds":["e1","e2","e3","e4","e5","e15"]},"conditions":[{"text":"Operation began before 1 June 2015. Match actual installation, historical definitions and applicable exceptions.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015. The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Legend: exploratory soil investigation on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1356683. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check the operative schedule (Articles 61–62 as applicable), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred.","LR5 improvement 2026-12-25: lk-7016b71a-2f4a-42a2-af92-000000000125, which stated the same Annex I rubric 15.5 category A row from the per-rubric Codex item version 1540305 (from 2014-10-04, no end date), was merged into this record; its quotation is carried over as e15. The stated rule and its dates did not change."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019. The footnotes are quoted from an annex version of 1 February 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000125","evidenceIds":["e1","e2","e3","e15"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000125 stated the same VLAREBO Annex I rubric 15.5 category A row from the per-rubric Codex item version 1540305 (from 2014-10-04), whose row text and category match the Annex I table version 1356683 quoted here; merged into this record."}]}
```

## lk-22b74778-e2a3-425f-87ce-714a2eecdfad

- inputSha256: `946af8cc6904d31778ba78d46ddce85550665066e6475d7945832c6aa090dc1a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-bebc3d888a9c61ad817d7a90 (context), flemish-vlarebo-2007/p-fe1280d007e83e5ce2779b9e (cited), flemish-vlarebo-2007/p-cf622d7d058916cb5ee273a9 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-a5a6deb19383915e82380568 (cited), flemish-vlarebo-2007/p-8c970f8239eebca5fe51c974 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22b74778-e2a3-425f-87ce-714a2eecdfad","kind":"reference","title":"VLAREBO Annex I: historical rubric 4.5. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fe1280d007e83e5ce2779b9e","versionId":"1356683","versionStart":"2019-04-01","quote":"4.5."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fe1280d007e83e5ce2779b9e","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen met uitzondering van deze bedoeld in rubrieken 17 en 48."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-fe1280d007e83e5ce2779b9e","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-a5a6deb19383915e82380568","versionId":"1540435","versionStart":"2016-02-01","quote":"4.5. Opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen met uitzondering van deze bedoeld in rubrieken 17 en 48. A"}],"actor":{"text":"Installation matching archived rubric 4.5.: Opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen met uitzondering van deze bedoeld in rubrieken 17 en 48.","evidenceIds":["e1","e2","e3","e4","e5","e15"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5","e15"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015. The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"quantities":[{"text":"More than 10 tonnes of coating products in storage.","evidenceIds":["e2","e15"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 5, row 25 (global row 204); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check the operative schedule (Articles 61–62 as applicable), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred.","LR5 improvement 2026-12-25: lk-7016b71a-2f4a-42a2-af92-000000000151, which stated the same Annex I rubric 4.5 category A row from the per-rubric Codex item version 1540435 (from 2016-02-01, no end date), was merged into this record; its quotation is carried over as e15. Its quantity (more than 10 t) is now stated under quantities. The stated rule and its dates did not change."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000151","evidenceIds":["e1","e2","e3","e15"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000151 stated the same VLAREBO Annex I rubric 4.5 category A row from the per-rubric Codex item version 1540435 (from 2016-02-01), whose row text and category match the Annex I table version 1356683 quoted here; merged into this record."}]}
```

## lk-3ddbbc43-882d-403f-af80-dec29ca41aa3

- inputSha256: `26429df790b82d166f8064cd8e3f00be6e8bbad88855ae5ddc945500346c463a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-b0d81a38f446dbdf23d2c5c4 (context), flemish-vlarebo-2007/p-5f83ff6dde1a5a1aef8be61f (cited), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (cited), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-f9c84475edb48ed67ae4e308 (context), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (cited), flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3ddbbc43-882d-403f-af80-dec29ca41aa3","kind":"reference","title":"VLAREBO Annex I: historical rubric 15.2. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-5f83ff6dde1a5a1aef8be61f","versionId":"1356683","versionStart":"2019-04-01","quote":"15.2."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-5f83ff6dde1a5a1aef8be61f","versionId":"1356683","versionStart":"2019-04-01","quote":"Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-8321c7c4196dfeb5727f7fc3","versionId":"1540305","versionStart":"2014-10-04","quote":"15.2. Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5 A"}],"actor":{"text":"Installation matching archived rubric 15.2.: Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5","evidenceIds":["e1","e2","e3","e4","e5","e15"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5","e15"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 13, row 1 (global row 329); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred.","The archive passage containing the category A token is separate from the rubric-description passage. The consolidated Codex table row confirms A for rubric 15.2; retain the split-passage provenance and check row association independently.","LR5 improvement 2026-12-25: lk-7016b71a-2f4a-42a2-af92-000000000123, which stated the same Annex I rubric 15.2 category A row from the per-rubric Codex item version 1540305 (from 2014-10-04, no end date), was merged into this record; its quotation is carried over as e15. The stated rule and its dates did not change."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000123","evidenceIds":["e1","e2","e3","e15"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000123 stated the same VLAREBO Annex I rubric 15.2 category A row from the per-rubric Codex item version 1540305 (from 2014-10-04), whose row text and category match the Annex I table version 1356683 quoted here; merged into this record."}]}
```

## lk-6cdacea7-f4b5-4295-a551-03a72101e339

- inputSha256: `38638562863b295af320d4c99b290d08a820c72e1724207b8fb1b858e7e36a41`
- dependencyDigests: `{"lk-be0d4e74-5566-4289-8279-f42201c4ea8a": "254ab1051b184d602afd92c7ef198e7168dd06e346fc9f0e1845c3f9dd85e263"}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (cited), flemish-vlarem-ii-1995/p-898beabcb97888fa6bf65810 (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6cdacea7-f4b5-4295-a551-03a72101e339","kind":"obligation","title":"VLAREM II annex 5.17.2, point 6, third and fourth paragraphs (version from 1 January 2025): in derogation from the former-annex rule, double-walled tanks built before 1 January 2025 meet the rules on monitored penetrations below liquid level from the first general inspection after 1 January 2026, or a bund is provided instead; private heating-oil tanks with a content of less than 5,000 kg need not meet the rules on monitored penetrations below liquid level","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"In afwijking van het vorige lid voldoen dubbelwandige houders die vóór 1 januari 2025 gebouwd zijn, vanaf het eerstvolgende algemene onderzoek na 1 januari 2026 aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau. Als alternatief voor het bewaakt uitvoeren van doorboringen onder het vloeistofniveau kan in een inkuiping voorzien worden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Particuliere stookolietanks met een inhoud van minder dan 5000 kilogram hoeven niet te voldoen aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau."}],"actor":{"text":"Operator of a double-walled fixed tank built before 1 January 2025 to which annex 5.17.2 applies, and the expert who carries out its general inspection.","evidenceIds":["e5"]},"action":{"text":"From the first general inspection after 1 January 2026, the tank meets the annex 5.17.2 rules on monitored penetrations below liquid level, or a bund is provided instead.","evidenceIds":["e5"]},"conditions":[{"text":"Point 1 (general part) of annex 5.17.2, quoted as context: in double-walled tanks all connections go through the roof or top; where a connection below liquid level is unavoidable it must be a monitored penetration, built double-walled with the interspace connected to the tank's or a separate leak-detection system, with an alarm signal and automatic closing of the valve in the suction line when a leak is detected.","evidenceIds":["e2"]},{"text":"Applies only to double-walled tanks built before 1 January 2025, in derogation from the rule that such tanks meet the annex as it applied before that date.","evidenceIds":["e5"]}],"exceptions":[{"text":"Instead of making penetrations below liquid level monitored, a bund (inkuiping) may be provided.","evidenceIds":["e5"]},{"text":"Private heating-oil tanks with a content of less than 5,000 kg need not meet the rules on monitored penetrations below liquid level.","evidenceIds":["e6"]}],"timing":[{"text":"From the first general inspection after 1 January 2026; annex version from 1 January 2025.","evidenceIds":["e5","e1"]}],"quantities":[{"text":"Private heating-oil tanks: content of less than 5,000 kg.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists annex 5.17.2 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","e2 is quoted from point 1 (general part) of annex 5.17.2, not from point 6; it gives the substantive rule on monitored penetrations to which the point 6 catch-up and exemption refer. What a 'general inspection' (algemeen onderzoek) is, and when it falls due, follow from the articles of the chapter that applies to the tank, not read for this record. The fourth paragraph of point 6 does not say whether the private-tank exemption is limited to tanks built before 1 January 2025.","LR5 improvement 2026-12-25 (split from lk-da062a5b-217d-495e-bd77-e7b61fcb953d, itself split from lk-d5855840-ce1c-4a09-8096-9120c0e0c765): after blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (finding f1 each, package lp-e1cf630e6654f8a995556405), this record states only the point 6 catch-up for double-walled tanks built before 1 January 2025 with the bund alternative and the private heating-oil exemption; the point 1 rule that openings and connections of private heating-oil tanks under 5,000 kg are placed above the maximum fuel level belongs to the annex version for tanks built from 1 January 2025 and is stated in lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-da062a5b-217d-495e-bd77-e7b61fcb953d","evidenceIds":["e5","e6"],"note":"Atomic successor: point 6 catch-up of monitored penetrations for double-walled tanks built before 2025, with the bund alternative and the private heating-oil exemption."},{"type":"EXCEPTION_TO","target":"lk-be0d4e74-5566-4289-8279-f42201c4ea8a","evidenceIds":["e5"],"note":"'In afwijking van het vorige lid': derogates from the rule that tanks built before 1 January 2025 meet the former annex."}]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000123

- inputSha256: `4c50a4fe0c067742470456606adf978b089fc4e68b37d51ef3ca750c858bd603`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-f9c84475edb48ed67ae4e308 (context), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (cited), flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000123","kind":"reference","title":"VLAREBO Annex I (pre-June 2015) 15.2 motor vehicle workshop","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8321c7c4196dfeb5727f7fc3","versionId":"1540305","versionStart":"2014-10-04","quote":"15.2. Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5 A"}],"actor":{"text":"Motor vehicle maintenance, repair and inspection workshops including bodywork, other than rubrics 15.3 and 15.5.","evidenceIds":["e1"]},"action":{"text":"Category A.","evidenceIds":["e1"]},"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","LR5 improvement 2026-12-24: two blind Opus reviews (claude-w25-rev-a f1, claude-w25-rev-b f1) found that ACTIVE record lk-3ddbbc43-882d-403f-af80-dec29ca41aa3 states the same Annex I rubric 15.2 category A row from Codex item version 1356683, with the art. 21 conditions and exclusions. That row reads word for word as quoted here. A merge into lk-3ddbbc43-882d-403f-af80-dec29ca41aa3 needs a MERGED_FROM back-edge on that record, which this improvement could not add; until the merge, use lk-3ddbbc43-882d-403f-af80-dec29ca41aa3 for the rule and do not count both records.","LR5 improvement 2026-12-25: merged into lk-3ddbbc43-882d-403f-af80-dec29ca41aa3, which states the same row with the art. 21 scope and exclusions and now also carries this record's quotation. This record keeps its original text, evidence and history and is no longer the current statement; use lk-3ddbbc43-882d-403f-af80-dec29ca41aa3."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex table of contents lists a single version of Annex I rubric 15 (04/10/2014 - ..., version 1540305) with no end date and no later or future version. The archived Codex item version 1356683 (from 2019-04-01, no end date), which holds the Annex I table, gives the quoted row word for word. Chapter 5 (arts. 22 to 29) of the archived decree of 16 October 2026 amends VLAREBO arts. 62, 135, 137, 140, 155, 211 and 212 and inserts arts. 157/1 and 157/2, not Annex I. Amending acts that are not archived were not read."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"MERGED","reason":"Duplicate: lk-3ddbbc43-882d-403f-af80-dec29ca41aa3 states the same VLAREBO Annex I rubric 15.2 category A row (identical row text in the Annex I table version 1356683 and in the per-rubric Codex item version 1540305 quoted here), with the art. 21 scope, exclusions and Annex I footnotes (1) and (4). This record is kept as history.","successorIds":["lk-3ddbbc43-882d-403f-af80-dec29ca41aa3"]}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000125

- inputSha256: `49a7bc005208fafd44da52cbea17399fe768536ff4e1b8089a27f55caabcc591`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-f9c84475edb48ed67ae4e308 (context), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (cited), flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000125","kind":"reference","title":"VLAREBO Annex I (pre-June 2015) 15.5 standard garages and body shops","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8321c7c4196dfeb5727f7fc3","versionId":"1540305","versionStart":"2014-10-04","quote":"15.5. STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN A"}],"actor":{"text":"Standard garages and vehicle body shops.","evidenceIds":["e1"]},"action":{"text":"Category A.","evidenceIds":["e1"]},"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","LR5 improvement 2026-12-24: two blind Opus reviews (claude-w25-rev-a f1, claude-w25-rev-b f1) found that ACTIVE record lk-1241ac74-12bd-45b8-9241-925e1d39cefe states the same Annex I rubric 15.5 category A row from Codex item version 1356683, with the art. 21 conditions and exclusions. That row reads word for word as quoted here. A merge into lk-1241ac74-12bd-45b8-9241-925e1d39cefe needs a MERGED_FROM back-edge on that record, which this improvement could not add; until the merge, use lk-1241ac74-12bd-45b8-9241-925e1d39cefe for the rule and do not count both records.","LR5 improvement 2026-12-25: merged into lk-1241ac74-12bd-45b8-9241-925e1d39cefe, which states the same row with the art. 21 scope and exclusions and now also carries this record's quotation. This record keeps its original text, evidence and history and is no longer the current statement; use lk-1241ac74-12bd-45b8-9241-925e1d39cefe."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex table of contents lists a single version of Annex I rubric 15 (04/10/2014 - ..., version 1540305) with no end date and no later or future version. The archived Codex item version 1356683 (from 2019-04-01, no end date), which holds the Annex I table, gives the quoted row word for word. Chapter 5 (arts. 22 to 29) of the archived decree of 16 October 2026 amends VLAREBO arts. 62, 135, 137, 140, 155, 211 and 212 and inserts arts. 157/1 and 157/2, not Annex I. Amending acts that are not archived were not read."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"MERGED","reason":"Duplicate: lk-1241ac74-12bd-45b8-9241-925e1d39cefe states the same VLAREBO Annex I rubric 15.5 category A row (identical row text in the Annex I table version 1356683 and in the per-rubric Codex item version 1540305 quoted here), with the art. 21 scope, exclusions and Annex I footnotes (1) and (4). This record is kept as history.","successorIds":["lk-1241ac74-12bd-45b8-9241-925e1d39cefe"]}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000151

- inputSha256: `c6aa751e00952c6a525409563e0b04d12802ede7fed3cdeb8fea89d442a2fd1a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-a5a6deb19383915e82380568 (cited), flemish-vlarebo-2007/p-8c970f8239eebca5fe51c974 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000151","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 4.5 coating product storage","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-a5a6deb19383915e82380568","versionId":"1540435","versionStart":"2016-02-01","quote":"4.5. Opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen met uitzondering van deze bedoeld in rubrieken 17 en 48. A"}],"actor":{"text":"Storage of coating products excluding rubrics 17 and 48.","evidenceIds":["e1"]},"action":{"text":"Category A above the specified capacity.","evidenceIds":["e1"]},"quantities":[{"text":"Above 10 t.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","LR5 improvement 2026-12-25: merged into lk-22b74778-e2a3-425f-87ce-714a2eecdfad, which states the same row with the art. 21 scope and exclusions and now also carries this record's quotation. This record keeps its original text, evidence and history and is no longer the current statement; use lk-22b74778-e2a3-425f-87ce-714a2eecdfad."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"MERGED","reason":"Duplicate: lk-22b74778-e2a3-425f-87ce-714a2eecdfad states the same VLAREBO Annex I rubric 4.5 category A row (identical row text in the Annex I table version 1356683 and in the per-rubric Codex item version 1540435 quoted here), with the art. 21 scope, exclusions and Annex I footnotes (1) and (4). This record is kept as history.","successorIds":["lk-22b74778-e2a3-425f-87ce-714a2eecdfad"]}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000155

- inputSha256: `b7ed1140531ddefa41b77f3e7c8a67208de803bf5b7841c5b316c9b89d83f03d`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-53228315dbd0623d232b9063 (context), flemish-vlarebo-2007/p-9307f8c796479e4404f603f6 (cited), flemish-vlarebo-2007/p-c3c879e7379c29d925ec6f5b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000155","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 20.3.8 gypsum processing","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9307f8c796479e4404f603f6","versionId":"1540441","versionStart":"2016-02-01","quote":"20.3.8. Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt A"}],"actor":{"text":"Drying or calcining gypsum or making plasterboard and other gypsum products with combustion units.","evidenceIds":["e1"]},"action":{"text":"Category A above stated thermal input.","evidenceIds":["e1"]},"quantities":[{"text":"Above 20 MW.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","LR5 improvement 2026-12-25: two Opus final reviews (claude-w25-rev-a f1, claude-w25-rev-b f1) found that ACTIVE record lk-889cc951-4068-4c77-9e38-0c8090998d9d states the same Annex I rubric 20.3.8 category A row from the Annex I table version 1356683; that row reads word for word as quoted here. The merge needs a MERGED_FROM back-edge on lk-889cc951-4068-4c77-9e38-0c8090998d9d, which is outside this package; until it is merged, do not count both records. lk-889cc951-4068-4c77-9e38-0c8090998d9d does not yet state the art. 21 exclusions summarised in this record's applicability guard."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479

- inputSha256: `bbc0db444312d6dd11e1e41a46938bcc3a168bc6a93ddd88c300d4f3fdf6fa38`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-da0bde13ea778195a906182b (context), flemish-vlarem-ii-1995/p-b963a2e0f165614e34f7f6c2 (cited), flemish-vlarem-ii-1995/p-724aea24b1ab0d0541fd04fe (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context), flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context), flemish-vlarem-ii-1995/p-6b334ae5b20e77d351934b0b (context), flemish-vlarem-ii-1995/p-77878aa4724510438b539c7d (cited), flemish-vlarem-ii-1995/p-5ef71edd6efdaf71a703d209 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479","kind":"obligation","title":"VLAREM II annex 5.17.2, point 2.3.1 (construction control after a change of destination of a built tank, version from 1 January 2025, which by annex point 6 applies to tanks built from 1 January 2025; unless otherwise provided, a tank built before that date meets annex 5.17.2 as it applied before 1 January 2025, which is not archived, so what applies to such a tank stays unknown): where a tank was originally not classified and had no control of the built tank at construction, or no construction control was requested for a classified tank, and the operator wants to use it as a classified tank, or where the necessary documents are missing, the expert may still carry out a construction control under a code of good practice, as set out in points 2.1 and 2.2, judging whether an incomplete construction file suffices; a construction control that follows filling with another liquid than the one the tank was designed for is likewise carried out under points 2.1 and 2.2; such a control ends in a report approving or rejecting the tank, an approved tank gets a new identification plate under point 4.3 referring to the control, and if the builder is unknown the operator provides that plate himself without the builder's name and mark","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Als een houder oorspronkelijk niet ingedeeld was en geen controle op de gebouwde houder onderging bij de constructie of er geen controle op de bouw is aangevraagd voor een ingedeelde houder en als de exploitant die wil inzetten als ingedeelde\nhouder of als de noodzakelijke documenten ontbreken, kan de deskundige alsnog overgaan tot een controle op de bouw conform een code van goede praktijk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"De controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2. Als het uitvoeringsdossier onvolledig is, is het aan de deskundige om te oordelen of de verkregen informatie volstaat om de houder te beoordelen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Als een houder een controle op de bouw ondergaat ten gevolge van vulling met een andere vloeistof dan die waarvoor hij is ontworpen, zal die controle uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Na een dergelijke controle op de bouw wordt een verslag opgesteld met de goedkeuring of de afkeuring van de houder. De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw. Als de constructeur niet bekend is, zorgt de exploitant zelf voor een kenplaat conform de eisen onder punt 4.3, met uitzondering van een verwijzing naar de naam en het merkteken van de constructeur."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77878aa4724510438b539c7d","versionStart":"2025-01-01","quote":"9° een houder kan niet worden gevuld met een andere vloeistof dan een vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegde deskundige is bewezen dat die houder daarvoor geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit."}],"actor":{"text":"The expert (who may carry out the control and writes the report) and the operator of the tank (who wants to use it as a classified tank and, if the builder is unknown, provides the identification plate).","evidenceIds":["e2","e5"]},"action":{"text":"The expert may still carry out a construction control under a code of good practice, as set out in points 2.1 and 2.2, and judges whether an incomplete construction file gives enough information; after the control a report approves or rejects the tank, an approved tank gets a new identification plate under point 4.3 referring to the control, and where the builder is unknown the operator provides that plate himself.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"The tank was originally not classified and had no control of the built tank at construction, or no construction control was requested for a classified tank, and the operator wants to use it as a classified tank; or the necessary documents are missing.","evidenceIds":["e2"]},{"text":"Third paragraph: a construction control that a tank undergoes because it is filled with another liquid than the one it was designed for is carried out as set out in points 2.1 and 2.2. The paragraph says how such a control is done, not when it is required; for section 5.6.1 tanks, art. 5.6.1.1.10, first subparagraph, 8° (version from 1 January 2025) provides that a tank cannot be filled with another liquid than the one it was designed for unless an examination under annex 5.17.2 by an environmental expert in the discipline tanks for gases or dangerous substances, or by a competent expert, has shown that the tank is suitable and the installation meets the decree. For section 5.17.4 tanks, art. 5.17.4.1.16, first subparagraph, 9° (version from 1 January 2025) contains the same rule: a tank cannot be filled with another liquid than one it was designed for unless an examination under annex 5.17.2 by such an expert has shown that the tank is suitable for it and that the installation meets the decree.","evidenceIds":["e4","e8","e9"]},{"text":"The annex in this version applies to tanks built from 1 January 2025; unless otherwise provided, tanks built before that date meet annex 5.17.2 as it applied before 1 January 2025 (annex point 6).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. The later archived Codex copies of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and flemish-vlarem-ii-1995-codex-2026-12-13) show annex 5.17.2 under the same heading 'BIJLAGE 5.17.2. (vanaf 2025-01-01)' with identical text, and their table of contents lists it as '5.17.2. (01/01/2025 - ...)'. Art. 68 of the archived Flemish government decree of 6 September 2024 (flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06, Codex text) replaces annex 5.17.2 by annex 1 to that decree, and its art. 72 makes the decree enter into force on 1 January 2025. The Belgian Official Gazette texts were not read, and an amendment after 13 December 2026 was not checked.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them. Point 1 of the annex defines the expert ('deskundige') as a competent expert or an environmental expert in the discipline tanks for gases and dangerous substances recognised in the applicable (sub)domains (read, not quoted).","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Annex point 6 limits this version to tanks built from 1 January 2025; the former annex that governs older tanks is not in the archived text, so what it requires was not read.","Art. 5.6.1.1.10, first subparagraph, 8° (section 5.6.1 tanks) and art. 5.17.4.1.16, first subparagraph, 9° (section 5.17.4 tanks) are quoted; whether chapter 6.5 contains a similar rule was not read for this proposition.","LR5 improvement 2026-12-24: split from lk-c4a7a0d1-dacc-4925-92ed-e8df3afcac24, which joined points 2.3.1 and 2.3.2 of annex 5.17.2 (different triggers and consequences); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. The different-liquid paragraph is now stated as a rule on how the control is carried out, not as a separate ground for a late control, and the operative rule of art. 5.6.1.1.10, first subparagraph, 8° is added.","LR5 improvement 2026-12-24: the currency limitation on annex 5.17.2 now states what the archived Codex copies of 10 and 13 December 2026 and the replacing decree of 6 September 2024 (art. 68 and 72) show, instead of saying that force was not verified (finding f1 of the final review claude-w25-rev-b, package lp-c84c9135b785a91176efd59a).","LR5 improvement 2026-12-25: after blind Opus initial reviews claude-w25-rev-a (findings f1, f2) and claude-w25-rev-b (finding f1), package lp-e1cf630e6654f8a995556405, the title now states that this annex version applies to tanks built from 1 January 2025 (annex point 6, e6) and that for older tanks the former annex, not archived, applies unless otherwise provided (e7); the parallel different-liquid rule of art. 5.17.4.1.16, first subparagraph, 9° for section 5.17.4 tanks is added (e9).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c4a7a0d1-dacc-4925-92ed-e8df3afcac24","evidenceIds":["e2","e5"],"note":"Atomic successor: annex 5.17.2, point 2.3.1 (construction control after a change of destination)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e6","e8","e9"],"note":"Start of the archived Codex Vlaanderen version of annex 5.17.2, shown in its own heading (the archive labels the passage Art. 6.5.7.2), and of Art. 5.6.1.1.10 and Art. 5.17.4.1.16. Point 6 limits this version of the annex to tanks built from that date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-bf16207c-ecb7-474a-a97b-111ca3df459a

- inputSha256: `f75a1958404b74d4f03e2fb30f8d67902f5fb729a7a9fd1516610d9efe7fc5e4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2adbd23d3881a754c05b052d (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (cited), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (context), flemish-dabm-decree-1995/p-726c8a726f96d8ab662d07fe (context), flemish-dabm-decree-1995/p-3ba4554a7fab5e107f0d3313 (cited), flemish-dabm-decree-1995/p-291f56bf02cf85c506305669 (context), flemish-dabm-decree-1995/p-84e5359dabbc4990780a137a (context), flemish-dabm-decree-1995/p-6a099354249c1d25f63e3842 (cited), flemish-dabm-decree-1995/p-9fc061322dd01a0afa67f13e (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-bf16207c-ecb7-474a-a97b-111ca3df459a","kind":"threshold","title":"VLAREM II annex 1, rubric 50 (version from 3 November 2026; the archived version from 26 September 2027 has the same rubric 50 row): a store of de-icing salt (strooizout) of more than 20 tonnes, other than stores of rubric 48 (sea-port transit stores), is a class 2 installation; under DABM art. 5.2.1, § 6, the operation or change of a classified installation or activity of the first or second class needs an environmental permit, and that permit concerns the classified installation or activity of which the store is part","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0c16efa622a21cc35d4efaa5","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-6a099354249c1d25f63e3842","versionStart":"2017-02-23","quote":"In voorkomend geval omvat een ingedeelde inrichting of activiteit van de eerste klasse ook alle inrichtingen of activiteiten van de tweede en de derde klasse die samen op de locatie worden geëxploiteerd."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-9fc061322dd01a0afa67f13e","versionStart":"2017-02-23","quote":"§ 4. Een ingedeelde inrichting of activiteit is van de tweede klasse als ze bestaat uit minstens één inrichting of activiteit die van de tweede klasse is, maar geen inrichting of activiteit omvat die van de eerste klasse is."}],"actor":{"text":"The operator of a de-icing salt store, for example a road contractor or depot holding salt for winter maintenance.","evidenceIds":["e1"]},"action":{"text":"A store of more than 20 tonnes of de-icing salt is a class 2 installation (rubric 50). The operation or change of the classified installation or activity of which it is part needs an environmental permit (DABM art. 5.2.1, § 6, first subparagraph). That classified installation or activity is of the second class if it has at least one class 2 installation and no class 1 installation (§ 4); where it is of the first class, it also includes the second- and third-class installations operated together at the location (§ 3).","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Stores of rubric 48 (sea-port and harbour transit stores) are excluded from rubric 50.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 20 tonnes of de-icing salt: class 2.","evidenceIds":["e1"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubrics 46 to 56.2 are quoted from the annex 1 version headed 'Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)'. The later version from 26 September 2027 is archived (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, Codex version 1517813); in it the rubric 50 row reads word for word as the row quoted here ('opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton'), with class 2 and code A, so the archived texts show no change to rubric 50 on that date. Whether the archived versions are in force was not verified against the Belgian Official Gazette, and later amendments were not checked.","Only the description and the class are read from each row; the further columns (codes such as W, T, N, M, A, B, O) were not interpreted. The permit consequence follows from DABM art. 5.2.1, § 6 (archived DABM text, version from 23 February 2017), not from the annex row; art. 6 of the decree of 25 April 2014 on the environmental permit, to which § 6 refers, was not read for this record.","No lower class is listed for 20 tonnes or less; whether such stores fall under another rubric was not checked.","Sectoral conditions for de-icing salt stores (if any in part 5) were not read.","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","LR5 improvement 2026-12-25: after blind Opus initial reviews claude-w25-rev-a (findings f1, f2) and claude-w25-rev-b (finding f1), package lp-e1cf630e6654f8a995556405, the permit consequence is now sourced from DABM art. 5.2.1, § 6, first subparagraph (e2), and §§ 3 and 4 (e3, e4) state that the permit concerns the classified installation or activity as a whole; the unsourced class statement was removed, and the note that the version from 26 September 2027 is not archived was wrong: that version keeps rubric 50 unchanged, so the title no longer ends the rule on 25 September 2027.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-da062a5b-217d-495e-bd77-e7b61fcb953d

- inputSha256: `a590c688c6d291eb75bb762e39c61dd2afa2e22a94b5c2f03902cb742b0e77d6`
- dependencyDigests: `{"lk-be0d4e74-5566-4289-8279-f42201c4ea8a": "254ab1051b184d602afd92c7ef198e7168dd06e346fc9f0e1845c3f9dd85e263"}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (cited), flemish-vlarem-ii-1995/p-898beabcb97888fa6bf65810 (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da062a5b-217d-495e-bd77-e7b61fcb953d","kind":"obligation","title":"VLAREM II annex 5.17.2, point 6, third and fourth paragraphs, with point 1 (version from 1 January 2025): in derogation from the former-annex rule, double-walled tanks built before 1 January 2025 meet the rules on monitored penetrations below liquid level from the first general inspection after 1 January 2026, or a bund is provided instead; private heating-oil tanks under 5,000 kg need not meet the monitored-penetration rules, and point 1 requires all their openings and connections to be placed above the maximum fuel level, except for above-ground tanks serving heating installations without suction, such as stoves","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"In afwijking van het vorige lid voldoen dubbelwandige houders die vóór 1 januari 2025 gebouwd zijn, vanaf het eerstvolgende algemene onderzoek na 1 januari 2026 aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau. Als alternatief voor het bewaakt uitvoeren van doorboringen onder het vloeistofniveau kan in een inkuiping voorzien worden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Particuliere stookolietanks met een inhoud van minder dan 5000 kilogram hoeven niet te voldoen aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels."}],"actor":{"text":"Operator of a double-walled fixed tank built before 1 January 2025 to which annex 5.17.2 applies, and the expert who carries out its general inspection.","evidenceIds":["e5"]},"action":{"text":"From the first general inspection after 1 January 2026, the tank meets the annex 5.17.2 rules on monitored penetrations below liquid level, or a bund is provided instead.","evidenceIds":["e5"]},"conditions":[{"text":"Point 1 (general part) of annex 5.17.2, quoted as context: in double-walled tanks all connections go through the roof or top; where a connection below liquid level is unavoidable it must be a monitored penetration, built double-walled with the interspace connected to the tank's or a separate leak-detection system, with an alarm signal and automatic closing of the valve in the suction line when a leak is detected.","evidenceIds":["e2"]},{"text":"Applies only to double-walled tanks built before 1 January 2025, in derogation from the rule that such tanks meet the annex as it applied before that date.","evidenceIds":["e5"]}],"exceptions":[{"text":"Instead of making penetrations below liquid level monitored, a bund (inkuiping) may be provided.","evidenceIds":["e5"]},{"text":"Private heating-oil tanks with a content of less than 5,000 kg need not meet the rules on monitored penetrations below liquid level; point 1 of the annex separately requires all openings and connections of such tanks to be placed above the maximum level of the stored fuel, except for above-ground tanks serving heating installations without suction, such as stoves.","evidenceIds":["e6","e8"]}],"timing":[{"text":"From the first general inspection after 1 January 2026; annex version from 1 January 2025.","evidenceIds":["e5","e1"]}],"quantities":[{"text":"Private heating-oil tanks: content of less than 5,000 kg.","evidenceIds":["e6","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists annex 5.17.2 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","e2 and e8 are quoted from point 1 (general part) of annex 5.17.2, not from point 6; they give the substantive rules to which the point 6 catch-up and exemption refer. What a 'general inspection' (algemeen onderzoek) is, and when it falls due, follow from the articles of the chapter that applies to the tank, not read for this record. The fourth paragraph of point 6 does not say whether the private-tank exemption is limited to tanks built before 1 January 2025.","LR5 improvement 2026-12-24 (split from lk-d5855840-ce1c-4a09-8096-9120c0e0c765): this record states the double-walled catch-up and the private heating-oil exemption only, now with the point 1 rule that openings of such private tanks are above the maximum fuel level (e8).","LR5 improvement 2026-12-25: split into lk-6cdacea7-f4b5-4295-a551-03a72101e339 (point 6 catch-up with the bund alternative and the private heating-oil exemption) and lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5 (point 1 rule on openings and connections of private heating-oil tanks, tanks built from 1 January 2025); this record keeps its original text, evidence and history and is no longer the current statement.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d5855840-ce1c-4a09-8096-9120c0e0c765","evidenceIds":["e5","e6"],"note":"Atomic successor: catch-up of monitored penetrations for double-walled tanks built before 2025, with the bund alternative and the private heating-oil exemption."},{"type":"EXCEPTION_TO","target":"lk-be0d4e74-5566-4289-8279-f42201c4ea8a","evidenceIds":["e5"],"note":"'In afwijking van het vorige lid': derogates from the rule that tanks built before 1 January 2025 meet the former annex."}],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the point 6 catch-up for double-walled tanks built before 1 January 2025 (with the bund alternative and the private heating-oil exemption) and the separate point 1 construction rule on openings of private heating-oil tanks under 5,000 kg, which applies to tanks built from 1 January 2025; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-e1cf630e6654f8a995556405) asked for a split. Original meaning and history are kept.","successorIds":["lk-6cdacea7-f4b5-4295-a551-03a72101e339","lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5"]}}
```

## lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5

- inputSha256: `8322a465300a108fa8554d747f42c67a269d5fc1d87d07019ce2a84cd6b8b5a5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (cited), flemish-vlarem-ii-1995/p-898beabcb97888fa6bf65810 (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5","kind":"obligation","title":"VLAREM II annex 5.17.2, point 1 (version from 1 January 2025, which by annex point 6 applies to tanks built from 1 January 2025): all openings and connections of a private heating-oil tank with a content of less than 5,000 kg are placed above the maximum level of the stored fuel, except for above-ground tanks serving heating installations without suction, such as stoves","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025."}],"actor":{"text":"Not named: the sentence is in the passive voice. It is one of the construction rules of point 1 of annex 5.17.2, which much of the annex addresses to tank builders and to the experts who control construction.","evidenceIds":["e2"]},"action":{"text":"All openings and connections of the tank are placed above the maximum level of the stored fuel.","evidenceIds":["e2"]},"conditions":[{"text":"Private heating-oil tank (particuliere stookolietank) with a content of less than 5,000 kg.","evidenceIds":["e2"]},{"text":"This version of the annex applies to tanks built from 1 January 2025; unless otherwise provided, tanks built before that date meet annex 5.17.2 as it applied before 1 January 2025, which is not archived, so whether this rule applied to them stays unknown.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Above-ground tanks serving heating installations without suction, such as stoves.","evidenceIds":["e2"]}],"timing":[{"text":"Annex version from 1 January 2025; tanks built from 1 January 2025.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"Content of less than 5,000 kg.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists annex 5.17.2 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","For heating-oil tanks within the scope of chapter 6.5, art. 6.5.1.4 (version from 1 March 2009) sets a rule in nearly the same words without the 5,000 kg limit; it is stated in lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20 and was not re-examined here. How the two provisions relate for a given tank was not determined.","LR5 improvement 2026-12-25 (split from lk-da062a5b-217d-495e-bd77-e7b61fcb953d): after blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (finding f1 each, package lp-e1cf630e6654f8a995556405), the point 1 rule on openings and connections of private heating-oil tanks, which that record joined to the point 6 catch-up and exemption for tanks built before 1 January 2025, is stated here on its own and bounded to tanks built from 1 January 2025; the catch-up and exemption are stated in lk-6cdacea7-f4b5-4295-a551-03a72101e339.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-da062a5b-217d-495e-bd77-e7b61fcb953d","evidenceIds":["e2"],"note":"Atomic successor: annex 5.17.2, point 1 rule on openings and connections of private heating-oil tanks under 5,000 kg above the maximum fuel level (tanks built from 1 January 2025)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-5f83ff6dde1a5a1aef8be61f (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

```text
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
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
Rubriek 15. GARAGES, PARKEERPLAATSEN EN HERSTELLINGSWERKPLAATSEN VOOR MOTORVOERTUIGEN
15.2.
Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5
```

### flemish-vlarebo-2007 p-73f4066aabe0c68c1915ab42 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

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

### flemish-vlarebo-2007 p-667a627ee408a6e85ee980a6 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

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

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-22b74778-e2a3-425f-87ce-714a2eecdfad, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-22b74778-e2a3-425f-87ce-714a2eecdfad, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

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

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-22b74778-e2a3-425f-87ce-714a2eecdfad, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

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

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-22b74778-e2a3-425f-87ce-714a2eecdfad, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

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

### flemish-vlarebo-2007 p-4b62adab5e717eb82d53e244 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-22b74778-e2a3-425f-87ce-714a2eecdfad, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

```text
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-22b74778-e2a3-425f-87ce-714a2eecdfad, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3, lk-7016b71a-2f4a-42a2-af92-000000000151)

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

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-22b74778-e2a3-425f-87ce-714a2eecdfad, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-22b74778-e2a3-425f-87ce-714a2eecdfad, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-22b74778-e2a3-425f-87ce-714a2eecdfad, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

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

### flemish-vlarebo-2007 p-f9c84475edb48ed67ae4e308 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3, lk-7016b71a-2f4a-42a2-af92-000000000123, lk-7016b71a-2f4a-42a2-af92-000000000125)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 14. FOTOGRAFISCHE PRODUCTEN
14. Fotografische producten (lichtgevoelige films, platen papier, enz.).
Inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-8321c7c4196dfeb5727f7fc3 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3, lk-7016b71a-2f4a-42a2-af92-000000000123, lk-7016b71a-2f4a-42a2-af92-000000000125)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 15. GARAGES, PARKEERPLAATSEN EN HERSTELLINGSWERKPLAATSEN VOOR MOTORVOERTUIGEN
15.2. Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5 A
15.3. Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.5, met gebruik van meer dan:
1° 10 schouwputten of hefbruggen, wanneer de inrichting volledig is gelegen in een industriegebied A
2° 4 schouwputten of hefbruggen, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub 1° vermelde industriegebied A
15.5. STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN A
15.6. Het al dan niet overdekt stallen van geaccidenteerde voertuigen van:
1° maximaal 25 geaccidenteerde voertuigen A
2° meer dan 25 geaccidenteerde voertuigen B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-0d986d75fe995ccf0ddf52a2 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3, lk-7016b71a-2f4a-42a2-af92-000000000123, lk-7016b71a-2f4a-42a2-af92-000000000125)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 17. GEVAARLIJKE PRODUCTEN
17.2. Industriële activiteiten en opslagplaatsen met risico's van zware ongevallen (EU-richtlijn 96/82/EG van 9 december 1996 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken) :
17.2.1. inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 2, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...] B
17.2.2. VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 3, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...] B
17.3. Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten.
Voor de toepassing van deze rubriek worden als "gevaarlijke producten" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM
17.3.1. Inrichtingen voor de industriële productie van zeer giftige, giftige, zeer licht ontvlambare, licht ontvlambare, ontplofbare of milieugevaarlijke stoffen met een jaarcapaciteit:
1° tot en met 10 ton A
2° van meer dan 10 ton B
17.3.2. Inrichtingen voor de opslag voor zeer giftige, giftige en ontplofbare stoffen met uitzondering van deze bedoeld onder rubriek 48, met een opslagcapaciteit van:
2° meer dan 100 kg tot en met 1 ton A
3° meer dan 1 ton B
17.3.3. Opslagplaatsen voor oxiderende, schadelijke, corrosieve en irriterende stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2° a) meer dan 10.000 kg tot en met 50.000 kg wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 1.000 kg tot en met 50.000 kg, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
```

### flemish-vlarebo-2007 p-bebc3d888a9c61ad817d7a90 (context by lk-22b74778-e2a3-425f-87ce-714a2eecdfad)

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

### flemish-vlarebo-2007 p-fe1280d007e83e5ce2779b9e (cited by lk-22b74778-e2a3-425f-87ce-714a2eecdfad)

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

### flemish-vlarebo-2007 p-cf622d7d058916cb5ee273a9 (context by lk-22b74778-e2a3-425f-87ce-714a2eecdfad)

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

### flemish-vlarebo-2007 p-a5a6deb19383915e82380568 (cited by lk-22b74778-e2a3-425f-87ce-714a2eecdfad, lk-7016b71a-2f4a-42a2-af92-000000000151)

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

### flemish-vlarebo-2007 p-8c970f8239eebca5fe51c974 (context by lk-22b74778-e2a3-425f-87ce-714a2eecdfad, lk-7016b71a-2f4a-42a2-af92-000000000151)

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

### flemish-vlarebo-2007 p-b0d81a38f446dbdf23d2c5c4 (context by lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

```text
A
3°
a)
Meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
Rubriek 13. FARMACEUTISCHE STOFFEN
13.1.
Inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen
A
Rubriek 14. FOTOGRAFISCHE PRODUCTEN
14.
Fotografische producten (lichtgevoelige films, platen papier, enz.).
Inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479, lk-da062a5b-217d-495e-bd77-e7b61fcb953d, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479, lk-da062a5b-217d-495e-bd77-e7b61fcb953d, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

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

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (cited by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479, lk-da062a5b-217d-495e-bd77-e7b61fcb953d, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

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

### flemish-vlarem-ii-1995 p-898beabcb97888fa6bf65810 (context by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-da062a5b-217d-495e-bd77-e7b61fcb953d, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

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

### flemish-vlarem-ii-1995 p-521422fd200c1c2bbc84c1ed (context by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479, lk-da062a5b-217d-495e-bd77-e7b61fcb953d, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
veiligheidsfactor:
afminderingsfactoren:
ontwerptemperatuur:
ontwerpdruk:
ontwerpdichtheid:
4. Deze houder is gebouwd conform het prototypekeuringsverslag nr. …, afgeleverd door de bevoegd deskundige of milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen (naam en erkenningsnummer en eventueel naam controleorgaan):
originele aanvangsdatum:
originele einddatum:
Het geldigheidsgebied van het model van de houder waarvoor de prototypekeuring is toegekend:
constructiecode:
type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, type bodem en dak, type ondersteuning, boven- of ondergronds):
toegestane totale afmetingen:
toegestane minimale/maximale nominale inhoud:
maximale ontwerpdichtheid:
maximale ontwerpdruk:
materiaal:
toegelaten producten:
opstelling (binnen of buiten):
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging van ... tot
```

### flemish-vlarem-ii-1995 p-f23226341a3f3e74ef99d384 (cited by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479, lk-da062a5b-217d-495e-bd77-e7b61fcb953d, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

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

### flemish-vlarem-ii-1995 p-f5bef836f6ddc9fc88b4faa5 (context by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479, lk-da062a5b-217d-495e-bd77-e7b61fcb953d, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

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

### flemish-vlarebo-2007 p-53228315dbd0623d232b9063 (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
a) minder dan 10.000 ton eindproducten O
b) 10.000 ton eindproducten en meer A
2° voor remvoeringen, met een jaarproductie van:
a) minder dan 25 ton eindproducten O
b) 25 ton eindproducten en meer A
3° alsmede- voor andere toepassingsmogelijkheden van asbest- met een gebruik van:
a) minder dan 100 ton per jaar O
b) 100 ton per jaar en meer A
20.3.4. De fabricage van glas:
1° de fabricage van glas, met inbegrip van installaties voor de fabricage van glasvezels,
met een smeltcapaciteit per dag van:
a) 4 ton tot en met 20 ton O
b) meer dan 20 ton A
2° installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer. A
20.3.5. Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:
a) een totaal geïnstalleerde drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
3° a) meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
```

### flemish-vlarebo-2007 p-9307f8c796479e4404f603f6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
b) een productiecapaciteit in gewicht van meer dan 75 ton per dag A
c) een ovencapaciteit van meer dan 4 m3 en met een plaatsingsdichtheid per oven van meer dan 300 kg/m3 A
20.3.8. Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt A
20.4. Chemische industrie (zie ook rubriek 7)
20.4.1. Chemische inrichtingen voor de productie van alkenen, alkeenderivaten, monomeren en polymeren, niet begrepen in rubriek 7.3):
1° met een productiecapaciteit van minder dan 10 ton per jaar A, I
2° met een productiecapaciteit van 10 ton per jaar of meer B, I
20.4.2. Chemische inrichtingen voor de fabricage van organische tussenproducten, niet begrepen in rubriek 7:
1° met een productiecapaciteit van minder dan 10 ton per jaar B, I
2° met een productiecapaciteit van 10 ton per jaar of meer B, I
20.4.3. Inrichtingen voor de fabricage van anorganische chemische basisproducten, niet begrepen in rubriek 7:
1° met een productiecapaciteit van minder dan 10 ton per jaar B, I
2° met een productiecapaciteit van 10 ton per jaar of meer B, I
20.5. Diverse industrieën: Inrichtingen voor de chemische fabricage van papierpap met een productiecapaciteit van:
1° 1.000 ton tot en met 25.000 ton per jaar B
2° meer dan 25.000 ton per jaar B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
```

### flemish-vlarebo-2007 p-c3c879e7379c29d925ec6f5b (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarem-ii-1995 p-da0bde13ea778195a906182b (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
a) het type van de in- of uitwendige bescherming tegen corrosie die aangebracht zal worden, samen met de technische richtlijnen hieromtrent;
b) de oppervlaktetoestand van de houder voor de bekleding aangebracht is;
c) de compatibiliteit van de uitwendige bescherming met de kathodische bescherming (als dat van toepassing is);
d) de methode waarop de kwaliteit van aanhechting en de dikte van de bekleding wordt onderzocht;
14° de mogelijke wijzen van verankering van de houder boven of onder de grond (als dat van toepassing is);
15° de naam van de derde partijen die bepaalde productiestappen (inclusief kwaliteitscontroles als dat van toepassing is) uitvoeren. Een geschreven instructie/procedure, opgesteld door de derde partij, wordt bijgevoegd;
16° een overzicht en beschrijving van alle testen en de resultaten van de controles, uitgevoerd volgens de normvereisten;
17° een voorbeeld van de kenplaat volgens punt 4.3;
18° een kopie van het model van de handleiding in het Nederlands, die ten minste de volgende informatie bevat:
a) het verslag van de keuring door de deskundige;
b) de transport-, plaatsings-, montage- en onderhoudsvoorschriften;
c) een peiltabel;
d) het constructieplan.
Het uitvoeringsdossier wordt door de deskundige geëvalueerd. Deze evaluatie kan supplementaire eisen bevatten.
2.2. Controle op de bouw
Na de goedkeuring van het uitvoeringsdossier gaat de deskundige op de plaats van constructie over tot de controle op de bouw volgens het voorgelegde dossier.
De controle op de bouw omvat ten minste de volgende controles van de houder:
1° de visuele controle;
2° de controle van de onderzoeken en proeven en de eigen metingen volgens de constructiecode (als dat van toepassing is);
3° de controle van de materiaalcertificaten;
```

### flemish-vlarem-ii-1995 p-b963a2e0f165614e34f7f6c2 (cited by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
4° de controle van de lasmaterialen en lasserskwalificaties;
5° de diktemetingen;
6° de maatcontrole (met onder meer ovaliteit, peaking, bending, aansluitingen);
7° de dichtheidscontrole (of eventueel weerstandsproef);
8° voor houders met een bekleding: de oppervlaktetoestand van de houder vóór de bekleding is aangebracht;
9° voor houders met een bekleding: de toestand van de bekleding (hechting, gladheid, visueel aspect, diëlektrische metingen, controle van de instructie op conformiteit met de technische documentatie van de constructeur);
10° de kenplaat volgens punt 4.3.
De deskundige stelt een gedetailleerd verslag op dat alle informatie bevat over de controles, de resultaten van de door de deskundige uitgevoerde metingen en controles, de locatie en de datum van de uitgevoerde controles, de eigen controles van de constructeur en het geldigheidsgebied van de houder. Die metingen en controles zijn traceerbaar. Het verslag wordt ondertekend door de deskundige. Het verslag van de deskundige geldt als verklaring van conformiteit van de houder.
2.3. Bijkomende bepalingen
2.3.1. De controle op de bouw na wijziging van bestemming van een gebouwde houder
Als een houder oorspronkelijk niet ingedeeld was en geen controle op de gebouwde houder onderging bij de constructie of er geen controle op de bouw is aangevraagd voor een ingedeelde houder en als de exploitant die wil inzetten als ingedeelde
houder of als de noodzakelijke documenten ontbreken, kan de deskundige alsnog overgaan tot een controle op de bouw conform een code van goede praktijk.
De controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2. Als het uitvoeringsdossier onvolledig is, is het aan de deskundige om te oordelen of de verkregen informatie volstaat om de houder te beoordelen.
Als een houder een controle op de bouw ondergaat ten gevolge van vulling met een andere vloeistof dan die waarvoor hij is ontworpen, zal die controle uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2.
Na een dergelijke controle op de bouw wordt een verslag opgesteld met de goedkeuring of de afkeuring van de houder. De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw. Als de constructeur niet bekend is, zorgt de exploitant zelf voor een kenplaat conform de eisen onder punt 4.3, met uitzondering van een verwijzing naar de naam en het merkteken van de constructeur.
2.3.2. Controle op de bouw van een herstelling of wijziging aan de constructie van een houder
Elke herstelling of wijziging aan de houder wordt voorgelegd aan de deskundige die bepaalt of die herstelling of wijziging aanleiding geeft tot een nieuwe controle op de bouw. De bevindingen worden schriftelijk meegedeeld aan de constructeur of de exploitant.
Belangrijke wijzigingen zijn onder meer het vervangen van een gedeelte van een houder vanwege corrosie, het toevoegen van mangat(en), het toevoegen van aansluitingen, het toevoegen van gaswasser, het aanpassen van essentiële constructieonderdelen.
De controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2.
De houder zal voorzien worden van een bijkomende kenplaat conform de eisen onder punt 4.3 en verwijzing naar de controle op de bouw.
```

### flemish-vlarem-ii-1995 p-724aea24b1ab0d0541fd04fe (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
2.3.3. De controle op de bouw van op de werf gebouwde of geassembleerde houder
De controle op de bouw behelst een volledig bouwtoezicht tijdens de constructie volgens de bepalingen van de gevolgde constructiecode. Daarnaast wordt het uitvoeringsdossier samengesteld en de controle op de bouw uitgevoerd zoals aangegeven onder punt 2.1 en 2.2. Een finaal dichtheidsonderzoek op de werf volgens de gebruikte constructiecode, na voltooiing van de constructie, maakt deel uit van de controle op de bouw. De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw.
2.3.4. Houders die ingevoerd zijn in het Vlaamse Gewest
Indien de exploitant gebruik maakt van een ingevoerde houder, voldoet deze aan de bepalingen van deze bijlage.
Het uitvoeringsdossier wordt samengesteld en de controle op de bouw wordt uitgevoerd zoals aangegeven onder punt 2.1 en 2.2.
De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw.
Alle documenten die bestemd zijn voor de exploitant (de handleiding en de kenplaat volgens punt 4.3), worden in het Nederlands opgesteld. De andere elementen in het uitvoeringsdossier worden aangeleverd in het Nederlands, Frans, Engels of Duits.
Alle verslagen van controles van afzonderlijk gebouwde houders worden opgesteld in het Nederlands. Het is toegestaan vertalingen daarvan te maken. Vertalingen zijn altijd ondergeschikt aan de Nederlandstalige brontekst.
3. Controle van in serie gebouwde houders
De controle van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
3.1. De initiële controle van een prototypehouder
3.1.1. Voorafgaand onderzoek van het uitvoeringsdossier van de prototypehouder Per model bevat het uitvoeringsdossier ten minste het volgende:
1° de naam en het adres van de constructielocatie;
2° het geldigheidsgebied van het model van de houder waarvoor de aanvraag ingediend wordt:
a) de gekozen constructiecode;
b) het type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, het type bodem en dak, het type ondersteuning, boven- of ondergronds);
c) de toegelaten totale afmetingen;
d) het minimale / maximale nominale waterinhoudsvermogen;
e) het materiaal;
```

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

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

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-6b334ae5b20e77d351934b0b (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
ART. 5.17.4.1.16. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels :
1° de nodige maatregelen worden getroffen om het morsen van vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang die dient voor het bevoorraden wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen.
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld en dat hoorbaar is voor de leverancier. Dit systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om aan deze bepaling te voldoen;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Dit systeem kan mechanisch of elektronisch zijn. Bij opslagplaatsen die deel uitmaken van een brandstofverdeelinstallatie voor motorvoertuigen wordt in het voormelde overvulbeveiligingssysteem voorzien
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig, bestand tegen de vloeistoffen die er verladen worden, en brandbestendig in geval van verlading van gevaarlijke vloeistoffen van groep 1 of groep 2. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is de zone rond die punten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd.
Voor gevaarlijke vloeistoffen van groep 1 bevinden de standplaats van de tankwagen of -wagon en de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie zich steeds in open lucht of onder een luifel.
Onder de voormelde standplaats en zones mogen geen groeven, kruipkelders of lokalen worden ingericht. In geval van weegbruggen worden doeltreffende voorzieningen aangebracht om de verspreiding van lekken te begrenzen en om explosiegevaar te voorkomen
7° tijdens het vullen met gevaarlijke vloeistoffen van groep 1 worden maatregelen getroffen tot het afvoeren van statische elektriciteit; de elektrische verbinding tussen de tankwagen en de houder wordt tot stand gebracht alvorens de vuloperatie wordt aangevangen en mag slechts worden verbroken nadat de vulslang na het vullen is afgekoppeld;
```

### flemish-vlarem-ii-1995 p-77878aa4724510438b539c7d (cited by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
8° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk; het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
9° een houder kan niet worden gevuld met een andere vloeistof dan een vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegde deskundige is bewezen dat die houder daarvoor geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld.
Voor vaste houders waarvoor de opslag van gevaarlijke vloeistoffen van groep 1 of groep 2 vergund is vóór 1 januari 2025, en nog altijd vergund is, zijn de strengere voorwaarden, vermeld in het eerste lid, 6°, voor de brandbestendigheid van de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie niet van toepassing. De voormelde houders blijven, zonder afbreuk te doen aan de bijzondere voorwaarden, voldoen aan de voormelde sectorale voorwaarden zoals die golden vóór 1 januari 2025.
```

### flemish-vlarem-ii-1995 p-5ef71edd6efdaf71a703d209 (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
ART. 5.17.4.1.17. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie vervaardigde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-2adbd23d3881a754c05b052d (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
1° meer dan 10 ton in een lokaal | 2 | T
2° meer dan 100 ton in openlucht | 2 | T
Art. Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)
46. | Wasserijen Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
47. | ...
...
48. | Zeehavengebieden en havens
48.1. | Doorvoeropslagplaatsen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. | IMDG (International Maritime Dangerous Goods Code)-goederen
1° | opslagplaatsen voor IMDG-goederen, waarbij gevaarlijke producten:
a) | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | 2 | | | | A
b) | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | 1 | | A | M2 | A
2° | overige opslagplaatsen voor IMDG-goederen | 2 | | | | A
48.1.2. | opslagplaatsen voor andere goederen dan IMDG-goederen | 3
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (cited by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | 2 | G
49.3. | […] | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
1° | inrichtingen voor activiteiten van risiconiveau 1 | 3
2° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
3° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
4° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
51.2. | Pathogene organismen
andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
```

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | 3
2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
| 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
```

### flemish-dabm-decree-1995 p-726c8a726f96d8ab662d07fe (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse.
```

### flemish-dabm-decree-1995 p-3ba4554a7fab5e107f0d3313 (cited by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 6. Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist als vermeld in artikel 6, eerste lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist als vermeld in artikel 6, tweede lid, van het voormelde decreet.
```

### flemish-dabm-decree-1995 p-291f56bf02cf85c506305669 (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
ART. 5.2.2. (vanaf 2017-02-23)
De Vlaamse overheid houdt een databank bij van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten.
De Vlaamse Regering bepaalt de inhoud van die databank, de gegevens die door de gemeenten en de provincies aan de voormelde afdeling worden aangeleverd en de wijze waarop dat gebeurt.
```

### flemish-dabm-decree-1995 p-84e5359dabbc4990780a137a (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 2. In de indelingslijst bepaalt de Vlaamse Regering voor elke inrichting of activiteit of ze van de eerste, tweede of derde klasse is. Van de eerste klasse zijn de inrichtingen of activiteiten met de grootste risico's of hinder. Van de derde klasse zijn de inrichtingen of activiteiten met de minste risico's of hinder.
In de indelingslijst wijst de Vlaamse Regering ook de inrichtingen en activiteiten aan die tijdelijk, mobiel of verplaatsbaar zijn.
```

### flemish-dabm-decree-1995 p-6a099354249c1d25f63e3842 (cited by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 3. Een ingedeelde inrichting of activiteit is van de eerste klasse als ze bestaat uit minstens één inrichting of activiteit die van de eerste klasse is.
In voorkomend geval omvat een ingedeelde inrichting of activiteit van de eerste klasse ook alle inrichtingen of activiteiten van de tweede en de derde klasse die samen op de locatie worden geëxploiteerd.
```

### flemish-dabm-decree-1995 p-9fc061322dd01a0afa67f13e (cited by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 4. Een ingedeelde inrichting of activiteit is van de tweede klasse als ze bestaat uit minstens één inrichting of activiteit die van de tweede klasse is, maar geen inrichting of activiteit omvat die van de eerste klasse is.
In voorkomend geval omvat een ingedeelde inrichting of activiteit van de tweede klasse ook alle inrichtingen of activiteiten van de derde klasse die samen op de locatie worden geëxploiteerd.
```

