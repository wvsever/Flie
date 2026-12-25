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
  "seconds": 15.1,
  "detail": "run by the remote factory executor at 17577545105c976f3807cf459ccd3919d1048073"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.5,
  "detail": "run by the remote factory executor at 17577545105c976f3807cf459ccd3919d1048073"
 }
]
```

## lk-4dbdf39d-610e-42d9-a990-40773b4b8149

- inputSha256: `21d1ee9edd38fd3b9f602c91be35a944279022b2740d42af34751c612d5bc6b9`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e114546b40af6dafc01fc0d3 (context), flemish-vlarebo-2007/p-0bb9f624e3c974ca2b55b4a9 (cited), flemish-vlarebo-2007/p-19ec668b8dd7e3f32ed9153f (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4dbdf39d-610e-42d9-a990-40773b4b8149","kind":"reference","title":"VLAREBO Annex I: historical rubric 42.2.1 category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"42.2.1"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"Scheepswerven"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 42.2.1: Scheepswerven","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit. The temporary and mobile categories refer to Article 5.1.1, 11° and 10°, of Title V of the decree of 5 April 1995; those definitions and any designations under them are not restated or checked in this record.","evidenceIds":["e8","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 35, row 3 (global row 755); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred.","LR5 improvement 2026-12-25: added the Article 21 VLAREBO (version 1494946, from 12 February 2024) route (Annex I for operation begun before 1 June 2015, column 8 of the DABM classification list for operation begun after 31 May 2015) and its second-paragraph exclusions, Annex I footnotes (1) and (4), a due-date caveat (Articles 61–62, Article 64), and moved applicationFrom to the Article 21 version start."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4f124c78-b860-4ecd-acbf-83f41ca922fc

- inputSha256: `4392c9886f1bef2ee0dce7769b01ce4aeec42b273caf7b0318dfcc3697fc8c44`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e114546b40af6dafc01fc0d3 (context), flemish-vlarebo-2007/p-0bb9f624e3c974ca2b55b4a9 (cited), flemish-vlarebo-2007/p-19ec668b8dd7e3f32ed9153f (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f124c78-b860-4ecd-acbf-83f41ca922fc","kind":"reference","title":"VLAREBO Annex I: historical rubric 41.10. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"41.10."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"De voorbehandeling (zoals wassen, bleken, merceriseren) of het verven van textielvezels of textiel met een verwerkingscapaciteit van meer dan 10 ton per dag"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 41.10.: De voorbehandeling (zoals wassen, bleken, merceriseren) of het verven van textielvezels of textiel met een verwerkingscapaciteit van meer dan 10 ton per dag","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit. The temporary and mobile categories refer to Article 5.1.1, 11° and 10°, of Title V of the decree of 5 April 1995; those definitions and any designations under them are not restated or checked in this record.","evidenceIds":["e8","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 34, row 28 (global row 750); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred.","LR5 improvement 2026-12-25: added the Article 21 VLAREBO (version 1494946, from 12 February 2024) route (Annex I for operation begun before 1 June 2015, column 8 of the DABM classification list for operation begun after 31 May 2015) and its second-paragraph exclusions, Annex I footnotes (1) and (4), a due-date caveat (Articles 61–62, Article 64), and moved applicationFrom to the Article 21 version start."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5793109a-b0c7-41a3-9193-12d5e1d32e71

- inputSha256: `0a3b1612ec38bb1e18a988e07ce7b8ca33fe0fde6d5aa282859931586f97aa7c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-bfdf4b4ceb02273c4f8ed5d6 (context), flemish-vlarebo-2007/p-22816d4edede6200c82a2a4e (cited), flemish-vlarebo-2007/p-c81a2455c3fa037b4d5e4138 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5793109a-b0c7-41a3-9193-12d5e1d32e71","kind":"reference","title":"VLAREBO Annex I: historical rubric 52.1.2. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-22816d4edede6200c82a2a4e","versionId":"1356683","versionStart":"2019-04-01","quote":"52.1.2."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-22816d4edede6200c82a2a4e","versionId":"1356683","versionStart":"2019-04-01","quote":"Binnen de beschermingszones type III: niet-elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-22816d4edede6200c82a2a4e","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015."}],"actor":{"text":"Installation described by historical rubric 52.1.2. (Binnen de beschermingszones type III: niet-elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II)","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Archived Annex I assigns category A.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Match actual installation, historical definitions and applicable exceptions.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4","e15"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit. The temporary and mobile categories refer to Article 5.1.1, 11° and 10°, of Title V of the decree of 5 April 1995; those definitions and any designations under them are not restated or checked in this record.","evidenceIds":["e8","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Legend: exploratory soil investigation on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1356683. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Rubric numbers are indicative under Annex I footnote (1). Under Annex I footnote (2), the decree of 27 March 1985 referred to in this rubric is read as in force on 31 May 2015, unless expressly stated otherwise. Which acts its Article 3 prohibits in type II protection zones is not restated here; the 1985 decree is archived separately (flemish-water-catchment-activities-decree-1985), but its wording on 31 May 2015 was not verified for this record.","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred.","LR5 improvement 2026-12-25: added the Article 21 VLAREBO (version 1494946, from 12 February 2024) route (Annex I for operation begun before 1 June 2015, column 8 of the DABM classification list for operation begun after 31 May 2015) and its second-paragraph exclusions, Annex I footnotes (1) and (4), a due-date caveat (Articles 61–62, Article 64), and moved applicationFrom to the Article 21 version start; added Annex I footnote (2) on reading the 1985 decree as in force on 31 May 2015."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5a8da869-cb48-4f10-9a08-0f951241bb4b

- inputSha256: `a4e404b94c38387a9bc19cfadb53fb376325edebb9f5d9f30fae5f53641c9736`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-19ec668b8dd7e3f32ed9153f (context), flemish-vlarebo-2007/p-7f621760f385383ec722e5c9 (cited), flemish-vlarebo-2007/p-930b5bb9a65680fa9807228a (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a8da869-cb48-4f10-9a08-0f951241bb4b","kind":"reference","title":"VLAREBO Annex I: historical rubric 42.5. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-7f621760f385383ec722e5c9","versionId":"1356683","versionStart":"2019-04-01","quote":"42.5."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-7f621760f385383ec722e5c9","versionId":"1356683","versionStart":"2019-04-01","quote":"Spoorwegmaterieelfabrieken"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-7f621760f385383ec722e5c9","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 42.5.: Spoorwegmaterieelfabrieken","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit. The temporary and mobile categories refer to Article 5.1.1, 11° and 10°, of Title V of the decree of 5 April 1995; those definitions and any designations under them are not restated or checked in this record.","evidenceIds":["e8","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 35, row 11 (global row 763); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred.","LR5 improvement 2026-12-25: added the Article 21 VLAREBO (version 1494946, from 12 February 2024) route (Annex I for operation begun before 1 June 2015, column 8 of the DABM classification list for operation begun after 31 May 2015) and its second-paragraph exclusions, Annex I footnotes (1) and (4), a due-date caveat (Articles 61–62, Article 64), and moved applicationFrom to the Article 21 version start."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-617f13db-769e-4eae-bae7-f9e5df1ca510

- inputSha256: `48f0eed211d8cbcb6a5c2cdd6322c80a9d05d7017eb543fb6abb02ac87724cc8`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0f9c2cdf3289d3e0ff3cb0c3 (context), flemish-vlarebo-2007/p-b0d81a38f446dbdf23d2c5c4 (cited), flemish-vlarebo-2007/p-5f83ff6dde1a5a1aef8be61f (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-617f13db-769e-4eae-bae7-f9e5df1ca510","kind":"reference","title":"VLAREBO Annex I: historical rubric 13.1. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b0d81a38f446dbdf23d2c5c4","versionId":"1356683","versionStart":"2019-04-01","quote":"13.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b0d81a38f446dbdf23d2c5c4","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b0d81a38f446dbdf23d2c5c4","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 13.1.: Inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit. The temporary and mobile categories refer to Article 5.1.1, 11° and 10°, of Title V of the decree of 5 April 1995; those definitions and any designations under them are not restated or checked in this record.","evidenceIds":["e8","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 11, row 1 (global row 321); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred.","LR5 improvement 2026-12-25: added the Article 21 VLAREBO (version 1494946, from 12 February 2024) route (Annex I for operation begun before 1 June 2015, column 8 of the DABM classification list for operation begun after 31 May 2015) and its second-paragraph exclusions, Annex I footnotes (1) and (4), a due-date caveat (Articles 61–62, Article 64), and moved applicationFrom to the Article 21 version start."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6636e60a-bca3-4f81-85aa-b3cb84769c65

- inputSha256: `e3bd1d184d4873f293896d1ff9966e045ea049842dccc5c858708df1543949c1`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e114546b40af6dafc01fc0d3 (context), flemish-vlarebo-2007/p-0bb9f624e3c974ca2b55b4a9 (cited), flemish-vlarebo-2007/p-19ec668b8dd7e3f32ed9153f (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6636e60a-bca3-4f81-85aa-b3cb84769c65","kind":"reference","title":"VLAREBO Annex I: historical rubric 41.11. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"41.11."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"Installaties voor het produceren en bewerken van celstof met een productiecapaciteit van 100 ton per dag en meer."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0bb9f624e3c974ca2b55b4a9","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 41.11.: Installaties voor het produceren en bewerken van celstof met een productiecapaciteit van 100 ton per dag en meer.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit. The temporary and mobile categories refer to Article 5.1.1, 11° and 10°, of Title V of the decree of 5 April 1995; those definitions and any designations under them are not restated or checked in this record.","evidenceIds":["e8","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 34, row 29 (global row 751); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred.","LR5 improvement 2026-12-25: added the Article 21 VLAREBO (version 1494946, from 12 February 2024) route (Annex I for operation begun before 1 June 2015, column 8 of the DABM classification list for operation begun after 31 May 2015) and its second-paragraph exclusions, Annex I footnotes (1) and (4), a due-date caveat (Articles 61–62, Article 64), and moved applicationFrom to the Article 21 version start."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-66b58ede-028d-4f73-80d3-f6ea49670b96

- inputSha256: `ae411c8d14093214aceffa0aece68e7a9f9420d8e4b95c8676cde572c125120b`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-32ba42aa64b608b83f034967 (context), flemish-vlarebo-2007/p-2f3124f1879c60ae1267fec2 (cited), flemish-vlarebo-2007/p-618023694cc81bc9241cc283 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66b58ede-028d-4f73-80d3-f6ea49670b96","kind":"reference","title":"VLAREBO Annex I: historical rubric 36.2. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2f3124f1879c60ae1267fec2","versionId":"1356683","versionStart":"2019-04-01","quote":"36.2."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-2f3124f1879c60ae1267fec2","versionId":"1356683","versionStart":"2019-04-01","quote":"Bandenfabrieken"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2f3124f1879c60ae1267fec2","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 36.2.: Bandenfabrieken","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit. The temporary and mobile categories refer to Article 5.1.1, 11° and 10°, of Title V of the decree of 5 April 1995; those definitions and any designations under them are not restated or checked in this record.","evidenceIds":["e8","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 31, row 2 (global row 709); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred.","LR5 improvement 2026-12-25: added the Article 21 VLAREBO (version 1494946, from 12 February 2024) route (Annex I for operation begun before 1 June 2015, column 8 of the DABM classification list for operation begun after 31 May 2015) and its second-paragraph exclusions, Annex I footnotes (1) and (4), a due-date caveat (Articles 61–62, Article 64), and moved applicationFrom to the Article 21 version start."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b

- inputSha256: `de2d3bf0a789841bca2f065582cf3025397ce364f8442d6afcb29ca914e900f1`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-bebc3d888a9c61ad817d7a90 (context), flemish-vlarebo-2007/p-fe1280d007e83e5ce2779b9e (cited), flemish-vlarebo-2007/p-cf622d7d058916cb5ee273a9 (cited), flemish-vlarebo-2007/p-bebb0078352e4f28b8f4d039 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b","kind":"reference","title":"VLAREBO Annex I: historical rubric 5.1. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fe1280d007e83e5ce2779b9e","versionId":"1356683","versionStart":"2019-04-01","quote":"5.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fe1280d007e83e5ce2779b9e","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichtingen voor het bereiden of het formuleren van pesticiden, andere dan die, vermeld in rubriek 5.4"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-cf622d7d058916cb5ee273a9","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 5.1.: Inrichtingen voor het bereiden of het formuleren van pesticiden, andere dan die, vermeld in rubriek 5.4","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit. The temporary and mobile categories refer to Article 5.1.1, 11° and 10°, of Title V of the decree of 5 April 1995; those definitions and any designations under them are not restated or checked in this record.","evidenceIds":["e8","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 6, row 1 (global row 206); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred.","LR5 improvement 2026-12-25: added the Article 21 VLAREBO (version 1494946, from 12 February 2024) route (Annex I for operation begun before 1 June 2015, column 8 of the DABM classification list for operation begun after 31 May 2015) and its second-paragraph exclusions, Annex I footnotes (1) and (4), a due-date caveat (Articles 61–62, Article 64), and moved applicationFrom to the Article 21 version start."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-e114546b40af6dafc01fc0d3 (context by lk-4dbdf39d-610e-42d9-a990-40773b4b8149, lk-4f124c78-b860-4ecd-acbf-83f41ca922fc, lk-6636e60a-bca3-4f81-85aa-b3cb84769c65)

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

### flemish-vlarebo-2007 p-0bb9f624e3c974ca2b55b4a9 (cited by lk-4dbdf39d-610e-42d9-a990-40773b4b8149, lk-4f124c78-b860-4ecd-acbf-83f41ca922fc, lk-6636e60a-bca3-4f81-85aa-b3cb84769c65)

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

### flemish-vlarebo-2007 p-19ec668b8dd7e3f32ed9153f (context by lk-4dbdf39d-610e-42d9-a990-40773b4b8149, lk-4f124c78-b860-4ecd-acbf-83f41ca922fc, lk-5a8da869-cb48-4f10-9a08-0f951241bb4b, lk-6636e60a-bca3-4f81-85aa-b3cb84769c65)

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

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-4dbdf39d-610e-42d9-a990-40773b4b8149, lk-4f124c78-b860-4ecd-acbf-83f41ca922fc, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-5a8da869-cb48-4f10-9a08-0f951241bb4b, lk-617f13db-769e-4eae-bae7-f9e5df1ca510, lk-6636e60a-bca3-4f81-85aa-b3cb84769c65, lk-66b58ede-028d-4f73-80d3-f6ea49670b96, lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-4dbdf39d-610e-42d9-a990-40773b4b8149, lk-4f124c78-b860-4ecd-acbf-83f41ca922fc, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-5a8da869-cb48-4f10-9a08-0f951241bb4b, lk-617f13db-769e-4eae-bae7-f9e5df1ca510, lk-6636e60a-bca3-4f81-85aa-b3cb84769c65, lk-66b58ede-028d-4f73-80d3-f6ea49670b96, lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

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

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-4dbdf39d-610e-42d9-a990-40773b4b8149, lk-4f124c78-b860-4ecd-acbf-83f41ca922fc, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-5a8da869-cb48-4f10-9a08-0f951241bb4b, lk-617f13db-769e-4eae-bae7-f9e5df1ca510, lk-6636e60a-bca3-4f81-85aa-b3cb84769c65, lk-66b58ede-028d-4f73-80d3-f6ea49670b96, lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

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

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (context by lk-4dbdf39d-610e-42d9-a990-40773b4b8149, lk-4f124c78-b860-4ecd-acbf-83f41ca922fc, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-5a8da869-cb48-4f10-9a08-0f951241bb4b, lk-617f13db-769e-4eae-bae7-f9e5df1ca510, lk-6636e60a-bca3-4f81-85aa-b3cb84769c65, lk-66b58ede-028d-4f73-80d3-f6ea49670b96, lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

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

### flemish-vlarebo-2007 p-4b62adab5e717eb82d53e244 (cited by lk-4dbdf39d-610e-42d9-a990-40773b4b8149, lk-4f124c78-b860-4ecd-acbf-83f41ca922fc, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-5a8da869-cb48-4f10-9a08-0f951241bb4b, lk-617f13db-769e-4eae-bae7-f9e5df1ca510, lk-6636e60a-bca3-4f81-85aa-b3cb84769c65, lk-66b58ede-028d-4f73-80d3-f6ea49670b96, lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

```text
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (context by lk-4dbdf39d-610e-42d9-a990-40773b4b8149, lk-4f124c78-b860-4ecd-acbf-83f41ca922fc, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-5a8da869-cb48-4f10-9a08-0f951241bb4b, lk-617f13db-769e-4eae-bae7-f9e5df1ca510, lk-6636e60a-bca3-4f81-85aa-b3cb84769c65, lk-66b58ede-028d-4f73-80d3-f6ea49670b96, lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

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

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-4dbdf39d-610e-42d9-a990-40773b4b8149, lk-4f124c78-b860-4ecd-acbf-83f41ca922fc, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-5a8da869-cb48-4f10-9a08-0f951241bb4b, lk-617f13db-769e-4eae-bae7-f9e5df1ca510, lk-6636e60a-bca3-4f81-85aa-b3cb84769c65, lk-66b58ede-028d-4f73-80d3-f6ea49670b96, lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-4dbdf39d-610e-42d9-a990-40773b4b8149, lk-4f124c78-b860-4ecd-acbf-83f41ca922fc, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-5a8da869-cb48-4f10-9a08-0f951241bb4b, lk-617f13db-769e-4eae-bae7-f9e5df1ca510, lk-6636e60a-bca3-4f81-85aa-b3cb84769c65, lk-66b58ede-028d-4f73-80d3-f6ea49670b96, lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-4dbdf39d-610e-42d9-a990-40773b4b8149, lk-4f124c78-b860-4ecd-acbf-83f41ca922fc, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-5a8da869-cb48-4f10-9a08-0f951241bb4b, lk-617f13db-769e-4eae-bae7-f9e5df1ca510, lk-6636e60a-bca3-4f81-85aa-b3cb84769c65, lk-66b58ede-028d-4f73-80d3-f6ea49670b96, lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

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

### flemish-vlarebo-2007 p-bfdf4b4ceb02273c4f8ed5d6 (context by lk-5793109a-b0c7-41a3-9193-12d5e1d32e71)

```text
Rubriek48. ZEEHAVENGEBIEDEN EN HAVENS
48.1.
Doorvoeropslagplaatsen gelegen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1.
IMDG (International Maritime Dangerous Goods Code)-goederen
1°
Opslagplaatsen voor IMDG-goederen, waaronder gevaarlijke stoffen als bedoeld in bijlage 6 (delen I en II) bij titel I van het VLAREM, in minimale hoeveelheden:
a)
zoals vermeld in kolom 2 van deze bijlage 6 (opslagplaatsen waarop artikel 7, § 1 van titel I van het VLAREM van toepassing is)
A
b)
zoals vermeld in kolom 3 van deze bijlage 6 (VR-plichtige opslagplaats overeenkomstig artikel 7, § 3 van titel I van het VLAREM)
A
2°
Overige opslagplaatsen voor IMDG-goederen
A
Rubriek50. ZOUT (strooizout)
50.
Opslagplaatsen van strooizout, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 20 ton
A
```

### flemish-vlarebo-2007 p-22816d4edede6200c82a2a4e (cited by lk-5793109a-b0c7-41a3-9193-12d5e1d32e71)

```text
Rubriek52. LOZINGEN IN GRONDWATER
52.1
Binnen de waterwingebieden en beschermingszones
52.1.1.
Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:
2°
indirecte lozing van bedrijfsafvalwater in grondwater
O
3°
niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben
A
52.1.2.
Binnen de beschermingszones type III: niet-elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II
A
52.2.
Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:
Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:
2°
indirecte lozing van bedrijfsafvalwater in grondwater
O
```

### flemish-vlarebo-2007 p-c81a2455c3fa037b4d5e4138 (context by lk-5793109a-b0c7-41a3-9193-12d5e1d32e71)

```text
3°
niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben
A
Rubriek57. VLIEGVELDEN
57.1.
Terreinen voor vliegvelden met een start- en landingsbaan:
Voor de toepassing van deze rubriek wordt onder vliegvelden verstaan de vliegvelden die beantwoorden aan de definitie van het Verdrag van Chicago van 1944 tot oprichting van de Internationale burgerlucht-vaartorganisatie (bijlage 14 begrip “aerodrome”)
1°
minder dan 800 meter
A
2°
ten minste 800 meter
A
Rubriek59. ACTIVITEITEN DIE GEBRUIKMAKEN VAN ORGANISCHE OPLOSMIDDELEN
59.1
Drukken
59.1.1
Installaties voor heatsetrotatie-offset: een rotatiedrukactiviteit waarbij gebruik wordt gemaakt van een beelddrager waarop de drukkende delen en de niet-drukkende delen in hetzelfde vlak liggen, waarbij rotatie inhoudt dat het te bedrukken materiaal niet als aparte vellen maar van een rol in de machine wordt gevoerd. Het niet-drukkende deel wordt zo behandeld dat het water aantrekt en derhalve de inkt afstoot. Het drukkende deel wordt zo behandeld dat het inkt opneemt en overbrengt op het te bedrukken oppervlak. De verdamping vindt plaats in een oven, waar het bedrukte materiaal met warme lucht wordt verwarmd.
1°
met een jaarlijks oplosmiddelverbruik van 15 ton tot en met 25 ton
```

### flemish-vlarebo-2007 p-7f621760f385383ec722e5c9 (cited by lk-5a8da869-cb48-4f10-9a08-0f951241bb4b)

```text
42.5.
Spoorwegmaterieelfabrieken
A
Rubriek43. STOOKINSTALLATIES
43.1.
Het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van:
3°
meer dan 5.000 kW
A
43.3.
Het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van 50 MW of meer
A
43.4
Installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of huishoudelijk afval.
A
Rubriek44. VETTEN, WASSEN, OLIEN, PARAFFINE, GLYCERINE, STEARINE, HARSEN EN ANDERE NIET VOOR VOEDING BESTEMDE SOORTGELIJKE PRODUCTEN (zie ook rubriek 2.1.1)
44.1.
Vetsmelterijen met een geïnstalleerde totale drijfkracht van:
2°
meer dan 200 kW
```

### flemish-vlarebo-2007 p-930b5bb9a65680fa9807228a (context by lk-5a8da869-cb48-4f10-9a08-0f951241bb4b)

```text
A
44.2.
Inrichtingen voor het vervaardigen of behandelen van plantaardige en/of dierlijke oliën en vetten, wassen, of andere niet-eetbare vetstoffen, andere dan deze bedoeld in rubriek 44.1, met een geïnstalleerde totale drijfkracht van:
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
Rubriek45. VOEDINGS- EN GENOTMIDDELENINDUSTRIE (opslag, bewerking of verwerking van dierlijke en plantaardige producten)
45.1.
De exploitatie van slachthuizen:
```

### flemish-vlarebo-2007 p-0f9c2cdf3289d3e0ff3cb0c3 (context by lk-617f13db-769e-4eae-bae7-f9e5df1ca510)

```text
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
Rubriek 12. ELEKTRICITEIT
12.1.
Elektriciteitsproductie
niet in rubrieken 20.1.5, 20.1.6 en 43.2 bedoelde inrichtingen voor elektriciteitsproductie, uitgezonderd de aspecten die betrekking hebben op de kernbrandstofcyclus, met een geïnstalleerd totaal elektrisch vermogen van:
2°
meer dan 300 kW tot en met 10.000 kW
A
3°
meer dan 10.000 kW
B
12.4.
Inrichtingen voor het vervaardigen van elektrische en elektronische toestellen, gedrukte schakelingen, chips, zonnecellen en geleiders met een geïnstalleerde totale drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
```

### flemish-vlarebo-2007 p-b0d81a38f446dbdf23d2c5c4 (cited by lk-617f13db-769e-4eae-bae7-f9e5df1ca510)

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

### flemish-vlarebo-2007 p-5f83ff6dde1a5a1aef8be61f (context by lk-617f13db-769e-4eae-bae7-f9e5df1ca510)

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

### flemish-vlarebo-2007 p-32ba42aa64b608b83f034967 (context by lk-66b58ede-028d-4f73-80d3-f6ea49670b96)

```text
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
dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
```

### flemish-vlarebo-2007 p-2f3124f1879c60ae1267fec2 (cited by lk-66b58ede-028d-4f73-80d3-f6ea49670b96)

```text
B
34.3.
Opslagplaatsen voor reinigingsmiddelen en poetsmiddelen met een capaciteit van meer dan 10 ton, met uitzondering van deze bedoeld onder rubriek 17 en 48.
O
Rubriek36. RUBBER (RUBBER EN ANDERE ELASTOMEREN)
36.1.
Inrichtingen voor het vervaardigen van synthetische rubber
B,I
36.2.
Bandenfabrieken
A
36.3.
Inrichtingen voor het vervaardigen en behandelen van producten op basis van elastomeren:
1°
met een geïnstalleerde totale drijfkracht:
b)
1)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
2)
```

### flemish-vlarebo-2007 p-618023694cc81bc9241cc283 (context by lk-66b58ede-028d-4f73-80d3-f6ea49670b96)

```text
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
c)
1)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
2)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
2°
met een verwerkingscapaciteit van 100.000 ton per jaar of meer
A
Rubriek38. SPRINGSTOFFEN
38.1.
Inrichtingen voor de bereiding, behandeling of verwerking van springstof, met inbegrip van de installaties voor de terugwinning of vernietiging van explosieve stoffen, met uitzondering van de werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars
B,I
Rubriek40. TABAK
40.1.
Inrichtingen voor het behandelen van tabak of het vervaardigen van tabakswaren met een geïnstalleerde totale drijfkracht van:
2°
```

### flemish-vlarebo-2007 p-bebc3d888a9c61ad817d7a90 (context by lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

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

### flemish-vlarebo-2007 p-fe1280d007e83e5ce2779b9e (cited by lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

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

### flemish-vlarebo-2007 p-cf622d7d058916cb5ee273a9 (cited by lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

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

### flemish-vlarebo-2007 p-bebb0078352e4f28b8f4d039 (context by lk-6a0c85df-def4-4206-b8c0-6002e2a80b8b)

```text
B
5.5.
Fabricage van pesticiden
B
Rubriek 6. BRANDSTOFFEN
6.1.
Inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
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
```

