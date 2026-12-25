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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at c0dca033f9968bcaa2caf0c89724a58789af317a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at c0dca033f9968bcaa2caf0c89724a58789af317a"
 }
]
```

## lk-167a27b0-ee65-499e-b636-75a109b403d8

- inputSha256: `7ad474763909a055367b1c3da90f59f4013e0c90c4509038dea5643349b38dc7`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (context), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (cited), flemish-vlarebo-2007/p-7b077a657b0a9a711f186c18 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-a7432bee04415540273d256b (context), ovam-vlarem-i-annex1-2015-05-31/p-30287d36a48288b7d5915696 (cited), ovam-vlarem-i-annex1-2015-05-31/p-59b4d521e43a7b9ae14be06f (cited), ovam-vlarem-i-annex1-2015-05-31/p-963bf3893fe08936299f433e (context), ovam-vlarem-i-annex1-2015-05-31/p-7032be7ed576d547dfaae75f (cited), ovam-vlarem-i-annex1-2015-05-31/p-1febeb62c8415ab5f21bfd7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-167a27b0-ee65-499e-b636-75a109b403d8","kind":"reference","title":"VLAREBO Annex I: historical rubric 17.2.2. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"17.2.2."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 3, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-30287d36a48288b7d5915696","quote":"Deze rubriek betreft zowel vaste\nstoffen als vloeistoffen. Gassen zijn\ningedeeld in rubriek 16. De\nopslagplaatsen en\nverdeelinstallaties vallend onder de\ntoepassing van rubriek 15.5 en\nrubriek 19.8, zijn niet ingedeeld in"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59b4d521e43a7b9ae14be06f","quote":"onderhavige rubriek 17."},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7032be7ed576d547dfaae75f","quote":"17.2.2. VR-plichtige inrichting 1 G A P J B\nwaar gevaarlijke\nproducten in\nhoeveelheden gelijk aan\nof groter dan de in bijlage\n6, delen 1 en 2, kolom 3,\ngevoegd bij titel I van het\nVLAREM vermelde\nhoeveelheid aanwezig zijn\n[...]"}],"actor":{"text":"Installation matching archived rubric 17.2.2.: VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 3, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015. The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Remarks to rubric 17 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: the rubric covers solids and liquids. Gases are classified under rubric 16. Storage places and distribution installations that fall under rubric 15.5 (standard garages) or 19.8 (standard woodworking businesses) are not classified under rubric 17. Row 17.2.2 itself has no further remark or exception there.","evidenceIds":["e7","e15","e16","e17"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 15, row 3 (global row 344); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check the operative schedule (Articles 61–62 as applicable), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. UNKNOWN: whether an installation that reaches the quantities of annex 6 to title I of VLAREM only with gases falls under this row, since the remark sends gases to rubric 16 while the row refers to that annex, which was not read.","LR5 improvement 2026-12-25: the remarks to rubric 17 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019. The footnotes are quoted from an annex version of 1 February 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0

- inputSha256: `5ddae665ae417ac07d644fc421dd504cb244e38ecdb3b5bf80a63a500c1feb9a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (cited), flemish-vlarebo-2007/p-7b077a657b0a9a711f186c18 (cited), flemish-vlarebo-2007/p-c738070ec088542e20539abf (cited), flemish-vlarebo-2007/p-33fe09129896e671a9323da2 (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-a7432bee04415540273d256b (context), ovam-vlarem-i-annex1-2015-05-31/p-30287d36a48288b7d5915696 (cited), ovam-vlarem-i-annex1-2015-05-31/p-59b4d521e43a7b9ae14be06f (cited), ovam-vlarem-i-annex1-2015-05-31/p-963bf3893fe08936299f433e (cited), ovam-vlarem-i-annex1-2015-05-31/p-7032be7ed576d547dfaae75f (context), ovam-vlarem-i-annex1-2015-05-31/p-1febeb62c8415ab5f21bfd7f (cited), ovam-vlarem-i-annex1-2015-05-31/p-dab8cafebca5cfda885fae8e (cited), ovam-vlarem-i-annex1-2015-05-31/p-e269b6d6addcff770eb09973 (context), ovam-vlarem-i-annex1-2015-05-31/p-ec54757447e14735e34bfaa0 (cited), ovam-vlarem-i-annex1-2015-05-31/p-6fee1d5ef7f9e6acce13c10b (context), ovam-vlarem-i-annex1-2015-05-31/p-7e34e7b1191251f71b1ed563 (context), ovam-vlarem-i-annex1-2015-05-31/p-bc0e3d85a10e5559e67512cc (cited), ovam-vlarem-i-annex1-2015-05-31/p-eff0d1713ebdf0584f95721a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 17.3.3, storage of oxidising, harmful, corrosive and irritating substances, categories A and B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-7b077a657b0a9a711f186c18","versionId":"1356683","versionStart":"2019-04-01","quote":"17.3.3."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-7b077a657b0a9a711f186c18","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslagplaatsen voor oxiderende, schadelijke, corrosieve en irriterende stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-7b077a657b0a9a711f186c18","versionId":"1356683","versionStart":"2019-04-01","quote":"2°"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 10.000 kg tot en met 50.000 kg wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 kg tot en met 50.000 kg, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"3°"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 50.000 kg"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Voor de toepassing van deze rubriek worden als \"gevaarlijke producten\" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-30287d36a48288b7d5915696","quote":"Deze rubriek betreft zowel vaste\nstoffen als vloeistoffen. Gassen zijn\ningedeeld in rubriek 16. De\nopslagplaatsen en\nverdeelinstallaties vallend onder de\ntoepassing van rubriek 15.5 en\nrubriek 19.8, zijn niet ingedeeld in"},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59b4d521e43a7b9ae14be06f","quote":"onderhavige rubriek 17."},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59b4d521e43a7b9ae14be06f","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden\nzoals bepaald door de\nstedenbouwkundige voorschriften\nvan een goedgekeurd plan van\naanleg, een ruimtelijk\nuitvoeringsplan of een behoorlijk\nvergunde, niet vervallen\nverkavelingsvergunning.\nAls de bestemming is vastgelegd in\neen ruimtelijk uitvoeringsplan,\nwordt onder “industriegebied” de\ncategorie van gebiedsaanduiding\n“bedrijvigheid” verstaan, met\nuitzondering van de volgende\ngebiedsaanduidingen die onder deze\ncategorie vallen:\n- specifiek regionaal\nbedrijventerrein voor kantoren;"},{"id":"e29","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-963bf3893fe08936299f433e","quote":"- specifiek regionaal\nbedrijventerrein voor kleinhandel;\n- buffer voor bedrijventerreinen"},{"id":"e30","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-1febeb62c8415ab5f21bfd7f","quote":"Opmerking Voor de toepassing van de\nindelingscriteria van deze subrubriek\nmoet zowel met de hoofdeigenschap als\nmet het ontvlammingspunt rekening\nworden gehouden. Voor de vloeibare\nbrandstoffen dient evenwel enkel\nrekening te worden gehouden met het\nontvlammingspunt.\nDaarbij wordt onder \"hoofdeigenschap\"\nverstaan : de catalogering volgens EG-\nrichtlijn 67/548/EEG van 27 juni 1967"},{"id":"e31","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-dab8cafebca5cfda885fae8e","quote":"betreffende de indeling, verpakking en\nhet kenmerken van gevaarlijke stoffen en\nde EG-richtlijn 88/379/EEG van 7 juni\n1988 betreffende de indeling, verpakking\nen het kenmerken van gevaarlijke\npreparaten; indien een product wordt\ngekenmerkt met twee of meer\ngevaarsymbolen, moet het meest\nrelevante risico in aanmerking worden\ngenomen; indien dit niet wordt\ngepreciseerd in de EG-richtlijn hiervoor\nvermeld, moet de indeling worden"},{"id":"e32","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-dab8cafebca5cfda885fae8e","quote":"gevolgd van de ADR-reglementering,\nvastgesteld door het koninklijk besluit van\n16 september 1991 betreffende het\nvervoer van gevaarlijke goederen over de\nweg met uitzondering van ontplofbare en\nradioactieve stoffen zoals bekendgemaakt"},{"id":"e33","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-ec54757447e14735e34bfaa0","quote":"1° a) 200 kg tot en met 10.000 3\nkg, wanneer de inrichting\nvolledig is gelegen in een\nindustriegebied\nb) 200 kg tot en met 1.000 3\nkg, wanneer de inrichting\nvolledig of gedeeltelijk is\ngelegen in een gebied\nander dan industriegebied"},{"id":"e34","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-bc0e3d85a10e5559e67512cc","quote":"van deze bedoeld onder rubriek 48,\nen/of verkoopspunten van in\nbijlage 7 bij titel I van het VLAREM\nbedoelde gevaarlijke stoffen, in\nverpakkingen met een\ninhoudsvermogen van maximaal\n25 liter of 25 kilogram, voor zover\nde maximale opslag begrepen is\ntussen 50 kg of 50 l en 5.000 kg of\n5.000 l"}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 17.3.3. The table classifies installations; it does not name a contractor.","evidenceIds":["e1","e2","e12"]},"action":{"text":"The archived table lists category A for the two bands of 2° and category B for 3°.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e12","e19","e20"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e15","e16","e17","e18"]},{"text":"The row is part of rubric 17.3: installations or storage places for dangerous products that do not fall under 17.2 or 17.4. Dangerous products are the substances of annex 7 to title I of VLAREM.","evidenceIds":["e10","e11"]},{"text":"Areas, remark of rubric 17 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: the areas are those set by the planning rules of an approved plan (plan van aanleg), a regional zoning plan (ruimtelijk uitvoeringsplan) or a properly granted, unexpired allotment permit. If a ruimtelijk uitvoeringsplan sets the use, \"industrial area\" means its category \"bedrijvigheid\" (business activity), except the designations specific regional business park for offices, specific regional business park for retail, and buffer for business parks. Such an area counts as an area other than industrial area.","evidenceIds":["e18","e28","e29"]},{"text":"Remark of rubric 17.3 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: both the main property and the flash point count for the classification; for liquid fuels only the flash point counts. The main property is the class under EC directives 67/548/EEC (substances) and 88/379/EEC (preparations). If a product carries two or more hazard symbols, the most relevant risk is taken; if those directives do not specify this, the ADR classification is followed.","evidenceIds":["e18","e30","e31","e32"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e21","e22","e23","e24","e25"]},{"text":"Storage places covered by rubric 48 are excluded from the row.","evidenceIds":["e2"]},{"text":"Remarks to rubric 17 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: the rubric covers solids and liquids. Gases are classified under rubric 16. Storage places and distribution installations that fall under rubric 15.5 (standard garages) or 19.8 (standard woodworking businesses) are not classified under rubric 17.","evidenceIds":["e18","e26","e27"]},{"text":"Rubric 17.4 in the same list, whose installations do not fall under 17.3: storage (other than storage under rubric 48) and/or sales points of dangerous substances of annex 7 to title I of VLAREM in packages of at most 25 litres or 25 kilograms, if the maximum storage is between 50 kg or 50 l and 5,000 kg or 5,000 l.","evidenceIds":["e10","e18","e34"]}],"timing":[{"text":"Annex I legend: category A: exploratory soil investigation at transfer, closure and bankruptcy and every twenty years; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"More than 10,000 kg up to and including 50,000 kg, installation entirely in an industrial area: category A.","evidenceIds":["e3","e4","e6"]},{"text":"More than 1,000 kg up to and including 50,000 kg, installation wholly or partly outside an industrial area: category A.","evidenceIds":["e3","e5","e6"]},{"text":"More than 50,000 kg: category B.","evidenceIds":["e7","e8","e9"]},{"text":"From 200 kg up to and including 10,000 kg wholly in an industrial area, or up to and including 1,000 kg otherwise: no soil category (band 1° of the VLAREM I list; Annex I does not list it).","evidenceIds":["e33"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 351 to 354).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","No general duty for a construction site or a contractor follows from this row. The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived.","Annex 7 to title I of VLAREM as in force on 31 May 2015 is not in the archive, so which products fall in the listed hazard classes is not settled here. A current CLP label does not by itself decide it.","The same row appears in another archived version of the annex for rubric 17 (from 4 October 2014).","Annex I lists no band 1°. In the VLAREM I list band 1° runs from 200 kg up to 10,000 kg wholly in an industrial area, or up to 1,000 kg otherwise, and has no soil category; such stores are not classified by this row.","LR5 improvement 2026-12-25: the remarks to rubrics 17 and 17.3, the definition of the areas and the limits of rubric 17.4 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e19"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57

- inputSha256: `8745c30bb860edbd18c07e89c31f313d3734064178b679c3b5c57bb9995d5452`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d2116c0c2620a9eae34c58e6 (context), flemish-vlarebo-2007/p-84cef939c83387c85a360f5c (cited), flemish-vlarebo-2007/p-7adf212f30f4a68d9e49bf6c (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (cited), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (cited), flemish-vlarebo-2007/p-7b077a657b0a9a711f186c18 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-a7432bee04415540273d256b (context), ovam-vlarem-i-annex1-2015-05-31/p-30287d36a48288b7d5915696 (cited), ovam-vlarem-i-annex1-2015-05-31/p-59b4d521e43a7b9ae14be06f (cited), ovam-vlarem-i-annex1-2015-05-31/p-963bf3893fe08936299f433e (context), ovam-vlarem-i-annex1-2015-05-31/p-7032be7ed576d547dfaae75f (context), ovam-vlarem-i-annex1-2015-05-31/p-1febeb62c8415ab5f21bfd7f (cited), ovam-vlarem-i-annex1-2015-05-31/p-dab8cafebca5cfda885fae8e (cited), ovam-vlarem-i-annex1-2015-05-31/p-e269b6d6addcff770eb09973 (context), ovam-vlarem-i-annex1-2015-05-31/p-4a737c9a940e5714715160bd (context), ovam-vlarem-i-annex1-2015-05-31/p-af3497b9670ebe1b690d2b00 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7e34e7b1191251f71b1ed563 (cited), ovam-vlarem-i-annex1-2015-05-31/p-bc0e3d85a10e5559e67512cc (cited), ovam-vlarem-i-annex1-2015-05-31/p-eff0d1713ebdf0584f95721a (context), ovam-vlarem-i-annex1-2015-05-31/p-85def08692fb8fab1fdaf39a (context), ovam-vlarem-i-annex1-2015-05-31/p-3928100b0c5cf3bb000bd85c (cited), ovam-vlarem-i-annex1-2015-05-31/p-2d23d315bb009728e23c992d (context), flemish-vlarebo-2007/p-5f83ff6dde1a5a1aef8be61f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 17.3.8, storage of substances dangerous for the environment, category A above 1 tonne and B above 100 tonnes","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"17.3.8."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslagplaatsen voor milieugevaarlijke stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een opslagcapaciteit van:"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"2°"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1 ton tot en met 100 ton"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"3°"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 100 ton"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Voor de toepassing van deze rubriek worden als \"gevaarlijke producten\" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-30287d36a48288b7d5915696","quote":"Deze rubriek betreft zowel vaste\nstoffen als vloeistoffen. Gassen zijn\ningedeeld in rubriek 16. De\nopslagplaatsen en\nverdeelinstallaties vallend onder de\ntoepassing van rubriek 15.5 en\nrubriek 19.8, zijn niet ingedeeld in"},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59b4d521e43a7b9ae14be06f","quote":"onderhavige rubriek 17."},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-1febeb62c8415ab5f21bfd7f","quote":"Opmerking Voor de toepassing van de\nindelingscriteria van deze subrubriek\nmoet zowel met de hoofdeigenschap als\nmet het ontvlammingspunt rekening\nworden gehouden. Voor de vloeibare\nbrandstoffen dient evenwel enkel\nrekening te worden gehouden met het\nontvlammingspunt.\nDaarbij wordt onder \"hoofdeigenschap\"\nverstaan : de catalogering volgens EG-\nrichtlijn 67/548/EEG van 27 juni 1967"},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-dab8cafebca5cfda885fae8e","quote":"betreffende de indeling, verpakking en\nhet kenmerken van gevaarlijke stoffen en\nde EG-richtlijn 88/379/EEG van 7 juni\n1988 betreffende de indeling, verpakking\nen het kenmerken van gevaarlijke\npreparaten; indien een product wordt\ngekenmerkt met twee of meer\ngevaarsymbolen, moet het meest\nrelevante risico in aanmerking worden\ngenomen;"},{"id":"e29","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-af3497b9670ebe1b690d2b00","quote":"17.3.8. Opslagplaatsen voor\nmilieugevaarlijke stoffen, met\nuitzondering van deze bedoeld\nonder rubriek 48, met een\nopslagcapaciteit van:\n1° meer dan 100 kg tot en met 1 3\nton"},{"id":"e30","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-af3497b9670ebe1b690d2b00","quote":"2° meer dan 1 ton tot en met 2 A\n100 ton\n3° meer dan 100 ton"},{"id":"e31","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7e34e7b1191251f71b1ed563","quote":"17.4. Opslagplaatsen, met uitzondering 3"},{"id":"e32","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-bc0e3d85a10e5559e67512cc","quote":"van deze bedoeld onder rubriek 48,\nen/of verkoopspunten van in\nbijlage 7 bij titel I van het VLAREM\nbedoelde gevaarlijke stoffen, in\nverpakkingen met een\ninhoudsvermogen van maximaal\n25 liter of 25 kilogram, voor zover\nde maximale opslag begrepen is\ntussen 50 kg of 50 l en 5.000 kg of\n5.000 l"},{"id":"e33","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-3928100b0c5cf3bb000bd85c","quote":"48.1. Doorvoeropslagplaatsen gelegen in\nzeehavengebieden, met uitsluiting\nvan de doorvoeropslagplaatsen op\nde voorkaaien die uitsluitend\nworden benut voor kortstondige\nopslag in afwachting van de\nverscheping of van de uiteindelijke\nbestemming na lossing:"},{"id":"e34","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"15.5.\nSTANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN\nA"}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 17.3.8. The table classifies installations; it does not name a contractor.","evidenceIds":["e1","e2","e11"]},"action":{"text":"The archived table lists category A for 2° and category B for 3°.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e11","e18","e19"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e14","e15","e16","e17"]},{"text":"The row is part of rubric 17.3: installations or storage places for dangerous products that do not fall under 17.2 or 17.4. Dangerous products are the substances of annex 7 to title I of VLAREM.","evidenceIds":["e9","e10"]},{"text":"Classification criterion of rubric 17.3 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: both the main property and the flash point of a product count, but for liquid fuels only the flash point counts. The main property is the classification under directives 67/548/EEC and 88/379/EEC; for a product with two or more hazard symbols the most relevant risk counts. So a liquid fuel is not placed in this row because it is dangerous for the environment; look at the rows for liquids by flash point.","evidenceIds":["e17","e27","e28"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e20","e21","e22","e23","e24"]},{"text":"Storage places covered by rubric 48 are excluded from the row. Rubric 48 in that list covers transit storage places (doorvoeropslagplaatsen) in seaport areas, without those on the quay fronts used only for short storage pending shipment or the final destination after unloading, and seaports and piers.","evidenceIds":["e2","e33"]},{"text":"Remarks of rubric 17 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: the rubric covers solids and liquids, while gases are classified in rubric 16; storage places that fall under rubric 15.5 (standard garages and bodywork companies) or 19.8 (standard woodworking companies) are not classified in rubric 17. A standard garage or bodywork company has its own row 15.5 (category A) in annex I, so leaving this row does not make its land free of soil duties; the consolidation shows no soil category for rubric 19.8.","evidenceIds":["e17","e34","e25","e26"]},{"text":"Storage places and sales points for dangerous substances in packages of at most 25 litres or 25 kilograms, with a maximum storage between 50 kg or l and 5,000 kg or l, fall under rubric 17.4 of that list and so outside rubric 17.3 and this row. The consolidation shows no soil category for rubric 17.4.","evidenceIds":["e9","e31","e32"]}],"timing":[{"text":"Annex I legend: category A: exploratory soil investigation at transfer, closure and bankruptcy and every twenty years; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"Storage capacity of more than 1 tonne up to and including 100 tonnes: category A.","evidenceIds":["e3","e4","e5"]},{"text":"Storage capacity of more than 100 tonnes: category B.","evidenceIds":["e6","e7","e8"]},{"text":"Storage capacity of more than 100 kg up to 1 tonne: band 1° of the consolidation, without a soil category; annex I does not list it.","evidenceIds":["e29","e30"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 379 to 381).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. No general duty for a construction site or a contractor follows from this row.","Annex 7 to title I of VLAREM as in force on 31 May 2015 is not in the archive, so which products fall in the listed hazard classes is not settled here. A current CLP label does not by itself decide it.","The same row appears in another archived version of the annex for rubric 17 (from 4 October 2014).","Annex I lists no band 1° for this row. The consolidation has it (more than 100 kg up to 1 tonne) without a soil category, so stores of 1 tonne or less are not classified by this row.","LR5 improvement 2026-12-25: the classification criterion, the remarks of rubric 17 and the limits with rubrics 17.4 and 48 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e18"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-337b7ef3-6e19-4f7c-a914-16b75634cf11

- inputSha256: `932a4468b8a6ddfa9362d5d91cb47d31f7fcdfb131aa6f9e44c4ffe3142d665c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d2116c0c2620a9eae34c58e6 (context), flemish-vlarebo-2007/p-84cef939c83387c85a360f5c (cited), flemish-vlarebo-2007/p-7adf212f30f4a68d9e49bf6c (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (cited), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (cited), flemish-vlarebo-2007/p-7b077a657b0a9a711f186c18 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-a7432bee04415540273d256b (context), ovam-vlarem-i-annex1-2015-05-31/p-30287d36a48288b7d5915696 (cited), ovam-vlarem-i-annex1-2015-05-31/p-59b4d521e43a7b9ae14be06f (cited), ovam-vlarem-i-annex1-2015-05-31/p-963bf3893fe08936299f433e (context), ovam-vlarem-i-annex1-2015-05-31/p-af3497b9670ebe1b690d2b00 (context), ovam-vlarem-i-annex1-2015-05-31/p-7e34e7b1191251f71b1ed563 (cited), ovam-vlarem-i-annex1-2015-05-31/p-bc0e3d85a10e5559e67512cc (context), ovam-vlarem-i-annex1-2015-05-31/p-e25b0386d6d2f59ef5bdb856 (cited), ovam-vlarem-i-annex1-2015-05-31/p-779c50718cb8ae456f56cb0d (cited), ovam-vlarem-i-annex1-2015-05-31/p-0d7cad7372d1fe0a0b2a9152 (cited), ovam-vlarem-i-annex1-2015-05-31/p-f1052c1b46ee13ef9dccea2a (cited), ovam-vlarem-i-annex1-2015-05-31/p-4a737c9a940e5714715160bd (context), ovam-vlarem-i-annex1-2015-05-31/p-ec54757447e14735e34bfaa0 (context), ovam-vlarem-i-annex1-2015-05-31/p-6fee1d5ef7f9e6acce13c10b (cited), ovam-vlarem-i-annex1-2015-05-31/p-cd1e183751e237f1ea4e90cf (context), flemish-vlarebo-2007/p-5f83ff6dde1a5a1aef8be61f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-337b7ef3-6e19-4f7c-a914-16b75634cf11","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 17.3.9, 3°, fuel dispensing installations for motor vehicles that are not classified in 17.3.9, 1° and 2°, category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"17.3.9."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"Brandstofverdeelinstallaties voor motorvoertuigen, zijnde installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen bestemd voor de voeding van de erop geïnstalleerde motor(en) :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"3°"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichtingen die niet ingedeeld zijn in rubriek 17.3.9.1° en 2°"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Voor de toepassing van deze rubriek worden als \"gevaarlijke producten\" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-30287d36a48288b7d5915696","quote":"Deze rubriek betreft zowel vaste\nstoffen als vloeistoffen. Gassen zijn\ningedeeld in rubriek 16. De\nopslagplaatsen en\nverdeelinstallaties vallend onder de\ntoepassing van rubriek 15.5 en\nrubriek 19.8, zijn niet ingedeeld in"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59b4d521e43a7b9ae14be06f","quote":"onderhavige rubriek 17."},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7e34e7b1191251f71b1ed563","quote":"1° inrichtingen voor de verdeling 3\nvan de in rubriek 17.3.6 of in\nrubriek 17.3.7 bedoelde\nvloeistoffen met maximaal 1\nverdeelslang\n2° inrichtingen voor de verdeling 2 [...]\nvan de in rubriek 17.3.4, in\nrubriek 17.3.5 , in rubriek\n17.3.6 of in rubriek 17.3.7\nbedoelde vloeistoffen met\nmaximaal 2 verdeelslangen\nwaarmee uitsluitend eigen\nbedrijfsvoertuigen worden\nbevoorraad\n3° overige inrichtingen"},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-779c50718cb8ae456f56cb0d","quote":"17.3.6. Opslagplaatsen voor vloeistoffen"},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0d7cad7372d1fe0a0b2a9152","quote":"met een ontvlammingspunt hoger\ndan 55°C, maar dat 100°C niet\novertreft,"},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-f1052c1b46ee13ef9dccea2a","quote":"17.3.7. Opslagplaatsen voor vloeistoffen\nmet een ontvlammingspunt hoger\ndan 100° C,"},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-6fee1d5ef7f9e6acce13c10b","quote":"17.3.4. Opslagplaatsen voor zeer licht\nontvlambare en licht ontvlambare\nvloeistoffen,"},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e25b0386d6d2f59ef5bdb856","quote":"17.3.5. Opslagplaatsen voor ontvlambare\nvloeistoffen,"},{"id":"e29","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"15.5.\nSTANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN\nA"}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 17.3.9, 3°. The table classifies installations; it does not name a contractor.","evidenceIds":["e1","e2","e4","e8"]},"action":{"text":"The archived table lists category B for the remaining fuel dispensing installations of 3°.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e8","e14","e15"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e10","e11","e12","e13"]},{"text":"The row is part of rubric 17.3: installations or storage places for dangerous products that do not fall under 17.2 or 17.4. Dangerous products are the substances of annex 7 to title I of VLAREM.","evidenceIds":["e6","e7"]},{"text":"The installation fills the fuel tanks of motor vehicles with liquid hydrocarbons for the engine or engines mounted on them.","evidenceIds":["e2"]},{"text":"The installation is not classified in rubric 17.3.9, 1° or 2°. In the unofficial consolidation of the VLAREM I list of 31 May 2015 these are: 1° installations with at most one dispensing hose for liquids of rubric 17.3.6 (flash point above 55 °C up to 100 °C) or 17.3.7 (flash point above 100 °C); 2° installations with at most two dispensing hoses for liquids of rubrics 17.3.4 to 17.3.7 that supply only company vehicles of the business itself. Rubrics 17.3.4 and 17.3.5 are the extremely, highly and simply flammable liquids. Row 3° is every other dispensing installation.","evidenceIds":["e3","e4","e12","e23","e24","e25","e26","e27","e28"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e16","e17","e18","e19","e20"]},{"text":"Dispensing installations of 17.3.9, 1° and 2° are not in this row, and annex I lists no soil category for them. A yard pump with one hose for a fuel with a flash point above 55 °C, or a yard pump with at most two hoses that supplies only the company's own vehicles, is therefore not a risk installation by reason of rubric 17.3.9.","evidenceIds":["e1","e3","e4","e23"]},{"text":"Remark of rubric 17 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: dispensing installations that fall under rubric 15.5 (standard garages and bodywork companies) or 19.8 (standard woodworking companies) are not classified in rubric 17. A standard garage or bodywork company has its own row 15.5 (category A) in annex I, so leaving this row does not make its land free of soil duties; the consolidation shows no soil category for rubric 19.8.","evidenceIds":["e13","e29","e21","e22"]}],"timing":[{"text":"Annex I legend: category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e9"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 382 to 383).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. No general duty for a construction site or a contractor follows from this row.","Whether a contractor's own depot pump falls under 1°, 2° or 3° depends on the fuel, the number of hoses and the vehicles supplied; those facts must be established for the site.","Fuel storage tanks are classified in other rows of rubric 17.3. A pump outside this row can therefore still stand on risk land because of its tank.","The same row appears in another archived version of the annex for rubric 17 (from 4 October 2014).","LR5 improvement 2026-12-25: items 1° and 2° of rubric 17.3.9 and the remark of rubric 17 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e14"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000122

- inputSha256: `78cdb570fc0de31ba13f5a46074ea02811021505dcb72ebfb7420ea04d602196`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a4fa9c30b014b80824627c95 (context), flemish-vlarebo-2007/p-3056f4dce6665a79e492b4df (cited), flemish-vlarebo-2007/p-7f182b2113a9786acf6eca83 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), ovam-vlarem-i-annex1-2015-05-31/p-387370e5d7adfded04594560 (context), ovam-vlarem-i-annex1-2015-05-31/p-6fe3c6edd64bb4d03b87f7d0 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e97a3329d3c835550460d12c (cited), ovam-vlarem-i-annex1-2015-05-31/p-fde1c9d48869a7cd14eab30f (cited), ovam-vlarem-i-annex1-2015-05-31/p-38f6d36892fdc5fe8b8a9c6a (context), ovam-vlarem-i-annex1-2015-05-31/p-74fc1bc6a745550cab4899dd (context), ovam-vlarem-i-annex1-2015-05-31/p-491b8adb303780718ded73d5 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e181f93124340508f0b22390 (context), flemish-vlarebo-2007/p-5f83ff6dde1a5a1aef8be61f (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (cited), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000122","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions), rubric 12.1: electricity production installations not covered by rubrics 20.1.5, 20.1.6 and 43.2 (nuclear fuel cycle aspects, solar electricity and installations under rubrics 15.5 and 19.8 excepted) are category A above 300 kW up to 10,000 kW and category B above 10,000 kW installed total electrical power (also every twenty or ten years, per arts. 62 and 61)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3056f4dce6665a79e492b4df","versionId":"1540301","versionStart":"2014-10-04","quote":"12.1. Elektriciteitsproductie\nniet in rubrieken 20.1.5, 20.1.6 en 43.2 bedoelde inrichtingen voor elektriciteitsproductie, uitgezonderd de aspecten die betrekking hebben op de kernbrandstofcyclus, met een geïnstalleerd totaal elektrisch vermogen van:\n2° meer dan 300 kW tot en met 10.000 kW A\n3° meer dan 10.000 kW B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3056f4dce6665a79e492b4df","versionId":"1540301","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-3056f4dce6665a79e492b4df","versionId":"1540301","versionStart":"2014-10-04","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-3056f4dce6665a79e492b4df","versionId":"1540301","versionStart":"2014-10-04","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3056f4dce6665a79e492b4df","versionId":"1540301","versionStart":"2014-10-04","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3056f4dce6665a79e492b4df","versionId":"1540301","versionStart":"2014-10-04","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-6fe3c6edd64bb4d03b87f7d0","quote":"niet in rubrieken 20.1.5. en\n20.1.6. bedoelde inrichtingen voor"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-6fe3c6edd64bb4d03b87f7d0","quote":"Uitzondering:\nElektriciteitsproductie op basis van zonne-\nenergie is niet ingedeeld"},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e97a3329d3c835550460d12c","quote":"De inrichtingen voor\nelektriciteitsproductie, vallend onder de\ntoepassing van rubriek 15.5 en rubriek\n19.8, zijn niet ingedeeld in onderhavige\nrubriek 12.1."},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-fde1c9d48869a7cd14eab30f","quote":"1° a) 100 kW tot en met 300 kW, 3 [...]\nwanneer de inrichting behoort bij\neen noodgroep en volledig is\ngelegen in een industriegebied\nb) 100 kW tot en met 300 kW voor de 2 T [...]\nandere dan de sub a) bedoelde\ngevallen"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-491b8adb303780718ded73d5","quote":"Rubriek 43.2. [...]"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"15.5.\nSTANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN\nA"}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an installation for electricity production not covered by rubrics 20.1.5, 20.1.6 and 43.2, other than aspects relating to the nuclear fuel cycle, under historical rubric 12.1.","evidenceIds":["e1","e4"]},"action":{"text":"Category A or B according to the listed bands. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. Category B (annex I legend): orienting investigation compulsory at transfer, closure and bankruptcy, and every ten years. The operative periodic schedules are in art. 62 (A) and art. 61 (B).","evidenceIds":["e1","e2","e3","e7","e14","e15"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e7"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e8"]}],"exceptions":[{"text":"Installations under rubrics 20.1.5, 20.1.6 or 43.2 and aspects concerning the nuclear fuel cycle are excluded from this entry.","evidenceIds":["e1"]},{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e10","e11"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e12","e13"]},{"text":"Exception and remark of rubric 12.1 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: electricity production based on solar energy is not classified, and installations for electricity production that fall under rubric 15.5 (standard garages and bodywork companies) or 19.8 (standard woodworking companies) are not classified in rubric 12.1. A standard garage or bodywork company has its own row 15.5 (category A) in annex I, so leaving this row does not make its land free of soil duties; the consolidation shows no soil category for rubric 19.8.","evidenceIds":["e6","e21","e17","e18"]},{"text":"The rubric number refers to that VLAREM I list and is only indicative (footnote 1), and references to other rubrics in the description refer to that list (footnote 3). In the consolidation the description of 12.1 names only rubrics 20.1.5 and 20.1.6, and rubric 43.2 has no text.","evidenceIds":["e4","e5","e16","e20"]}],"timing":[{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e2"]},{"text":"Category B (annex I legend): orienting investigation compulsory at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e3"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e14"]},{"text":"Art. 61 (version 1310285, in force from 23 February 2017) requires operators of category B risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2011 for exploitation begun before 29 October 1995; before 31 December 2015 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within six years if no orienting investigation was done in the preceding ten years, otherwise within ten years of commencement; then every ten years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e15"]}],"quantities":[{"text":"More than 300 kW up to and including 10,000 kW installed total electrical power: A; more than 10,000 kW: B. Annex I lists no sub-rubric 1°. The consolidation has it (100 kW up to and including 300 kW) without a soil category, so at most 300 kW has no category in annex I.","evidenceIds":["e1","e19"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. Rubric 43.2 is empty there, so what the exclusion of rubric 43.2 in annex I still covers is unknown.","Annex I legend, art. 21 and arts. 61 and 62 are quoted from the archived VLAREBO. Column 8 of the DABM classification list and DABM art. 5.1.1, 10° and 11° were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent establishment begun before 1 June 2015.","LR5 improvement 2026-12-25: the exceptions of rubric 12.1 for solar electricity and for rubrics 15.5 and 19.8 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e14"],"note":"Latest version start among the quoted passages (art. 62, version 1553778, from 6 December 2026): the day from which all quoted versions apply together, not the day the classification first applied. The quoted annex I row (item version 1540301) is in force from 4 October 2014, art. 21 (version 1494946) from 12 February 2024 and art. 61 (version 1310285) from 23 February 2017; the previous version of art. 62 (1310286, 23 February 2017 to 5 December 2026) had the same schedule. Earlier versions were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000097

- inputSha256: `411da5b89b3e67c25f07576f36cd066fab2139ba7b439c38ce412d4b48d5a481`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2a96ffdefbe9e7699cec3bda (context), flemish-vlarebo-2007/p-b64933fbc3944967935420ba (cited), flemish-vlarebo-2007/p-88fa5f212359d51c074da825 (context), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (context), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (cited), flemish-vlarebo-2007/p-0b564fa0820959decd886341 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), ovam-vlarem-i-annex1-2015-05-31/p-e9689ade6fbdb50c271a76f0 (context), ovam-vlarem-i-annex1-2015-05-31/p-bba984d2be7ccb2fad035c53 (cited), ovam-vlarem-i-annex1-2015-05-31/p-d0fa88cd861f65376c91fb36 (cited), ovam-vlarem-i-annex1-2015-05-31/p-11cf741f7d471d17edcb97a3 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2510ef56fbb5f0e7413d5038 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7d7f5f77d3bf5b5c91dd2382 (cited), ovam-vlarem-i-annex1-2015-05-31/p-797c8e3014281e32db41252c (context), ovam-vlarem-i-annex1-2015-05-31/p-5885a61a48e39acd4ae331e0 (context), ovam-vlarem-i-annex1-2015-05-31/p-4cbfe60a295610a28dcbfec5 (cited), ovam-vlarem-i-annex1-2015-05-31/p-be255456f6295b7ea5c6376a (context), ovam-vlarem-i-annex1-2015-05-31/p-93d1a68df03e0306c6f23ba9 (context), ovam-vlarem-i-annex1-2015-05-31/p-63ca356359262872fe45ece6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7b4c67975fe0f4e51a8c794f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000097","kind":"threshold","title":"VLAREBO Annex I (risk establishments whose exploitation began before 1 June 2015), rubric 30.2, 1°: production of articles of clay, gypsum, ash and the like, ceramics, fired earth, concrete and similar materials (not rubrics 20.3.5, 30.2, 2° or 30.9) with total installed motive power above 10 kW is category O (orienting soil investigation at transfer, closure and bankruptcy), unless art. 21 excludes the establishment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b64933fbc3944967935420ba","versionId":"1540326","versionStart":"2014-10-04","quote":"30.2. De productie van:\n1° voorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :\nb) meer dan 10 kW tot en met 200 kW O\nc) meer dan 200 kW O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-e4eade3c2e83b957d11b808d","versionId":"1356683","versionStart":"2019-04-01","quote":"30.2.\nDe productie van:\n1°\nvoorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :\nb)\nmeer dan 10 kW tot en met 200 kW\nO\nc)\nmeer dan 200 kW"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-bba984d2be7ccb2fad035c53","quote":"20.3.5. Het fabriceren van keramische\nproducten door middel van\nverhitting, met name dakpannen,\nbakstenen, vuurvaste stenen,\ntegels, aardewerk of porselein"},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-d0fa88cd861f65376c91fb36","quote":"met:"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-11cf741f7d471d17edcb97a3","quote":"a) een totaal geïnstalleerde\ndrijfkracht van:\n1° a) 5 kW tot en met 200 3 [...]\nkW als de inrichting\nvolledig in een\nindustriegebied ligt\nb) 5 kW tot en met 100 3 [...]\nkW als de inrichting\nvolledig of gedeeltelijk\nin een ander gebied dan\neen industriegebied ligt\n2° a) meer dan 200 kW tot 2 A A\nen met 1.000 kW als de\ninrichting volledig in"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2510ef56fbb5f0e7413d5038","quote":"een industriegebied ligt\nb) meer dan 100 kW tot 2 A A"},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2510ef56fbb5f0e7413d5038","quote":"b) een productiecapaciteit in 1 M,X,Yk A P J,R A,S\ngewicht van meer dan 75 ton\nper dag\nc) een ovencapaciteit van meer 1 M,X A P J,R A,S\ndan 4 m3 en met een"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d7f5f77d3bf5b5c91dd2382","quote":"plaatsingsdichtheid per oven\nvan meer dan 300 kg/m"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-4cbfe60a295610a28dcbfec5","quote":"a) 5 kW tot en met 10 kW 3"},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-63ca356359262872fe45ece6","quote":"zie ook rubriek 20.3"}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment producing articles of clay, gypsum, ash (asse) and the like, or of ceramics, fired earth (gebakken aarde), concrete and other similar materials, with a total installed motive power above 10 kW (VLAREBO Annex I, rubric 30.2, 1°, b) and c)).","evidenceIds":["e1","e2"]},"action":{"text":"Category O in both listed power bands, for a risk establishment within VLAREBO art. 21 (Annex I covers establishments whose exploitation began before 1 June 2015): under the Annex I legend an orienting soil investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy. The legend gives category O no periodic investigation.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version in force from 12 February 2024).","evidenceIds":["e4"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e5"]},{"text":"Annex I footnote (1): the rubric number corresponds to the VLAREM I Annex 1 classification list as in force on 31 May 2015 and is only indicative; a later change of that list does not change the operator's or transferor's Soil Decree or VLAREBO obligations. The description of the rubric controls.","evidenceIds":["e11"]}],"exceptions":[{"text":"Not this rubric: production covered by rubric 20.3.5, by rubric 30.2, 2° (cement clinker, lk-7016b71a-2f4a-42a2-af92-000000000098) or by rubric 30.9 (brickworks, lk-93fe33b2-6e29-4891-b425-b574fc979746). Under Annex I footnote (3) the reference to rubric 20.3.5 means that rubric in the VLAREM I list of 31 May 2015. In the unofficial consolidation it is the manufacture of ceramic products by heating, in particular roof tiles, bricks, refractory bricks, tiles, earthenware or porcelain, with: a total installed motive power from 5 kW; a production capacity of more than 75 tonnes per day; or a kiln capacity of more than 4 m³ with a setting density per kiln of more than 300 kg/m³. Such a works is therefore judged under rubric 20.3.5, not here. In its lowest power band (5 kW up to 200 kW wholly in an industrial area, up to 100 kW elsewhere) the consolidation shows no soil category; the higher bands are category A (lk-7016b71a-2f4a-42a2-af92-000000000154).","evidenceIds":["e1","e2","e12","e14","e15","e16","e17","e18","e19"]},{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e6"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e7","e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e9","e10"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the corresponding rubric of the VLAREM I list of 31 May 2015 apply correspondingly. In the unofficial consolidation row 30.2, 1° has no remark or exception of its own beyond the exclusions above; the heading of rubric 30 only says \"see also rubric 20.3\".","evidenceIds":["e13","e21"]}],"timing":[{"text":"Annex I legend, category O: orienting soil investigation at transfer, at closure and at bankruptcy; no periodic investigation.","evidenceIds":["e3"]}],"quantities":[{"text":"Total installed motive power more than 10 kW up to and including 200 kW (b): category O; more than 200 kW (c): category O. Annex I lists no band of 10 kW or less; the consolidation has a band a) of 5 kW up to and including 10 kW without a soil category.","evidenceIds":["e1","e2","e20"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","O, A and B are soil-investigation categories under the Soil Decree and VLAREBO, not environmental-permit classes; the classification says nothing about whether the activity is permitted. Whether a transfer of risk land needs a new orienting investigation is governed by VLAREBO art. 64, § 1 and the Soil Decree, not restated here.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. It does not explain which ceramic or fired-earth products are left for rubric 30.2, 1° next to rubric 20.3.5; decide that on the facts of the production.","Sources: art. 21 of VLAREBO (version 1494946, from 12 February 2024) and the consolidated Annex I (version 1356683, from 1 April 2019; same wording as the cited fragment 1540326, whose 2014 Codex start date is publisher metadata). DABM art. 5.1.1 and column 8 of the DABM classification list were not read.","LR5 improvement 2026-12-25: the content of rubric 20.3.5 and the band without a soil category were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 21, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9e899ce8-d7f2-432d-868b-54ae9a513844

- inputSha256: `8bf2f3db543b39a87d04c0fa23c1fca41a210ef40d6bc8e8fb90f6d9170c8a1f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0178266e854de0f1dfe6a67a (context), flemish-vlarebo-2007/p-c13565f3000b6ac114f8a196 (cited), flemish-vlarebo-2007/p-01a9e18589a3176ed5a71227 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), ovam-vlarem-i-annex1-2015-05-31/p-85def08692fb8fab1fdaf39a (context), ovam-vlarem-i-annex1-2015-05-31/p-3928100b0c5cf3bb000bd85c (cited), ovam-vlarem-i-annex1-2015-05-31/p-2d23d315bb009728e23c992d (context), ovam-vlarem-i-annex1-2015-05-31/p-fa559f9d88c85f4ed871faa6 (context), ovam-vlarem-i-annex1-2015-05-31/p-133e94da6a7a84bd5895ee1a (cited), ovam-vlarem-i-annex1-2015-05-31/p-60ea888be24cbf6fff12a5a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e899ce8-d7f2-432d-868b-54ae9a513844","kind":"reference","title":"VLAREBO Annex I: historical rubric 26.2. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-c13565f3000b6ac114f8a196","versionId":"1356683","versionStart":"2019-04-01","quote":"26.2."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-c13565f3000b6ac114f8a196","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslagplaatsen voor lijmen en niet voor consumptie bestemde gelatine, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 10 ton"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-c13565f3000b6ac114f8a196","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-3928100b0c5cf3bb000bd85c","quote":"48.1. Doorvoeropslagplaatsen gelegen in\nzeehavengebieden, met uitsluiting\nvan de doorvoeropslagplaatsen op\nde voorkaaien die uitsluitend\nworden benut voor kortstondige\nopslag in afwachting van de\nverscheping of van de uiteindelijke\nbestemming na lossing:"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-133e94da6a7a84bd5895ee1a","quote":"26.2. Opslagplaatsen voor lijmen en 2 T A\nniet voor consumptie bestemde\ngelatine, met uitzondering van\ndeze bedoeld onder rubriek 48,\nvan meer dan 10 ton"}],"actor":{"text":"Installation matching archived rubric 26.2.: Opslagplaatsen voor lijmen en niet voor consumptie bestemde gelatine, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 10 ton","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e7"]}],"exceptions":[{"text":"Not this rubric: storage covered by rubric 48, read under Annex I footnote (3) as rubric 48 of the VLAREM I list of 31 May 2015. In the unofficial consolidation of that list it covers transit storage places (doorvoeropslagplaatsen) in seaport areas, without those on the quay fronts used only for short storage pending shipment or the final destination after unloading, and seaports and piers. Glue stored elsewhere, such as on a company yard, stays in rubric 26.2.","evidenceIds":["e2","e13","e15"]},{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e9","e10"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the corresponding rubric of the VLAREM I list of 31 May 2015 apply correspondingly. In the unofficial consolidation row 26.2 has no other exception than the one for rubric 48; the introduction of rubric 26 only defines areas, which this row does not use.","evidenceIds":["e14","e16"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 23, row 8 (global row 544); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. Which stores in a seaport area count as transit storage is not decided here.","LR5 improvement 2026-12-25: the scope of the excluded rubric 48 was added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000096","evidenceIds":["e1","e2","e3"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000096 stated the same Annex I row (rubric 26.2, category A) from the Codex fragment version 1540322 with identical wording; merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e6"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000113

- inputSha256: `b10219aabcb6b3bc7eb633c9aae52a2a96271fd344768db0acac67c403de88e2`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0487c96fb04a101414e9eba5 (cited), flemish-vlarebo-2007/p-9581318fe12441d83273fc80 (cited), flemish-vlarebo-2007/p-ce427f07557b031792203344 (cited), flemish-vlarebo-2007/p-241032ecd55b56e1cd20f96f (context), flemish-vlarebo-2007/p-fb88e9b70b7dcae07a2b9cdb (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (cited), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), ovam-vlarem-i-annex1-2015-05-31/p-b07a67014297a069141cbec8 (context), ovam-vlarem-i-annex1-2015-05-31/p-59e918ff339cca14bf8ab17c (cited), ovam-vlarem-i-annex1-2015-05-31/p-47fb6ee60e565957fb295137 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2bc3e3075fb363b8476392d4 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e546fcdf8658f22961f599b0 (context), ovam-vlarem-i-annex1-2015-05-31/p-fc466c94a3ce4659154659d7 (context), ovam-vlarem-i-annex1-2015-05-31/p-0f8d5ce4f6133a718f16f5dd (cited), ovam-vlarem-i-annex1-2015-05-31/p-75c6550a6055177bf94da109 (cited), ovam-vlarem-i-annex1-2015-05-31/p-0a5f62c60c4317a8cde741fc (context), flemish-vlarebo-2007/p-5f83ff6dde1a5a1aef8be61f (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (cited), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000113","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 29, such as metalworking linked to actual building or demolition works), rubric 29.5.2: smithies other than 29.5.1 and establishments for mechanical treatment of metals or manufacture of metal articles are category O from 5 kW up to 200 kW (wholly in an industrial area) or 100 kW (elsewhere) installed motive power, and category A above those values (also every twenty years, per art. 62)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9581318fe12441d83273fc80","versionId":"1540451","versionStart":"2019-04-01","quote":"29.5.2. Smederijen, andere dan deze bedoeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:\n1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-ce427f07557b031792203344","versionId":"1540451","versionStart":"2019-04-01","quote":"b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O\n2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nb) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A\n3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nb) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3cd2049d10a34e66593de49b","versionId":"1540451","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3cd2049d10a34e66593de49b","versionId":"1540451","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59e918ff339cca14bf8ab17c","quote":"Uitzondering:\nHet mechanisch, thermisch of\nfysisch bewerken van metaal,\nalsook het stralen met zand of\nandere producten gekoppeld aan de\nuitvoering van eigenlijke bouw- of\nsloopwerken, is niet in deze rubriek"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"ingedeeld."},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden\nzoals bepaald door de\nstedenbouwkundige voorschriften\nvan een goedgekeurd plan van\naanleg, een ruimtelijk\nuitvoeringsplan of een behoorlijk\nvergunde, niet vervallen\nverkavelingsvergunning.\nAls de bestemming is vastgelegd in\neen ruimtelijk uitvoeringsplan,\nwordt onder “industriegebied” de\ncategorie van gebiedsaanduiding\n“bedrijvigheid” verstaan, met\nuitzondering van de volgende\ngebiedsaanduidingen die onder deze\ncategorie vallen:\n- specifiek regionaal\nbedrijventerrein voor kantoren;"},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2bc3e3075fb363b8476392d4","quote":"- specifiek regionaal\nbedrijventerrein voor kleinhandel;\n- buffer voor bedrijventerreinen."},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0f8d5ce4f6133a718f16f5dd","quote":"De inrichtingen voor het\nmechanisch behandelen van\nmetalen, vallend onder de\ntoepassing van rubriek 15.5 en\nvan rubriek 19.8, zijn niet"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-75c6550a6055177bf94da109","quote":"ingedeeld in onderhavige\nrubriek."},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"15.5.\nSTANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN\nA"}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, a smithy other than those of rubric 29.5.1 or an establishment for the mechanical treatment of metals and the manufacture of metal articles, under rubric 29.5.2.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Category O or A according to installed total motive power and location. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. The operative periodic schedules are in art. 62 (A) and art. 61 (B).","evidenceIds":["e1","e2","e3","e4","e7","e14"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e7"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e8"]},{"text":"Meaning of the areas in rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: the areas are those set by the zoning rules of an approved plan of construction (plan van aanleg), a spatial implementation plan (ruimtelijk uitvoeringsplan) or a duly granted subdivision permit that has not lapsed. If a spatial implementation plan sets the destination, 'industrial area' means the category 'bedrijvigheid' (business), except specific regional business parks for offices, those for retail, and buffers for business parks.","evidenceIds":["e6","e17","e18"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e10","e11"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e12","e13"]},{"text":"Exception of rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the carrying out of actual building or demolition works, is not classified under rubric 29. The rubric number refers to that VLAREM I list and is only indicative (footnote 1).","evidenceIds":["e5","e6","e15","e16"]},{"text":"Remark of rubric 29.5.2 in the same list: establishments for the mechanical treatment of metals that fall under rubric 15.5 (standard garages and bodywork companies) or 19.8 (standard woodworking companies) are not classified in this rubric. A standard garage or bodywork company has its own row 15.5 (category A) in annex I, so leaving this row does not make its land free of soil duties; the consolidation shows no soil category for rubric 19.8.","evidenceIds":["e6","e19","e20","e21"]}],"timing":[{"text":"Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O.","evidenceIds":["e3"]},{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e4"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e14"]}],"quantities":[{"text":"Wholly in an industrial area: 5 kW to 200 kW inclusive O; more than 200 kW A (2° a and 3° a). Wholly or partly in an area other than an industrial area: 5 kW to 100 kW inclusive O; more than 100 kW A (2° b and 3° b). Below 5 kW the row lists no category.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. Whether particular metalworking is linked to actual building or demolition works depends on the facts; the text does not say that a permanent workshop is excepted because it makes parts for building works.","The legend, footnotes and row are quoted from annex I as archived; art. 21 from version 1494946 (from 12 February 2024); arts. 61 and 62 from versions 1310285 and 1553778 where cited. Column 8 of the DABM classification list and DABM art. 5.1.1, 10° and 11° (meaning of temporary and mobile establishments) were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent yard or workshop begun before 1 June 2015.","LR5 improvement 2026-12-25: the exceptions of rubric 29 and the meaning of the areas were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e14"],"note":"Start of the archived Codex Vlaanderen version of Art. 62, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000114

- inputSha256: `21b61b915159aa144b7daafa792a49da1e390ed65e41e42715fd7430fdf9031c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9581318fe12441d83273fc80 (context), flemish-vlarebo-2007/p-ce427f07557b031792203344 (cited), flemish-vlarebo-2007/p-241032ecd55b56e1cd20f96f (context), flemish-vlarebo-2007/p-fb88e9b70b7dcae07a2b9cdb (context), flemish-vlarebo-2007/p-0487c96fb04a101414e9eba5 (cited), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (cited), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), ovam-vlarem-i-annex1-2015-05-31/p-b07a67014297a069141cbec8 (context), ovam-vlarem-i-annex1-2015-05-31/p-59e918ff339cca14bf8ab17c (cited), ovam-vlarem-i-annex1-2015-05-31/p-47fb6ee60e565957fb295137 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2bc3e3075fb363b8476392d4 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e546fcdf8658f22961f599b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000114","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 29, such as metalworking linked to actual building or demolition works), rubric 29.5.3: establishments for thermal treatment of metals or metal articles are category O, A or B according to thermal power and location (industrial area: 5-200 kW O, above 200-1,000 kW A, above 1,000 kW B; elsewhere: 5-100 kW O, above 100-500 kW A, above 500 kW B)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ce427f07557b031792203344","versionId":"1540451","versionStart":"2019-04-01","quote":"29.5.3. Inrichtingen voor het thermisch behandelen van metalen of voorwerpen uit metaal met een thermisch vermogen van:\n1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O\nb) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O\n2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nb) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A\n3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B\nb) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3cd2049d10a34e66593de49b","versionId":"1540451","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3cd2049d10a34e66593de49b","versionId":"1540451","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59e918ff339cca14bf8ab17c","quote":"Uitzondering:\nHet mechanisch, thermisch of\nfysisch bewerken van metaal,\nalsook het stralen met zand of\nandere producten gekoppeld aan de\nuitvoering van eigenlijke bouw- of\nsloopwerken, is niet in deze rubriek"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"ingedeeld."},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden\nzoals bepaald door de\nstedenbouwkundige voorschriften\nvan een goedgekeurd plan van\naanleg, een ruimtelijk\nuitvoeringsplan of een behoorlijk\nvergunde, niet vervallen\nverkavelingsvergunning.\nAls de bestemming is vastgelegd in\neen ruimtelijk uitvoeringsplan,\nwordt onder “industriegebied” de\ncategorie van gebiedsaanduiding\n“bedrijvigheid” verstaan, met\nuitzondering van de volgende\ngebiedsaanduidingen die onder deze\ncategorie vallen:\n- specifiek regionaal\nbedrijventerrein voor kantoren;"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2bc3e3075fb363b8476392d4","quote":"- specifiek regionaal\nbedrijventerrein voor kleinhandel;\n- buffer voor bedrijventerreinen."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment for the thermal treatment of metals or metal articles under rubric 29.5.3.","evidenceIds":["e1","e5"]},"action":{"text":"Category O, A or B according to thermal power and location. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. Category B (annex I legend): orienting investigation compulsory at transfer, closure and bankruptcy, and every ten years. The operative periodic schedules are in art. 62 (A) and art. 61 (B).","evidenceIds":["e1","e2","e3","e4","e7","e15","e14"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e7"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e8"]},{"text":"Meaning of the areas in rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: the areas are those set by the zoning rules of an approved plan of construction (plan van aanleg), a spatial implementation plan (ruimtelijk uitvoeringsplan) or a duly granted subdivision permit that has not lapsed. If a spatial implementation plan sets the destination, 'industrial area' means the category 'bedrijvigheid' (business), except specific regional business parks for offices, those for retail, and buffers for business parks.","evidenceIds":["e6","e18","e19"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e10","e11"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e12","e13"]},{"text":"Exception of rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the carrying out of actual building or demolition works, is not classified under rubric 29. The rubric number refers to that VLAREM I list and is only indicative (footnote 1).","evidenceIds":["e5","e6","e16","e17"]}],"timing":[{"text":"Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O.","evidenceIds":["e2"]},{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e3"]},{"text":"Category B (annex I legend): orienting investigation compulsory at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e4"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e15"]},{"text":"Art. 61 (version 1310285, from 23 February 2017) requires operators of category B risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2011 for exploitation begun before 29 October 1995; before 31 December 2015 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within six years if no orienting investigation was done in the preceding ten years, otherwise within ten years of commencement; then every ten years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e14"]}],"quantities":[{"text":"Wholly in an industrial area: 5 kW to 200 kW inclusive O; more than 200 kW up to 1,000 kW inclusive A; more than 1,000 kW B. Wholly or partly in another area: 5 kW to 100 kW inclusive O; more than 100 kW up to 500 kW inclusive A; more than 500 kW B. Below 5 kW the row lists no category.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. Whether particular metalworking is linked to actual building or demolition works depends on the facts; the text does not say that a permanent workshop is excepted because it makes parts for building works.","The legend, footnotes and row are quoted from annex I as archived; art. 21 from version 1494946 (from 12 February 2024); arts. 61 and 62 from versions 1310285 and 1553778 where cited. Column 8 of the DABM classification list and DABM art. 5.1.1, 10° and 11° (meaning of temporary and mobile establishments) were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent yard or workshop begun before 1 June 2015.","LR5 improvement 2026-12-25: the exceptions of rubric 29 and the meaning of the areas were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e15"],"note":"Start of the archived Codex Vlaanderen version of Art. 62, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000115

- inputSha256: `268cccb8fc62a41d6bd3d43e949e6a514873a35eba5484173c88ac549c0b0458`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9581318fe12441d83273fc80 (context), flemish-vlarebo-2007/p-ce427f07557b031792203344 (cited), flemish-vlarebo-2007/p-241032ecd55b56e1cd20f96f (context), flemish-vlarebo-2007/p-fb88e9b70b7dcae07a2b9cdb (context), flemish-vlarebo-2007/p-0487c96fb04a101414e9eba5 (cited), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (cited), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), ovam-vlarem-i-annex1-2015-05-31/p-b07a67014297a069141cbec8 (context), ovam-vlarem-i-annex1-2015-05-31/p-59e918ff339cca14bf8ab17c (cited), ovam-vlarem-i-annex1-2015-05-31/p-47fb6ee60e565957fb295137 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2bc3e3075fb363b8476392d4 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e546fcdf8658f22961f599b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000115","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 29, such as metalworking linked to actual building or demolition works), rubric 29.5.4: establishments for physical treatment of metals or metal articles or blasting with sand or other products (not blasting a building or other fixed structure) are category O, A or B according to installed motive power and location","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ce427f07557b031792203344","versionId":"1540451","versionStart":"2019-04-01","quote":"29.5.4. Inrichtingen voor het fysisch behandelen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of enige andere vaste constructie) met een geïnstalleerde totale drijfkracht van:\n1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O\nb) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O\n2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nb) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A\n3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B\nb) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3cd2049d10a34e66593de49b","versionId":"1540451","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3cd2049d10a34e66593de49b","versionId":"1540451","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59e918ff339cca14bf8ab17c","quote":"Uitzondering:\nHet mechanisch, thermisch of\nfysisch bewerken van metaal,\nalsook het stralen met zand of\nandere producten gekoppeld aan de\nuitvoering van eigenlijke bouw- of\nsloopwerken, is niet in deze rubriek"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"ingedeeld."},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden\nzoals bepaald door de\nstedenbouwkundige voorschriften\nvan een goedgekeurd plan van\naanleg, een ruimtelijk\nuitvoeringsplan of een behoorlijk\nvergunde, niet vervallen\nverkavelingsvergunning.\nAls de bestemming is vastgelegd in\neen ruimtelijk uitvoeringsplan,\nwordt onder “industriegebied” de\ncategorie van gebiedsaanduiding\n“bedrijvigheid” verstaan, met\nuitzondering van de volgende\ngebiedsaanduidingen die onder deze\ncategorie vallen:\n- specifiek regionaal\nbedrijventerrein voor kantoren;"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2bc3e3075fb363b8476392d4","quote":"- specifiek regionaal\nbedrijventerrein voor kleinhandel;\n- buffer voor bedrijventerreinen."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment for the physical treatment of metals or metal articles or for blasting with sand or other products under rubric 29.5.4.","evidenceIds":["e1","e5"]},"action":{"text":"Category O, A or B according to installed total motive power and location. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. Category B (annex I legend): orienting investigation compulsory at transfer, closure and bankruptcy, and every ten years. The operative periodic schedules are in art. 62 (A) and art. 61 (B).","evidenceIds":["e1","e2","e3","e4","e7","e15","e14"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e7"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e8"]},{"text":"Meaning of the areas in rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: the areas are those set by the zoning rules of an approved plan of construction (plan van aanleg), a spatial implementation plan (ruimtelijk uitvoeringsplan) or a duly granted subdivision permit that has not lapsed. If a spatial implementation plan sets the destination, 'industrial area' means the category 'bedrijvigheid' (business), except specific regional business parks for offices, those for retail, and buffers for business parks.","evidenceIds":["e6","e18","e19"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e10","e11"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e12","e13"]},{"text":"The row excludes the blasting of a building or any other fixed structure; on-site blasting of structures by a contractor is outside this rubric.","evidenceIds":["e1"]},{"text":"Exception of rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the carrying out of actual building or demolition works, is not classified under rubric 29. The rubric number refers to that VLAREM I list and is only indicative (footnote 1).","evidenceIds":["e5","e6","e16","e17"]}],"timing":[{"text":"Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O.","evidenceIds":["e2"]},{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e3"]},{"text":"Category B (annex I legend): orienting investigation compulsory at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e4"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e15"]},{"text":"Art. 61 (version 1310285, from 23 February 2017) requires operators of category B risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2011 for exploitation begun before 29 October 1995; before 31 December 2015 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within six years if no orienting investigation was done in the preceding ten years, otherwise within ten years of commencement; then every ten years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e14"]}],"quantities":[{"text":"Wholly in an industrial area: 5 kW to 200 kW inclusive O; more than 200 kW up to 1,000 kW inclusive A; more than 1,000 kW B. Wholly or partly in another area: 5 kW to 100 kW inclusive O; more than 100 kW up to 500 kW inclusive A; more than 500 kW B. Below 5 kW the row lists no category.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. Whether particular metalworking is linked to actual building or demolition works depends on the facts; the text does not say that a permanent workshop is excepted because it makes parts for building works.","The legend, footnotes and row are quoted from annex I as archived; art. 21 from version 1494946 (from 12 February 2024); arts. 61 and 62 from versions 1310285 and 1553778 where cited. Column 8 of the DABM classification list and DABM art. 5.1.1, 10° and 11° (meaning of temporary and mobile establishments) were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent yard or workshop begun before 1 June 2015.","LR5 improvement 2026-12-25: the exceptions of rubric 29 and the meaning of the areas were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e15"],"note":"Start of the archived Codex Vlaanderen version of Art. 62, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000116

- inputSha256: `83f41b3d1d7b1433d2c32975031c2f97643f9b05ca07e94df2a8757b4d20a98a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9581318fe12441d83273fc80 (context), flemish-vlarebo-2007/p-ce427f07557b031792203344 (cited), flemish-vlarebo-2007/p-241032ecd55b56e1cd20f96f (cited), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (cited), flemish-vlarebo-2007/p-fb88e9b70b7dcae07a2b9cdb (context), flemish-vlarebo-2007/p-0487c96fb04a101414e9eba5 (cited), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), ovam-vlarem-i-annex1-2015-05-31/p-b07a67014297a069141cbec8 (context), ovam-vlarem-i-annex1-2015-05-31/p-59e918ff339cca14bf8ab17c (cited), ovam-vlarem-i-annex1-2015-05-31/p-47fb6ee60e565957fb295137 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2bc3e3075fb363b8476392d4 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e546fcdf8658f22961f599b0 (context), ovam-vlarem-i-annex1-2015-05-31/p-de5de976d631fab79c12fb49 (context), ovam-vlarem-i-annex1-2015-05-31/p-95d49f9dfa05bcb171690330 (cited), ovam-vlarem-i-annex1-2015-05-31/p-f0eb692000bb1730c60e0c71 (cited), flemish-vlarebo-2007/p-5f83ff6dde1a5a1aef8be61f (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (cited), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (context), ovam-vlarem-i-annex1-2015-05-31/p-3a895d9d7bda447c0bc8624b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000116","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions for rubrics 15.5 and 19.8), rubric 29.5.5: electrolytic or chemical surface treatment of metals, including degreasing, is category A for a combined bath or collection-vessel volume above 1,000 litres (industrial area) or 300 litres (elsewhere) up to 5,000 litres, and category B above 5,000 litres or above 30,000 litres of treatment baths alone","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ce427f07557b031792203344","versionId":"1540451","versionStart":"2019-04-01","quote":"29.5.5. Oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de gezamenlijke inhoud van de gebruikte behandelingsbaden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën, als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, uit de volgende volumes bestaat:"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-241032ecd55b56e1cd20f96f","versionId":"1540451","versionStart":"2019-04-01","quote":"2° a) meer dan 1.000 liter tot en met 5.000 liter als de inrichting volledig in een industriegebied ligt; A\nb) meer dan 300 liter tot en met 5.000 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt; A\n3° meer dan 5.000 liter, voor een andere installatie dan die vermeld in punt 4; B\n4° meer dan 30.000 liter inhoud van alleen de behandelingsbaden (exclusief spoelbaden). B"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3cd2049d10a34e66593de49b","versionId":"1540451","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3cd2049d10a34e66593de49b","versionId":"1540451","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59e918ff339cca14bf8ab17c","quote":"Uitzondering:\nHet mechanisch, thermisch of\nfysisch bewerken van metaal,\nalsook het stralen met zand of\nandere producten gekoppeld aan de\nuitvoering van eigenlijke bouw- of\nsloopwerken, is niet in deze rubriek"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"ingedeeld."},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden\nzoals bepaald door de\nstedenbouwkundige voorschriften\nvan een goedgekeurd plan van\naanleg, een ruimtelijk\nuitvoeringsplan of een behoorlijk\nvergunde, niet vervallen\nverkavelingsvergunning.\nAls de bestemming is vastgelegd in\neen ruimtelijk uitvoeringsplan,\nwordt onder “industriegebied” de\ncategorie van gebiedsaanduiding\n“bedrijvigheid” verstaan, met\nuitzondering van de volgende\ngebiedsaanduidingen die onder deze\ncategorie vallen:\n- specifiek regionaal\nbedrijventerrein voor kantoren;"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2bc3e3075fb363b8476392d4","quote":"- specifiek regionaal\nbedrijventerrein voor kleinhandel;\n- buffer voor bedrijventerreinen."},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-95d49f9dfa05bcb171690330","quote":"De inrichtingen vallend onder de\ntoepassing van rubriek 15.5 en\nrubriek 19.8 zijn niet ingedeeld\nin deze rubriek."},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"15.5.\nSTANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN\nA"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-f0eb692000bb1730c60e0c71","quote":"1° a) 10 liter tot en met 3\n1.000 liter, als de\ninrichting volledig in een\nindustriegebied ligt;\nb) 10 liter tot en met 300 3\nliter, als de inrichting\nvolledig of gedeeltelijk\nin een ander gebied dan\neen industriegebied"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-f0eb692000bb1730c60e0c71","quote":"ligt;"}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment for surface treatment, including degreasing, of metals by an electrolytic or chemical process under rubric 29.5.5, measured by the combined content of treatment and rinsing baths or, where no baths are used, of the collection vessels for the chemicals used.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Category A or B according to volume and location. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. Category B (annex I legend): orienting investigation compulsory at transfer, closure and bankruptcy, and every ten years. The operative periodic schedules are in art. 62 (A) and art. 61 (B).","evidenceIds":["e1","e2","e3","e4","e7","e15","e14"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e7"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e8"]},{"text":"Meaning of the areas in rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: the areas are those set by the zoning rules of an approved plan of construction (plan van aanleg), a spatial implementation plan (ruimtelijk uitvoeringsplan) or a duly granted subdivision permit that has not lapsed. If a spatial implementation plan sets the destination, 'industrial area' means the category 'bedrijvigheid' (business), except specific regional business parks for offices, those for retail, and buffers for business parks.","evidenceIds":["e6","e18","e19"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e10","e11"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e12","e13"]},{"text":"Remark of rubric 29.5.5 in the same list: establishments that fall under rubric 15.5 (standard garages and bodywork companies) or 19.8 (standard woodworking companies) are not classified in this rubric. A standard garage or bodywork company has its own row 15.5 (category A) in annex I, so leaving this row does not make its land free of soil duties; the consolidation shows no soil category for rubric 19.8. The rubric number refers to that VLAREM I list and is only indicative (footnote 1).","evidenceIds":["e5","e6","e20","e21"]},{"text":"Exception of rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the carrying out of actual building or demolition works, is not classified under rubric 29. It does not name electrolytic or chemical treatment, so do not read it as an exception for the baths of this row.","evidenceIds":["e6","e16","e17"]}],"timing":[{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e3"]},{"text":"Category B (annex I legend): orienting investigation compulsory at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e4"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e15"]},{"text":"Art. 61 (version 1310285, from 23 February 2017) requires operators of category B risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2011 for exploitation begun before 29 October 1995; before 31 December 2015 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within six years if no orienting investigation was done in the preceding ten years, otherwise within ten years of commencement; then every ten years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e14"]}],"quantities":[{"text":"Wholly in an industrial area: more than 1,000 litres up to 5,000 litres inclusive A. Wholly or partly in another area: more than 300 litres up to 5,000 litres inclusive A. More than 5,000 litres, for an installation other than in point 4: B. More than 30,000 litres content of the treatment baths alone (excluding rinsing baths): B. Annex I lists no 1°. The consolidation of the VLAREM I list of 31 May 2015 has it (from 10 litres up to and including 1,000 litres wholly in an industrial area, 300 litres elsewhere) without a soil category, so volumes up to the 2° thresholds have no category in this row.","evidenceIds":["e1","e2","e22","e23"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. Whether an establishment falls under rubric 15.5 or 19.8 depends on all its parts and their limits in those rubrics.","The legend, footnotes and row are quoted from annex I as archived; art. 21 from version 1494946 (from 12 February 2024); arts. 61 and 62 from versions 1310285 and 1553778 where cited. Column 8 of the DABM classification list and DABM art. 5.1.1, 10° and 11° (meaning of temporary and mobile establishments) were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent yard or workshop begun before 1 June 2015.","LR5 improvement 2026-12-25: the exceptions of rubric 29 and the meaning of the areas were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e15"],"note":"Start of the archived Codex Vlaanderen version of Art. 62, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ef94152b-f3af-4198-bba0-ca99287bef19

- inputSha256: `0b69e0358a98b3dceec1318512220f2c4a4c042c83b78bc2fc9f5d59cc8b9b9f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-57d6aa2d8ec269ac464ec189 (context), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (cited), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-b07a67014297a069141cbec8 (context), ovam-vlarem-i-annex1-2015-05-31/p-59e918ff339cca14bf8ab17c (cited), ovam-vlarem-i-annex1-2015-05-31/p-47fb6ee60e565957fb295137 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2bc3e3075fb363b8476392d4 (context), ovam-vlarem-i-annex1-2015-05-31/p-4843c887ccdd9038f43ca940 (context), ovam-vlarem-i-annex1-2015-05-31/p-05b7812d71599dfd68290a66 (cited), ovam-vlarem-i-annex1-2015-05-31/p-43971ad9b918eee894318dc6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef94152b-f3af-4198-bba0-ca99287bef19","kind":"reference","title":"VLAREBO Annex I: historical rubric 29.5.8. category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"29.5.8."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichting voor het uitstampen van metalen door middel van springstoffen"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59e918ff339cca14bf8ab17c","quote":"Uitzondering:\nHet mechanisch, thermisch of\nfysisch bewerken van metaal,\nalsook het stralen met zand of\nandere producten gekoppeld aan de\nuitvoering van eigenlijke bouw- of\nsloopwerken, is niet in deze rubriek"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"ingedeeld."},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-05b7812d71599dfd68290a66","quote":"29.5.8. Inrichting voor het uitstampen 1 M B P J O\nvan metalen door middel van\nspringstoffen"}],"actor":{"text":"Installation matching archived rubric 29.5.8.: Inrichting voor het uitstampen van metalen door middel van springstoffen","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category O for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. The actual installation must match the full historical rubric description.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Annex I applies only to risk installations whose operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°); for operation begun after 31 May 2015 the risk-installation list is column 8 of the DABM classification list (art. 21, first paragraph, 2°), not this historical row. The rubric number is indicative (Annex I footnote (1)); the explanations, remarks and exceptions in the VLAREM I annex 1 rubric description as in force on 31 May 2015 apply correspondingly to this row (Annex I footnote (4)). In the unofficial consolidation of that list, row 29.5.8 has no remark of its own, but rubric 29 as a whole has an exception for metalworking linked to building or demolition works (see the exceptions).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4","e15","e16","e17"]}],"exceptions":[{"text":"VLAREBO art. 21, second paragraph (version in force since 12 February 2024), excludes from the risk-installation concept, for the Soil Decree and VLAREBO: installations closed before 11 February 1946; temporary installations and activities (DABM art. 5.1.1, 11°); mobile or movable installations or activities (DABM art. 5.1.1, 10°); the use of waste for functional paving on existing soil where the waste is clearly distinguishable from the soil material; and installations within soil-remediation works whose remediation-project conformity certificate counts as notification or environmental permit. Such an installation is not a risk installation even if its activity matches this rubric.","evidenceIds":["e8","e10","e11","e12","e13","e14"]},{"text":"Exception of rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the carrying out of actual building or demolition works, is not classified under rubric 29.","evidenceIds":["e7","e15","e16"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 26, row 74 (global row 643); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required: check the first-time schedule in the operative article (category O has no periodic duty under arts. 61-62), the art. 64 transfer exemptions, and the site history. No generic construction-site obligation is inferred.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived.","LR5 improvement 2026-12-25: the exception of rubric 29 for metalworking linked to building or demolition works was added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1516d83e-492d-4910-a844-fc92dc83624e

- inputSha256: `c24c79faa35aa9294ff66bdb86000e44556416f87d742dad6d21edc164ae961b`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (context), flemish-vlarebo-2007/p-0b564fa0820959decd886341 (cited), flemish-vlarebo-2007/p-e6a6b51961651870335f8bc3 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-be255456f6295b7ea5c6376a (context), ovam-vlarem-i-annex1-2015-05-31/p-d5f318fc106d515db96d1d75 (cited), ovam-vlarem-i-annex1-2015-05-31/p-353c54e6c19fefcf656c2cb7 (context), ovam-vlarem-i-annex1-2015-05-31/p-7b4c67975fe0f4e51a8c794f (context), ovam-vlarem-i-annex1-2015-05-31/p-5885a61a48e39acd4ae331e0 (cited), ovam-vlarem-i-annex1-2015-05-31/p-4cbfe60a295610a28dcbfec5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1516d83e-492d-4910-a844-fc92dc83624e","kind":"reference","title":"VLAREBO Annex I: historical rubric 30.4. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-0b564fa0820959decd886341","versionId":"1356683","versionStart":"2019-04-01","quote":"30.4."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0b564fa0820959decd886341","versionId":"1356683","versionStart":"2019-04-01","quote":"Asfaltbetoncentrales"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0b564fa0820959decd886341","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-d5f318fc106d515db96d1d75","quote":"30.4. Asfaltbetoncentrales 1 M,T B E J A\n(Koud-asfaltproductie valt onder\nrubriek 30.1.)"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-5885a61a48e39acd4ae331e0","quote":"30.1. Inrichtingen voor het mechanisch\nbehandelen van minerale\nproducten met een geïnstalleerde\ntotale drijfkracht van:"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-5885a61a48e39acd4ae331e0","quote":"1° 5 kW tot en met 10 kW 3"},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-4cbfe60a295610a28dcbfec5","quote":"2° meer dan 10 kW tot en met 2 A,T N\n200 kW\n3° meer dan 200 kW 1 T N"}],"actor":{"text":"Installation described by historical rubric 30.4. (Asfaltbetoncentrales)","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Archived Annex I assigns category A.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Match actual installation, historical definitions and applicable exceptions.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015. The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row. The remark of the unofficial consolidation of that list for rubric 30.4 is given under the exceptions.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4","e15"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Remark of rubric 30.4 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: the production of cold asphalt falls under rubric 30.1 (mechanical treatment of mineral products), not under rubric 30.4. Annex I has no row 30.1, and the consolidation shows no soil category for it, so cold-asphalt production is not a risk installation by reason of rubric 30.4 or 30.1.","evidenceIds":["e7","e15","e16","e17","e18"]}],"timing":[{"text":"Legend: exploratory soil investigation on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1356683. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check the operative schedule (Articles 61–62 as applicable), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. The list does not define cold asphalt. Other parts of such a plant, such as fuel or bitumen storage, can fall under other rows of annex I.","LR5 improvement 2026-12-25: the remark on cold asphalt was added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000099","evidenceIds":["e1","e2","e3"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000099 stated the same Annex I row (rubric 30.4, category A) from the Codex fragment version 1540326 with identical wording; merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019. The footnotes are quoted from an annex version of 1 February 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000121

- inputSha256: `dd4d9b04674c7d6d987ebdfb0bf12416ac9539b8e4efd25cb65371f14574b7bf`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cca06ffde6e6d0102ce2e232 (context), flemish-vlarebo-2007/p-fde99cdc8520bd4f2b384fa7 (cited), flemish-vlarebo-2007/p-ee7ff1a03f81626150843c72 (cited), flemish-vlarebo-2007/p-1174c405435ddec8c976fdad (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), ovam-vlarem-i-annex1-2015-05-31/p-ba8b103b76e0cedb2f98b7a1 (context), ovam-vlarem-i-annex1-2015-05-31/p-3de673add70c699c80fb14e0 (cited), ovam-vlarem-i-annex1-2015-05-31/p-78d1631d27cfbddc62bf88b0 (cited), ovam-vlarem-i-annex1-2015-05-31/p-528179cd4bc8891433a96694 (context), ovam-vlarem-i-annex1-2015-05-31/p-85def08692fb8fab1fdaf39a (context), ovam-vlarem-i-annex1-2015-05-31/p-3928100b0c5cf3bb000bd85c (cited), ovam-vlarem-i-annex1-2015-05-31/p-2d23d315bb009728e23c992d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000121","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions), rubric 6.2: solid fuel storage (other than rubric 48) above 5 t in residential areas or above 20 t elsewhere is category O up to 2.5 ha or 10 ha respectively and category A above that area (also every twenty years, per art. 62)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fde99cdc8520bd4f2b384fa7","versionId":"1540296","versionStart":"2014-10-04","quote":"6.2. Opslagplaatsen voor vaste brandstoffen, met uitzondering van deze bedoeld onder rubriek 48:\n1° in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:\na) maximaal 2,5 ha O\nb) meer dan 2,5 ha A\n2° in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:\na) maximaal 10 ha O\nb) meer dan 10 ha A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fde99cdc8520bd4f2b384fa7","versionId":"1540296","versionStart":"2014-10-04","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-fde99cdc8520bd4f2b384fa7","versionId":"1540296","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-ee7ff1a03f81626150843c72","versionId":"1540296","versionStart":"2014-10-04","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-ee7ff1a03f81626150843c72","versionId":"1540296","versionStart":"2014-10-04","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-ee7ff1a03f81626150843c72","versionId":"1540296","versionStart":"2014-10-04","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."},{"id":"e19","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e20","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-ee7ff1a03f81626150843c72","versionId":"1540296","versionStart":"2014-10-04","quote":"6.3. Bovengrondse opslag van fossiele brandstoffen met een oppervlakte van 25 ha of meer. B"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-3de673add70c699c80fb14e0","quote":"(gebieden bepaald volgens de begrippen\nvan het koninklijk besluit van 28\ndecember 1972 betreffende de inrichting\nen de toepassing van de ontwerp-\ngewestplannen en de gewestplannen)"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-78d1631d27cfbddc62bf88b0","quote":"Er kan overlapping zijn met de rubrieken\n1 en 6.2."},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-3928100b0c5cf3bb000bd85c","quote":"48.1. Doorvoeropslagplaatsen gelegen in\nzeehavengebieden, met uitsluiting\nvan de doorvoeropslagplaatsen op\nde voorkaaien die uitsluitend\nworden benut voor kortstondige\nopslag in afwachting van de\nverscheping of van de uiteindelijke\nbestemming na lossing:"}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, a storage site for solid fuels, other than those under rubric 48, under historical rubric 6.2.","evidenceIds":["e1","e4"]},"action":{"text":"Category O or A according to the listed bands. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. The operative periodic schedule for A is in art. 62. Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing).","evidenceIds":["e1","e2","e3","e7","e14","e15"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e7"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e8"]},{"text":"The areas in this rubric in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: they are determined by the concepts of the royal decree of 28 December 1972 on the layout and application of the draft regional plans and regional plans. Whether the 5 tonne or the 20 tonne threshold counts therefore depends on the zoning of the land in that sense, not on whether houses stand nearby.","evidenceIds":["e6","e22"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM. DABM art. 5.1.1 (version from 3 November 2026) limits both to establishments or activities designated by the Flemish Government; temporary ones must be used for at most one year if linked to a construction site (at most three months otherwise) and their exploitation must have no lasting effects on people and the environment.","evidenceIds":["e10","e11","e20","e19"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e12","e13"]},{"text":"The remarks, explanations and exceptions given in the corresponding rubric of annex 1 of VLAREM I as in force on 31 May 2015 apply correspondingly (footnote 4). In the unofficial consolidation rubric 6.2 has only the exclusion of rubric 48 and the note on the areas (see the conditions). Rubric 48 in that list covers transit storage places (doorvoeropslagplaatsen) in seaport areas, without those on the quay fronts used only for short storage pending shipment or the final destination after unloading, and seaports and piers. The rubric number refers to that VLAREM I list and is only indicative (footnote 1), and references to other rubrics in the description refer to that list (footnote 3).","evidenceIds":["e4","e6","e5","e22","e24"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e17","e18"]}],"timing":[{"text":"Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e2"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e15","e16"]},{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e3"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e14"]}],"quantities":[{"text":"Residential or expansion area: >5 t, area up to 2.5 ha O or >2.5 ha A; other areas: >20 t, area up to 10 ha O or >10 ha A. Storage with a capacity of at most 5 tonnes (residential and residential-expansion areas) or at most 20 tonnes (other areas) has no category under this rubric.","evidenceIds":["e1"]},{"text":"Rubric 6.3 of the same annex I item lists aboveground storage of fossil fuels with an area of 25 ha or more as category B. Aboveground storage of solid fossil fuels of 25 ha or more may therefore fall under both 6.2 (A) and 6.3 (B). The unofficial consolidation of the VLAREM I list of 31 May 2015 confirms that rubric 6.3 can overlap with 6.2, but does not say which soil category prevails, and the category B duties are not stated in this record.","evidenceIds":["e1","e21","e23"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. How land zoned by a spatial implementation plan is to be read with the concepts of the royal decree of 28 December 1972 is not stated in rubric 6.2 and is not decided here.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. On a construction site art. 21 excludes only establishments and activities that fit the DABM art. 5.1.1, 10° and 11° definitions: mobile or transportable ones designated by the Flemish Government, and temporary ones designated by the Flemish Government that are used for at most one year if linked to a construction site (at most three months otherwise) and whose exploitation has no lasting effects on people and the environment. The Government designation lists were not read, so whether a given site installation is excluded is unknown; a permanent establishment begun before 1 June 2015 is not excluded on that ground.","Soil Decree art. 31 is quoted from version 1329949; the operator's O term is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9. The Flemish Government designation lists of temporary and mobile establishments and column 8 of the DABM classification list were not read.","LR5 improvement 2026-12-25: the meaning of the areas, the scope of rubric 48 and the overlap note of rubric 6.3 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e14"],"note":"Latest version start among the quoted passages (art. 62, version 1553778, from 6 December 2026): the day from which all quoted versions apply together, not the day the classification first applied. The quoted annex I row (item version 1540296) is in force from 4 October 2014, art. 21 (version 1494946) from 12 February 2024; the previous version of art. 62 (1310286, 23 February 2017 to 5 December 2026) had the same schedule. Earlier versions were not checked. Soil Decree art. 31 (version 1329949, from 12 February 2018) and DABM art. 5.1.1 (version from 3 November 2026) start earlier, so the date is unchanged."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5793109a-b0c7-41a3-9193-12d5e1d32e71

- inputSha256: `990aecfa3737a09f2583a29323dfa7cdb2d2c22626710a053a50ad03ab1190f9`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-bfdf4b4ceb02273c4f8ed5d6 (context), flemish-vlarebo-2007/p-22816d4edede6200c82a2a4e (cited), flemish-vlarebo-2007/p-c81a2455c3fa037b4d5e4138 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-72e5a738b91f4b82d9fff046 (context), ovam-vlarem-i-annex1-2015-05-31/p-bff8c138a6da30620272ba66 (cited), ovam-vlarem-i-annex1-2015-05-31/p-ad332716d4b93dac7d5e1cde (cited), ovam-vlarem-i-annex1-2015-05-31/p-7dd1b69084909f67a562d6d5 (cited), ovam-vlarem-i-annex1-2015-05-31/p-987c1dc154ed3c2cb349c66d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5793109a-b0c7-41a3-9193-12d5e1d32e71","kind":"reference","title":"VLAREBO Annex I: historical rubric 52.1.2. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-22816d4edede6200c82a2a4e","versionId":"1356683","versionStart":"2019-04-01","quote":"52.1.2."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-22816d4edede6200c82a2a4e","versionId":"1356683","versionStart":"2019-04-01","quote":"Binnen de beschermingszones type III: niet-elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-22816d4edede6200c82a2a4e","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015."},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-bff8c138a6da30620272ba66","quote":"52.1. Handelingen binnen de\nwaterwingebieden en de\nbeschermingszone type I, II of III,\nvoor zover ze niet verboden zijn\nkrachtens het decreet van 24\njanuari 1984 houdende\nmaatregelen inzake het\ngrondwaterbeheer en zijn\nuitvoeringsbesluiten, met"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-ad332716d4b93dac7d5e1cde","quote":"uitzondering van de uitspreiding\nvan meststoffen en andere stoffen\nvoor gebruik in land- en tuinbouw\nmits de opgelegde normen of\ntoegelaten hoeveelheden worden\nnageleefd."},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7dd1b69084909f67a562d6d5","quote":"52.1.2. Binnen de beschermingszones 2 A,W A\ntype III: niet-elders ingedeelde\nhandelingen die krachtens artikel 3\nvan het besluit van de Vlaamse\nRegering van 27 maart 1985\nhoudende reglementering van de\nhandelingen binnen de\nwaterwingebieden en de\nbeschermingszones verboden zijn\nbinnen de beschermingszones type\nII"}],"actor":{"text":"Installation described by historical rubric 52.1.2. (Binnen de beschermingszones type III: niet-elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II)","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Archived Annex I assigns category A.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Match actual installation, historical definitions and applicable exceptions.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The historical classification applies subject to Article 21 VLAREBO and the corresponding historical VLAREM I descriptions, explanations and exceptions in force on 31 May 2015. The rubric number is indicative. Operations begun after 31 May 2015 fall under the classification list in column 8 instead. What the unofficial consolidation of that list adds is given under the exceptions.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4","e15","e16","e17"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit. The temporary and mobile categories refer to Article 5.1.1, 11° and 10°, of Title V of the decree of 5 April 1995; those definitions and any designations under them are not restated or checked in this record.","evidenceIds":["e8","e10","e11","e12","e13","e14"]},{"text":"Description of rubric 52.1 in the VLAREM I list of 31 May 2015, whose remarks and exceptions annex I footnote (4) applies; read in the unofficial consolidation of that list. The spreading of fertilisers and other substances for use in agriculture and horticulture is excepted if the imposed standards or permitted quantities are observed. The rubric covers activities in the water abstraction areas and protection zones type I, II or III only as far as they are not prohibited under the decree of 24 January 1984 on groundwater management and its implementing decrees. Row 52.1.2 itself has no other remark or exception there.","evidenceIds":["e7","e16","e17","e18"]}],"timing":[{"text":"Legend: exploratory soil investigation on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1356683. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Rubric numbers are indicative under Annex I footnote (1). Under Annex I footnote (2), the decree of 27 March 1985 referred to in this rubric is read as in force on 31 May 2015, unless expressly stated otherwise. Which acts its Article 3 prohibits in type II protection zones is not restated here; the 1985 decree is archived separately (flemish-water-catchment-activities-decree-1985), but its wording on 31 May 2015 was not verified for this record.","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Articles 61–62 where applicable, Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation or permission to operate is inferred.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. It does not say whether land with an activity that was prohibited under the decree of 24 January 1984 counts as risk land; do not conclude from this record that it does not.","This record gives the soil category only. It does not say that such an activity is allowed.","LR5 improvement 2026-12-25: the exception for fertilisers and the limit of rubric 52.1 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in versions that start earlier, at the latest on 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000104

- inputSha256: `a5e84b0736984d730e2f32d6a88a8b3192a0cf915dd1f148ddddf63025c183d3`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9c74c985c71f1b74d2a1adf7 (context), flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (cited), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (context), flemish-vlarebo-2007/p-9ba3dfeb6fe246350645f440 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (cited), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), ovam-vlarem-i-annex1-2015-05-31/p-480f32656f3039c2d1340028 (context), ovam-vlarem-i-annex1-2015-05-31/p-26bc4dc64fd10855b19d6db6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2b8bdab5ae6ba61fa89aef71 (cited), ovam-vlarem-i-annex1-2015-05-31/p-98e5c07b3dd831b844bbc436 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000104","kind":"threshold","title":"VLAREBO Annex I (risk establishments whose exploitation began before 1 June 2015), rubric 60, 2°: wholly or partly filling quarries, pits, excavations and other holes, including ponds and water bodies, with uncontaminated excavated soil and uncontaminated dredging and clearing spoil, with a capacity above 10,000 m³, is category O (orienting soil investigation at transfer, closure and bankruptcy), unless art. 21 or the remarks of rubric 60 (waste filling; functional raising above ground level for building land or works) exclude it","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3a3cdf867b23d11a83f77919","versionId":"1540345","versionStart":"2014-10-04","quote":"60 Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers\n2° met een capaciteit van meer dan 10.000 m³ O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-6bcb27c7cf08b2caff54e0ef","versionId":"1356683","versionStart":"2019-04-01","quote":"Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN\n60\nGeheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers\n2°\nmet een capaciteit van meer dan 10.000 m³\nO"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e13","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-26bc4dc64fd10855b19d6db6","quote":"Indien afvalstoffen worden\ngebruikt voor de opvulling geldt\nrubriek 2."},{"id":"e14","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-26bc4dc64fd10855b19d6db6","quote":"Het grondverzet en het gebruik\nvan uitgegraven bodem, niet\nverontreinigde bagger- en\nruimingsspecie of grondstoffen\ndie overeenkomstig het VLAREMA\nvoldoen aan de voorwaarden voor\nhet gebruik als bodem in het\nkader van functionele ophogingen\nen aanvullingen, boven het\nmaaiveld, voor het bouwrijp\nmaken van terreinen of voor de\nrealisatie van een grond- of\nbouwwerk valt niet onder deze\nrubriek."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2b8bdab5ae6ba61fa89aef71","quote":"Beperkte mechanische activiteiten,\nzoals het sorteren en/of zeven van\nuitgegraven bodem zijn begrepen\nin deze rubriek, en zijn niet\nvergunningsplichtig volgens\nrubriek 30."},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2b8bdab5ae6ba61fa89aef71","quote":"1° met een capaciteit van 1000 2 N,O,W\ntot en met 10.000 m³"}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment that wholly or partly fills quarries, excavation pits (graverijen), excavations and other holes, including ponds and water bodies (waterplassen en vijvers), with uncontaminated excavated soil and uncontaminated dredging and clearing spoil (bagger- en ruimingspecie), with a capacity above 10,000 m³ (VLAREBO Annex I, rubric 60, 2°).","evidenceIds":["e1","e2"]},"action":{"text":"Category O, for a risk establishment within VLAREBO art. 21 (Annex I covers establishments whose exploitation began before 1 June 2015): under the Annex I legend an orienting soil investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy. The legend gives category O no periodic investigation.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version in force from 12 February 2024).","evidenceIds":["e4"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e5"]},{"text":"Annex I footnote (1): the rubric number corresponds to the VLAREM I Annex 1 classification list as in force on 31 May 2015 and is only indicative; a later change of that list does not change the operator's or transferor's Soil Decree or VLAREBO obligations. The description of the rubric controls.","evidenceIds":["e11"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e6"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e7","e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e9","e10"]},{"text":"Remark of rubric 60 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: moving soil and using excavated soil, uncontaminated dredging and clearing spoil, or raw materials that meet the VLAREMA conditions for use as soil, for functional raising and backfilling above ground level, to make land ready for building or to carry out an earthwork or building work, does not fall under this rubric.","evidenceIds":["e12","e14"]},{"text":"Remark of rubric 60 in the same list: if waste is used for the filling, rubric 2 applies. Such a filling is judged under the rows of rubric 2, which have their own soil categories.","evidenceIds":["e12","e13"]},{"text":"Remark of rubric 60 in the same list: limited mechanical activities, such as sorting or sieving excavated soil, are included in rubric 60 and need no permit under rubric 30.","evidenceIds":["e12","e15"]}],"timing":[{"text":"Annex I legend, category O: orienting soil investigation at transfer, at closure and at bankruptcy; no periodic investigation.","evidenceIds":["e3"]}],"quantities":[{"text":"Capacity of more than 10,000 m³ (strict). Annex I lists only band 2°; the consolidation has a band 1° of 1,000 up to and including 10,000 m³ without a soil category.","evidenceIds":["e1","e2","e16"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","O, A and B are soil-investigation categories under the Soil Decree and VLAREBO, not environmental-permit classes; the classification says nothing about whether the activity is permitted. Whether a transfer of risk land needs a new orienting investigation is governed by VLAREBO art. 64, § 1 and the Soil Decree, not restated here.","The rubric is a historical soil-investigation category for filling establishments; it does not decide whether a filling needs a permit today or whether soil materials may be used (VLAREBO earth-moving chapter, not restated here).","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. The remark on functional raising speaks only of work above ground level; whether a mixed work above and below ground level falls under it depends on the facts.","The current rubric 60 of VLAREM II has further limits, such as a pit depth of at least 1.5 m and an exclusion for below-ground structures exposed during building or demolition works (lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385). The consolidation of the list of 31 May 2015 does not have them, so they must not be read into this row.","Sources: art. 21 of VLAREBO (version 1494946, from 12 February 2024) and the consolidated Annex I (version 1356683, from 1 April 2019; same wording as the cited fragment 1540345, whose 2014 Codex start date is publisher metadata). DABM art. 5.1.1 and column 8 of the DABM classification list were not read.","LR5 improvement 2026-12-25: the remarks of rubric 60 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 21, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000006

- inputSha256: `ef4746be374e06a7f8d859797738815caff230d77eb93dc86bb0bace3d7cf35a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0d4e61040bc680532b01e772 (context), flemish-vlarebo-2007/p-fb88e9b70b7dcae07a2b9cdb (cited), flemish-vlarebo-2007/p-0487c96fb04a101414e9eba5 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), ovam-vlarem-i-annex1-2015-05-31/p-26bc4dc64fd10855b19d6db6 (context), ovam-vlarem-i-annex1-2015-05-31/p-2b8bdab5ae6ba61fa89aef71 (cited), ovam-vlarem-i-annex1-2015-05-31/p-98e5c07b3dd831b844bbc436 (cited), ovam-vlarem-i-annex1-2015-05-31/p-9f8efecc9dd2bc6daa1c91a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000006","kind":"threshold","title":"VLAREBO Annex I, historical rubric 61.2, 2°, for risk installations whose operation began before 1 June 2015 and that art. 21 does not exclude: a permanent intermediate storage site (to be operated for longer than one year) for excavated soil that meets a use under VLAREBO, with a capacity above 10,000 m³, is category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fb88e9b70b7dcae07a2b9cdb","versionId":"1540448","versionStart":"2016-02-01","quote":"61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO\n2° met een capaciteit van meer dan 10.000 m3 O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e12","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2b8bdab5ae6ba61fa89aef71","quote":"Dit zijn permanente inrichtingen\n(die langer dan 1 jaar in\nexploitatie zullen zijn) voor\ngrondpartijen die er tijdelijk"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-98e5c07b3dd831b844bbc436","quote":"worden gestockeerd."},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-98e5c07b3dd831b844bbc436","quote":"Beperkte mechanische activiteiten,\nzoals het sorteren en/of zeven van\nuitgegraven bodem zijn begrepen\nin deze rubriek, en zijn niet\nvergunningsplichtig volgens\nrubriek 30."},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-98e5c07b3dd831b844bbc436","quote":"1° met een capaciteit van 1000 3\nm³ tot en met 10.000 m³"}],"actor":{"text":"The operator (exploitant) of an intermediate storage site (tussentijdse opslagplaats) for excavated soil that meets a use in accordance with VLAREBO, described by historical rubric 61.2, 2° of VLAREBO Annex I, and the transferor of risk land on which it is or was located.","evidenceIds":["e1","e2","e10"]},"action":{"text":"Annex I assigns category O: under the Annex I legend an orienting soil investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy.","evidenceIds":["e1","e14"]},"conditions":[{"text":"The stored excavated soil meets a use in accordance with VLAREBO.","evidenceIds":["e1"]},{"text":"The storage site is a permanent installation that will be operated for longer than one year, for soil lots that are stored there temporarily. That is the explanation of rubric 61 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. A soil depot that will be operated for one year or less is not in this rubric.","evidenceIds":["e11","e15","e16"]},{"text":"Annex I (column 'Categorie') is the list of risk installations whose operation (exploitatie) began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version from 12 February 2024; Annex I heading, version from 1 April 2019).","evidenceIds":["e2","e3"]},{"text":"For risk installations whose operation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (art. 21, first paragraph, 2°), not Annex I; that column was not read, so this record states nothing about such installations (UNKNOWN).","evidenceIds":["e4"]},{"text":"The rubric number is only indicative and refers to the VLAREM I annex 1 classification list as in force on 31 May 2015; a later change of that list does not affect the operator's and transferor's obligations under the Soil Decree or VLAREBO (Annex I footnote (1)).","evidenceIds":["e10"]}],"exceptions":[{"text":"Not regarded as risk installations for the Soil Decree and VLAREBO (art. 21, second paragraph): installations closed before 11 February 1946.","evidenceIds":["e5"]},{"text":"Not regarded as risk installations (art. 21, second paragraph): temporary installations and activities of DABM art. 5.1.1, 11° (installations and activities designated by the Flemish Government, used on a temporary basis for at most one year when linked to a construction site (bouwwerf) or at most three months otherwise, whose operation has no lasting effects on people and the environment), and mobile or movable installations or activities of DABM art. 5.1.1, 10° (designated by the Flemish Government, deployable at different locations by their nature). Which installations the Flemish Government has designated was not read (UNKNOWN).","evidenceIds":["e6","e7","e12","e13"]},{"text":"Not regarded as risk installations (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and installations within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e8","e9"]},{"text":"Annex I footnote (4) applies the explanations, remarks and exceptions of the VLAREM I list of 31 May 2015. Besides the explanation in the conditions, the unofficial consolidation of rubric 61 says that limited mechanical activities, such as sorting or sieving excavated soil, are included in the rubric and need no permit under rubric 30. It has no other exception for row 61.2.","evidenceIds":["e11","e17"]}],"timing":[{"text":"Orienting soil investigation at transfer, closure and bankruptcy (Annex I legend O); no periodic investigation under the legend.","evidenceIds":["e14"]}],"quantities":[{"text":"Capacity strictly greater than 10,000 m³. The consolidation has a band 1° of 1,000 up to and including 10,000 m³ without a soil category.","evidenceIds":["e1","e18"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The capacity threshold concerns the storage installation (strictly more than 10,000 m³), not an excavation volume or a universal site threshold.","The Annex I category does not by itself fix an actual investigation due date or decide whether a transfer needs a new investigation; see VLAREBO arts. 61-62 (periodic schedules; records lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a and lk-7f3e39cc-e918-4491-a7e2-f38299378b16), art. 64 (transfer exemptions; lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad) and the Soil Decree.","'Tussentijdse opslagplaats' (intermediate storage site) is the rubric's term; the soil lots are there temporarily, the installation is not. It is not the same as the 'temporary installations and activities' that art. 21 excludes, which depend on the DABM art. 5.1.1, 11° definition and a Flemish Government designation (not read).","Separately, Soil Decree art. 31 imposes a one-time orienting investigation, report before 31 January 2027, for risk land with category-O installations operated since before 29 October 1995 and no orienting investigation in the land information register (records lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and lk-7016b71a-2f4a-42a2-af92-000000000003).","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. It does not say how to treat a depot that was planned for one year or less but was operated longer.","LR5 improvement 2026-12-25: the explanation that rubric 61 covers permanent installations operated for longer than one year was added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e12"],"note":"Latest start among the quoted parts: art. 5.1.1 of the Flemish decree of 5 April 1995 on environmental policy, which defines the excluded temporary and mobile installations, is archived in the version from 3 November 2026. The quoted parts of VLAREBO start earlier (annex I at the latest on 1 April 2019, art. 21 on 12 February 2024), so the classification itself probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-73f4066aabe0c68c1915ab42 (cited by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-7016b71a-2f4a-42a2-af92-000000000122, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000116)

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

### flemish-vlarebo-2007 p-667a627ee408a6e85ee980a6 (cited by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-7016b71a-2f4a-42a2-af92-000000000122, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000116)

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

### flemish-vlarebo-2007 p-7b077a657b0a9a711f186c18 (cited by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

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

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-7016b71a-2f4a-42a2-af92-000000000097, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-7016b71a-2f4a-42a2-af92-000000000097, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000006)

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

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-7016b71a-2f4a-42a2-af92-000000000097, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000006)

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

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (context by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71)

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

### flemish-vlarebo-2007 p-4b62adab5e717eb82d53e244 (cited by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71)

```text
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (context by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71)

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

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-7016b71a-2f4a-42a2-af92-000000000122, lk-7016b71a-2f4a-42a2-af92-000000000097, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-7016b71a-2f4a-42a2-af92-000000000121, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-7016b71a-2f4a-42a2-af92-000000000122, lk-7016b71a-2f4a-42a2-af92-000000000097, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-7016b71a-2f4a-42a2-af92-000000000121, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000006)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-7016b71a-2f4a-42a2-af92-000000000122, lk-7016b71a-2f4a-42a2-af92-000000000097, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-7016b71a-2f4a-42a2-af92-000000000121, lk-5793109a-b0c7-41a3-9193-12d5e1d32e71, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000006)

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

### ovam-vlarem-i-annex1-2015-05-31 p-a7432bee04415540273d256b (context by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
Opslaglocaties als vermeld in het decreet
van 8 mei 2009 betreffende de diepe
ondergrond
Rubriek 16.12. Installaties voor afvangen van koolstofdioxide
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
16.12. Installaties voor het afvangen van
koolstofdioxide
1° installaties voor het afvangen van 1 N
koolstofdioxidestromen met het oog
op de geologische opslag
overeenkomstig het decreet van 8 mei
2009 betreffende de diepe ondergrond
2° het afvangen van 1 N,X J
koolstofdioxidestromen, afkomstig van
installaties die met een X zijn
aangeduid in de vierde kolom van de
indelingslijst, met het oog op de
geologische opslag overeenkomstig
het decreet van 8 mei 2009
```

### ovam-vlarem-i-annex1-2015-05-31 p-30287d36a48288b7d5915696 (cited by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
betreffende de diepe ondergrond
3° het afvangen van broeikasgassen, 1 N,Yk
afkomstig van installaties die met een
Y zijn aangeduid in de vierde kolom
van de indelingslijst, met het oog op
de geologische opslag overeenkomstig
het decreet van 8 mei 2009
betreffende de diepe ondergrond
Rubriek 17. GEVAARLIJKE PRODUCTEN
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
17. Gevaarlijke stoffen
Opmerkingen
Deze rubriek betreft zowel vaste
stoffen als vloeistoffen. Gassen zijn
ingedeeld in rubriek 16. De
opslagplaatsen en
verdeelinstallaties vallend onder de
toepassing van rubriek 15.5 en
rubriek 19.8, zijn niet ingedeeld in
```

### ovam-vlarem-i-annex1-2015-05-31 p-59b4d521e43a7b9ae14be06f (cited by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
onderhavige rubriek 17.
De in deze rubriek vermelde
gebieden betreffen de gebieden
zoals bepaald door de
stedenbouwkundige voorschriften
van een goedgekeurd plan van
aanleg, een ruimtelijk
uitvoeringsplan of een behoorlijk
vergunde, niet vervallen
verkavelingsvergunning.
Als de bestemming is vastgelegd in
een ruimtelijk uitvoeringsplan,
wordt onder “industriegebied” de
categorie van gebiedsaanduiding
“bedrijvigheid” verstaan, met
uitzondering van de volgende
gebiedsaanduidingen die onder deze
categorie vallen:
- specifiek regionaal
bedrijventerrein voor kantoren;
```

### ovam-vlarem-i-annex1-2015-05-31 p-963bf3893fe08936299f433e (cited by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
- specifiek regionaal
bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen
Rubriek 17.1. Opgeheven (B.S. 31.07.1995)
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 71/199
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
17.1. Opgeheven (B.S. 31.07.1995)
Rubriek 17.2. Industriële activiteiten en opslagplaatsen met risico van zware ongevallen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
17.2. Industriële activiteiten en
opslagplaatsen met risico's van
zware ongevallen (EU-richtlijn
96/82/EG van 9 december 1996
betreffende de beheersing van de
gevaren van zware ongevallen
waarbij gevaarlijke stoffen zijn
betrokken) :
```

### ovam-vlarem-i-annex1-2015-05-31 p-7032be7ed576d547dfaae75f (cited by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57)

```text
17.2.1. inrichting waar gevaarlijke 1 G A P J B
producten in
hoeveelheden gelijk aan
of groter dan de in bijlage
6, delen 1 en 2, kolom 2,
gevoegd bij titel I van het
VLAREM vermelde
hoeveelheid aanwezig zijn
[...]
17.2.2. VR-plichtige inrichting 1 G A P J B
waar gevaarlijke
producten in
hoeveelheden gelijk aan
of groter dan de in bijlage
6, delen 1 en 2, kolom 3,
gevoegd bij titel I van het
VLAREM vermelde
hoeveelheid aanwezig zijn
[...]
Rubriek 17.3. Inrichtingen of opslagplaatsen die niet onder 17.2. of 17.4. vallen
```

### ovam-vlarem-i-annex1-2015-05-31 p-1febeb62c8415ab5f21bfd7f (cited by lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57)

```text
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
17.3. Niet onder 17.2 en 17.4 vallende
inrichtingen op opslagplaatsen voor
gevaarlijke producten.
Voor de toepassing van deze rubriek
worden als "gevaarlijke producten"
beschouwd, de stoffen bedoeld in bijlage
7 bij titel I van het VLAREM
Opmerking Voor de toepassing van de
indelingscriteria van deze subrubriek
moet zowel met de hoofdeigenschap als
met het ontvlammingspunt rekening
worden gehouden. Voor de vloeibare
brandstoffen dient evenwel enkel
rekening te worden gehouden met het
ontvlammingspunt.
Daarbij wordt onder "hoofdeigenschap"
verstaan : de catalogering volgens EG-
richtlijn 67/548/EEG van 27 juni 1967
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

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (cited by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-7016b71a-2f4a-42a2-af92-000000000097, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000006)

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

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-7016b71a-2f4a-42a2-af92-000000000097, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-7016b71a-2f4a-42a2-af92-000000000097, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
Bijlage II
```

### ovam-vlarem-i-annex1-2015-05-31 p-dab8cafebca5cfda885fae8e (cited by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57)

```text
betreffende de indeling, verpakking en
het kenmerken van gevaarlijke stoffen en
de EG-richtlijn 88/379/EEG van 7 juni
1988 betreffende de indeling, verpakking
en het kenmerken van gevaarlijke
preparaten; indien een product wordt
gekenmerkt met twee of meer
gevaarsymbolen, moet het meest
relevante risico in aanmerking worden
genomen; indien dit niet wordt
gepreciseerd in de EG-richtlijn hiervoor
vermeld, moet de indeling worden
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 72/199
gevolgd van de ADR-reglementering,
vastgesteld door het koninklijk besluit van
16 september 1991 betreffende het
vervoer van gevaarlijke goederen over de
weg met uitzondering van ontplofbare en
radioactieve stoffen zoals bekendgemaakt
```

### ovam-vlarem-i-annex1-2015-05-31 p-e269b6d6addcff770eb09973 (context by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57)

```text
in het Belgisch Staatsblad van 18 juni
1997.
17.3.1. Inrichtingen voor de industriële
productie van zeer giftige, giftige,
zeer licht ontvlambare, licht
ontvlambare, ontplofbare of
milieugevaarlijke stoffen met een
jaarcapaciteit:
1° tot en met 10 ton 2 P J A
2° van meer dan 10 ton 1 G A P J B
17.3.2. Inrichtingen voor de opslag voor
zeer giftige, giftige en ontplofbare
stoffen met uitzondering van
deze bedoeld onder rubriek 48,
met een opslagcapaciteit van:
1° meer dan 10 kg tot en met 3
100 kg
2° meer dan 100 kg tot en met 1 2 A
ton
3° meer dan 1 ton 1 G B P J B
```

### ovam-vlarem-i-annex1-2015-05-31 p-ec54757447e14735e34bfaa0 (cited by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
17.3.3. Opslagplaatsen voor oxiderende,
schadelijke, corrosieve en
irriterende stoffen, met
uitzondering van deze bedoeld
onder rubriek 48, met een totaal
inhoudsvermogen van:
1° a) 200 kg tot en met 10.000 3
kg, wanneer de inrichting
volledig is gelegen in een
industriegebied
b) 200 kg tot en met 1.000 3
kg, wanneer de inrichting
volledig of gedeeltelijk is
gelegen in een gebied
ander dan industriegebied
2° a) meer dan 10.000 kg tot en 2 A
met 50.000 kg wanneer de
inrichting volledig is
gelegen in een
industriegebied
```

### ovam-vlarem-i-annex1-2015-05-31 p-6fee1d5ef7f9e6acce13c10b (cited by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
b) meer dan 1.000 kg tot en 2 A
met 50.000 kg, wanneer
de inrichting volledig of
gedeeltelijk is gelegen in
een gebied ander dan
industriegebied
3° meer dan 50.000 kg 1 B P J B
17.3.4. Opslagplaatsen voor zeer licht
ontvlambare en licht ontvlambare
vloeistoffen, met uitzondering
van deze bedoeld onder rubriek
48, met een totaal
inhoudsvermogen van:
1° a) 50 l tot en met 1 000 l, 3
wanneer de inrichting
volledig is gelegen in een
industriegebied
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 73/199
b) 50 l tot en met 500 l, 3
```

### ovam-vlarem-i-annex1-2015-05-31 p-7e34e7b1191251f71b1ed563 (cited by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
geïnstalleerde motor(en) :
1° inrichtingen voor de verdeling 3
van de in rubriek 17.3.6 of in
rubriek 17.3.7 bedoelde
vloeistoffen met maximaal 1
verdeelslang
2° inrichtingen voor de verdeling 2 [...]
van de in rubriek 17.3.4, in
rubriek 17.3.5 , in rubriek
17.3.6 of in rubriek 17.3.7
bedoelde vloeistoffen met
maximaal 2 verdeelslangen
waarmee uitsluitend eigen
bedrijfsvoertuigen worden
bevoorraad
3° overige inrichtingen 1 B B
Rubriek 17.4. Opslag en verkoopspunten in verpakkingen, kleiner dan 25 kg of l, max. 5000 l (kg)
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
17.4. Opslagplaatsen, met uitzondering 3
```

### ovam-vlarem-i-annex1-2015-05-31 p-bc0e3d85a10e5559e67512cc (cited by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
van deze bedoeld onder rubriek 48,
en/of verkoopspunten van in
bijlage 7 bij titel I van het VLAREM
bedoelde gevaarlijke stoffen, in
verpakkingen met een
inhoudsvermogen van maximaal
25 liter of 25 kilogram, voor zover
de maximale opslag begrepen is
tussen 50 kg of 50 l en 5.000 kg of
5.000 l (EG-richtlijn 67/548/EEG
van 27 juni 1967 betreffende de
aanpassing van de wettelijke en
bestuursrechterlijke bepalingen
inzake de indeling, de verpakking
en het kenmerken van gevaarlijke
stoffen):
Rubriek 18. ONTGINNINGEN
Rubriek 18.1. Groeven en graverijen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
```

### ovam-vlarem-i-annex1-2015-05-31 p-eff0d1713ebdf0584f95721a (context by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57)

```text
18.1. Groeven en graverijen,
uitgravingen van de industriële
winning van steen, zand, grind,
klei, e.d. met een totale, voor
winning bestemde oppervlakte:
1° kleiner dan 1 ha 2 N,O,W
2° van 1 ha en meer 1 N,M,O,W. B J
Rubriek 18.2. Turfwinning
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
18.2. Turfwinning met een
terreinoppervlakte van :
1° kleiner dan 1 ha 2 N,O,W
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 76/199
2° van 1 ha en meer 1 N,M,O,W B J
Rubriek 18.3. Winning van mineralen door afbaggering van de zee- of rivierbodem
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
18.3. Winning van mineralen door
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

### ovam-vlarem-i-annex1-2015-05-31 p-4a737c9a940e5714715160bd (context by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
met een totaal inhoudsvermogen
van:
1° 200 l tot en met 50 000 l 3
2° a) meer dan 50 000 l tot en 2 A
met 5 000 000 l bij
uitsluitend ondergrondse
opslag of bij combinatie
van ondergrondse of
bovengrondse opslag
b) meer dan 50 000 l tot en 2 O
met 5 000 000 l bij
uitsluitend bovengrondse
opslag
3° a) meer dan 5 000 000 l bij 1 B B
uitsluitend ondergrondse
opslag of bij combinatie
van ondergrondse of
bovengrondse opslag
b) meer dan 5 000 000 l bij 1 B A
uitsluitend bovengrondse
```

### ovam-vlarem-i-annex1-2015-05-31 p-af3497b9670ebe1b690d2b00 (cited by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
opslag
17.3.8. Opslagplaatsen voor
milieugevaarlijke stoffen, met
uitzondering van deze bedoeld
onder rubriek 48, met een
opslagcapaciteit van:
1° meer dan 100 kg tot en met 1 3
ton
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 75/199
2° meer dan 1 ton tot en met 2 A
100 ton
3° meer dan 100 ton 1 A E J B
17.3.9. Brandstofverdeelinstallaties voor
motorvoertuigen, zijnde
installaties voor het vullen van
brandstoftanks van
motorvoertuigen met vloeibare
koolwaterstoffen bestemd voor de
voeding van de erop
```

### ovam-vlarem-i-annex1-2015-05-31 p-85def08692fb8fab1fdaf39a (context by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
is gelegen in een
industriegebied
b) meer dan 100 kW 2 A O
tot en met 500
kW, wanneer de
inrichting volledig
of gedeeltelijk is
gelegen in een
gebied ander dan
industriegebied
3° a) meer dan 1.000 1 B O
kW, wanneer de
inrichting volledig
is gelegen in een
industriegebied
b) meer dan 500 1 B O
kW, wanneer de
inrichting volledig
of gedeeltelijk is
gelegen in een
```

### ovam-vlarem-i-annex1-2015-05-31 p-3928100b0c5cf3bb000bd85c (cited by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
gebied ander dan
industriegebied
Rubriek 47. WINKELS VOOR KLEIN- EN/OF GROOTHANDEL
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
47. Winkels voor klein- en/of
groothandel
Opgeheven
Rubriek 48. ZEEHAVENGEBIEDEN EN HAVENS
Rubriek 48.1. Doorvoeropslagplaatsen in zeehavengebieden
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
48.1. Doorvoeropslagplaatsen gelegen in
zeehavengebieden, met uitsluiting
van de doorvoeropslagplaatsen op
de voorkaaien die uitsluitend
worden benut voor kortstondige
opslag in afwachting van de
verscheping of van de uiteindelijke
bestemming na lossing:
```

### ovam-vlarem-i-annex1-2015-05-31 p-2d23d315bb009728e23c992d (context by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-9e899ce8-d7f2-432d-868b-54ae9a513844, lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
48.1.1. IMDG(International Maritime
Dangerous Goods Code)-goederen
1° Opslagplaatsen voor IMDG-
goederen, waaronder
gevaarlijke stoffen als bedoeld
in bijlage 6 (delen I en II) bij
titel I van het VLAREM, in
minimale hoeveelheden:
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 176/199
a) zoals vermeld in kolom 2 2 A A
van deze bijlage 6
(opslagplaatsen waarop
```

### flemish-vlarebo-2007 p-5f83ff6dde1a5a1aef8be61f (context by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11, lk-7016b71a-2f4a-42a2-af92-000000000122, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000116)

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

### ovam-vlarem-i-annex1-2015-05-31 p-e25b0386d6d2f59ef5bdb856 (cited by lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
3) meer dan 30 000 l 1 B B
b) bij uitsluitend
bovengrondse opslag
1) meer dan 1 000 l tot en 2 O
met 30 000 l wanneer
de inrichting volledig is
gelegen in een
industriegebied
2) meer dan 500 l tot en 2 O
met 30 000 l, wanneer
de inrichting volledig of
gedeeltelijk is gelegen
in een gebied ander dan
industriegebied
3) meer dan 30 000 l 1 B A
17.3.5. Opslagplaatsen voor ontvlambare
vloeistoffen, met uitzondering
van deze bedoeld onder rubriek
48, met een totaal
inhoudsvermogen van:
```

### ovam-vlarem-i-annex1-2015-05-31 p-779c50718cb8ae456f56cb0d (cited by lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
1° 100 l tot en met 5.000 l 3
2° a) meer dan 5 000 l tot en 2 A
met 100 000 l bij
uitsluitend ondergrondse
opslag of bij combinatie
van ondergrondse of
bovengrondse opslag
b) meer dan 5 000 l tot en 2 O
met 100 000 l bij
uitsluitend bovengrondse
opslag
3° a) meer dan 100 000 l bij 1 B B
uitsluitend ondergrondse
opslag of bij combinatie
van ondergrondse of
bovengrondse opslag
b) meer dan 100 000 l bij 1 B A
uitsluitend bovengrondse
opslag
17.3.6. Opslagplaatsen voor vloeistoffen
```

### ovam-vlarem-i-annex1-2015-05-31 p-0d7cad7372d1fe0a0b2a9152 (cited by lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
met een ontvlammingspunt hoger
dan 55°C, maar dat 100°C niet
overtreft, met uitzondering van
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 74/199
deze bedoeld onder rubriek 48,
met een totaal inhoudsvermogen
van:
1° a) 5 000 l tot en met 20 000 l 3
indien de inrichting behoort
bij de woonfunctie van een
onroerend goed dat
hoofdzakelijk als
woongelegenheid wordt
gebruikt
b) 100 l tot en met 20 000 l 3
voor andere dan sub a)
bedoelde inrichtingen
2° a) meer dan 20 000 l tot en 2 A
met 500 000 l bij
```

### ovam-vlarem-i-annex1-2015-05-31 p-f1052c1b46ee13ef9dccea2a (cited by lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
uitsluitend ondergrondse
opslag of bij combinatie
van ondergrondse of
bovengrondse opslag
b) meer dan 20 000 l tot en 2 O
met 500 000 l bij
uitsluitend bovengrondse
opslag
3° a) meer dan 500 000 l bij 1 B B
uitsluitend ondergrondse
opslag of bij combinatie
van ondergrondse of
bovengrondse opslag
b) meer dan 500 000 l bij 1 B A
uitsluitend bovengrondse
opslag
17.3.7. Opslagplaatsen voor vloeistoffen
met een ontvlammingspunt hoger
dan 100° C, met uitzondering van
deze bedoeld onder rubriek 48,
```

### ovam-vlarem-i-annex1-2015-05-31 p-cd1e183751e237f1ea4e90cf (context by lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
wanneer de inrichting
volledig of gedeeltelijk is
gelegen in een gebied
ander dan industriegebied
2° a) bij uitsluitend
ondergrondse opslag of bij
combinatie van
ondergrondse of
bovengrondse opslag
1) meer dan 1 000 l tot en 2 A
met 30 000 l wanneer
de inrichting volledig is
gelegen in een
industriegebied
2) meer dan 500 l tot en 2 A
met 30 000 l, wanneer
de inrichting volledig of
gedeeltelijk is gelegen
in een gebied ander dan
industriegebied
```

### flemish-vlarebo-2007 p-a4fa9c30b014b80824627c95 (context by lk-7016b71a-2f4a-42a2-af92-000000000122)

```text
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-3056f4dce6665a79e492b4df (cited by lk-7016b71a-2f4a-42a2-af92-000000000122)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 12. ELEKTRICITEIT
12.1. Elektriciteitsproductie
niet in rubrieken 20.1.5, 20.1.6 en 43.2 bedoelde inrichtingen voor elektriciteitsproductie, uitgezonderd de aspecten die betrekking hebben op de kernbrandstofcyclus, met een geïnstalleerd totaal elektrisch vermogen van:
2° meer dan 300 kW tot en met 10.000 kW A
3° meer dan 10.000 kW B
12.4. Inrichtingen voor het vervaardigen van elektrische en elektronische toestellen, gedrukte schakelingen, chips, zonnecellen en geleiders met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) Meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7f182b2113a9786acf6eca83 (context by lk-7016b71a-2f4a-42a2-af92-000000000122)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 13. FARMACEUTISCHE STOFFEN
13.1. Inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-3cd2049d10a34e66593de49b (cited by lk-7016b71a-2f4a-42a2-af92-000000000122, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116, lk-7016b71a-2f4a-42a2-af92-000000000121)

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

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (cited by lk-7016b71a-2f4a-42a2-af92-000000000122, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116, lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (context by lk-7016b71a-2f4a-42a2-af92-000000000122, lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116, lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context by lk-7016b71a-2f4a-42a2-af92-000000000122, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (cited by lk-7016b71a-2f4a-42a2-af92-000000000122, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context by lk-7016b71a-2f4a-42a2-af92-000000000122, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### ovam-vlarem-i-annex1-2015-05-31 p-387370e5d7adfded04594560 (context by lk-7016b71a-2f4a-42a2-af92-000000000122)

```text
inrichting
volledig of
gedeeltelijk is
gelegen in een
gebied ander
dan
industriegebied
3° a) meer dan 1 N
1.000 kW,
wanneer de
inrichting
volledig is
gelegen in een
industriegebied
b) meer dan 500 1 N
kW, wanneer
de inrichting
volledig of
gedeeltelijk is
gelegen in een
```

### ovam-vlarem-i-annex1-2015-05-31 p-6fe3c6edd64bb4d03b87f7d0 (cited by lk-7016b71a-2f4a-42a2-af92-000000000122)

```text
gebied ander
dan
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 53/199
industriegebied
Rubriek 12. ELEKTRICITEIT
Rubriek 12.1. Elektriciteitsproductie
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
12.1. Elektriciteitsproductie
niet in rubrieken 20.1.5. en
20.1.6. bedoelde inrichtingen voor
elektriciteitsproductie, uitgezonderd de
aspecten die betrekking hebben op de
kernbrandstofcyclus, met een
geïnstalleerd totaal elektrisch vermogen
van:
Uitzondering:
Elektriciteitsproductie op basis van zonne-
energie is niet ingedeeld
```

### ovam-vlarem-i-annex1-2015-05-31 p-e97a3329d3c835550460d12c (cited by lk-7016b71a-2f4a-42a2-af92-000000000122)

```text
Opmerkingen:
De inrichtingen voor
elektriciteitsproductie, vallend onder de
toepassing van rubriek 15.5 en rubriek
19.8, zijn niet ingedeeld in onderhavige
rubriek 12.1.
De in deze rubriek vermelde gebieden
betreffen de gebieden zoals bepaald door
de stedenbouwkundige voorschriften van
een goedgekeurd plan van aanleg, een
ruimtelijk uitvoeringsplan of een
behoorlijk vergunde, niet vervallen
verkavelingsvergunning.
Als de bestemming is vastgelegd in een
ruimtelijk uitvoeringsplan, wordt onder
«industriegebied» de categorie van
gebiedsaanduiding «bedrijvigheid»
verstaan, met uitzondering van de
volgende gebiedsaanduidingen die onder
deze categorie vallen:
```

### ovam-vlarem-i-annex1-2015-05-31 p-fde1c9d48869a7cd14eab30f (cited by lk-7016b71a-2f4a-42a2-af92-000000000122)

```text
a) specifiek regionaal
bedrijventerrein voor
kantoren;
b) specifiek regionaal
bedrijventerrein voor
kleinhandel;
c) buffer voor
bedrijventerreinen.
1° a) 100 kW tot en met 300 kW, 3 [...]
wanneer de inrichting behoort bij
een noodgroep en volledig is
gelegen in een industriegebied
b) 100 kW tot en met 300 kW voor de 2 T [...]
andere dan de sub a) bedoelde
gevallen
2° meer dan 300 kW tot en met 10.000 2 T A
kW
3° meer dan 10.000 kW 1 M,T A P J B
Rubriek 12.2. Transformatoren
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
```

### ovam-vlarem-i-annex1-2015-05-31 p-38f6d36892fdc5fe8b8a9c6a (context by lk-7016b71a-2f4a-42a2-af92-000000000122)

```text
kingen nator verslag
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 54/199
12.2. Transformatoren (gebruik van)
met een individueel nominaal
vermogen van:
De transformatoren, vallend onder
de toepassing van rubriek 15.5 en
rubriek 19.8, zijn niet ingedeeld in
onderhavige rubriek 12.2.
100 kVA tot en met 1.000 3
1°
kVA
2° meer dan 1.000 kVA 2 T
Rubriek 12.3. Accumulatoren
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
12.3. Accumulatoren (gebruik van):
De accumulatoren, vallend onder
de toepassing van rubriek 15.5 en
```

### ovam-vlarem-i-annex1-2015-05-31 p-74fc1bc6a745550cab4899dd (context by lk-7016b71a-2f4a-42a2-af92-000000000122)

```text
deze categorie vallen:
- specifiek regionaal
bedrijventerrein voor kantoren;
- specifiek regionaal
bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
1° a) 300 kW tot en met 2.000 3
kW wanneer de inrichting:
i) volledig gelegen is in
een industriegebied
ii) en gestookt wordt met
vloeibare brandstoffen,
aardgas of vloeibaar
gemaakt gas
b) 300 kW tot en met 500 kW 3
in de gevallen andere dan
vermeld sub a)
2° a) meer dan 2.000 kW tot en 2
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 155/199
```

### ovam-vlarem-i-annex1-2015-05-31 p-491b8adb303780718ded73d5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000122)

```text
met 5.000 kW, wanneer
het een inrichting betreft
vermeld sub 1°, a)
b) meer dan 500 kW tot en 2
met 5.000 kW in de
gevallen andere dan
vermeld sub 1°, a)
3° meer dan 5.000 kW 1 M B P J A
Rubriek 43.2. [...]
[...]
Rubriek 43.3. Het stoken in installaties, inclusief stationaire motoren en gasturbines
Rubriek Omschrijving en Klasse Bemer- Coördi- Audit jaar- Vlarebo
Subrubrieken kingen nator verslag
43.3. Het stoken in
installaties, inclusief
stationaire motoren
en gasturbines, met
een totaal nominaal
thermisch
ingangsvermogen
```

### ovam-vlarem-i-annex1-2015-05-31 p-e181f93124340508f0b22390 (context by lk-7016b71a-2f4a-42a2-af92-000000000122)

```text
van:
(Er kan overlapping
zijn met rubriek
2.3.4., 31.1., 43.1. en
43.4.)
1° meer dan 20 MW 1 M,E B P J A
tot 50 MW
2° 50 MW of meer 1 M,E,X B P J,R A,S
Rubriek 43.4. Verbrandingsinstallaties van brandstof met een totaal nominaal thermisch
ingangsvermogen van meer dan 20 MW
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
43.4 Installaties voor het verbranden 1 M,Yk J A
van brandstof met een totaal
nominaal thermisch
ingangsvermogen van meer dan
20 MW, met uitzondering van
installaties voor het verbranden
van gevaarlijke afvalstoffen of
huishoudelijk afval.
```

### flemish-vlarebo-2007 p-2a96ffdefbe9e7699cec3bda (context by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
b) 1.000 ton tot en met 25.000 ton mest B
c) meer dan 25.000 ton mest B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-b64933fbc3944967935420ba (cited by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 30. MINERALE INDUSTRIE (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.2. De productie van:
1° voorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :
b) meer dan 10 kW tot en met 200 kW O
c) meer dan 200 kW O
2° cementklinkers in draaiovens met een productiecapaciteit van meer dan 500 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag O
3° kalk of het calcineren van dolomiet of magnesiet, in draaiovens met een productiecapaciteit van meer dan 50 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag O
4° magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag O
30.4. Asfaltbetoncentrales A
30.5. Inrichtingen voor het verwerken van vrij asbest B
30.6. Inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
2. meer dan 10 kW tot en met 200 kW A
3. meer dan 200 kW B
30.9. Steenbakkerijen O
Toelichting
```

### flemish-vlarebo-2007 p-88fa5f212359d51c074da825 (context by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-4c26cbbf4b8071721c8ef43e (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-ef94152b-f3af-4198-bba0-ca99287bef19)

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

### flemish-vlarebo-2007 p-e4eade3c2e83b957d11b808d (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-ef94152b-f3af-4198-bba0-ca99287bef19, lk-1516d83e-492d-4910-a844-fc92dc83624e)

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

### flemish-vlarebo-2007 p-0b564fa0820959decd886341 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-1516d83e-492d-4910-a844-fc92dc83624e)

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

### ovam-vlarem-i-annex1-2015-05-31 p-e9689ade6fbdb50c271a76f0 (context by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
volledig is gelegen in
een industriegebied
2) meer dan 500 kW, 1 M A P J
wanneer de inrichting
volledig of gedeeltelijk
is gelegen in een gebied
ander dan
industriegebied
2° met een productiecapaciteit 1 M A P J
van 30.000 ton per jaar of
meer.
Er is overlapping mogelijk met
1°.
3° Fabricage van 1 Yk J
isolatiemateriaal uit minerale
wol met gebruikmaking van
glas, steen of slakken met een
smeltcapaciteit van meer dan
20 ton per dag
20.3.4. De fabricage van glas:
```

### ovam-vlarem-i-annex1-2015-05-31 p-bba984d2be7ccb2fad035c53 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
1° de fabricage van glas, met
inbegrip van installaties voor
de fabricage van glasvezels,
met een smeltcapaciteit per
dag van:
a) 4 ton tot en met 20 ton 2 O
b) meer dan 20 ton 1 M,X,Yk A P J,R A,S
2° installaties voor het 1 M A P J A
vervaardigen en behandelen
van glas (met inbegrip van
glasvezels) met een
productie-capaciteit van
30.000 ton per jaar of meer.
(Er is overlapping mogelijk
met punt 1°.)
20.3.5. Het fabriceren van keramische
producten door middel van
verhitting, met name dakpannen,
bakstenen, vuurvaste stenen,
tegels, aardewerk of porselein
```

### ovam-vlarem-i-annex1-2015-05-31 p-d0fa88cd861f65376c91fb36 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
met:
De in deze rubriek vermelde
gebieden betreffen de gebieden
zoals bepaald door de
stedenbouwkundige voorschriften
van een goedgekeurd plan van
aanleg, een ruimtelijk
uitvoeringsplan of een behoorlijk
vergunde, niet vervallen
verkavelingsvergunning.
Als de bestemming is vastgelegd
in een ruimtelijk uitvoeringsplan,
wordt onder "industriegebied" de
categorie van gebiedsaanduiding
"bedrijvigheid" verstaan, met
uitzondering van de volgende
gebiedsaanduidingen die onder
deze categorie vallen:
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 95/199
```

### ovam-vlarem-i-annex1-2015-05-31 p-11cf741f7d471d17edcb97a3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
1° specifiek regionaal
bedrijventerrein voor kantoren
2° specifiek regionaal
bedrijventerrein voor
kleinhandel
3° buffer voor bedrijventerreinen
a) een totaal geïnstalleerde
drijfkracht van:
1° a) 5 kW tot en met 200 3 [...]
kW als de inrichting
volledig in een
industriegebied ligt
b) 5 kW tot en met 100 3 [...]
kW als de inrichting
volledig of gedeeltelijk
in een ander gebied dan
een industriegebied ligt
2° a) meer dan 200 kW tot 2 A A
en met 1.000 kW als de
inrichting volledig in
```

### ovam-vlarem-i-annex1-2015-05-31 p-2510ef56fbb5f0e7413d5038 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
een industriegebied ligt
b) meer dan 100 kW tot 2 A A
en met 500 kW als de
inrichting volledig of
gedeeltelijk in een
ander gebied dan een
industriegebied ligt
3° a) meer dan 1.000 kW als 1 N,M A P J A
de inrichting volledig in
een industriegebied ligt
b) meer dan 500 kW als 1 N,M A P J A
de inrichting volledig of
gedeeltelijk in een
ander gebied dan een
industriegebied ligt
b) een productiecapaciteit in 1 M,X,Yk A P J,R A,S
gewicht van meer dan 75 ton
per dag
c) een ovencapaciteit van meer 1 M,X A P J,R A,S
dan 4 m3 en met een
```

### ovam-vlarem-i-annex1-2015-05-31 p-7d7f5f77d3bf5b5c91dd2382 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
plaatsingsdichtheid per oven
van meer dan 300 kg/m 3
20.3.6. Het smelten van minerale stoffen,
met inbegrip van installaties voor
de fabricage van mineraalvezels
met een smeltcapaciteit per dag
van :
1° 10 ton tot en met 20 ton 2
2° meer dan 20 ton 1 M,X A P J,R
20.3.7. De fabricage van koolstof (harde 1 X B E J,R
gebrande steenkool) of
elektrografiet door verbranding of
grafitisering
20.3.8. Het drogen of calcineren van gips 1 Yk A J A
of het produceren van gipsplaten
en andere gipsproducten waarbij
verbrandingseenheden met een
totaal nominaal thermisch
ingangsvermogen van meer dan
20 MW worden gebruikt
```

### ovam-vlarem-i-annex1-2015-05-31 p-797c8e3014281e32db41252c (context by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
Rubriek 20.4. Chemische industrie (zie ook rubriek 7)
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 96/199
kingen nator verslag
20.4. Chemische industrie (zie ook rubriek 7)
20.4.1. Chemische inrichtingen voor de
productie van alkenen,
alkeenderivaten, monomeren en
polymeren, niet begrepen in
rubriek 7.3):
1° met een productiecapaciteit 2 A
van minder dan 10 ton per
jaar
2° met een productiecapaciteit 1 G,M A P J B
van 10 ton per jaar of meer
20.4.2. Chemische inrichtingen voor de
fabricage van organische
tussenproducten, niet begrepen
in rubriek 7:
```

### ovam-vlarem-i-annex1-2015-05-31 p-5885a61a48e39acd4ae331e0 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-1516d83e-492d-4910-a844-fc92dc83624e)

```text
30.1. Inrichtingen voor het mechanisch
behandelen van minerale
producten met een geïnstalleerde
totale drijfkracht van:
(Vallen niet onder onderhavige
rubriek:
- beperkte mechanische
activiteiten, zoals het sorteren
en/of zeven van uitgegraven
bodem begrepen in rubrieken 60
en 61;
- inrichtingen voor het
mechanisch behandelen van
inerte afvalstoffen die bij de
uitvoering van wegenis- en/of
sloopwerken ontstaan, vallen niet
onder onderhavige rubriek; zie
hieromtrent rubrieken 2.2.2, a)
en b))
1° 5 kW tot en met 10 kW 3
```

### ovam-vlarem-i-annex1-2015-05-31 p-4cbfe60a295610a28dcbfec5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-1516d83e-492d-4910-a844-fc92dc83624e)

```text
2° meer dan 10 kW tot en met 2 A,T N
200 kW
3° meer dan 200 kW 1 T N
Rubriek 30.2. Productie
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
30.2. De productie van:
1° voorwerpen uit klei, gips, asse,
enz. of ceramiek, gebakken
aarde, beton en andere
dergelijke materialen, met
uitzondering van deze bedoeld
in rubriek 20.3.5, 30.2.2° en
30.9, met een totaal
geïnstalleerde drijfkracht van :
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 122/199
a) 5 kW tot en met 10 kW 3 [...]
b) meer dan 10 kW tot en 2 A O
met 200 kW
```

### ovam-vlarem-i-annex1-2015-05-31 p-be255456f6295b7ea5c6376a (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-1516d83e-492d-4910-a844-fc92dc83624e)

```text
c) meer dan 200 kW 1 B O
2° cementklinkers in draaiovens 1 X,Yk B J,R O,S
met een productiecapaciteit
van meer dan 500 ton per dag
of in andere ovens met een
productiecapaciteit van meer
dan 50 ton per dag
3° kalk of het calcineren van 1 X,Yk B J,R O,S
dolomiet of magnesiet, in
draaiovens met een
productiecapaciteit van meer
dan 50 ton per dag of in andere
ovens met een
productiecapaciteit van meer
dan 50 ton per dag
4° magnesiumoxide in ovens met 1 X B J O,S
een productiecapaciteit van
meer dan 50 ton per dag
Rubriek 30.3. Mortel- en betonmortelcentrales
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
```

### ovam-vlarem-i-annex1-2015-05-31 p-93d1a68df03e0306c6f23ba9 (context by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
thermisch vermogen van:
1° tot en met 0,2 MW 3
(vermogen zonder
naverbrander of ontstoffing),
waarbij:
- geen verwijdering van
halogeenhoudende stoffen,
zoals vinyl, chloropreen,
pvc, PVDC, gechloreerde
polymeren, teflon, PVDF
gebeurt, en;
- geen rubbers of
viscosehoudende producten
verwijderd worden;
- geen asbestcontaminanten
verwijderd worden;
2° Overige:
a) tot en met 0,2 MW, 2 A O
waarbij wel een of meer
van de hierboven
```

### ovam-vlarem-i-annex1-2015-05-31 p-63ca356359262872fe45ece6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097)

```text
vermelde
verwijderingsactiviteiten
plaatsvinden;
b) meer dan 0,2 MW. 1 M B P J A
Rubriek 30. MINERALE INDUSTRIE (niet-metaalachtige producten, bouwmaterialen en soortgelijke
materialen) zie ook rubriek 20.3
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
30. Minerale industrie (niet-
metaalachtige producten,
bouwmaterialen en soortgelijke
materialen)
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 121/199
zie ook rubriek 20.3
De in deze rubriek vermelde
gebieden betreffen de gebieden
zoals bepaald door de
stedenbouwkundige voorschriften
van een goedgekeurd plan van
```

### ovam-vlarem-i-annex1-2015-05-31 p-7b4c67975fe0f4e51a8c794f (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-1516d83e-492d-4910-a844-fc92dc83624e)

```text
aanleg, een ruimtelijk
uitvoeringsplan of een behoorlijk
vergunde, niet vervallen
verkavelingsvergunning.
Als de bestemming is vastgelegd in
een ruimtelijk uitvoeringsplan,
wordt onder “industriegebied” de
categorie van gebiedsaanduiding
“bedrijvigheid” verstaan, met
uitzondering van de volgende
gebiedsaanduidingen die onder deze
categorie vallen:
- specifiek regionaal
bedrijventerrein voor kantoren;
- specifiek regionaal
bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Rubriek 30.1. Mechanisch behandelen van minerale producten
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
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

### flemish-vlarebo-2007 p-c13565f3000b6ac114f8a196 (cited by lk-9e899ce8-d7f2-432d-868b-54ae9a513844)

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

### flemish-vlarebo-2007 p-01a9e18589a3176ed5a71227 (context by lk-9e899ce8-d7f2-432d-868b-54ae9a513844)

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

### ovam-vlarem-i-annex1-2015-05-31 p-fa559f9d88c85f4ed871faa6 (context by lk-9e899ce8-d7f2-432d-868b-54ae9a513844)

```text
industriegebied
3° a) meer dan 1 A E B
1.000 kW,
wanneer de
inrichting
volledig is
gelegen in een
industriegebied
b) meer dan 500 1 A E B
kW, wanneer
de inrichting
volledig of
gedeeltelijk is
gelegen in een
gebied ander
dan
industriegebied
Rubriek 26.2. Opslagplaatsen voor lijmen en niet voor consumptie bestemde gelatine
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
```

### ovam-vlarem-i-annex1-2015-05-31 p-133e94da6a7a84bd5895ee1a (cited by lk-9e899ce8-d7f2-432d-868b-54ae9a513844)

```text
26.2. Opslagplaatsen voor lijmen en 2 T A
niet voor consumptie bestemde
gelatine, met uitzondering van
deze bedoeld onder rubriek 48,
van meer dan 10 ton
Rubriek 26.3. Productie van gelatine en osseïne
Rubriek Omschrijving en Klasse Bemer- Coördi- Audit jaar- Vlarebo
Subrubrieken kingen nator verslag
26.3. Inrichtingen voor de
productie van gelatine
en osseïne met een
geïnstalleerde totale
drijfkracht van:
1° a) 5 kW tot en 3 A
met 200 kW,
wanneer de
inrichting
volledig is
gelegen in een
industriegebied
```

### ovam-vlarem-i-annex1-2015-05-31 p-60ea888be24cbf6fff12a5a5 (context by lk-9e899ce8-d7f2-432d-868b-54ae9a513844)

```text
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 109/199
b) 5 kW tot en 3 A
met 100 kW,
wanneer de
inrichting
volledig of
gedeeltelijk is
gelegen in een
gebied ander
dan
industriegebied
2° a) meer dan 200 2 A B
kW tot en met
1.000 kW,
wanneer de
inrichting
volledig is
gelegen in een
industriegebied
```

### flemish-vlarebo-2007 p-0487c96fb04a101414e9eba5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116, lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 29. METALEN (zie ook rubriek 20.2)
29.1. Ertsen:
29.1.1. Niet in rubriek 20.2.1 begrepen inrichtingen voor het behandelen van ertsen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A, I
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A, I
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B, I
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B, I
29.1.2. Inrichtingen voor de opslag of overslag van ertsen, met uitzondering van die, vermeld in rubriek 48, met een oppervlakte van:
1° 1 tot en met 10 ha A
2° meer dan 10 ha A
29.2. De verwerking van ferro-metalen:
29.2.1. Walserijen
1° warmwalsen met een capaciteit van meer dan 20 ton ruwstaal per uur B
```

### flemish-vlarebo-2007 p-9581318fe12441d83273fc80 (cited by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116)

```text
2° overige walserijen B
29.2.2. Staaldraadtrekkerijen B
29.3. Non-ferrometalen:
29.3.1. Walserijen of trekkerijen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
29.4. Metaalgieterijen en metaalpoeders:
29.4.1. Gieterijen
Met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
a) 1 dm3 tot en met 1 m3 A
b) meer dan 1 m3 B
29.4.2. Metaalpoeders (inrichtingen voor het vervaardigen van) B, I
29.4.3. Inrichtingen voor het vervaardigen van metaaloxiden B, I
29.5. Metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.2. Smederijen, andere dan deze bedoeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
```

### flemish-vlarebo-2007 p-ce427f07557b031792203344 (cited by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116)

```text
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
29.5.3. Inrichtingen voor het thermisch behandelen van metalen of voorwerpen uit metaal met een thermisch vermogen van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
29.5.4. Inrichtingen voor het fysisch behandelen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of enige andere vaste constructie) met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
29.5.5. Oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de gezamenlijke inhoud van de gebruikte behandelingsbaden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën, als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, uit de volgende volumes bestaat:
```

### flemish-vlarebo-2007 p-241032ecd55b56e1cd20f96f (cited by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116)

```text
2° a) meer dan 1.000 liter tot en met 5.000 liter als de inrichting volledig in een industriegebied ligt; A
b) meer dan 300 liter tot en met 5.000 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt; A
3° meer dan 5.000 liter, voor een andere installatie dan die vermeld in punt 4; B
4° meer dan 30.000 liter inhoud van alleen de behandelingsbaden (exclusief spoelbaden). B
29.5.6. Aanbrengen van deklagen van gesmolten metaal
a) met een verwerkingscapaciteit van meer dan 2 ton ruwstaal per uur B
b) door indompeling, in baden met een vloeibaar metaal (verzinken, vertinnen, enz.) en met een gezamenlijk inhoudsvermogen van de baden en de spoelbaden :
2° meer dan 300 l tot en met 5.000 l B
3° meer dan 5.000 l B
29.5.7. Ontvetten van metalen of voorwerpen van metaal door middel van:
1° gehalogeneerde oplosmiddelen of oplosmiddelen met een ontvlammingspunt tot en met 55° C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) 1) 10 l tot en met 1.000 l, wanneer de inrichting volledig is gelegen in een industriegebied O
2) 10 l tot en met 300 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
b) 1) meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied B
2) meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
c) meer dan 5.000 l B
2° andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
b) 1) meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied B
2) meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
c) meer dan 5.000 l B
```

### flemish-vlarebo-2007 p-fb88e9b70b7dcae07a2b9cdb (cited by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116, lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m3 O
```

### ovam-vlarem-i-annex1-2015-05-31 p-b07a67014297a069141cbec8 (context by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116, lk-ef94152b-f3af-4198-bba0-ca99287bef19)

```text
van meer dan 100 m 3 tot
en met 1.000 m3
3° 1 N
van meer dan 1.000 m 3
c) in een agrarisch gebied:
1° 3
van 10 m3 tot en met
5.000 m3
2° 2 N
van meer dan 5.000 m 3
Rubriek 28.3. Mestbewerking of -verwerking
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
28.3. Inrichtingen waar dierlijke mest
bewerkt of verwerkt wordt, met
uitzondering van de installaties
voor de bewerking en/of
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 112/199
verwerking van dierlijke mest zoals
```

### ovam-vlarem-i-annex1-2015-05-31 p-59e918ff339cca14bf8ab17c (cited by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116, lk-ef94152b-f3af-4198-bba0-ca99287bef19)

```text
bedoeld in de rubrieken 9.3 tot en
met 9.8, met een bewerkings- of
verwerkingscapaciteit op jaarbasis
van:
a) 2 ton tot en met 1.000 ton 2
mest
b) 1.000 ton tot en met 25.000 1 B
ton mest
c) meer dan 25.000 ton mest 1 B P J B
Rubriek 29. METALEN (zie ook rubriek 20.2)
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
29. Metalen (zie ook rubriek 20.2)
Uitzondering:
Het mechanisch, thermisch of
fysisch bewerken van metaal,
alsook het stralen met zand of
andere producten gekoppeld aan de
uitvoering van eigenlijke bouw- of
sloopwerken, is niet in deze rubriek
```

### ovam-vlarem-i-annex1-2015-05-31 p-47fb6ee60e565957fb295137 (cited by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116, lk-ef94152b-f3af-4198-bba0-ca99287bef19)

```text
ingedeeld.
De in deze rubriek vermelde
gebieden betreffen de gebieden
zoals bepaald door de
stedenbouwkundige voorschriften
van een goedgekeurd plan van
aanleg, een ruimtelijk
uitvoeringsplan of een behoorlijk
vergunde, niet vervallen
verkavelingsvergunning.
Als de bestemming is vastgelegd in
een ruimtelijk uitvoeringsplan,
wordt onder “industriegebied” de
categorie van gebiedsaanduiding
“bedrijvigheid” verstaan, met
uitzondering van de volgende
gebiedsaanduidingen die onder deze
categorie vallen:
- specifiek regionaal
bedrijventerrein voor kantoren;
```

### ovam-vlarem-i-annex1-2015-05-31 p-2bc3e3075fb363b8476392d4 (cited by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116, lk-ef94152b-f3af-4198-bba0-ca99287bef19)

```text
- specifiek regionaal
bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Rubriek 29.1. Ertsen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
29.1. Ertsen:
29.1.1. Niet in rubriek 20.2.1
begrepen inrichtingen
voor het behandelen
van ertsen met een
geïnstalleerde totale
drijfkracht van:
1° a) 5 kW tot en 3 O
met 200 kW,
wanneer de
inrichting
volledig is
gelegen in een
industriegebied
```

### ovam-vlarem-i-annex1-2015-05-31 p-e546fcdf8658f22961f599b0 (context by lk-7016b71a-2f4a-42a2-af92-000000000113, lk-7016b71a-2f4a-42a2-af92-000000000114, lk-7016b71a-2f4a-42a2-af92-000000000115, lk-7016b71a-2f4a-42a2-af92-000000000116)

```text
b) 5 kW tot en 3 O
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 113/199
met 100 kW,
wanneer de
inrichting
volledig of
gedeeltelijk is
gelegen in een
gebied ander
dan
industriegebied
2° a) meer dan 200 2 A A
kW tot en met
1.000 kW,
wanneer de
inrichting
volledig is
gelegen in een
industriegebied
```

### ovam-vlarem-i-annex1-2015-05-31 p-fc466c94a3ce4659154659d7 (context by lk-7016b71a-2f4a-42a2-af92-000000000113)

```text
kingen nator verslag
29.4. Metaalgieterijen en metaalpoeders:
29.4.1. Gieterijen
Met gebruik van
smeltkroezen, met een
totaal inhoudsvermogen
van:
a) 2 A
1 dm3 tot en met 1 m3
b) 3 1 M A P J B
meer dan 1 m
29.4.2. Metaalpoeders (inrichtingen 2 B
voor het vervaardigen van)
29.4.3. Inrichtingen voor het 1 M A P J B
vervaardigen van
metaaloxiden
Rubriek 29.5. Metalen of voorwerpen uit metaal (bewerking of behandeling van)
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
29.5. Metalen of voorwerpen uit metaal
```

### ovam-vlarem-i-annex1-2015-05-31 p-0f8d5ce4f6133a718f16f5dd (cited by lk-7016b71a-2f4a-42a2-af92-000000000113)

```text
(bewerking of behandeling van)
29.5.1. Smeden met hamers met een 1 X N J,R
slagarbeid van meer dan 50
kilojoule per hamer, wanneer
een thermisch vermogen van
meer dan 20 MW wordt gebruikt
29.5.2. Smederijen, andere dan deze
bedoeld in rubriek 29.5.1, en
inrichtingen voor het
mechanisch behandelen van
metalen en het vervaardigen
van voorwerpen uit metaal met
een geïnstalleerde totale
drijfkracht van:
Opmerkingen:
De inrichtingen voor het
mechanisch behandelen van
metalen, vallend onder de
toepassing van rubriek 15.5 en
van rubriek 19.8, zijn niet
```

### ovam-vlarem-i-annex1-2015-05-31 p-75c6550a6055177bf94da109 (cited by lk-7016b71a-2f4a-42a2-af92-000000000113)

```text
ingedeeld in onderhavige
rubriek.
1° a) 5 kW tot en met 200 3 O
kW, wanneer de
inrichting volledig is
gelegen in een
industriegebied
b) 5 kW tot en met 100 3 O
kW, wanneer de
inrichting volledig of
gedeeltelijk is gelegen
in een gebied ander dan
industriegebied
2° a) meer dan 200 kW tot en 2 A,T N A
met 1.000 kW, wanneer
de inrichting volledig is
gelegen in een
industriegebied
b) meer dan 100 kW tot en 2 A,T A
VLAREM I + bijlage(n)
```

### ovam-vlarem-i-annex1-2015-05-31 p-0a5f62c60c4317a8cde741fc (context by lk-7016b71a-2f4a-42a2-af92-000000000113)

```text
Geconsolideerde versie van 31-05-2015 Pagina 116/199
met 500 kW, wanneer
de inrichting volledig of
gedeeltelijk is gelegen
in een gebied ander dan
industriegebied
3° a) meer dan 1.000 kW, 1 T N A
wanneer de inrichting
volledig is gelegen in
een industriegebied
b) meer dan 500 kW, 1 T N A
wanneer de inrichting
volledig of gedeeltelijk is
gelegen in een gebied
ander dan
industriegebied
29.5.3. Inrichtingen voor het thermisch
behandelen van metalen of
voorwerpen uit metaal met een
thermisch vermogen van:
```

### ovam-vlarem-i-annex1-2015-05-31 p-de5de976d631fab79c12fb49 (context by lk-7016b71a-2f4a-42a2-af92-000000000116)

```text
met 500 kW, wanneer
de inrichting volledig of
gedeeltelijk is gelegen
in een gebied ander dan
industriegebied
3° a) meer dan 1.000 kW, 1 T B B
wanneer de inrichting
volledig is gelegen in
een industriegebied
b) meer dan 500 kW, 1 T B B
wanneer de inrichting
volledig of gedeeltelijk is
gelegen in een gebied
ander dan
industriegebied
29.5.5. Oppervlaktebehandeling, met
inbegrip van ontvetting van
metalen door middel van een
elektrolytisch of chemisch
procedé, als de gezamenlijke
```

### ovam-vlarem-i-annex1-2015-05-31 p-95d49f9dfa05bcb171690330 (cited by lk-7016b71a-2f4a-42a2-af92-000000000116)

```text
inhoud van de gebruikte
behandelingsbaden en
spoelbaden of van de
opvangrecipiënten voor de
opvang van de gebruikte
chemicaliën, als niet
gebruikgemaakt wordt van
behandelingsbaden en
spoelbaden, uit de volgende
volumes bestaat:
Opmerkingen:
De inrichtingen vallend onder de
toepassing van rubriek 15.5 en
rubriek 19.8 zijn niet ingedeeld
in deze rubriek. De gebieden,
vermeld in deze rubriek,
betreffen de gebieden zoals
bepaald door de
stedenbouwkundige
voorschriften van een
```

### ovam-vlarem-i-annex1-2015-05-31 p-f0eb692000bb1730c60e0c71 (cited by lk-7016b71a-2f4a-42a2-af92-000000000116)

```text
goedgekeurd plan van aanleg,
een ruimtelijk uitvoeringsplan of
een behoorlijk vergunde, niet
vervallen
verkavelingsvergunning.
1° a) 10 liter tot en met 3
1.000 liter, als de
inrichting volledig in een
industriegebied ligt;
b) 10 liter tot en met 300 3
liter, als de inrichting
volledig of gedeeltelijk
in een ander gebied dan
een industriegebied
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 118/199
ligt;
2° a) meer dan 1.000 liter tot 2 A
en met 5.000 liter als de
inrichting volledig in een
```

### ovam-vlarem-i-annex1-2015-05-31 p-3a895d9d7bda447c0bc8624b (context by lk-7016b71a-2f4a-42a2-af92-000000000116)

```text
industriegebied ligt;
b) meer dan 300 liter tot 2 A
en met 5.000 liter, als
de inrichting volledig of
gedeeltelijk in een ander
gebied dan een
industriegebied ligt;
3° meer dan 5.000 liter, voor 1 M B P J B
een andere installatie dan die
vermeld in punt 4;
4° meer dan 30.000 liter inhoud 1 M,X B P J,R B,S
van alleen de
behandelingsbaden (exclusief
spoelbaden).
29.5.6. Aanbrengen van deklagen van
gesmolten metaal
a) met een 1 M,X B P J,R B,S
verwerkingscapaciteit van
meer dan 2 ton ruwstaal per
uur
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

### ovam-vlarem-i-annex1-2015-05-31 p-4843c887ccdd9038f43ca940 (context by lk-ef94152b-f3af-4198-bba0-ca99287bef19)

```text
van de opvangrecipiënten
voor de opvang van de
gebruikte chemicaliën als
niet gebruikgemaakt wordt
van behandelingsbaden en
spoelbaden, van:
a) 1) 10 l tot en met 3
1.000 l, wanneer de
inrichting volledig is
gelegen in een
industriegebied
2) 10 l tot en met 300 3
l, wanneer de
inrichting volledig of
gedeeltelijk is
gelegen in een
gebied ander dan
industriegebied
b) 1) meer dan 1.000 l tot 2 T N B
en met 5.000 l
```

### ovam-vlarem-i-annex1-2015-05-31 p-05b7812d71599dfd68290a66 (cited by lk-ef94152b-f3af-4198-bba0-ca99287bef19)

```text
wanneer de
inrichting volledig is
gelegen in een
industriegebied
2) meer dan 300 l tot 2 T N B
en met 5.000 l,
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 120/199
wanneer de
inrichting volledig of
gedeeltelijk is
gelegen in een
gebied ander dan
industriegebied
c) meer dan 5.000 l 1 T B P J B
29.5.8. Inrichting voor het uitstampen 1 M B P J O
van metalen door middel van
springstoffen
29.5.9. Installaties voor de verwerking 1 M B P J B
van ferrometalen door:
```

### ovam-vlarem-i-annex1-2015-05-31 p-43971ad9b918eee894318dc6 (context by lk-ef94152b-f3af-4198-bba0-ca99287bef19)

```text
- warmwalsen;
- koudwalsen van vlakke platen;
- smeden met hamers;
- het aanbrengen van deklagen
van gesmolten metaal;
met een productiecapaciteit van
100.000 ton per jaar of meer.
Er kan overlapping zijn met een
of meer deelrubrieken van de
rubrieken 20 en 29
29.5.10. Thermisch reinigen van metalen
voorwerpen met het oog op
onderhoud of reiniging voor
gebruik in de oorspronkelijke
functie door middel van
pyrolyseovens, wervelbed of
gelijkaardige installaties voor
het verwijderen van
bedekkingsmiddelen en
voedingsresten, met een totaal
```

### flemish-vlarebo-2007 p-e6a6b51961651870335f8bc3 (context by lk-1516d83e-492d-4910-a844-fc92dc83624e)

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

### ovam-vlarem-i-annex1-2015-05-31 p-d5f318fc106d515db96d1d75 (cited by lk-1516d83e-492d-4910-a844-fc92dc83624e)

```text
kingen nator verslag
30.3. Mortel en betonmortelcentrales
met een geïnstalleerde totale
drijfkracht van:
a) 5 kW tot en met 10 kW 3
b) meer dan 10 kW tot en met 2 A,T N
200 kW
c) meer dan 200 kW 1 T N
Rubriek 30.4. Asfaltbetoncentrales
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
30.4. Asfaltbetoncentrales 1 M,T B E J A
(Koud-asfaltproductie valt onder
rubriek 30.1.)
Rubriek 30.5. Verwerken van vrij asbest
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
30.5. Inrichtingen voor het verwerken 1 G,M A P J B
van vrij asbest
Rubriek 30.6. Mechanisch bewerken van voorwerpen die asbest bevatten
```

### ovam-vlarem-i-annex1-2015-05-31 p-353c54e6c19fefcf656c2cb7 (context by lk-1516d83e-492d-4910-a844-fc92dc83624e)

```text
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
30.6. Inrichtingen voor het mechanisch
bewerken van voorwerpen die
asbest bevatten met een totale
drijfkracht van:
1. 5 kW tot en met 10 kW 3
2. meer dan 10 kW tot en met 2 G A
200 kW
3. meer dan 200 kW 1 G,M B P J B
Rubriek 30.7. Bewerken van marmer, natuur- of kunststeen
Rubriek Omschrijving en Klasse Bemer- Coördi- Audit jaar- Vlarebo
Subrubrieken kingen nator verslag
30.7. Inrichtingen voor het
bewerken van marmer,
natuur- of kunststeen
met een geïnstalleerde
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 123/199
totale drijfkracht van:
```

### flemish-vlarebo-2007 p-cca06ffde6e6d0102ce2e232 (context by lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 5. PESTICIDEN (biociden en gewasbeschermingsmiddelen)
5.1. Inrichtingen voor het bereiden of het formuleren van pesticiden, andere dan die, vermeld in rubriek 5.4 B
5.2. Inrichtingen voor het verpakken van pesticiden B
5.3. Opslagplaatsen, met uitzondering van die, vermeld in rubrieken 17 en 48, voor pesticiden van:
1° b) meer dan 1 ton tot en met 2 ton A
2° meer dan 2 ton A
5.4. Productie van pesticiden met een jaarcapaciteit:
1° tot en met 30.000 ton B
2° meer dan 30.000 ton B
5.5. Fabricage van pesticiden B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-fde99cdc8520bd4f2b384fa7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 6. BRANDSTOFFEN
6.1. Inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
6.2. Opslagplaatsen voor vaste brandstoffen, met uitzondering van deze bedoeld onder rubriek 48:
1° in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
a) maximaal 2,5 ha O
b) meer dan 2,5 ha A
2° in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
a) maximaal 10 ha O
b) meer dan 10 ha A
```

### flemish-vlarebo-2007 p-ee7ff1a03f81626150843c72 (cited by lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
6.3. Bovengrondse opslag van fossiele brandstoffen met een oppervlakte van 25 ha of meer. B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-1174c405435ddec8c976fdad (context by lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 11. DRUKKERIJEN EN GRAFISCHE INDUSTRIE (drukken op papier, weefsel, metaal, kunststoffen, enz., fotografische bewerkingen, boekbinden)
11.1. Inrichtingen voor het drukken in de ruimste zin, inzonderheid hoogdruk, vlakdruk, diepdruk, flexodruk, zeefdruk, uitvlokken, fotokopie, microfilm, planafdruk, aanmaken van gedrukte schakelingen, elektronische druk, dit op papier, metaal, glas (behalve de versiering van hol glas), plastiek, weefsel en alle andere metalen.
Met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
11.2. Zetten, voorbereidingen en afwerkingen van de grafische industrie zoals het grafisch ontwerpen, het zetten en opmaken, de fotoreprografie, de clicherie, het graveren van platen en stempels, het binden, het afwerken en de veredeling, met inbegrip van labo's voor foto-ontwikkeling:
met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
```

### flemish-soil-decree-2006 p-d6f426300e5d99da503f20f1 (context by lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
...
```

### flemish-soil-decree-2006 p-5ec9643f4e6c5838931d3e99 (cited by lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:
1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;
2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.
De bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM.
```

### flemish-soil-decree-2006 p-ebd4450c8c76bf131a38bf47 (cited by lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:
1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;
2° voor de risicogronden, vermeld in paragraaf 1, 2° :
a) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;
b) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;
c) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027.
```

### flemish-soil-decree-2006 p-bb2dea57996875406ae9a152 (cited by lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:
1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;
2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;
3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;
4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°.
De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren. De OVAM onderzoekt het gemotiveerd standpunt van de ontvankelijke aanvraag en oordeelt of de eigenaar voldoet aan de vrijstellingsvoorwaarden. De OVAM stelt de eigenaar in kennis van haar beslissing binnen een termijn van negentig dagen na ontvangst van de aanvraag.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9b269763a12d276b4dec9e91 (context by lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
§ 4. Als de eigenaar van de risicogrond vrijstelling van de bodemonderzoeksplicht heeft verkregen, gaat die vrijstelling op het moment van de overdracht van de grond van rechtswege over op de verwerver als die de risico-inrichtingen niet zelf heeft geëxploiteerd op de grond.
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-7016b71a-2f4a-42a2-af92-000000000121, lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-7016b71a-2f4a-42a2-af92-000000000121, lk-7016b71a-2f4a-42a2-af92-000000000006)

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

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-7016b71a-2f4a-42a2-af92-000000000121, lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### ovam-vlarem-i-annex1-2015-05-31 p-ba8b103b76e0cedb2f98b7a1 (context by lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
1° a) 5 kW tot en met 200 kW, wanneer 3 O
de inrichting volledig is gelegen in
een industriegebied
b) 5 kW tot en met 100 kW, wanneer 3 O
de inrichting volledig of gedeeltelijk
is gelegen in een gebied ander dan
industriegebied
2° a) meer dan 200 kW tot en met 1.000 2 A,T A
kW, wanneer de inrichting volledig
is gelegen in een industriegebied
b) meer dan 100 kW tot en met 500 2 A,T A
kW, wanneer de inrichting volledig
of gedeeltelijk is gelegen in een
gebied ander dan industriegebied
3° a) meer dan 1.000 kW, wanneer de 1 T B A
inrichting volledig is gelegen in een
industriegebied
b) meer dan 500 kW, wanneer de 1 T B A
inrichting volledig of gedeeltelijk is
gelegen in een gebied ander dan
```

### ovam-vlarem-i-annex1-2015-05-31 p-3de673add70c699c80fb14e0 (cited by lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
industriegebied
Rubriek 6.2. Opslagplaatsen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
6.2. Opslagplaatsen voor vaste brandstoffen,
met uitzondering van deze bedoeld onder
rubriek 48:
(gebieden bepaald volgens de begrippen
van het koninklijk besluit van 28
december 1972 betreffende de inrichting
en de toepassing van de ontwerp-
gewestplannen en de gewestplannen)
1° in woon- en
woonuitbreidingsgebieden,
opslagplaatsen met een capaciteit van
meer dan 5 ton en met een
oppervlakte van:
a) maximaal 2,5 ha 2 O
b) meer dan 2,5 ha 1 B J A
2° in andere gebieden, opslagplaatsen
```

### ovam-vlarem-i-annex1-2015-05-31 p-78d1631d27cfbddc62bf88b0 (cited by lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
met een capaciteit van meer dan 20
ton en met een oppervlakte van:
a) maximaal 10 ha 2 O
b) meer dan 10 ha 1 B J A
Rubriek 6.3. Bovengrondse opslag van fossiele brandstoffen met een oppervlakte van 25 ha of meer
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 32/199
kingen nator verslag
6.3. Bovengrondse opslag van fossiele 1 B J B
brandstoffen met een oppervlakte van 25
ha of meer.
Er kan overlapping zijn met de rubrieken
1 en 6.2.
Rubriek 7. CHEMICALIËN (zie ook rubrieken 17 en 20.4)
Rubriek 7.1. Niet elders ingedeelde inrichtingen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
7.1 Niet elders ingedeelde inrichtingen,
voor de productie of behandeling
```

### ovam-vlarem-i-annex1-2015-05-31 p-528179cd4bc8891433a96694 (context by lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
van organische of anorganische
chemicaliën waarbij, gebruik
gemaakt wordt van:
alkylering
aminering met ammoniak
carbonylering
condensatie
dehydrogenering
verestering
halogenering en fabricage
van halogenen
hydrogenering
hydrolyse
oxidatie
polymerisatie
ontzwaveling, synthese en
omzetting van
zwavelhoudende
verbindingen
nitrering en synthese van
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

### ovam-vlarem-i-annex1-2015-05-31 p-72e5a738b91f4b82d9fff046 (context by lk-5793109a-b0c7-41a3-9193-12d5e1d32e71)

```text
van maximaal risiconiveau
4.
Rubriek 52. LOZINGEN IN GRONDWATER
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
52. Lozingen in grondwater
(Indirecte lozing in grondwater
alsmede andere niet-elders
ingedeelde handelingen die het
grondwater kunnen
verontreinigen.)
Elke directe lozing in grondwater
van gevaarlijke stoffen bedoeld in
de bijlage 2B bij titel I van het
VLAREM, alsmede elke indirecte
lozing van gevaarlijke stoffen
bedoeld in lijst 1 van dezelfde
bijlage, is verboden krachtens het
decreet van 24 januari 1984
houdende maatregelen inzake het
```

### ovam-vlarem-i-annex1-2015-05-31 p-bff8c138a6da30620272ba66 (cited by lk-5793109a-b0c7-41a3-9193-12d5e1d32e71)

```text
grondwaterbeheer en zijn
uitvoeringsbesluiten. Elke directe
lozing in grondwater van andere
dan gevaarlijke stoffen wordt
beschouwd als een kunstmatige
aanvulling van het grondwater.
Rubriek 52.1. Binnen de waterwingebieden en beschermingszones
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 179/199
52.1. Handelingen binnen de
waterwingebieden en de
beschermingszone type I, II of III,
voor zover ze niet verboden zijn
krachtens het decreet van 24
januari 1984 houdende
maatregelen inzake het
grondwaterbeheer en zijn
uitvoeringsbesluiten, met
```

### ovam-vlarem-i-annex1-2015-05-31 p-ad332716d4b93dac7d5e1cde (cited by lk-5793109a-b0c7-41a3-9193-12d5e1d32e71)

```text
uitzondering van de uitspreiding
van meststoffen en andere stoffen
voor gebruik in land- en tuinbouw
mits de opgelegde normen of
toegelaten hoeveelheden worden
nageleefd.
52.1.1. Indirecte lozing in grondwater van
de gevaarlijke stoffen bedoeld in
de bijlage 2B bij titel I van het
VLAREM:
1° indirecte lozing van 2 A,W
huishoudelijk afvalwater in
grondwater
2° indirecte lozing van 1 M,W A P J O
bedrijfsafvalwater in
grondwater
3° niet-elders ingedeelde 1 M,O,W A P J A
handeling waarbij de
voormelde gevaarlijke stoffen
worden gebruikt, uitgestrooid
```

### ovam-vlarem-i-annex1-2015-05-31 p-7dd1b69084909f67a562d6d5 (cited by lk-5793109a-b0c7-41a3-9193-12d5e1d32e71)

```text
of verwijderd of met het oog
op de verwijdering ervan
worden gestort en die een
indirecte lozing tot gevolg zou
kunnen hebben
52.1.2. Binnen de beschermingszones 2 A,W A
type III: niet-elders ingedeelde
handelingen die krachtens artikel 3
van het besluit van de Vlaamse
Regering van 27 maart 1985
houdende reglementering van de
handelingen binnen de
waterwingebieden en de
beschermingszones verboden zijn
binnen de beschermingszones type
II
Rubriek 52.2. Buiten de waterwingebieden en beschermingszones
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
52.2. Handelingen buiten de
```

### ovam-vlarem-i-annex1-2015-05-31 p-987c1dc154ed3c2cb349c66d (context by lk-5793109a-b0c7-41a3-9193-12d5e1d32e71)

```text
waterwingebieden en de
beschermingszones type I, II of
III:
Indirecte lozing in grondwater van
de gevaarlijke stoffen bedoeld in
de bijlage 2B bij titel I van het
VLAREM, met uitzondering van de
uitspreiding van meststoffen en
andere stoffen voor gebruik in
land- en tuinbouw mits de
opgelegde normen of toegelaten
hoeveelheden en/of de
gebruiksaanwijzingen worden
nageleefd:
1° indirecte lozing van 3
huishoudelijk afvalwater in
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 180/199
grondwater
2° indirecte lozing van 2 A,W O
```

### flemish-vlarebo-2007 p-9c74c985c71f1b74d2a1adf7 (context by lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-3a3cdf867b23d11a83f77919 (cited by lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60 Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2° met een capaciteit van meer dan 10.000 m³ O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-69d966f71da0e8828495b495 (context by lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 2. AFVALSTOFFEN
2. Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1 Opslag en overslag van afvalstoffen
2.1.1. Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden A
2.1.2. Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b) meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten A
c) meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is A
2.1.3. Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo.
1° met een capaciteit van maximaal 10.000 m3 O
2° met een capaciteit van meer dan 10.000 m3 A
2.2 Opslag en nuttige toepassing van afvalstoffen
2.2.1. Opslag en sortering van:
a) inerte afvalstoffen A
b) selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (containerpark).
```

### flemish-vlarebo-2007 p-9ba3dfeb6fe246350645f440 (context by lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
59.13
Aanbrengen van lijmlagen
1°
met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton
B
2°
met een jaarlijks oplosmiddelverbruik van meer dan 15 ton
B
59.14
Vervaardiging van coatingmengsels, lak, inkt en kleefstoffen
1°
met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton
B
2°
met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton
B
59.15
Bewerking van natuurlijk of synthetisch rubber
1°
met een jaarlijks oplosmiddelverbruik van meer dan 15 ton
```

### ovam-vlarem-i-annex1-2015-05-31 p-480f32656f3039c2d1340028 (context by lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
Rubriek 59.17. Vervaardiging van geneesmiddelen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
59.17 Vervaardiging van geneesmiddelen
de chemische synthese,
fermentatie, extractie, formulering
en afwerking van geneesmiddelen
en de vervaardiging van
halffabrikaten, voorzover die op
dezelfde plaats gebeurt
1° met een jaarlijks 1 B
oplosmiddelverbruik van meer
dan 50 ton
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
60 Geheel of gedeeltelijk opvullen
van groeven, graverijen,
uitgravingen en andere putten,
met inbegrip van waterplassen en
```

### ovam-vlarem-i-annex1-2015-05-31 p-26bc4dc64fd10855b19d6db6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
vijvers
Opmerking:
Indien afvalstoffen worden
gebruikt voor de opvulling geldt
rubriek 2.
Het grondverzet en het gebruik
van uitgegraven bodem, niet
verontreinigde bagger- en
ruimingsspecie of grondstoffen
die overeenkomstig het VLAREMA
voldoen aan de voorwaarden voor
het gebruik als bodem in het
kader van functionele ophogingen
en aanvullingen, boven het
maaiveld, voor het bouwrijp
maken van terreinen of voor de
realisatie van een grond- of
bouwwerk valt niet onder deze
rubriek.
VLAREM I + bijlage(n)
```

### ovam-vlarem-i-annex1-2015-05-31 p-2b8bdab5ae6ba61fa89aef71 (cited by lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
Geconsolideerde versie van 31-05-2015 Pagina 197/199
Beperkte mechanische activiteiten,
zoals het sorteren en/of zeven van
uitgegraven bodem zijn begrepen
in deze rubriek, en zijn niet
vergunningsplichtig volgens
rubriek 30.
1° met een capaciteit van 1000 2 N,O,W
tot en met 10.000 m³
2° met een capaciteit van meer 1 N,O,W O
dan 10.000 m³
Rubriek 61. TUSSENTIJDSE OPSLAGPLAATSEN VOOR UITGEGRAVEN BODEM
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
61. Tussentijdse opslagplaats voor
uitgegraven bodem
Dit zijn permanente inrichtingen
(die langer dan 1 jaar in
exploitatie zullen zijn) voor
grondpartijen die er tijdelijk
```

### ovam-vlarem-i-annex1-2015-05-31 p-98e5c07b3dd831b844bbc436 (cited by lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
worden gestockeerd.
Beperkte mechanische activiteiten,
zoals het sorteren en/of zeven van
uitgegraven bodem zijn begrepen
in deze rubriek, en zijn niet
vergunningsplichtig volgens
rubriek 30.
Rubriek 61.1. Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet
[...]
Rubriek 61.2. Tussentijdse opslagplaats voor uitgegraven bodem die voldoet
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
61.2. Tussentijdse opslagplaats voor
uitgegraven bodem die voldoet
aan een toepassing
overeenkomstig het Vlarebo
1° met een capaciteit van 1000 3
m³ tot en met 10.000 m³
2° met een capaciteit van meer 2 N,O[...] N O
dan 10.000 m³
```

### flemish-vlarebo-2007 p-0d4e61040bc680532b01e772 (context by lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
7° Suikerfabrieken met een productiecapaciteit van 500 ton of meer per dag O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### ovam-vlarem-i-annex1-2015-05-31 p-9f8efecc9dd2bc6daa1c91a3 (context by lk-7016b71a-2f4a-42a2-af92-000000000006)

```text
Rubriek 62. Aquacultuur
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
62. Aquacultuur
Rubriek 62.1. Intensieve aquacultuur
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
62.1. Intensieve aquacultuur
(Er kan overlapping zijn met rubriek
62.2.)
1° intensieve aquacultuur van vis 2 M, A
met een jaarproductiecapaciteit
aan levend gewicht vanaf 100
ton tot 1000 ton
2° intensieve aquacultuur van vis 1 M N J, R
of schelpdieren met een
jaarproductiecapaciteit vanaf
1000 ton of meer
Rubriek 62.2. introductie van uitheemse soorten of translocatie van plaatselijk niet-voorkomende
soorten in aquacultuurvoorzieningen
```

