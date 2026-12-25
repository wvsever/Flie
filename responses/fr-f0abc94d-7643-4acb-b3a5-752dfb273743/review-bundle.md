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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.7,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 }
]
```

## lk-28bbe1d1-b87c-409f-989a-700eb62a74bf

- inputSha256: `e9a958f9f2e2f4a82866fb2fc17a4285123afd2e7162d2c6eed68c30cec39c8f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-42c76697d5a57ad55e198e42 (context), flemish-vlarebo-2007/p-b6f54b4f5555349ba6bdca58 (cited), flemish-vlarebo-2007/p-b3b6c37772b1182450375ee9 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-28bbe1d1-b87c-409f-989a-700eb62a74bf","kind":"reference","title":"VLAREBO Annex I: historical rubric 20.1.4.2 category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b6f54b4f5555349ba6bdca58","versionId":"1356683","versionStart":"2019-04-01","quote":"20.1.4.2"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b6f54b4f5555349ba6bdca58","versionId":"1356683","versionStart":"2019-04-01","quote":"steenkoolwalserijen met een capaciteit van 1 ton per uur of meer;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b6f54b4f5555349ba6bdca58","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 20.1.4.2: steenkoolwalserijen met een capaciteit van 1 ton per uur of meer;","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 17, row 11 (global row 410); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2b8764fd-bd38-4ded-9786-74d2a609fc99

- inputSha256: `33706508e9ff48a55b773b95cce9b91c19132efc6c28864c0203d1a06d0d1bf3`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-c8cb1b1c0ede6d6f0fe85700 (context), flemish-vlarebo-2007/p-f809709dc474c7bafb0fc0f4 (cited), flemish-vlarebo-2007/p-e114546b40af6dafc01fc0d3 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b8764fd-bd38-4ded-9786-74d2a609fc99","kind":"reference","title":"VLAREBO Annex I: historical rubric 41.7. category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-f809709dc474c7bafb0fc0f4","versionId":"1356683","versionStart":"2019-04-01","quote":"41.7."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-f809709dc474c7bafb0fc0f4","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichtingen voor het aanbrengen van een kunststofonderlaag bij tapijten met uitzondering van de precoat voor de poolverankering en de secundaire backing van textiel"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-f809709dc474c7bafb0fc0f4","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 41.7.: Inrichtingen voor het aanbrengen van een kunststofonderlaag bij tapijten met uitzondering van de precoat voor de poolverankering en de secundaire backing van textiel","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category O for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 34, row 20 (global row 742); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57

- inputSha256: `083eb0aeb6d2dafbc26751f4a36a76e8da7dd50eb736a3783dba8dfe3eb868f4`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d2116c0c2620a9eae34c58e6 (context), flemish-vlarebo-2007/p-84cef939c83387c85a360f5c (cited), flemish-vlarebo-2007/p-7adf212f30f4a68d9e49bf6c (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (context), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (cited), flemish-vlarebo-2007/p-7b077a657b0a9a711f186c18 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 17.3.8, storage of substances dangerous for the environment, category A above 1 tonne and B above 100 tonnes","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"17.3.8."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslagplaatsen voor milieugevaarlijke stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een opslagcapaciteit van:"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"2°"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1 ton tot en met 100 ton"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"3°"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 100 ton"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Voor de toepassing van deze rubriek worden als \"gevaarlijke producten\" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 17.3.8. The table classifies installations; it does not name a contractor.","evidenceIds":["e1","e2","e11"]},"action":{"text":"The archived table lists category A for 2° and category B for 3°.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e11","e18","e19"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e14","e15","e16","e17"]},{"text":"The row is part of rubric 17.3: installations or storage places for dangerous products that do not fall under 17.2 or 17.4. Dangerous products are the substances of annex 7 to title I of VLAREM.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e20","e21","e22","e23","e24"]},{"text":"Storage places covered by rubric 48 are excluded from the row.","evidenceIds":["e2"]}],"timing":[{"text":"Annex I legend: category A: exploratory soil investigation at transfer, closure and bankruptcy and every twenty years; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"Storage capacity of more than 1 tonne up to and including 100 tonnes: category A.","evidenceIds":["e3","e4","e5"]},{"text":"Storage capacity of more than 100 tonnes: category B.","evidenceIds":["e6","e7","e8"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 379 to 381).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is not in the archive, so its notes and exceptions for this rubric are unknown. No general duty for a construction site or a contractor follows from this row.","Annex 7 to title I of VLAREM as in force on 31 May 2015 is not in the archive, so which products fall in the listed hazard classes is not settled here. A current CLP label does not by itself decide it.","The same row appears in another archived version of the annex for rubric 17 (from 4 October 2014).","No band 1° is listed in the archived table, so stores of 1 tonne or less are not classified by this row."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e18"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3297f3f8-6298-4292-b78b-fafb06697d4c

- inputSha256: `f041d6273e8842013c9b13c36470b9d428f4de80ce5b57563a2bc8d18c0fdfc4`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d23f48e03108987045f06718 (cited), flemish-vlarebo-2007/p-3aef641f254c64256eea8db5 (cited), flemish-vlarebo-2007/p-c46ec4e4f05399fc1732b2a6 (cited), flemish-vlarebo-2007/p-a249b21d6fdfbe865b6c3455 (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3297f3f8-6298-4292-b78b-fafb06697d4c","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 2.2.1 c), storage and sorting of non-hazardous waste including construction and demolition waste, category A up to 100 tonnes and B above","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en nuttige toepassing van afvalstoffen"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"2.2.1."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en sortering van:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"c)"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"niet gevaarlijke afvalstoffen bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw en sloopafval, met een opslagcapaciteit van:"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"1°"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"maximaal 100 ton"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"2°"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 100 ton"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 2.2.1 c). The table classifies installations; it does not name a contractor.","evidenceIds":["e2","e3","e5","e13"]},"action":{"text":"The archived table lists category A for a storage capacity of at most 100 tonnes and category B above 100 tonnes.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e13","e20","e21"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e16","e17","e18","e19"]},{"text":"The parent rubric covers installations for the processing of waste under the decree of 2 July 1981 and its implementing decrees. The sub-rubric is storage and sorting within \"storage and useful application of waste\".","evidenceIds":["e12","e1","e3"]},{"text":"The waste is non-hazardous and consists of paper and cardboard, wood, textile, plastics, metal, glass, rubber, or construction and demolition waste.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e22","e23","e24","e25","e26"]}],"timing":[{"text":"Annex I legend: category A: exploratory soil investigation at transfer, closure and bankruptcy and every twenty years; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e14","e15"]}],"quantities":[{"text":"Storage capacity of at most 100 tonnes: category A.","evidenceIds":["e6","e7","e8"]},{"text":"Storage capacity of more than 100 tonnes: category B.","evidenceIds":["e9","e10","e11"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 16 and 19 to 21).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is not in the archive, so its notes and exceptions for this rubric are unknown. No general duty for a construction site or a contractor follows from this row.","Inert waste (2.2.1 a), other non-hazardous waste (2.2.1 d) and hazardous waste (2.2.1 e) are other rows. How mixed loads or inert demolition waste are split between a) and c) is not settled by the annex.","The same row appears in another archived version of the annex for rubric 2 (from 1 February 2016)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e20"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-337b7ef3-6e19-4f7c-a914-16b75634cf11

- inputSha256: `c96c93c908adb10f70466ad04d2b6aa3fdb7a295a74132b3935bafacaefb01b6`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d2116c0c2620a9eae34c58e6 (context), flemish-vlarebo-2007/p-84cef939c83387c85a360f5c (cited), flemish-vlarebo-2007/p-7adf212f30f4a68d9e49bf6c (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (context), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (cited), flemish-vlarebo-2007/p-7b077a657b0a9a711f186c18 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-337b7ef3-6e19-4f7c-a914-16b75634cf11","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 17.3.9, 3°, fuel dispensing installations for motor vehicles that are not classified in 17.3.9, 1° and 2°, category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"17.3.9."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"Brandstofverdeelinstallaties voor motorvoertuigen, zijnde installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen bestemd voor de voeding van de erop geïnstalleerde motor(en) :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"3°"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichtingen die niet ingedeeld zijn in rubriek 17.3.9.1° en 2°"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Voor de toepassing van deze rubriek worden als \"gevaarlijke producten\" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 17.3.9, 3°. The table classifies installations; it does not name a contractor.","evidenceIds":["e1","e2","e4","e8"]},"action":{"text":"The archived table lists category B for the remaining fuel dispensing installations of 3°.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e8","e14","e15"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e10","e11","e12","e13"]},{"text":"The row is part of rubric 17.3: installations or storage places for dangerous products that do not fall under 17.2 or 17.4. Dangerous products are the substances of annex 7 to title I of VLAREM.","evidenceIds":["e6","e7"]},{"text":"The installation fills the fuel tanks of motor vehicles with liquid hydrocarbons for the engine or engines mounted on them.","evidenceIds":["e2"]},{"text":"The installation is not classified in rubric 17.3.9, 1° or 2°.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e16","e17","e18","e19","e20"]}],"timing":[{"text":"Annex I legend: category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e9"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 382 to 383).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is not in the archive, so its notes and exceptions for this rubric are unknown. No general duty for a construction site or a contractor follows from this row.","UNKNOWN: items 1° and 2° are not in the archived table and the VLAREM I list of 31 May 2015 is not archived. Whether a contractor's own depot pump falls under 1°, 2° or 3° cannot be decided from this record.","Fuel storage tanks are classified in other rows of rubric 17.3.","The same row appears in another archived version of the annex for rubric 17 (from 4 October 2014)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e14"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-38d20161-d11a-49e7-aadb-b9f1e1b9acc5

- inputSha256: `040f87e635d4b780f3926c347f319c89b8d66948410470b760ed9c369c4334db`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (context), flemish-vlarebo-2007/p-0b564fa0820959decd886341 (cited), flemish-vlarebo-2007/p-e6a6b51961651870335f8bc3 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-38d20161-d11a-49e7-aadb-b9f1e1b9acc5","kind":"reference","title":"VLAREBO Annex I: historical rubric 30.5. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-0b564fa0820959decd886341","versionId":"1356683","versionStart":"2019-04-01","quote":"30.5."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0b564fa0820959decd886341","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichtingen voor het verwerken van vrij asbest"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0b564fa0820959decd886341","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 30.5.: Inrichtingen voor het verwerken van vrij asbest","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 27, row 9 (global row 661); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred.","This concerns historical installations processing loose asbestos, not all asbestos removal or demolition work; it does not authorise processing.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w18-3bdc-a and -b) found that lk-7016b71a-2f4a-42a2-af92-000000000100 duplicated this record; the archived Annex I row (rubric 30.5, category B) is the same in the consolidated version 1356683 cited here and in the fragment 1540326 cited there. That record is merged into this one (MERGED_FROM). Nothing was carried over: this record already states the art. 21 scope and exclusions that the merged record lacked."],"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000100","evidenceIds":["e1","e2","e3"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000100 stated the same Annex I row (rubric 30.5, category B) from the Codex fragment version 1540326 with identical wording; merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-396e59ee-a0fe-4fce-8e5e-9cb56991db0d

- inputSha256: `406eccbcd287816c264715cb7cdc536be13fef2107fa942edd91916c79e661cf`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0bb9f624e3c974ca2b55b4a9 (context), flemish-vlarebo-2007/p-19ec668b8dd7e3f32ed9153f (cited), flemish-vlarebo-2007/p-7f621760f385383ec722e5c9 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-396e59ee-a0fe-4fce-8e5e-9cb56991db0d","kind":"reference","title":"VLAREBO Annex I: historical rubric 42.3. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-19ec668b8dd7e3f32ed9153f","versionId":"1356683","versionStart":"2019-04-01","quote":"42.3."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-19ec668b8dd7e3f32ed9153f","versionId":"1356683","versionStart":"2019-04-01","quote":"Installaties voor de bouw en reparatie van luchtvaartuigen"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-19ec668b8dd7e3f32ed9153f","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 42.3.: Installaties voor de bouw en reparatie van luchtvaartuigen","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 35, row 5 (global row 757); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3cdfc78e-9bf1-405a-a841-64f10a902059

- inputSha256: `f36b2b679663c51b8270f1d2c2dd70b4fff5f409e33cb3ab5bb513eb638d6dc4`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-32ba42aa64b608b83f034967 (context), flemish-vlarebo-2007/p-2f3124f1879c60ae1267fec2 (cited), flemish-vlarebo-2007/p-618023694cc81bc9241cc283 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3cdfc78e-9bf1-405a-a841-64f10a902059","kind":"reference","title":"VLAREBO Annex I: historical rubric 34.3. category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2f3124f1879c60ae1267fec2","versionId":"1356683","versionStart":"2019-04-01","quote":"34.3."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-2f3124f1879c60ae1267fec2","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslagplaatsen voor reinigingsmiddelen en poetsmiddelen met een capaciteit van meer dan 10 ton, met uitzondering van deze bedoeld onder rubriek 17 en 48."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2f3124f1879c60ae1267fec2","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation described by historical rubric 34.3. (Opslagplaatsen voor reinigingsmiddelen en poetsmiddelen met een capaciteit van meer dan 10 ton, met uitzondering van deze bedoeld onder rubriek 17 en 48.)","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Archived Annex I assigns category O.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Match actual installation, historical definitions and applicable exceptions.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Legend: exploratory soil investigation on transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1356683. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3ddbbc43-882d-403f-af80-dec29ca41aa3

- inputSha256: `f9611e7d7309a45e99cea3c07bff5aa89acfd26c5283581b0912f483d716d884`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-b0d81a38f446dbdf23d2c5c4 (context), flemish-vlarebo-2007/p-5f83ff6dde1a5a1aef8be61f (cited), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (cited), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3ddbbc43-882d-403f-af80-dec29ca41aa3","kind":"reference","title":"VLAREBO Annex I: historical rubric 15.2. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-5f83ff6dde1a5a1aef8be61f","versionId":"1356683","versionStart":"2019-04-01","quote":"15.2."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-5f83ff6dde1a5a1aef8be61f","versionId":"1356683","versionStart":"2019-04-01","quote":"Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 15.2.: Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 13, row 1 (global row 329); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred.","The archive passage containing the category A token is separate from the rubric-description passage. The consolidated Codex table row confirms A for rubric 15.2; retain the split-passage provenance and check row association independently."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-408360ec-33dc-4ca9-8f79-21bea130a36a

- inputSha256: `544e12714a8c156e629ffd7aa02b3c31cc4578b4896fc96ea252990e19234889`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a8ca442caf8b92d029def3b1 (context), flemish-vlarebo-2007/p-3f25c0c310ea490484d1ec0e (cited), flemish-vlarebo-2007/p-85afec1b9c7133d09bfdbd11 (context), flemish-vlarebo-2007/p-4f7cc932ed30d95d38a4bd51 (context), flemish-vlarebo-2007/p-d37e6331c3be775f7b67dab2 (cited), flemish-vlarebo-2007/p-57d6aa2d8ec269ac464ec189 (cited), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (cited), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-408360ec-33dc-4ca9-8f79-21bea130a36a","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 29.5.7, degreasing of metals or metal objects with organic solvents, categories O and B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3f25c0c310ea490484d1ec0e","versionId":"1356683","versionStart":"2019-04-01","quote":"Metalen of voorwerpen uit metaal (bewerking of behandeling van)"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"29.5.7."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"Ontvetten van metalen of voorwerpen van metaal door middel van:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"gehalogeneerde oplosmiddelen of oplosmiddelen met een ontvlammingspunt tot en met 55° C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"10 l tot en met 1.000 l, wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"10 l tot en met 300 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 5.000 l"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 5.000 l"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e27","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e28","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e29","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e30","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e31","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 29.5.7. The table classifies installations; it does not name a contractor.","evidenceIds":["e2","e3","e18"]},"action":{"text":"The archived table lists category O for the small volumes of 1° and category B for the larger volumes of 1° and 2°.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e18","e25","e26"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e21","e22","e23","e24"]},{"text":"The row is part of rubric 29.5, working or treatment of metals or metal objects.","evidenceIds":["e1"]},{"text":"The volume is the total capacity of the treatment and rinsing baths or, if no such baths are used, of the vessels that collect the chemicals used.","evidenceIds":["e4","e13"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e27","e28","e29","e30","e31"]}],"timing":[{"text":"Annex I legend: category O: exploratory soil investigation at transfer, closure and bankruptcy; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e19","e20"]}],"quantities":[{"text":"1°, halogenated solvents or solvents with a flash point up to and including 55 °C, 10 to 1,000 litres entirely in an industrial area, or 10 to 300 litres wholly or partly elsewhere: category O.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"1°, more than 1,000 to 5,000 litres entirely in an industrial area, more than 300 to 5,000 litres wholly or partly elsewhere, or more than 5,000 litres anywhere: category B.","evidenceIds":["e4","e9","e10","e11","e12"]},{"text":"2°, other organic solvents, more than 1,000 to 5,000 litres entirely in an industrial area, more than 300 to 5,000 litres wholly or partly elsewhere, or more than 5,000 litres anywhere: category B.","evidenceIds":["e13","e14","e15","e16","e12","e17"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 631 to 641).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is not in the archive, so its notes and exceptions for this rubric are unknown. No general duty for a construction site or a contractor follows from this row.","For other organic solvents (2°) the archived table lists no band a), so smaller volumes are not classified by this row.","Degreasing without organic solvents is not covered by this row. Whether an installation also falls under rubric 29.5.5 was not settled.","The same row appears in another archived version of the annex for rubric 29 (from 1 April 2019)."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-42c76697d5a57ad55e198e42 (context by lk-28bbe1d1-b87c-409f-989a-700eb62a74bf)

```text
de conservering van hout en houtproducten met behulp van chemische stoffen met een productiecapaciteit van meer dan 75 m³ per dag, met uitzondering van de behandeling die uitsluitend gericht is op het voorkomen van sapvlekken
B
Rubriek 20. INDUSTRIËLE INRICHTINGEN DIE BEHOREN TOT BIJZONDERE CATEGORIEËN
20.1.
Energie-industrie (zie ook rubriek 6)
20.1.1.
De productie van cokes
B,I
20.1.2.
Het raffineren van ruwe aardolie
(Zie ook rubriek 1.1.)
B
20.1.3.
Het vergassen of vloeibaar maken van:
a)
steenkool
B,I
b)
andere brandstoffen in installaties met een totaal nominaal thermisch ingangsvermogen van 20 MW of meer
B,I
```

### flemish-vlarebo-2007 p-b6f54b4f5555349ba6bdca58 (cited by lk-28bbe1d1-b87c-409f-989a-700eb62a74bf)

```text
20.1.4.
Installaties voor het produceren van vaste brandstoffen:
20.1.4.1
industrieel briketteren van steenkool en bruinkool met een jaarcapaciteit van:
1°
1.000 ton tot en met 10.000 ton
A
2°
meer dan 10.000 ton
B
20.1.4.2
steenkoolwalserijen met een capaciteit van 1 ton per uur of meer;
B
20.1.4.3
installaties voor de fabricage van steenkoolproducten en vaste rookvrije brandstof.
B
20.2.
Productie en omzetting van metalen
20.2.2.
De productie van ruw ijzer of staal (primaire of secundaire smelting) met inbegrip van continugieten met een capaciteit van:
```

### flemish-vlarebo-2007 p-b3b6c37772b1182450375ee9 (context by lk-28bbe1d1-b87c-409f-989a-700eb62a74bf)

```text
1°
500 kg tot 2,5 ton per uur
O
2°
meer dan 2,5 ton per uur
A
20.2.3.
Het smelten van ferrometalen met een productiecapaciteit per dag van:
1°
1 ton tot en met 5 ton
O
2°
meer dan 5 ton tot en met 20 ton
O
3°
meer dan 20 ton
A
20.2.4.
Het smelten, met inbegrip van het legeren, van non-ferrometalen, inclusief terugwinningsproducten en het gieten van non-ferrometalen met een smeltcapaciteit per dag van:
a)
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-28bbe1d1-b87c-409f-989a-700eb62a74bf, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-38d20161-d11a-49e7-aadb-b9f1e1b9acc5, lk-396e59ee-a0fe-4fce-8e5e-9cb56991db0d, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3, lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-28bbe1d1-b87c-409f-989a-700eb62a74bf, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-38d20161-d11a-49e7-aadb-b9f1e1b9acc5, lk-396e59ee-a0fe-4fce-8e5e-9cb56991db0d, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3, lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (cited by lk-28bbe1d1-b87c-409f-989a-700eb62a74bf, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-38d20161-d11a-49e7-aadb-b9f1e1b9acc5, lk-396e59ee-a0fe-4fce-8e5e-9cb56991db0d, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3, lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (context by lk-28bbe1d1-b87c-409f-989a-700eb62a74bf, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-38d20161-d11a-49e7-aadb-b9f1e1b9acc5, lk-396e59ee-a0fe-4fce-8e5e-9cb56991db0d, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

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

### flemish-vlarebo-2007 p-4b62adab5e717eb82d53e244 (cited by lk-28bbe1d1-b87c-409f-989a-700eb62a74bf, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-38d20161-d11a-49e7-aadb-b9f1e1b9acc5, lk-396e59ee-a0fe-4fce-8e5e-9cb56991db0d, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

```text
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (context by lk-28bbe1d1-b87c-409f-989a-700eb62a74bf, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-38d20161-d11a-49e7-aadb-b9f1e1b9acc5, lk-396e59ee-a0fe-4fce-8e5e-9cb56991db0d, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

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

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-28bbe1d1-b87c-409f-989a-700eb62a74bf, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-38d20161-d11a-49e7-aadb-b9f1e1b9acc5, lk-396e59ee-a0fe-4fce-8e5e-9cb56991db0d, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3, lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-28bbe1d1-b87c-409f-989a-700eb62a74bf, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-38d20161-d11a-49e7-aadb-b9f1e1b9acc5, lk-396e59ee-a0fe-4fce-8e5e-9cb56991db0d, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3, lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-28bbe1d1-b87c-409f-989a-700eb62a74bf, lk-2b8764fd-bd38-4ded-9786-74d2a609fc99, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-38d20161-d11a-49e7-aadb-b9f1e1b9acc5, lk-396e59ee-a0fe-4fce-8e5e-9cb56991db0d, lk-3cdfc78e-9bf1-405a-a841-64f10a902059, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3, lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### flemish-vlarebo-2007 p-c8cb1b1c0ede6d6f0fe85700 (context by lk-2b8764fd-bd38-4ded-9786-74d2a609fc99)

```text
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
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
```

### flemish-vlarebo-2007 p-f809709dc474c7bafb0fc0f4 (cited by lk-2b8764fd-bd38-4ded-9786-74d2a609fc99)

```text
41.6.
Inrichtingen voor het vervaardigen van tapijten met een geïnstalleerde totale drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
41.7.
Inrichtingen voor het aanbrengen van een kunststofonderlaag bij tapijten met uitzondering van de precoat voor de poolverankering en de secundaire backing van textiel
O
41.9.
```

### flemish-vlarebo-2007 p-e114546b40af6dafc01fc0d3 (context by lk-2b8764fd-bd38-4ded-9786-74d2a609fc99)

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

### flemish-vlarebo-2007 p-d2116c0c2620a9eae34c58e6 (context by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
meer dan 500 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag
B
b)
meer dan 500 000 l bij uitsluitend bovengrondse opsla
A
17.3.7.
Opslagplaatsen voor vloeistoffen met een ontvlammingspunt hoger dan 100° C, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2°
a)
meer dan 50 000 l tot en met 5 000 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag
A
b)
meer dan 50 000 l tot en met 5 000 000 l bij uitsluitend bovengrondse opslag
O
3°
a)
meer dan 5 000 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag
B
b)
meer dan 5 000 000 l bij uitsluitend bovengrondse opslag
```

### flemish-vlarebo-2007 p-84cef939c83387c85a360f5c (cited by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
A
17.3.8.
Opslagplaatsen voor milieugevaarlijke stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een opslagcapaciteit van:
2°
meer dan 1 ton tot en met 100 ton
A
3°
meer dan 100 ton
B
17.3.9.
Brandstofverdeelinstallaties voor motorvoertuigen, zijnde installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen bestemd voor de voeding van de erop geïnstalleerde motor(en) :
3°
Inrichtingen die niet ingedeeld zijn in rubriek 17.3.9.1° en 2°
B
Rubriek19. HOUT
19.1.
Fineer-, triplex-, houtvezel- en spaanderplaatfabrieken, van hout e.d., andere dan deze bedoeld in rubriek 19.2, met een geïnstalleerde totale drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
```

### flemish-vlarebo-2007 p-7adf212f30f4a68d9e49bf6c (context by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
O
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
19.2.
Vervaardiging van houtvezelplaten en andere platen hoofdzakelijk samengesteld van hout e.d. gefabriceerd volgens een nat procédé met een geïnstalleerde totale drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
```

### flemish-vlarebo-2007 p-73f4066aabe0c68c1915ab42 (cited by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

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

### flemish-vlarebo-2007 p-667a627ee408a6e85ee980a6 (cited by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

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

### flemish-vlarebo-2007 p-7b077a657b0a9a711f186c18 (context by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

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

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-3aef641f254c64256eea8db5 (cited by lk-3297f3f8-6298-4292-b78b-fafb06697d4c)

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

### flemish-vlarebo-2007 p-c46ec4e4f05399fc1732b2a6 (cited by lk-3297f3f8-6298-4292-b78b-fafb06697d4c)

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

### flemish-vlarebo-2007 p-a249b21d6fdfbe865b6c3455 (context by lk-3297f3f8-6298-4292-b78b-fafb06697d4c)

```text
B
3°
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
B
2.2.2.
Opslag en mechanische behandeling van:
a)
inerte afvalstoffen, met een opslagcapaciteit van:
1°
maximaal 1.000 m³
A
2°
meer dan 1.000 m³
A
b)
niet gevaarlijke afvalstoffen uit 2.2.1.c., met een opslagcapaciteit van:
1°
maximaal 100 ton
A
2°
```

### flemish-vlarebo-2007 p-e4eade3c2e83b957d11b808d (context by lk-38d20161-d11a-49e7-aadb-b9f1e1b9acc5, lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### flemish-vlarebo-2007 p-0b564fa0820959decd886341 (cited by lk-38d20161-d11a-49e7-aadb-b9f1e1b9acc5)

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

### flemish-vlarebo-2007 p-e6a6b51961651870335f8bc3 (context by lk-38d20161-d11a-49e7-aadb-b9f1e1b9acc5)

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

### flemish-vlarebo-2007 p-0bb9f624e3c974ca2b55b4a9 (context by lk-396e59ee-a0fe-4fce-8e5e-9cb56991db0d)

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

### flemish-vlarebo-2007 p-19ec668b8dd7e3f32ed9153f (cited by lk-396e59ee-a0fe-4fce-8e5e-9cb56991db0d)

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

### flemish-vlarebo-2007 p-7f621760f385383ec722e5c9 (context by lk-396e59ee-a0fe-4fce-8e5e-9cb56991db0d)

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

### flemish-vlarebo-2007 p-32ba42aa64b608b83f034967 (context by lk-3cdfc78e-9bf1-405a-a841-64f10a902059)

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

### flemish-vlarebo-2007 p-2f3124f1879c60ae1267fec2 (cited by lk-3cdfc78e-9bf1-405a-a841-64f10a902059)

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

### flemish-vlarebo-2007 p-618023694cc81bc9241cc283 (context by lk-3cdfc78e-9bf1-405a-a841-64f10a902059)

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

### flemish-vlarebo-2007 p-5f83ff6dde1a5a1aef8be61f (cited by lk-3ddbbc43-882d-403f-af80-dec29ca41aa3)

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

### flemish-vlarebo-2007 p-a8ca442caf8b92d029def3b1 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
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
29.4.
Metaalgieterijen en metaalpoeders:
29.4.1.
Gieterijen
```

### flemish-vlarebo-2007 p-3f25c0c310ea490484d1ec0e (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
a)
1 dm3 tot en met 1 m3
A
b)
meer dan 1 m3
B
29.4.2.
Metaalpoeders (inrichtingen voor het vervaardigen van)
B,I
29.4.3.
Inrichtingen voor het vervaardigen van metaaloxiden
B,I
29.5.
Metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.2.
Smederijen, andere dan deze bedoeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
```

### flemish-vlarebo-2007 p-85afec1b9c7133d09bfdbd11 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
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
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
29.5.3.
Inrichtingen voor het thermisch behandelen van metalen of voorwerpen uit metaal met een thermisch vermogen van:
```

### flemish-vlarebo-2007 p-4f7cc932ed30d95d38a4bd51 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
29.5.5.
Oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de gezamenlijke inhoud van de gebruikte behandelingsbaden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën, als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, uit de volgende volumes bestaat:
2°
a)
meer dan 1.000 liter tot en met 5.000 liter als de inrichting volledig in een industriegebied ligt;
A
b)
meer dan 300 liter tot en met 5.000 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt;
A
3°
meer dan 5.000 liter, voor een andere installatie dan die vermeld in punt 4;
B
4°
meer dan 30.000 liter inhoud van alleen de behandelingsbaden (exclusief spoelbaden).
B
29.5.6.
```

### flemish-vlarebo-2007 p-d37e6331c3be775f7b67dab2 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Aanbrengen van deklagen van gesmolten metaal
a)
met een verwerkingscapaciteit van meer dan 2 ton ruwstaal per uur
B
b)
door indompeling, in baden met een vloeibaar metaal (verzinken, vertinnen, enz.) en met een gezamenlijk inhoudsvermogen van de baden en de spoelbaden :
2°
meer dan 300 l tot en met 5.000 l
B
3°
meer dan 5.000 l
B
29.5.7.
Ontvetten van metalen of voorwerpen van metaal door middel van:
1°
gehalogeneerde oplosmiddelen of oplosmiddelen met een ontvlammingspunt tot en met 55° C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a)
1)
10 l tot en met 1.000 l, wanneer de inrichting volledig is gelegen in een industriegebied
O
```

### flemish-vlarebo-2007 p-57d6aa2d8ec269ac464ec189 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### flemish-vlarebo-2007 p-4c26cbbf4b8071721c8ef43e (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

