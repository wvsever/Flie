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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at 3e1cdcc14b2ea566a6dc81f6a6a054b3481ae2dd"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 3e1cdcc14b2ea566a6dc81f6a6a054b3481ae2dd"
 }
]
```

## lk-12462556-0a51-4887-b581-7eab1a0afa72

- inputSha256: `9ea0f5eb5baa6f8ac2437b13154e98a9c29d21f194dc0b021e32ef970e6119dc`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d23f48e03108987045f06718 (cited), flemish-vlarebo-2007/p-3aef641f254c64256eea8db5 (cited), flemish-vlarebo-2007/p-c46ec4e4f05399fc1732b2a6 (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12462556-0a51-4887-b581-7eab1a0afa72","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 2.2.1 a), storage and sorting of inert waste, category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en nuttige toepassing van afvalstoffen"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"2.2.1."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en sortering van:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"a)"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"inerte afvalstoffen"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 2.2.1 a). The table classifies installations; it does not name a contractor.","evidenceIds":["e2","e3","e5","e6","e8"]},"action":{"text":"The archived table lists category A for the storage and sorting of inert waste, without a quantity threshold.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e8","e14","e15"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e10","e11","e12","e13"]},{"text":"The parent rubric covers installations for the processing of waste under the decree of 2 July 1981 and its implementing decrees. The sub-rubric is storage and sorting within \"storage and useful application of waste\".","evidenceIds":["e7","e1","e3"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e16","e17","e18","e19","e20"]}],"timing":[{"text":"Annex I legend: category A: exploratory soil investigation at transfer, closure and bankruptcy and every twenty years.","evidenceIds":["e9"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 16 to 17).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is not in the archive, so its notes and exceptions for this rubric are unknown. No general duty for a construction site or a contractor follows from this row.","The row has no minimum quantity. Rubric 2.1.2 (storage without processing) and mechanical treatment under rubric 2.2.2 are other rows.","The term inert waste is not defined in the archived annex. The same row appears in another archived version of the annex for rubric 2 (from 1 February 2016)."]}
```

## lk-22b34796-4318-404c-a5fb-31834c94cec4

- inputSha256: `6a5f2f4a908a6c7e96bb10fc6a8f928e1dcf14c1b37ab107b99ee169ff1b87a1`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-9c870695c216e9a8f05b3be6 (cited), flemish-soil-decree-2006/p-040af99ade28440742236ad6 (cited), flemish-soil-decree-2006/p-7272f128589dc8e07b0445f3 (context), flemish-soil-decree-2006/p-fc73c9266de8d92c73dd1553 (context), flemish-vlarebo-2007/p-d8387e0db2304f7b2e170da4 (context), flemish-vlarebo-2007/p-76be2f9b6b5921836e87a65a (cited), flemish-vlarebo-2007/p-977b991269fdb33a9884f033 (context), flemish-soil-decree-2006/p-8b26fc459ce7cdc5cd230500 (context), flemish-soil-decree-2006/p-03bcf20b7265bf527b3f20c2 (cited), flemish-soil-decree-2006/p-77c250263c1fb2133e3aa4f5 (context), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22b34796-4318-404c-a5fb-31834c94cec4","kind":"deadline","title":"Soil Decree art. 5, § 2, third paragraph (version from 8 January 2016): OVAM delivers a requested soil certificate within fourteen days after receiving the admissible request, or within sixty days if the land is included in the land information register","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-040af99ade28440742236ad6","versionId":"1280392","versionStart":"2016-01-08","quote":"De OVAM levert ook op aanvraag een bodemattest af. Het bodemattest wordt afgeleverd binnen een termijn van veertien dagen na de ontvangst van de ontvankelijke aanvraag."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-040af99ade28440742236ad6","versionId":"1280392","versionStart":"2016-01-08","quote":"Als de aanvraag betrekking heeft op een grond die in het grondeninformatieregister is opgenomen, wordt het bodemattest afgeleverd binnen een termijn van zestig dagen na de ontvangst van de ontvankelijke aanvraag."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-9c870695c216e9a8f05b3be6","versionId":"1280392","versionStart":"2016-01-08","quote":"§ 1. De OVAM beheert een grondeninformatieregister waarin ze gegevens over gronden opneemt die haar in het kader van dit decreet of het decreet van 25 april 2014 betreffende complexe projecten worden bezorgd."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-76be2f9b6b5921836e87a65a","versionId":"1277547","versionStart":"2016-02-01","quote":"stuurt ze die beslissing binnen veertien dagen na ontvangst van de aanvraag naar de aanvrager met vermelding van de reden van niet-ontvankelijkheid."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-03bcf20b7265bf527b3f20c2","versionId":"1248635","versionStart":"2015-01-01","quote":"§ 1. Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."}],"actor":{"text":"OVAM; the applicant, such as a construction company that transfers land and must have the certificate before it concludes the agreement, depends on the term.","evidenceIds":["e1","e5"]},"action":{"text":"Delivers the requested soil certificate (bodemattest).","evidenceIds":["e1"]},"conditions":[{"text":"An admissible (ontvankelijk) request was received.","evidenceIds":["e1"]},{"text":"For the longer term: the request concerns land that is included in the land information register (grondeninformatieregister) that OVAM keeps.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"If OVAM declares the request inadmissible, it sends that decision with the reason within fourteen days after receipt (VLAREBO art. 18); the delivery term then does not run on that request.","evidenceIds":["e1","e4"]}],"timing":[{"text":"Fourteen days after receipt of the admissible request.","evidenceIds":["e1"]},{"text":"Sixty days after receipt of the admissible request if the land is included in the land information register.","evidenceIds":["e2"]},{"text":"The term expires at midnight of its last day; if that day is a Saturday, Sunday or legal holiday, it expires on the next working day (art. 4, § 1).","evidenceIds":["e6"]}],"quantities":[{"text":"14 days; 60 days for land in the land information register.","evidenceIds":["e1","e2"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 5 is quoted in Codex version 1280392 (from 8 January 2016), without an end date and without an archived future version. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The text sets no consequence for late delivery and gives no tacit certificate; whether a late certificate has any effect for the transferor is unknown.","How the request is made is in VLAREBO art. 17 (version from 1 January 2026: Vastgoedinformatieplatform, or an application form filed with the Vlaams Datanutsbedrijf), held in lk-7016b71a-2f4a-42a2-af92-000000000001 and -000000000002. When a request filed through that platform counts as received by OVAM was not found and is unknown.","The duty to request the certificate and disclose it before the agreement is a separate rule, held in lk-491cdf93-6aa7-4198-9c01-4098d06cd9b5. OVAM also issues certificates of its own motion when land enters the register (first and second paragraphs); that is not recorded here.","Planning use: an applicant who does not know whether the land is in the register should count on sixty days. That is advice drawn from the text, not a rule in it.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION"}
```

## lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57

- inputSha256: `212804a63a8b93287f93a75dcc46af010091a6c79b041543f98e7e8cc06723c5`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d2116c0c2620a9eae34c58e6 (context), flemish-vlarebo-2007/p-84cef939c83387c85a360f5c (cited), flemish-vlarebo-2007/p-7adf212f30f4a68d9e49bf6c (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (context), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (cited), flemish-vlarebo-2007/p-7b077a657b0a9a711f186c18 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 17.3.8, storage of substances dangerous for the environment, category A above 1 tonne and B above 100 tonnes","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"17.3.8."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslagplaatsen voor milieugevaarlijke stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een opslagcapaciteit van:"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"2°"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1 ton tot en met 100 ton"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"3°"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 100 ton"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Voor de toepassing van deze rubriek worden als \"gevaarlijke producten\" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 17.3.8. The table classifies installations; it does not name a contractor.","evidenceIds":["e1","e2","e11"]},"action":{"text":"The archived table lists category A for 2° and category B for 3°.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e11","e18","e19"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e14","e15","e16","e17"]},{"text":"The row is part of rubric 17.3: installations or storage places for dangerous products that do not fall under 17.2 or 17.4. Dangerous products are the substances of annex 7 to title I of VLAREM.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e20","e21","e22","e23","e24"]},{"text":"Storage places covered by rubric 48 are excluded from the row.","evidenceIds":["e2"]}],"timing":[{"text":"Annex I legend: category A: exploratory soil investigation at transfer, closure and bankruptcy and every twenty years; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"Storage capacity of more than 1 tonne up to and including 100 tonnes: category A.","evidenceIds":["e3","e4","e5"]},{"text":"Storage capacity of more than 100 tonnes: category B.","evidenceIds":["e6","e7","e8"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 379 to 381).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is not in the archive, so its notes and exceptions for this rubric are unknown. No general duty for a construction site or a contractor follows from this row.","Annex 7 to title I of VLAREM as in force on 31 May 2015 is not in the archive, so which products fall in the listed hazard classes is not settled here. A current CLP label does not by itself decide it.","The same row appears in another archived version of the annex for rubric 17 (from 4 October 2014).","No band 1° is listed in the archived table, so stores of 1 tonne or less are not classified by this row."]}
```

## lk-3297f3f8-6298-4292-b78b-fafb06697d4c

- inputSha256: `97e74fee6be5c296207f9b7aaba96985d37d6cfb08731925726645574608799c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d23f48e03108987045f06718 (cited), flemish-vlarebo-2007/p-3aef641f254c64256eea8db5 (cited), flemish-vlarebo-2007/p-c46ec4e4f05399fc1732b2a6 (cited), flemish-vlarebo-2007/p-a249b21d6fdfbe865b6c3455 (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3297f3f8-6298-4292-b78b-fafb06697d4c","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 2.2.1 c), storage and sorting of non-hazardous waste including construction and demolition waste, category A up to 100 tonnes and B above","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en nuttige toepassing van afvalstoffen"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"2.2.1."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en sortering van:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"c)"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"niet gevaarlijke afvalstoffen bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw en sloopafval, met een opslagcapaciteit van:"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"1°"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"maximaal 100 ton"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"2°"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 100 ton"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-c46ec4e4f05399fc1732b2a6","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 2.2.1 c). The table classifies installations; it does not name a contractor.","evidenceIds":["e2","e3","e5","e13"]},"action":{"text":"The archived table lists category A for a storage capacity of at most 100 tonnes and category B above 100 tonnes.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e13","e20","e21"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e16","e17","e18","e19"]},{"text":"The parent rubric covers installations for the processing of waste under the decree of 2 July 1981 and its implementing decrees. The sub-rubric is storage and sorting within \"storage and useful application of waste\".","evidenceIds":["e12","e1","e3"]},{"text":"The waste is non-hazardous and consists of paper and cardboard, wood, textile, plastics, metal, glass, rubber, or construction and demolition waste.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e22","e23","e24","e25","e26"]}],"timing":[{"text":"Annex I legend: category A: exploratory soil investigation at transfer, closure and bankruptcy and every twenty years; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e14","e15"]}],"quantities":[{"text":"Storage capacity of at most 100 tonnes: category A.","evidenceIds":["e6","e7","e8"]},{"text":"Storage capacity of more than 100 tonnes: category B.","evidenceIds":["e9","e10","e11"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 16 and 19 to 21).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is not in the archive, so its notes and exceptions for this rubric are unknown. No general duty for a construction site or a contractor follows from this row.","Inert waste (2.2.1 a), other non-hazardous waste (2.2.1 d) and hazardous waste (2.2.1 e) are other rows. How mixed loads or inert demolition waste are split between a) and c) is not settled by the annex.","The same row appears in another archived version of the annex for rubric 2 (from 1 February 2016)."]}
```

## lk-337b7ef3-6e19-4f7c-a914-16b75634cf11

- inputSha256: `3128ba931e40a86d2c0b055ff180a7dbc98bb65876df2ad639b105f44bac9acf`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d2116c0c2620a9eae34c58e6 (context), flemish-vlarebo-2007/p-84cef939c83387c85a360f5c (cited), flemish-vlarebo-2007/p-7adf212f30f4a68d9e49bf6c (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (context), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (cited), flemish-vlarebo-2007/p-7b077a657b0a9a711f186c18 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-337b7ef3-6e19-4f7c-a914-16b75634cf11","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 17.3.9, 3°, fuel dispensing installations for motor vehicles that are not classified in 17.3.9, 1° and 2°, category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"17.3.9."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"Brandstofverdeelinstallaties voor motorvoertuigen, zijnde installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen bestemd voor de voeding van de erop geïnstalleerde motor(en) :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"3°"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichtingen die niet ingedeeld zijn in rubriek 17.3.9.1° en 2°"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-84cef939c83387c85a360f5c","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Voor de toepassing van deze rubriek worden als \"gevaarlijke producten\" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 17.3.9, 3°. The table classifies installations; it does not name a contractor.","evidenceIds":["e1","e2","e4","e8"]},"action":{"text":"The archived table lists category B for the remaining fuel dispensing installations of 3°.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e8","e14","e15"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e10","e11","e12","e13"]},{"text":"The row is part of rubric 17.3: installations or storage places for dangerous products that do not fall under 17.2 or 17.4. Dangerous products are the substances of annex 7 to title I of VLAREM.","evidenceIds":["e6","e7"]},{"text":"The installation fills the fuel tanks of motor vehicles with liquid hydrocarbons for the engine or engines mounted on them.","evidenceIds":["e2"]},{"text":"The installation is not classified in rubric 17.3.9, 1° or 2°.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e16","e17","e18","e19","e20"]}],"timing":[{"text":"Annex I legend: category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e9"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 382 to 383).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is not in the archive, so its notes and exceptions for this rubric are unknown. No general duty for a construction site or a contractor follows from this row.","UNKNOWN: items 1° and 2° are not in the archived table and the VLAREM I list of 31 May 2015 is not archived. Whether a contractor's own depot pump falls under 1°, 2° or 3° cannot be decided from this record.","Fuel storage tanks are classified in other rows of rubric 17.3.","The same row appears in another archived version of the annex for rubric 17 (from 4 October 2014)."]}
```

## lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a

- inputSha256: `e5daf5ee5189348e0af89d27af3347ad81ed21ee089349166bb07fb679ce9f1d`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-47508d24e8eae53c94900b3f (cited), flemish-soil-decree-2006/p-0c0cfb95a2a0823e42904836 (cited), flemish-soil-decree-2006/p-ea1a58badfaa4f98e8fc4c87 (context), flemish-soil-decree-2006/p-430f97f28b94b954065538c2 (context), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-soil-decree-2006/p-e287476522d8097d5552494e (cited), flemish-soil-decree-2006/p-5c46604dca28804611dffb53 (cited), flemish-soil-decree-2006/p-62457d9634bc24cb84cc34b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a","kind":"exception","title":"Soil Decree art. 137 (version from 1 April 2019): the chapter on the use and traceability of soil materials does not apply to primary surface minerals, minerals extracted in gravel-extraction areas, imported minerals extracted in their natural state as a geological deposit, and dredging or clearing sediment returned to the watercourse it came from","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op:"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"1° primaire oppervlaktedelfstoffen als vermeld in het decreet van 4 april 2003 betreffende de oppervlaktedelfstoffen;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"2° delfstoffen die in grindwinningsgebieden volgens het decreet van 14 juli 1993 tot oprichting van het Grindfonds en tot regeling van de grondwinning ontgonnen worden;"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"3° ingevoerde minerale delfstoffen die als geologische afzetting in hun natuurlijke staat ontgonnen worden;"},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"4° bagger- en ruimingsspecie die wordt teruggestort in de waterloop waaruit ze afkomstig is als vermeld in rubriek 2.3.7, b), van de indelingslijst, vermeld in artikel 5.5.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-47508d24e8eae53c94900b3f","versionId":"1329972","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen het gebruik en de traceerbaarheid van bodemmaterialen, gereinigde bodemmaterialen en bodemmaterialen waarop een fysische scheiding wordt toegepast."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-e287476522d8097d5552494e","versionId":"1505113","versionStart":"2024-06-22","quote":"33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;"},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-5c46604dca28804611dffb53","versionId":"1505113","versionStart":"2024-06-22","quote":"34° uitgegraven bodem: bodemmateriaal dat afkomstig is van de uitgraving van de bodem;"}],"actor":{"text":"Anyone who uses, supplies or moves the listed materials, such as an earthworks or dredging contractor or a supplier of natural sand or gravel; the article names materials, not persons.","evidenceIds":["e1","e6"]},"action":{"text":"Is not subject, for these materials, to the provisions of the Soil Decree chapter on the use and traceability of soil materials.","evidenceIds":["e1","e6"]},"conditions":[{"text":"The material is one of: (1°) primary surface minerals as referred to in the decree of 4 April 2003 on surface minerals; (2°) minerals extracted in gravel-extraction areas under the decree of 14 July 1993; (3°) imported minerals extracted in their natural state as a geological deposit; (4°) dredging or clearing sediment returned to the watercourse it came from, as referred to in rubric 2.3.7, b) of the classification list.","evidenceIds":["e2","e3","e4","e5"]},{"text":"The exclusion matters where the material could otherwise be a soil material: excavated soil, dredging sediment, clearing sediment, soil slurry (grondbrij) or bentonite sludge; excavated soil is any soil material that comes from excavating the soil.","evidenceIds":["e7","e8"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 137 is quoted in Codex version 1329973 (from 1 April 2019), without an end date and without an archived future version; earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The definitions of 'primaire oppervlaktedelfstoffen' (decree of 4 April 2003) and of the gravel-extraction areas (decree of 14 July 1993) are not archived; which batches fall under 1° and 2° is unknown here. Soil excavated on a building site does not become a primary surface mineral by this text alone; whether it can be one under the 2003 decree was not determined.","Rubric 2.3.7, b) was read in the archived VLAREM II annex 1 (version from 3 November 2026): it lists the return of dredging or clearing sediment to the watercourse it came from as class 2. So the exclusion of point 4° does not mean that the activity needs no environmental permit.","VLAREBO (chapter on the use of soil materials, arts. 158 ff.) lays down the detailed rules. Art. 159 VLAREBO does not repeat the exclusion; that it carries over to those rules follows from their basis in art. 138 of the same decree chapter and is an inference, not a quotation.","The exclusion concerns only this chapter. The soil investigation and remediation rules of the decree, the rules on waste and materials and the product rules are not affected by this text.","Negative scenario: ordinary excavated soil, or sediment brought to land or to another watercourse, is not excluded by art. 137.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION"}
```

## lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f

- inputSha256: `417c64ed9d390b1703e6188655a2c29ec88869f5affe77697541336845dba08d`
- dependencyDigests: `{"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "19767e4ac62d0f281c2cce629a540f6c681edcc078cb647e6e3001bcea94b1d4"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-1afd1036620cb13d9ec93f34 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fc76ea0e8a62b1feb2ad5083 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-869b79abc305ef90f49c8317 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarebo-2007/p-398fe70d0ab612ccdf17f22b (context), flemish-vlarebo-2007/p-c67d27b2fb9eb0cabccc5b20 (cited), flemish-vlarebo-2007/p-ad2be6bda46edb4cf14b8688 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 21 (version from 1 April 2026): not having a site description (plaatsbeschrijving) drawn up at least eight days before the start of soil remediation works, at the request of the client of the works, of the land where works necessary for the remediation take place and of the land on which an adverse effect may be expected (VLAREBO art. 104, first sentence; the binding art. 104 from 23 January 2025 names a landmeter-expert, the annex row still a sworn surveyor) is a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"104, eerste zin | Ten minste acht dagen voor de aanvang van de uitvoering van de bodemsaneringswerken maakt een beëdigd landmeter, op verzoek van de opdrachtgever van de bodemsaneringswerken, een plaatsbeschrijving op van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren alsook van de gronden waarop mogelijk een negatieve weerslag kan worden verwacht ten gevolge van de uitvoering van de bodemsaneringswerken."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"ART 21. (vanaf 2026-04-01)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-c67d27b2fb9eb0cabccc5b20","versionId":"1520653","versionStart":"2025-01-23","quote":"Ten minste acht dagen voor de aanvang van de uitvoering van de bodemsaneringswerken maakt een landmeter-expert, op verzoek van de opdrachtgever van de bodemsaneringswerken, een plaatsbeschrijving op van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren alsook van de gronden waarop mogelijk een negatieve weerslag kan worden verwacht ten gevolge van de uitvoering van de bodemsaneringswerken."}],"actor":{"text":"The text has the surveyor draw up the site description at the request of the client (opdrachtgever) of the soil remediation works; it does not say whose omission the infringement is.","evidenceIds":["e1","e6"]},"action":{"text":"Not having a site description drawn up, at least eight days before the start of the remediation works, of the land where works necessary for the remediation will take place and of the land on which an adverse effect may be expected as a result of the remediation works is listed as an infringement; the annex row and the binding VLAREBO art. 104 cover the same two categories of land.","evidenceIds":["e1","e6","e3","e4"]},"conditions":[{"text":"Soil remediation works (bodemsaneringswerken) are to be carried out.","evidenceIds":["e1"]}],"timing":[{"text":"At least eight days before the start of the remediation works.","evidenceIds":["e1","e6"]},{"text":"Annex 1, art. 21 in the version from 1 April 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Eight days.","evidenceIds":["e1","e6"]},{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","Textual mismatch, recorded as documentation: the annex row reproduces earlier wording ('een beëdigd landmeter'), while VLAREBO art. 104 in force (Codex version 1520653, from 23 January 2025) requires a 'landmeter-expert'; otherwise the row and the first sentence of art. 104 have the same wording, including the land on which an adverse effect may be expected. The binding substantive rule is art. 104; which act amended it on 23 January 2025 was not read. The second sentence of art. 104 (owners and users may have remarks added to the record) is not on the list.","Whether the infringement is attributed to the client or to the surveyor is not stated in the text and was not decided. A construction company is usually the remediation contractor, not the client.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 21, in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-16: split from the compound record lk-895cf5b9-aba4-40c2-8637-0856bfe8e188, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; VLAREBO art. 104, first sentence, site description at least eight days before soil remediation works. Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: blind Opus final reviews (run-lr5-opus-w16-g1-fa and -fb, package lp-ad8b637467da49e475a30a81) found quotation e1 cut short; the archived annex 1, art. 21 row '104, eerste zin' also covers the land on which an adverse effect may be expected. e1 now quotes the full row; title, action and the textual-mismatch limitation corrected so that the only difference stated is the surveyor wording.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-895cf5b9-aba4-40c2-8637-0856bfe8e188","evidenceIds":["e1"],"note":"Atomic successor: VLAREBO art. 104, first sentence, site description at least eight days before soil remediation works."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
```

## lk-da63e59a-f230-4c7e-8498-164657e5e625

- inputSha256: `0c0a4661d4f2ba4c00ce7a48c8e8c447572c1311dd900080147033b990da2f88`
- dependencyDigests: `{"lk-491cdf93-6aa7-4198-9c01-4098d06cd9b5": "e831adf039f7f8a7f1d1e413add0fee51eef628c16ffe5664c8e91a90794cc1a", "lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "19767e4ac62d0f281c2cce629a540f6c681edcc078cb647e6e3001bcea94b1d4"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-17ee056513ada598990056a9 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-1afd1036620cb13d9ec93f34 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-fc76ea0e8a62b1feb2ad5083 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-46b5c172e1d82971fde71f49 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da63e59a-f230-4c7e-8498-164657e5e625","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 20 (version from 1 April 2026): the transferor of land (or the mandatary) who, before an agreement on the transfer of land is concluded, does not request a soil certificate from OVAM and communicate its content to the acquirer (Soil Decree art. 101 § 1) commits a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1afd1036620cb13d9ec93f34","versionStart":"2026-04-01","quote":"101, §1 | Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-17ee056513ada598990056a9","versionStart":"2026-04-01","quote":"ART 20. (vanaf 2026-04-01)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-17ee056513ada598990056a9","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."}],"actor":{"text":"The transferor (overdrager) of land or, where applicable, the mandatary (gemandateerde).","evidenceIds":["e1"]},"action":{"text":"Not requesting a soil certificate from OVAM and not communicating its content to the acquirer before the transfer agreement is concluded is listed as an infringement.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"An agreement on the transfer of land (overdracht van gronden) is to be concluded.","evidenceIds":["e1"]}],"timing":[{"text":"Before the transfer agreement is concluded.","evidenceIds":["e1"]},{"text":"Annex 1, art. 20 in the version from 1 April 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","The substantive duty of Soil Decree art. 101 § 1 is in lk-491cdf93-6aa7-4198-9c01-4098d06cd9b5; the definition of transfer of land and any transfers excluded from the duty were not restated here. A construction company is concerned when it sells or otherwise transfers land it owns.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 20, in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-16: split from the compound record lk-895cf5b9-aba4-40c2-8637-0856bfe8e188, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; Soil Decree art. 101 § 1 soil certificate before a land-transfer agreement. Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-895cf5b9-aba4-40c2-8637-0856bfe8e188","evidenceIds":["e1"],"note":"Atomic successor: Soil Decree art. 101 § 1 soil certificate before a land-transfer agreement."},{"type":"DEPENDS_ON","target":"lk-491cdf93-6aa7-4198-9c01-4098d06cd9b5","evidenceIds":["e1"],"note":"Substantive soil-certificate duty of Soil Decree art. 101 § 1 that the annex row lists."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
```

## lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e

- inputSha256: `ecfa5e3cfb401412279dbeadaf50bf2e42d365ec3d5506de5afb89e7c8cc1c80`
- dependencyDigests: `{"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "19767e4ac62d0f281c2cce629a540f6c681edcc078cb647e6e3001bcea94b1d4"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-1afd1036620cb13d9ec93f34 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fc76ea0e8a62b1feb2ad5083 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-869b79abc305ef90f49c8317 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarebo-2007/p-679858637a527aedaefbd1fa (context), flemish-vlarebo-2007/p-31fd4f99d7f488c72d355ecb (cited), flemish-vlarebo-2007/p-d90202769edaa939dbd1c1a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 21 (version from 1 April 2026): the client (opdrachtgever) of soil remediation works who does not notify in time the owners and users of the land where the works take place and of land that may be adversely affected of the start of the works (VLAREBO art. 103, first paragraph) commits a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"103, eerste lid | De opdrachtgever van de bodemsaneringswerken stelt tijdig de volgende personen in kennis van de aanvang van de uitvoering van de bodemsaneringswerken: 1° de eigenaars en gebruikers van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren; 2° de eigenaars en gebruikers van de gronden waarop de uitvoering van de bodemsaneringswerken mogelijk een negatieve weerslag kan hebben."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"ART 21. (vanaf 2026-04-01)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-31fd4f99d7f488c72d355ecb","versionId":"1106160","versionStart":"2008-06-01","quote":"De kennisgeving vermeldt in het kort de doelstelling van de bodemsaneringswerken en bevat een uitnodiging voor de plaatsbeschrijving."}],"actor":{"text":"The client (opdrachtgever) of soil remediation works.","evidenceIds":["e1"]},"action":{"text":"Not notifying in time (1) the owners and users of the land where works necessary for the soil remediation will take place and (2) the owners and users of land on which the works may have an adverse effect of the start of the remediation works is listed as an infringement.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Soil remediation works (bodemsaneringswerken) are to be carried out.","evidenceIds":["e1"]}],"timing":[{"text":"In time (tijdig) before the start of the works; the text sets no number of days.","evidenceIds":["e1"]},{"text":"The binding VLAREBO art. 103, second paragraph, adds that the notice briefly states the purpose of the works and invites to the site description of art. 104; that paragraph is not itself a listed row.","evidenceIds":["e6"]},{"text":"Annex 1, art. 21 in the version from 1 April 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","VLAREBO art. 103 (Codex version 1106160, from 1 June 2008, the only archived version) adds in its second paragraph that the notice briefly states the purpose of the works and invites to the site description (plaatsbeschrijving, art. 104); the annex row lists only the first paragraph. The scope of the VLAREBO chapter containing art. 103 was not separately cited.","A construction company is usually the remediation contractor, not the client (opdrachtgever); whether it is the client in a design-and-build or own-project setting was not examined.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 21, in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-16: split from the compound record lk-895cf5b9-aba4-40c2-8637-0856bfe8e188, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; VLAREBO art. 103, first paragraph, notice of the start of soil remediation works by the client. Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-895cf5b9-aba4-40c2-8637-0856bfe8e188","evidenceIds":["e1"],"note":"Atomic successor: VLAREBO art. 103, first paragraph, notice of the start of soil remediation works by the client."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
```

## lk-f24dde27-b2f3-485e-b04c-d259ba9330a4

- inputSha256: `5d932cb364d1ff4d3b3605d9192ce9dcf919ebea0688095491aaeddf6a01df86`
- dependencyDigests: `{"lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8": "17ecdbf4f8b3d7981e5801d97110075d0fc2f0ebd5e1b87da64c1fbf73ead813", "lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "19767e4ac62d0f281c2cce629a540f6c681edcc078cb647e6e3001bcea94b1d4"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-ffbbea7a86eed6579fcb7ceb (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-8f669aa46c59c63588c9369e (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-3ccc12d753f14c7c432aef10 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fbd49334d5f470d2e608348d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ebe74952adfbc4561d38629c (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c1992596fd3afdf4ef136c4a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarem-ii-1995/p-c4c3a4e6ec867ac8165b6d9a (context), flemish-vlarem-ii-1995/p-f55d437c2e7c034ca9618721 (cited), flemish-vlarem-ii-1995/p-85f270c0bb172700c3389b8d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f24dde27-b2f3-485e-b04c-d259ba9330a4","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 12 (version from 3 November 2026): an operator of a rubric 61 installation for excavated soil (VLAREM II chapter 5.61) who does not keep the register of VLAREM II art. 5.61.2 § 4 (supply, storage place and removal of excavated soil), unless the permit provides otherwise, commits a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-8f669aa46c59c63588c9369e","versionStart":"2026-11-03","quote":"5.61.2, § 4 | Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens zijn genoteerd: 1° voor wat betreft de aanvoer: a) het volgnummer, de datum en het uur van de aanvoer van de uitgegraven bodem; b) de herkomst en oorsprong van de uitgegraven bodem; c) de vervoerder van de uitgegraven bodem; d) de hoeveelheid aangevoerde uitgegraven bodem; e) opmerkingen omtrent de uitgegraven bodem en aanvoer, met inbegrip van de geweigerde aangevoerde uitgegraven bodem. 2° voor wat betreft de opslag: de plaats waar de geleverde partij opgeslagen ligt. 3° voor wat betreft de afvoer: a) de bestemming van de uitgegraven bodem; b) de vervoerder van de uitgegraven bodem; c) de hoeveelheid aangevoerde uitgegraven bodem;"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"ART 12. (vanaf 2026-11-03)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f55d437c2e7c034ca9618721","versionStart":"2019-04-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen ingedeeld onder rubriek 61 van de indelingslijst."}],"actor":{"text":"The operator (exploitant) of an installation classified under rubric 61 of the classification list (VLAREM II chapter 5.61, art. 5.61.1 § 1).","evidenceIds":["e1","e6"]},"action":{"text":"Not keeping a register that records at least: for each supply, sequence number, date and hour, provenance and origin, carrier, quantity and remarks including refused soil; for storage, the place where the batch lies; for removal, destination, carrier and the quantity item c), is listed as an infringement.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The installation is classified under rubric 61 (scope of chapter 5.61, art. 5.61.1 § 1).","evidenceIds":["e6"]}],"exceptions":[{"text":"The register duty applies unless the environmental permit for the classified installation states otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"Annex 1, art. 12 in the version from 3 November 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","Item 3° c) under 'afvoer' (removal) reads literally 'de hoeveelheid aangevoerde uitgegraven bodem' (quantity of supplied excavated soil), in the annex row and in VLAREM II art. 5.61.2 § 4 as archived; reading it as the quantity removed is an interpretation of an apparent drafting error, not the text. The substantive register duty and its version history are in lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8.","VLAREM II art. 5.61.1 § 2: chapter 5.61 applies without prejudice to the Soil Decree of 27 October 2006. A construction company is concerned only if it operates such an installation; a company that only sends soil to one is not the register keeper. Ordinary site soil movement (technical report, soil management report, traceability) falls under Soil Decree chapter XIII and VLAREBO, not under this row.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 12, in the version headed '(vanaf 2026-11-03)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified. The rows quoted are identical in the earlier version headed '(vanaf 2026-04-01)' of the same annex article.","LR5 improvement 2026-12-16: split from the compound record lk-68532ae2-f87b-4772-83f3-af4d88051f39, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; VLAREM II art. 5.61.2 § 4 register of an intermediate storage installation for excavated soil (rubric 61). Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-68532ae2-f87b-4772-83f3-af4d88051f39","evidenceIds":["e1"],"note":"Atomic successor: VLAREM II art. 5.61.2 § 4 register of an intermediate storage installation for excavated soil (rubric 61)."},{"type":"DEPENDS_ON","target":"lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8","evidenceIds":["e1"],"note":"Substantive register duty of VLAREM II art. 5.61.2 § 4 that the annex row lists."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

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

### flemish-vlarebo-2007 p-3aef641f254c64256eea8db5 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c)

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

### flemish-vlarebo-2007 p-c46ec4e4f05399fc1732b2a6 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-3297f3f8-6298-4292-b78b-fafb06697d4c)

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

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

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

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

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

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-3297f3f8-6298-4292-b78b-fafb06697d4c, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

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

### flemish-soil-decree-2006 p-9c870695c216e9a8f05b3be6 (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 1. De OVAM beheert een grondeninformatieregister waarin ze gegevens over gronden opneemt die haar in het kader van dit decreet of het decreet van 25 april 2014 betreffende complexe projecten worden bezorgd.
```

### flemish-soil-decree-2006 p-040af99ade28440742236ad6 (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 2. Bij de opname van een grond in het grondeninformatieregister levert de OVAM ambtshalve een bodemattest af aan :
1° de eigenaar en de gebruiker van de grond en de exploitant op de grond, voor zover deze door de OVAM gekend zijn;
2° de gemeente van de plaats waar de grond gelegen is. De gemeente legt de ontvangen bodemattesten ter inzage van belangstellenden.
In afwijking van het eerste lid, levert de OVAM niet ambtshalve een bodemattest af als een grond louter vanwege informatie uit de gemeentelijke inventaris van risicogronden in het grondeninformatieregister wordt opgenomen.
De OVAM levert ook op aanvraag een bodemattest af. Het bodemattest wordt afgeleverd binnen een termijn van veertien dagen na de ontvangst van de ontvankelijke aanvraag. Als de aanvraag betrekking heeft op een grond die in het grondeninformatieregister is opgenomen, wordt het bodemattest afgeleverd binnen een termijn van zestig dagen na de ontvangst van de ontvankelijke aanvraag.
```

### flemish-soil-decree-2006 p-7272f128589dc8e07b0445f3 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 3. Het bodemattest vermeldt de identificatie van de grond en geeft een overzicht van de meest actuele informatie die over de grond beschikbaar is in het grondeninformatieregister.
De OVAM is niet verantwoordelijk voor de juistheid van de informatie die door derden aan haar werd verstrekt.
```

### flemish-soil-decree-2006 p-fc73c9266de8d92c73dd1553 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
De verplichting om onder leiding van een bodemsaneringsdeskundige de maatregelen tot behandeling van bodemverontreiniging bij schadegevallen onverwijld uit te voeren, rust op de volgende persoon :
1° de exploitant, vermeld in titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, als op de grond waar de bodemverontreiniging tot stand is gekomen een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V;
2° bij gebrek aan een exploitant : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam;
3° bij gebrek aan een exploitant en gebruiker : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam.
```

### flemish-vlarebo-2007 p-d8387e0db2304f7b2e170da4 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
Onder meer in de volgende gevallen kan de OVAM de zekerheidsteller de verplichting opleggen om de vorm, het bedrag of de looptijd van de gestelde financiële zekerheid binnen een door haar bepaalde termijn aan te passen :
1° als de termijn voor de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld, niet of in onvoldoende mate wordt nageleefd;
2° als de OVAM van oordeel is dat het voorstel tot grote wijziging of aanvulling van het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
3° als de OVAM van oordeel is dat het nieuwe bodemsaneringsproject of het nieuwe beperkt bodemsaneringsproject, opgelegd krachtens artikel 64, tweede lid, van het Bodemdecreet, een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
4° als de OVAM van oordeel is dat het bodemsaneringsproject of het beperkt bodemsaneringsproject opgesteld in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet, een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
5° als de OVAM op basis van het eindevaluatieonderzoek van oordeel is dat de resultaten van de bodemsaneringswerken een aanpassing van de gestelde financiële zekerheid rechtvaardigen.
```

### flemish-vlarebo-2007 p-76be2f9b6b5921836e87a65a (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
Als de OVAM de aanvraag van een bodemattest onontvankelijk verklaart, stuurt ze die beslissing binnen veertien dagen na ontvangst van de aanvraag naar de aanvrager met vermelding van de reden van niet-ontvankelijkheid.
Binnen een termijn van zestig dagen na ontvangst van die beslissing zorgt de aanvrager ervoor dat de aanvraag voldoet aan alle ontvankelijkheidsvereisten, vermeld in het eerste lid. Als dat niet het geval is, wordt de aanvraag geacht definitief onontvankelijk te zijn.
```

### flemish-vlarebo-2007 p-977b991269fdb33a9884f033 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
Als de persoon die de grond overdraagt voor een bepaalde bodemverontreiniging krachtens artikel 12 of 23 van het Bodemdecreet vrijstelling van de verplichting tot het uitvoeren van het beschrijvend bodemonderzoek of de bodemsanering heeft verkregen, gaat die vrijstelling op het moment van de verwerving van de grond van rechtswege over op de verwerver of de volgende verwervers als voldaan is aan de drie volgende voorwaarden :
1° de verwerver of zijn rechtsvoorganger heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de verontreiniging is niet tot stand gekomen tijdens een periode dat de verwerver of zijn rechtsvoorganger eigendoms- of gebruiksrechten op de grond had;
3° de verwerver heeft op het moment dat de grond wordt overgedragen geen eigendomsrechten op de grond.
```

### flemish-soil-decree-2006 p-8b26fc459ce7cdc5cd230500 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
...
```

### flemish-soil-decree-2006 p-03bcf20b7265bf527b3f20c2 (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 1. Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver.
```

### flemish-soil-decree-2006 p-77c250263c1fb2133e3aa4f5 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 2. De onderhandse akte waarin de overdracht van gronden wordt vastgelegd, bevat de inhoud van het bodemattest.
```

### flemish-soil-decree-2006 p-fee08f0fb91634344777a0e5 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9be3b495b3658523159c337e (cited by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :
1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;
2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs.
De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag.
```

### flemish-soil-decree-2006 p-a237270a7b9f6297d0ff84d7 (context by lk-22b34796-4318-404c-a5fb-31834c94cec4)

```text
§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt.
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

### flemish-vlarebo-2007 p-73f4066aabe0c68c1915ab42 (context by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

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

### flemish-vlarebo-2007 p-667a627ee408a6e85ee980a6 (cited by lk-2ef9a49d-8e90-4a4c-8aa5-bd537ed67f57, lk-337b7ef3-6e19-4f7c-a914-16b75634cf11)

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

### flemish-soil-decree-2006 p-47508d24e8eae53c94900b3f (cited by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
De bepalingen van dit hoofdstuk regelen het gebruik en de traceerbaarheid van bodemmaterialen, gereinigde bodemmaterialen en bodemmaterialen waarop een fysische scheiding wordt toegepast.
```

### flemish-soil-decree-2006 p-0c0cfb95a2a0823e42904836 (cited by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
De bepalingen van dit hoofdstuk zijn niet van toepassing op:
1° primaire oppervlaktedelfstoffen als vermeld in het decreet van 4 april 2003 betreffende de oppervlaktedelfstoffen;
2° delfstoffen die in grindwinningsgebieden volgens het decreet van 14 juli 1993 tot oprichting van het Grindfonds en tot regeling van de grondwinning ontgonnen worden;
3° ingevoerde minerale delfstoffen die als geologische afzetting in hun natuurlijke staat ontgonnen worden;
4° bagger- en ruimingsspecie die wordt teruggestort in de waterloop waaruit ze afkomstig is als vermeld in rubriek 2.3.7, b), van de indelingslijst, vermeld in artikel 5.5.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-soil-decree-2006 p-ea1a58badfaa4f98e8fc4c87 (context by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
§ 1. De Vlaamse Regering is bevoegd om een rechtspersoon te erkennen als bodembeheerorganisatie, tussentijdse opslagplaats, grondreinigingscentrum of inrichting voor de opslag en behandeling van bagger- en ruimingsspecie voor het uitvoeren van de taken met betrekking tot de procedure voor het traceren van bodemmaterialen, vastgesteld door de Vlaamse Regering krachtens de bepalingen van artikel 138, § 1.
```

### flemish-soil-decree-2006 p-430f97f28b94b954065538c2 (context by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
De Vlaamse Regering kan subsidies toekennen aan een erkende bodemsaneringsorganisatie voor de gedeeltelijke financiering van de taken en de werkingskosten noodzakelijk om die taken uit te voeren inzake historische bodemverontreiniging die is veroorzaakt door de activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht. De subsidies kunnen ook worden toegekend voor door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten voor beschrijvende bodemonderzoeken of bodemsaneringen voor dergelijke historische bodemverontreiniging, volgens de voorwaarden die de Vlaamse Regering vaststelt.
Het eerste lid is van overeenkomstige toepassing op de gemengde bodemverontreiniging die is veroorzaakt door de activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht, en waarop de bepalingen voor historische bodemverontreiniging van toepassing zijn conform artikel 27, § 2.
De Vlaamse Regering stelt de nadere regels voor de subsidies vast.
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (context by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
16° ...;
17° gebruiker :
a) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;
b) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
18° overdracht van gronden :
a) de overdracht onder levenden van het eigendomsrecht op een grond;
b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;
c) het aangaan of het beëindigen van een concessie op een grond;
d) de overdracht van het eigendomsrecht op een grond en de beëindiging van een recht als vermeld in b) of c), ingevolge de ontbinding van een rechtspersoon;
e) de overdracht onder levenden van een recht als vermeld in b) of c) ;
f) de fusie van rechtspersonen, de splitsing van rechtspersonen en de met fusie of splitsing gelijkgestelde verrichtingen waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan eigenaar is van grond of houder is van een recht als vermeld in b) of c) ;
g) de inbreng of de overdracht van een algemeenheid of een bedrijfstak, voor zover daartoe een recht als vermeld in a), b) of c), behoort;
h) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :
a) de inbreng in een gemeenschappelijk huwelijksvermogen van een recht, als vermeld in het eerste lid, a), b) of c) ;
b) de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot nutsleidingen, en de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot aanhorigheden van nutsleidingen, voor zover in die aanhorigheden geen risico-inrichting gevestigd is of was;
c) de overdracht, het vestigen of het aangaan van een recht als vermeld in het eerste lid, met betrekking tot een grond uitsluitend voor het oprichten of het gebruik van een opstal die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°, en het beëindigen van een recht als vermeld in het eerste lid, met betrekking tot een grond waarop in het kader van dat recht uitsluitend een opstal gevestigd is of was die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°;
d) de onteigening van gronden;
19° overeenkomsten betreffende de overdracht van gronden : alle overeenkomsten die een overdracht van grond in de zin van 18° tot voorwerp hebben, evenals :
a) de inbreng in een rechtspersoon van een recht als vermeld in 18°, eerste lid, a), b) of c) ;
```

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (cited by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
b) het fusievoorstel en splitsingsvoorstel waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan, eigenaar is van grond of houder is van een recht als vermeld in 18°, eerste lid, b) of c) ;
c) het voorstel van inbreng of overdracht van algemeenheid of van inbreng of overdracht van een bedrijfstak, voor zover daartoe een recht als vermeld in 18°, eerste lid, a), b) of c), behoort;
d) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
20° behandelen van bodemverontreiniging : wegnemen, neutraliseren, immobiliseren, isoleren of afschermen van de bodemverontreiniging;
21° bodemsanering : behandelen van bodemverontreiniging door :
a) het opstellen van een bodemsaneringsproject of een beperkt bodemsaneringsproject;
b) het uitvoeren van bodemsaneringswerken;
c) het uitvoeren van een eindevaluatieonderzoek;
22° bodemsaneringswerken : werken ter uitvoering van een bodemsaneringsproject of van een beperkt bodemsaneringsproject;
23°...;
24° voorzorgsmaatregelen : maatregelen om mens of milieu tijdelijk te beschermen tegen de risico's van de bodemverontreiniging in afwachting van bodemsaneringswerken;
25° nazorg : maatregelen van bewaking, controle en zo nodig herstel om de mens of het milieu te blijven beschermen tegen de risico's van bodemverontreiniging na bodemsanering;
26° schadegeval : onvoorziene gebeurtenis die aanleiding geeft tot bodemverontreiniging;
27° rechtsvoorganger : rechtspersoon die rechtstreeks of onrechtstreeks verbonden is met een andere rechtspersoon door wettelijke rechtsopvolging, via fusie, splitsing, met fusie of splitsing gelijkgestelde verrichtingen, inbreng of overdracht van een algemeenheid, inbreng of overdracht van een bedrijfstak, of enige gelijkaardige rechtsfiguur. De vroegere waterbeheerder van een onbevaarbare waterloop wordt geacht rechtsvoorganger te zijn van de huidige waterbeheerder als laatstgenoemde waterbeheerder is geworden als gevolg van de herindeling van de waterloop op grond van een rangschikkingsbesluit overeenkomstig artikel 4 of 4bis van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
28° gemandateerde : diegene die op grond van een lastgeving of een gerechtelijke beslissing bevoegd is om handelingen te stellen met betrekking tot het onroerend vermogen van de aangewezen persoon;
29° code van goede praktijk : door de OVAM aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen vermeld in dit decreet;
30° bodemsaneringsdeskundige : onafhankelijke deskundige erkend met toepassing van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
31° ...;
32° vermengde bodemverontreiniging: de bodemverontreiniging waarvoor verschillende personen als saneringsplichtige werden aangewezen, en waarbij niet exact kan worden bepaald voor welk deel van de bodemverontreiniging elke plichtige saneringsplichtig is, of waarbij dat wel kan worden bepaald, maar het niet mogelijk is om door het gebruik van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, voor elk deel van de bodemverontreiniging een afzonderlijk beschrijvend bodemonderzoek of een afzonderlijke bodemsanering uit te voeren;
33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;
```

### flemish-soil-decree-2006 p-5c46604dca28804611dffb53 (cited by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
34° uitgegraven bodem: bodemmateriaal dat afkomstig is van de uitgraving van de bodem;
35° baggerspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van bevaarbare waterlopen die behoren tot het openbare hydrografische net, of van de aanleg van nieuwe waterinfrastructuur, met inbegrip van kanalen, havens en dokken;
36° ruimingsspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van oppervlaktewateren als vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid en geen baggerspecie is;
37° grondbrij: bodemmateriaal dat afkomstig is van het triëren en het wassen van gewassen uit de volle grond;
38° bentonietslib: mengsel van uitgegraven bodem en bentoniet dat afkomstig is van toepassingen bij grond- en putboringen en grondwerken.
39° algemene verordening gegevensbescherming: de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming);
40° beheerder van de waterbodem:
a) de rechtspersoon die door of krachtens een wet of een decreet verantwoordelijk is voor het beheer van het oppervlaktewater, zoals gedefinieerd in artikel 1.1.3, §2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, waarvan de bodem de waterbodem vormt;
b) bij gebrek aan rechtspersoon als vermeld in punt a), of als die rechtspersoon op basis van artikel 133 vrijstelling van de verplichting tot bodemsanering heeft bekomen: de natuurlijke persoon of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op de waterbodem, met uitzondering van de eigenaar.
Als de rechtspersoon, vermeld in punt a), voor een deel van de bodemverontreiniging vrijstelling van de verplichting tot bodemsanering heeft bekomen, wordt de natuurlijke persoon of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op de waterbodem, met uitzondering van de eigenaar, voor dat deel van de bodemverontreiniging als beheerder van de waterbodem beschouwd;
c) bij gebrek aan rechtspersoon als vermeld in punt a) en gebruiker als vermeld in punt b), of als die personen vrijstelling van de verplichting tot bodemsanering hebben bekomen: de eigenaar van de waterbodem.
Als de rechtspersoon, vermeld in punt a), en de persoon, vermeld in punt b), voor een deel van de bodemverontreiniging vrijstelling van de verplichting tot bodemsanering hebben bekomen, wordt de eigenaar van de waterbodem voor dat deel van de bodemverontreiniging als beheerder van de waterbodem beschouwd.
```

### flemish-soil-decree-2006 p-62457d9634bc24cb84cc34b9 (context by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
§1. De OVAM maakt informatie uit het grondeninformatieregister en informatie over zorgzaam beheer van bodems via een bodemverontreinigingsverkenner en bodemverontreinigingsfiches toegankelijk.
De informatie uit het grondeninformatieregister, vermeld in het eerste lid, heeft onder meer betrekking op de volgende elementen:
1° de ligging van gronden;
2° de bodemkwaliteit van gronden;
3° informatie over de bescherming van mens en milieu tegen de risico’s van bodemverontreiniging;
4° de onderliggende data van de informatie, vermeld in punt 2° en 3°.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1afd1036620cb13d9ec93f34 (cited by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f, lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
69, §2 | Een bodemsaneringsdeskundige die in het kader van de uitvoering van een opdracht krachtens deze titel van oordeel is dat bodemverontreiniging een onmiddellijk gevaar vormt en veiligheidsmaatregelen noodzakelijk zijn, maakt hiervan op gemotiveerde wijze onverwijld melding aan de OVAM.
70, §2, eerste volzin | Een bodemsaneringsdeskundige die in het kader van de uitvoering van een opdracht krachtens deze titel van oordeel is dat voorzorgsmaatregelen noodzakelijk zijn, maakt hiervan op gemotiveerde wijze onverwijld melding aan de OVAM.
78, tweede volzin | Het evaluatierapport wordt aan de bevoegde overheid en de OVAM overgemaakt.
96 | “Een erkende bodemsaneringsorganisatie heeft minstens de volgende taken met betrekking tot de activiteit waarvoor ze is opgericht: 1° het opmaken van een algemeen bodempreventieplan; 2° het stimuleren en optimaliseren van onderzoeks- en saneringsconcepten; 3° het verlenen van advies inzake preventie, beheersing, bodemonderzoek en bodemsanering van de bodemverontreiniging, alsook inzake de voorbereiding en opvolging van voorzorgsmaatregelen, aan de personen die met de bodemsaneringsorganisatie een overeenkomst hebben gesloten als vermeld in artikel 97, §1.
97, §2, eerste twee volzinnen | De erkende bodemsaneringsorganisatie voert de beschrijvende bodemonderzoeken en de bodemsaneringen waarvoor ze conform §1 een overeenkomst heeft gesloten uit overeenkomstig de termijnen die opgenomen zijn in het saneringsprogramma dat jaarlijks aan de OVAM ter goedkeuring moet worden voorgelegd. Dat saneringsprogramma omvat minstens de lijst en de prioriteit van alle beschrijvende bodemonderzoeken en bodemsaneringen waartoe de erkende bodemsaneringsorganisatie zich verbonden heeft overeenkomstig §1.
101, §1 | Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver.
101, §2 | De onderhandse akte waarin de overdracht van gronden wordt vastgelegd, bevat de inhoud van het bodemattest.
101, §3, eerste volzin | In alle akten betreffende de overdracht van gronden neemt de instrumenterende ambtenaar de verklaring van de overdrager of desgevallend de gemandateerde op dat de verwerver voor het sluiten van de overeenkomst op de hoogte is gebracht van de inhoud van het bodemattest.
101, §3, tweede volzin | De instrumenterende ambtenaar neemt tevens de inhoud van het bodemattest in de akte op.
102, §1, eerste lid, tweede lid, eerste zin | Risicogronden kunnen slechts overgedragen worden als er vooraf een oriënterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd. In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek.
102, §2 | Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30.
117 | In de akte houdende overdracht van de gronden vermeldt de instrumenterende ambtenaar dat de bepalingen van afdeling II werden toegepast.
122, §1 | Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was.
122, §3, eerste volzin | De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in §1.
123, §1 | Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond.
124, §1 | De Vlaamse Regering wijst de waterbodems aan waar de beheerder binnen een door haar bepaalde termijn op eigen initiatief en op eigen kosten een waterbodemonderzoek moet uitvoeren.
125, §3 | Een waterbodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure vastgesteld door de Vlaamse Regering. Bij ontstentenis van dergelijke standaardprocedure wordt het waterbodemonderzoek uitgevoerd volgens een code van goede praktijk.
142, tweede lid | Een siteonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vermeld in artikel 44, tweede lid, voor de bodem verontreinigende activiteit waarvoor de site is vastgesteld. Bij gebrek aan een dergelijke standaardprocedure wordt het siteonderzoek uitgevoerd volgens een code van goede praktijk. Een verslag van siteonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-fc76ea0e8a62b1feb2ad5083 (cited by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f, lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e; excerpt; retrieve the complete passage with source.passages)

```text
ART 21. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
5 | De monsternemingen in het kader van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 worden uitgevoerd volgens de methodes die in het CMA zijn vastgesteld.
6, eerste lid | De analyses in het kader van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 worden uitgevoerd volgens de methodes die in het CMA zijn vastgesteld of volgens een methode die door de OVAM gelijkwaardig wordt verklaard.
61 | De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij het VLAREBO-besluit van 14 december 2007, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema : 1° een eerste maal : a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011; b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van het VLAREBO-besluit van 14 december 2007 is aangevat : voor 31 december 2015; c) de risico-inrichtingen waarvan de
[... 2151 characters]
n waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie; 2° vervolgens periodiek om de twintig jaar.
81, derde lid, tweede volzin | De vereniging van mede-eigenaars brengt de eigenaars en gebruikers van die mede-eigendom op de hoogte van de kennisgeving van de OVAM binnen een termijn van tien dagen na ontvangst ervan.
86, tweede lid, eerste vijf zinnen | Binnen een termijn van tien dagen na ontvangst ervan maakt de burgemeester het bodemsaneringsproject gedurende dertig dagen bekend door aanplakking van een bericht op de plaats waar de bodemsaneringswerken gepland zijn en op de plaatsen die gereserveerd zijn voor de officiële berichten van bekendmaking. Gedurende diezelfde periode van dertig dagen legt hij het bodemsaneringsproject ter inzage bij de diensten van het gemeentebestuur. Tijdens die periode van bekendmaking kan iedereen schriftelijk bezwaren en opmerkingen richten aan het college van burgemeester en schepenen. Na afloop van de periode van bekendmaking maakt de burgemeester een proces-verbaal op over de ingediende bezwaren en opmerkingen. Uiterlijk vijftig dagen na ontvangst van het bodemsaneringsproject wordt het proces-verbaal aan de OVAM bezorgd.
89, §1, tweede lid, eerste zin | Als de OVAM aanvullingen of wijzigingen oplegt, kan ze een termijn bepalen waarbinnen het aangepaste bodemsaneringsproject aan de OVAM moet worden bezorgd.
103, eerste lid | De opdrachtgever van de bodemsaneringswerken stelt tijdig de volgende personen in kennis van de aanvang van de uitvoering van de bodemsaneringswerken: 1° de eigenaars en gebruikers van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren; 2° de eigenaars en gebruikers van de gronden waarop de uitvoering van de bodemsaneringswerken mogelijk een negatieve weerslag kan hebben.
104, eerste zin | Ten minste acht dagen voor de aanvang van de uitvoering van de bodemsaneringswerken maakt een beëdigd landmeter, op verzoek van de opdrachtgever van de bodemsaneringswerken, een plaatsbeschrijving op van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren alsook van de gronden waarop mogelijk een negatieve weerslag kan worden verwacht ten gevolge van de uitvoering van de bodemsaneringswerken.
234 | Met behoud van de toepassing van artikelen 61 en 62 zijn de exploitanten die hun periodieke onderzoeksplicht als bepaald in artikel 2 en 4 van het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering nog niet zijn nagekomen voor de inwerkingtreding van dit besluit, ertoe gehouden om die verplichting alsnog uit te voeren binnen een termijn van twee jaar na de inwerkingtreding van dit besluit.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-869b79abc305ef90f49c8317 (context by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
ART 22. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
14 | De houder van een vergunning deelt elke substantiële wijziging in een vergunningscriterium, vermeld in artikelen 9 en 10, onmiddellijk met een aangetekende brief mee aan de Vlaamse Regering.
16 | De houder van een vergunning dient jaarlijks met een aangetekende brief een rapport in bij de Vlaamse Regering met een overzicht van de in het voorbije jaar verrichte activiteiten, en een overzicht van de in het eerstvolgende jaar geplande activiteiten. Als er in het voorbije jaar geen activiteiten verricht zijn, of in het eerstvolgende jaar geen activiteiten gepland zijn, is de vergunninghouder niet ontslagen van zijn verplichting om dat in een jaarlijks rapport aan de Vlaamse Regering te melden. Het jaarlijkse rapport wordt ingediend uiterlijk voor het einde van de derde maand nadat een jaarlijkse periode verstreken is vanaf de datum van het besluit van de Vlaamse Regering waarbij de vergunning verleend is.
20, eerste lid, eerste volzin | Een vergunning kan pas worden overgedragen, inclusief het overdragen dat volgt uit wijzigingen in de vennootschapsstructuur, na de schriftelijke toestemming van de Vlaamse Regering.
45, eerste lid, eerste volzin | De exploitant informeert de Vlaamse Regering over alle geplande wijzigingen in de exploitatie van een opslaglocatie, met inbegrip van wijzigingen in verband met de exploitant.
47, § 2, tweede lid | De exploitant houdt een register bij van de hoeveelheden en kenmerken van de geleverde en geïnjecteerde koolstofdioxidestromen, met inbegrip van hun samenstelling.
49 | Elk jaar, of, als de Vlaamse Regering dat in het kader van een bepaalde opslagvergunning nodig acht, met een hogere frequentie, dient de exploitant de volgende gegevens in bij de minister : 1° alle resultaten van de monitoring overeenkomstig artikel 48 tijdens de verslagperiode, met inbegrip van de informatie over de gebruikte monitoringstechnologie; 2° de hoeveelheden en kenmerken van de tijdens de verslagperiode geleverde en geïnjecteerde koolstofdioxidestromen, met inbegrip van de samenstelling van deze stromen, zoals geregistreerd overeenkomstig artikel 47, § 2, tweede lid; 3° het bewijs dat een financiële zekerheid of een gelijkwaardige voorziening is gesteld en aangehouden wordt overeenkomstig artikel 57 en artikel 43, 9° ; 4° alle andere informatie die de minister als relevant beschouwt om de naleving van de opslagvergunningsvoorwaarden te beoordelen en om de kennis te vergroten over het gedrag van het koolstofdioxide in de opslaglocatie.
51, § 1, eerste lid, eerste deel van de eerste volzin | Bij lekkages of significante onregelmatigheden stelt [...] de exploitant de minister onmiddellijk met een aangetekende brief in kennis (...)
51, § 1, eerste lid, laatste volzin | In geval van lekkages en significante onregelmatigheden die een lekkagerisico inhouden, stelt de exploitant ook de afdeling van het departement Leefmilieu, Natuur en Energie, bevoegd voor luchtverontreiniging, daarvan in kennis.
63/11 | De houder van een vergunning deelt elke wijziging in een vergunningscriterium, vermeld in artikel 63/5 en 63/6, onmiddellijk mee aan de Vlaamse Regering.
63/13 | De houder van een vergunning dient jaarlijks een rapport in bij de Vlaamse Regering met een overzicht van de in het voorbije jaar verrichte activiteiten, en een overzicht van de in het eerstvolgende jaar geplande activiteiten. Als er in het voorbije jaar geen activiteiten verricht zijn, of in het eerstvolgende jaar geen activiteiten gepland zijn, is de vergunninghouder niet ontslagen van zijn verplichting om dat in een jaarlijks rapport aan de Vlaamse Regering te melden. Het jaarlijkse rapport wordt ingediend uiterlijk voor het einde van de derde maand nadat een jaarlijkse periode verstreken is vanaf de datum van het besluit van de Vlaamse Regering waarbij de vergunning verleend is.
63/17, eerste lid, eerste volzin | Een vergunning kan pas worden overgedragen, inclusief het overdragen dat volgt uit wijzigingen in de vennootschapsstructuur, na de schriftelijke toestemming van de Vlaamse Regering.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9b814a6366796b4627e7fb4f (context by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f, lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 4. (vanaf 2026-04-01)
Het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart, ondertekend in Straatsburg op 9 september 1996 behoort tot de internationale milieuregelgeving, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-03288790f59fac47d915894f (cited by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f, lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 5. (vanaf 2026-04-01)
De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-85cf009726543395cffa4a18 (context by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f, lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-e928c9f19b3a897496966bce (context by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f, lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
§1. De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting.
De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:
1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;
2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;
3° de gedraging veroorzaakt geen gezondheidsschade of de dood;
4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;
5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken.
```

### flemish-dabm-decree-1995 p-77dfa1b9752c21bcd7357a64 (cited by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f, lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro.
```

### flemish-dabm-decree-1995 p-e4a4d481b0eb47d8cf9f8d15 (context by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f, lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART. 16.6.7. (vanaf 2026-04-01)
...
```

### flemish-vlarebo-2007 p-398fe70d0ab612ccdf17f22b (context by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f)

```text
b) de maatregelen die de opsteller van het bodemsaneringsproject voorstelt te nemen overeenkomstig artikel 10 of 21 van het Bodemdecreet en de termijnen waarbinnen die maatregelen zullen worden genomen;
c) de verenigbaarheid van het potentiële gebruik van de verontreinigde gronden na bodemsanering met de vigerende of voorlopig vastgelegde bestemming;
d) de beperkingen die tijdens of na de uitvoering van de bodemsanering zullen gelden krachtens artikel 72 van het Bodemdecreet;
e) de wijze waarop de tijdelijk of definitief weggenomen verontreinigende stoffen of delen van de bodem of opstallen zullen worden behandeld of verwerkt;
f) de beschrijving van de maatregelen die zullen worden genomen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;
g) de weerslag van de uitvoering van de bodemsaneringswerken op de naburige gronden;
h) de activiteiten op de naburige gronden voor zover die een impact kunnen hebben op de bodemsanering;
i) de eventuele nazorg en de termijn waarvoor die van kracht is;
7° het schriftelijk akkoord, vermeld in artikel 56 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-c67d27b2fb9eb0cabccc5b20 (cited by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f)

```text
Ten minste acht dagen voor de aanvang van de uitvoering van de bodemsaneringswerken maakt een landmeter-expert, op verzoek van de opdrachtgever van de bodemsaneringswerken, een plaatsbeschrijving op van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren alsook van de gronden waarop mogelijk een negatieve weerslag kan worden verwacht ten gevolge van de uitvoering van de bodemsaneringswerken. De eigenaars en gebruikers van die gronden kunnen opmerkingen in het proces-verbaal van de plaatsbeschrijving laten opnemen.
```

### flemish-vlarebo-2007 p-ad2be6bda46edb4cf14b8688 (context by lk-c60c9d99-3f03-4aa0-b3c1-4e8a8c97982f)

```text
Een bodemsaneringsorganisatie kan erkend worden door de Vlaamse Regering als ze voldoet aan de voorwaarden van het Bodemdecreet, en aan de volgende aanvullende erkenningsvoorwaarden :
1° een bodemsaneringsorganisatie is opgericht als vereniging zonder winstgevend doel overeenkomstig het Wetboek van vennootschappen en verenigingen;
2° een bodemsaneringsorganisatie heeft als statutair doel de uitvoering van de opdrachten, vermeld in artikelen 96 en 97 van het Bodemdecreet;
3° de bestuurders van de bodemsaneringsorganisatie en de personen die de bodemsaneringsorganisatie kunnen verbinden, hebben hun burgerlijke en politieke rechten.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-17ee056513ada598990056a9 (cited by lk-da63e59a-f230-4c7e-8498-164657e5e625; excerpt; retrieve the complete passage with source.passages)

```text
ART 20. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
27, §1, eerste lid | Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
28, §2, eerste lid | Een oriënterend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Een verslag van het oriënterend bodemonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
29 | Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risicogrond.
30 | In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd: 1° in dat privatieve deel is of was een risico-inrichting gevestigd; 2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel. Het oriënterend bodemonderzoek wordt uitgevoerd o
[... 5893 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-46b5c172e1d82971fde71f49 (context by lk-da63e59a-f230-4c7e-8498-164657e5e625)

```text
ART 19. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 26 maart 2004 houdende regels tot uitvoering van het oppervlaktedelfstoffendecreet, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
14, § 2, tweede zin | De nieuwe vergunninghouder stelt het departement hiervan per beveiligde zending in kennis.
15, § 3, eerste lid | Indien de vergunninghouder een tijdelijke opslag van de uit zijn onderzoeksareaal gewonnen oppervlaktedelfstoffen voorziet op een perceel dat geen deel uitmaakt van de aanvraag, dient hij het departement daarvan schriftelijk en voorafgaandelijk op de hoogte te brengen, met opgave van de referenties van dit perceel. Dit geldt zowel voor percelen gelegen binnen als buiten het ontginningsgebied.
24 | Uiterlijk op 31 maart na elk volledig kalenderjaar vanaf de start van de vergunningstermijn bezorgt de vergunninghouder aan het departement een voortgangsrapport over de exploitatie en de eindafwerking in het voorbije kalenderjaar, in de vorm van een digitale zending in een geschikt uitwisselingsformaat, vastgesteld door het departement. Bij wijze van uitzondering heeft het eerste basisvoortgangsrapport betrekking op de periode vanaf de aanvang van de ontginning tot en met het einde van het eerste volledige kalenderjaar dat binnen de vergunningstermijn valt. De verplichting om jaarlijks een voortgangsrapport te bezorgen aan het departement, eindigt met een laatste basisvoortgangsrapport wanneer de eindafwerking volledig gerealiseerd is. Na een eerste basisvoortgangsrapport kunnen de daaropvolgende jaarlijkse voortgangsrapporten zich beperken tot het aanleveren van de gegevens die wijzigingen inhouden ten opzichte van de vorige voortgangsrapporten. Ook ingeval er in het voorbije kalenderjaar geen enkele wijziging is opgetreden, wordt dit aan het departement gemeld. In elk geval wordt om de vijf jaar een geactualiseerd basisvoortgangsrapport aan het departement bezorgd. Het basisvoortgangsrapport bevat minstens de volgende gegevens: 1° de stand van zaken betreffende de ontginning die bestaat uit een situeringsplan en een opgave van de ontgonnen hoeveelheden, eventueel opgesplitst in de verschillende soorten delfstoffen, en de gerealiseerde dieptes; 2° een digitaal grafisch opmetingsbestand, gerefereerd in het Lambert BD72-stelsel en de Tweede Algemene Waterpassing (TAW). Daarin zijn de volgende gegevens opgenomen: a) kadastrale gegevens; b) grens van de vergunning; c) situering van alle gebouwen; d) situering van de toegangswegen en uitbatingswegen; e) aanduiding van grachten, beken en andere waterlopen; f) aanduiding van de ontginningsfronten; g) voldoende hoogtepeilen van het maaiveld; h) voldoende hoogtepeilen van het oorspronkelijke reliëf binnen de vergunning, voor het gedeelte van de vergunning waar de ontginning aangevat wordt na 1 januari 2018; i) in geval van droge ontginning: voldoende hoogtepeilen langs taluds en ontginningsfronten; j) in geval van natte ontginning: voldoende peilpunten van de baggerzones; k) voldoende hoogtepeilen of voldoende peilpunten van de gerealiseerde opvullingen en de definitieve eindafwerking; l) aanduiding van waterplassen, slibbekkens en andere bekkens; m) aanduiding, met behulp van inkleuring of arcering, van de delen die niet in ontginning zijn of die onaangeroerd zijn, de delen die in ontginning, inclusief afgedekt, zijn, en de delen die hun eindafwerking gekregen hebben; n) aanduiding van de referentiepunten voor de opeenvolgende metingen; 3° een tabel met een bondige beschrijving van de referentiepunten, onder meer piket, grenspaal, merkteken en hoek van het gebouw, samen met de respectieve coördinaten in Lambert BD72/TAW; 4° de grondbalans met de geraamde hoeveelheden teelaarde en overige dekgronden, de werkelijk gerealiseerde depots, de hergebruikte teelaarde, dekgronden en tussenlagen in het kader van de eindafwerking of de nabestemming en de nog te reserveren teelaarde, dekgronden en tussenlagen; 5° een plan met de zonering en fasering van de ontginning en met vermelding van de oppervlakten van de verschillende zones; 6° de stand van zaken betreffende de realisatie van de eindafwerking, met opgave van de percelen of delen van percelen waarvan de eindafwerking is gerealiseerd.
```

### flemish-vlarebo-2007 p-679858637a527aedaefbd1fa (context by lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
De bepalingen van artikelen 97 tot en met 100 zijn van overeenkomstige toepassing.
```

### flemish-vlarebo-2007 p-31fd4f99d7f488c72d355ecb (cited by lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
De opdrachtgever van de bodemsaneringswerken stelt tijdig de volgende personen in kennis van de aanvang van de uitvoering van de bodemsaneringswerken :
1° de eigenaars en gebruikers van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren;
2° de eigenaars en gebruikers van de gronden waarop de uitvoering van de bodemsaneringswerken mogelijk een negatieve weerslag kan hebben.
De kennisgeving vermeldt in het kort de doelstelling van de bodemsaneringswerken en bevat een uitnodiging voor de plaatsbeschrijving.
```

### flemish-vlarebo-2007 p-d90202769edaa939dbd1c1a3 (context by lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
Een erkende bodemsaneringsorganisatie moet de reglementering inzake overheidsopdrachten naleven voor alle aannemingen van werken, leveringen en diensten die ze in het kader van haar opdracht gunt met betrekking tot het onderzoek en de sanering van bodemverontreiniging die veroorzaakt is door de activiteit waarvoor de bodemsaneringsorganisatie is opgericht.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ffbbea7a86eed6579fcb7ceb (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
5.43.2.36, 1° | de toezichthouder wordt vooraf op de hoogte gebracht van de datum en de uitvoerder van periodieke metingen. Als de meting niet uitgevoerd kan worden op het doorgegeven tijdstip, brengt de exploitant de toezichthouder daarvan uiterlijk 24 uren op voorhand op de hoogte;
5.43.2.36, 2° | voor continue metingen bezorgt de exploitant maandelijks het overzicht van de resultaten aan de toezichthouder. De resultaten van de metingen van dioxinen en furanen worden zo snel mogelijk bezorgd, bij voorkeur binnen een maand na de uitvoering van de metingen.
5.43.3.30, §2 | De exploitant brengt de afdeling, bevoegd voor milieuhandhaving, op de hoogte van de resultaten van de controle van de geautomatiseerde meetsystemen.
5.43.3.31, eerste lid | De meet- of berekeningsresultaten worden ter inzage van de toezichthouder gehouden.
5.43.3.31, tweede lid | De exploitant registreert, verwerkt en presenteert die resultaten op zodanige wijze dat de toezichthouder kan controleren of de exploitatievoorwaarden en de emissiegrenswaarden die zijn opgenomen in de vergunning worden nageleefd.
5.43.3.31, derde lid | Voor continue metingen, uitgevoerd op stookinstallaties waarin biomassa wordt verbrand, bezorgt de exploitant maandelijks het overzicht van de resultaten aan de toezichthouder.
5.43.3.31, laatste lid | De resultaten van de metingen van dioxinen en furanen worden zo snel mogelijk bezorgd, bij voorkeur binnen een maand na de uitvoering van de metingen.
5.43.3.32 | Voor stookinstallaties waarin biomassa wordt verbrand, wordt de toezichthouder vooraf op de hoogte gebracht van de datum en de uitvoerder van de periodieke metingen.
5.43.4.2, eerste lid | Iedere verandering van brandstof, van het zwavelgehalte van de vloeibare brandstof en van de uren van buitengebruikstelling, alsook iedere andere verandering die de toepasselijke emissiegrenswaarden beïnvloedt, wordt ingeschreven in een register, dat de exploitant ter beschikking houdt van de toezichthoudende overheid.
5.51.4.1 | De gebruiker houdt het verslag van de risicoanalyse en een register met GGO's en pathogene organismen, aangewend in het kader van ingeperkt gebruik, ter beschikking van de toezichthouders en de bevoegde instantie.
5.51.4.2, § 2, tweede lid, laatste zin | Dat controleprogramma moet ter beschikking gehouden worden van de toezichthoudende overheid.
5.53.3.2, § 1 | De meetinrichting is ofwel: 1° een vleugelradmeter of meter met schroef van het Woltman type; 2° een dynamische turbinemeter; 3° een elektromagnetische meter; 4° een ultrasone meter; 5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°.
5.53.3.2, § 2 | Een andere meter of meetmethode dan deze vermeld in § 1 is toegelaten mits gemotiveerde aanvraag door de exploitant en uitdrukkelijke toestemming van de vergunningverlenende overheid.
5.53.3.3, § 4 | Op elke meter staan volgende aanduidingen: 1° de naam van de fabricant of het merk van de meter; 2° het bouwjaar en het fabricagenummer; 3° de vermelding van de stroomrichting; 4° de maximale bedrijfsdruk indien deze hoger kan zijn dan 10 bar. Op koudwatermeters, zoals gedefinieerd in het koninklijk besluit van 18 februari 1977 betreffende de koudwatermeters, moeten bovendien ook volgende gegevens vermeld staan: 1° de metrologische klasse en het nominaal meetvermogen; 2° het modelgoedkeuringsteken; 3° het ijkmerkteken.
5.53.3.3, §5, derde zin | (...) een attest (...) dat op eenvoudig verzoek aan de met toezicht belaste ambtenaren wordt voorgelegd. (...)
5.53.3.3, §6, derde zin | (...) De stand van de meter wordt bij het wegnemen en het terugplaatsen genoteerd in een register. (...)
5.53.3.3, § 9 | De stand van iedere debietmeter wordt genoteerd in een register op de laatste kalenderdag van elk jaar waarin grondwater werd opgepompt en telkens wanneer, om welke reden ook, de debietmeter verwijderd of herplaatst wordt.
5.53.4.6, § 2. | De gegevens, bedoeld in artikel 5.53.4.5 en § 1, worden door de exploitant bijgehouden in een register, dat ter plaatse of in een gecentraliseerde databank van het bedrijf ter inzage wordt gehouden van de toezichthouders.
5.53.4.7 | De exploitant van een grondwaterwinning, waarvan het vergunde volume meer dan 30 000 m3 per jaar bedraagt, deelt elk jaar de resultaten van het voorgaande kalenderjaar mee van de gewonnen volumes grondwater per watervoerende laag, de analyses van het grondwater en de peilmetingen. Hij doet dit overeenkomstig de artikelen 2 en 3 van het besluit van de Vlaamse Regering tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van de deel IA en IV van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 7 januari 2005 tot wijziging van de besluiten van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, 18 maart 1997 houdende vaststelling van de modaliteiten voor aangifte van de opgepompte of gewonnen hoeveelheden grondwater door de maatschappijen die instaan voor de openbare drinkwatervoorziening ten behoeve van de bepaling van de heffing, 28 juni 2002 tot uitvoering van het Hoofdstuk IIIbis van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging en Hoofdstuk IVbis van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer, 5 december 2003 tot vaststelling van het Vlaams reglement inzake afvalvoorkoming en -beheer, en 2 april 2004 tot invoering van het integrale milieujaarverslag.
5.53.4.8 | Ten laatste negentig dagen na het boren respectievelijk het herboren of de aanleg, wijziging of verbouwing van een grondwaterwinning of grondwaterwinningseenheid, waarvan het vergunde volume meer dan 30.000 m3 per jaar bedraagt, bezorgt de exploitant de volgende gegevens aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater : 7° de kwaliteit van het opgepompte grondwater
[... 180 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-8f669aa46c59c63588c9369e (cited by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
[... 6099 characters before]
doeld in artikel 5.57.1.2, § 5, uiterlijk tegen 30 april van het jaar dat volgt op het jaar waarover de berekening gaat, bezorgd aan de in § 2 vermelde instanties.
5.60.3, § 1, laatste zin | De exploitant deelt de naam van die bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
5.60.3, § 4 | Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin tenminste de volgende gegevens worden genoteerd over de aanvoer van de niet-verontreinigde bodemmaterialen: 1° | | het volgnummer, de datum en het uur van de aanvoer; 2° | | de herkomst en de oorsprong; 3° | | de vervoerder; 4° | | de aangevoerde hoeveelheid; 5° | | opmerkingen over de aangevoerde partij, met inbegrip van de geweigerde vrachten, als dat van toepassing is.
5.60.6 | De exploitant meldt elke dreigende instabiliteit die een gevaar voor de omgeving kan vormen, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen. De exploitant meldt elke effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen.
5.61.2, § 4 | Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens zijn genoteerd: 1° voor wat betreft de aanvoer: a) het volgnummer, de datum en het uur van de aanvoer van de uitgegraven bodem; b) de herkomst en oorsprong van de uitgegraven bodem; c) de vervoerder van de uitgegraven bodem; d) de hoeveelheid aangevoerde uitgegraven bodem; e) opmerkingen omtrent de uitgegraven bodem en aanvoer, met inbegrip van de geweigerde aangevoerde uitgegraven bodem. 2° voor wat betreft de opslag: de plaats waar de geleverde partij opgeslagen ligt. 3° voor wat betreft de afvoer: a) de bestemming van de uitgegraven bodem; b) de vervoerder van de uitgegraven bodem; c) de hoeveelheid aangevoerde uitgegraven bodem;
6.3.0.3 | Klemtoonverlichting mag uitsluitend gericht zijn op de inrichting of onderdelen ervan.
6.3.0.4 | Lichtreclame mag de normale intensiteit van de openbare verlichting niet overtreffen.
6.5.3.1, § 1, 5° | (...) dit attest wordt ter inzage gehouden van de toezichthouder.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3ccc12d753f14c7c432aef10 (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
6.5.4.1, eerste zin | Opslaginstallaties dienen geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
6.5.4.1, tweede en derde zin | Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een certificaat op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit certificaat vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
6.5.4.2 | Voor de bouw van een opslaginstallatie mag enkel gebruik gemaakt zijn van producten en onderdelen waarvan ofwel de overeenkomst met de toepasselijke code van goede praktijk gecertificeerd is door een erkende certificeringsinstelling ofwel na een beproeving overeenkomstig de toepasselijke code van goede praktijk. Voor wat betreft de prefabconstructie bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, bestaat het certificaat op zijn minst uit een verklaring van de fabrikant welke hij gemachtigd is af te leveren na keuring van een prototype.
6.5.4.3, eerste lid | Binnen de maand na de aanleg van de opslaginstallatie conform de bepalingen van dit hoofdstuk, brengt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op de houder een duidelijk leesbare en onuitwisbare groene merkplaat aan waarop onuitwisbaar volgende gegevens dienen aangebracht : - zijn erkenningsnummer; - de datum van de plaatsing van de opslaginstallatie; - de uiterste datum van de eerstvolgende controle ingeval van opslag in ondergrondse houder.
6.5.4.4, eerste volzin | Bij de oplevering van de opslaginstallatie bezorgt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen aan de eigenaar het certificaat van de installatie samen met de certificaten of de beproevingsverslagen van de onderdelen ervan.
6.5.4.4, tweede volzin | De eigenaar van de opslaginstallatie draagt er zorg voor dat de exploitant(en) in het bezit is (zijn) van een kopie van het certificaat van de installatie.
6.5.5.2, § 2 | Van de termijn, vermeld in § 1, kan worden afgeweken bij gebruik van een controlemethode die toelaat de kwaliteit en de levensduur van de ondergrondse houder in te schatten, waarbij maximaal gezocht wordt naar het detecteren van niet-dichte houders en/of het classificeren van houders naargelang de kwaliteitstoestand. De aanvaarding van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu bevoegd voor de omgevingsvergunning en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
6.10.2.2, § 1, eerste volzin | De exploitatie van een vast opgestelde zendantenne of de verandering van een vast opgestelde zendantenne is verboden zonder conformiteitsattest, met uitzondering van straalverbindingen.
6.10.2.2, § 2, derde lid, eerste zin | In geval van vrijstelling dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven zoals vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 2, derde lid, laatste zin | Voor gemiddelde effectief uitgestraalde vermogens boven de 20 W is altijd een conformiteitsattest noodzakelijk.
6.10.2.2, § 3, derde lid, eerste zin | In geval van vrijstelling dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 3, derde lid, laatste zin | Voor gemiddelde effectief uitgestraalde vermogens boven de 20 W is altijd een conformiteitsattest noodzakelijk.
6.10.2.2, § 5, laatste zin | Voor die antennes dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 6 | Voor straalverbindingen dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2bis, §1, eerste lid | Voor de vast opgestelde zendantennes, vermeld in artikel 6.10.2.2. en waarvoor een kennisgeving geldt, wordt voorafgaand aan de exploitatie een kennisgeving ingediend via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven.
6.10.2.2bis, §1, tweede lid | Deze kennisgeving bevat volgende elementen: 1° de gegevens van de aanvrager: naam van de aanvrager, naam van de operator, namelijk een rechtspersoon of een natuurlijke persoon, in voorkomend geval, de roepnaam, telefoonnummer van de aanvrager, e-mailadres van de aanvrager, volledig adres van de aanvrager en site met vast opgestelde zendantennes; 2° de gebruikte frequentie (MHz); 3° in voorkomend geval, de gebruikte technologie en of het gaat om een actief antennesysteem; 4° vermogen, geleverd aan de antenne (dBm); 5° hoogte (centerlijn) ten opzichte van het maaiveld (m); 6° in voorkomend geval, de aanduiding binnen- of buitenantenne; 7° in voorkomend geval, afmetingen van de antenne; 8° in voorkomend geval, de visuele impact; 9° de winst (dBi); 10° in voorkomend geval, azimut (° ), het noorden is nul, het oosten 90 enzovoort (stralingsrichting); 11° antennetype: fabrikant en referentie (indien van toepassing); 12° de coördinaten van de vast opgestelde zendantenne: de coördinaten worden in Lambert72 opgegeven.
6.10.2.8, § 1 | Elke operator die een conformiteitsattest aanvraagt, is een retributie verschuldigd.
6.10.2.8, § 4 | Een bewijs van betaling van de retributi
[... 60 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-fbd49334d5f470d2e608348d (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 10. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1, §4, tweede lid | Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ebe74952adfbc4561d38629c (cited by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
ART 12. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
1.5.2.1, vierde lid, eerste zin | Bij elk volgend ingeperkt gebruik van risiconiveau 1 stuurt de gebruiker de risicoanalyse aan de technisch deskundige.
1.5.2.1, vierde lid, tweede zin | De technisch deskundige brengt de bevoegde instantie op de hoogte van de ontvangst van de risicoanalyse van het volgende gebruik van risiconiveau 1.
1.5.2.1, vierde lid, derde zin | De gebruiker kan de activiteit van risiconiveau 1 aanvangen de dag na de verzending van de risicoanalyse.
1.5.2.1, vierde lid, vierde zin | Zodra de technisch deskundige een probleem vaststelt met betrekking tot de risicoanalyse, informeert hij de bevoegde instantie daarover.
4.1.4.2 | De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar.
4.1.5.2 | Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherm
[... 5198 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c1992596fd3afdf4ef136c4a (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
4.1.9.2.3, §3, eerste en laatste lid | De milieucoördinator stelt jaarlijks een verslag op over de wijze waarop de opdracht, vermeld in paragraaf 1, is vervuld. Dat verslag is bestemd voor de bedrijfsleiding en, in voorkomend geval, voor de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, voor de vakbondsafvaardiging. Het verslag bevat onder meer een overzicht van de uitgebrachte adviezen en het gevolg dat daaraan is gegeven. (…) Het verslag wordt ten minste gedurende vijf jaar die volgen op het jaar waarop de gegevens betrekking hebben, ter inzage gehouden van de toezichthouder.
4.1.9.2.3, §3, tweede lid | De milieucoördinator bezorgt het verslag vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft aan (…) het comité voor preventie en bescherming op het werk,(…)
4.1.9.2.4, §1 | De aanstelling en de vervanging van een milieucoördinator die werknemer is van de exploitant, de verwijdering uit de functie en de aanstelling van een tijdelijke plaatsvervanger worden door de exploitant, met behoud van de toepassing van paragraaf 2, uitgevoerd na voorafgaand akkoord van het comité voor preventie en bescherming op het werk of, bij afwezigheid ervan, van de vakbondsafvaardiging.
4.1.9.2.4, §2, eerste lid | De exploitant houdt het aanstellingsdossier op de exploitatiezetel ter beschikking van de toezichthouder.
4.1.9.2.4, §2, tweede lid | Als de milieucoördinator niet voldoet aan de voorwaarden, vermeld in artikel 4.1.9.2.2, of als de milieucoördinator de taken, vermeld in dit besluit, niet naar behoren uitvoert, kan de toezichthouder eisen dat de exploitant binnen een termijn die de toezichthouder bepaalt, een andere persoon aanstelt.
4.1.9.5.1, §1, 1° en 2° | De exploitant heeft ten aanzien van het comité voor preventie en bescherming op het werk de volgende verplichtingen: 1° de volgende documenten bezorgen: a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, een afschrift van het milieujaarverslag, vermeld in artikel 4.1.8.2; b) in voorkomend geval, een afschrift van de gevalideerde milieuverklaring; c) alle relevante documenten die verband houden met het milieu of de externe veiligheid en die door de milieureglementering opgelegd zijn; 2° de volgende documenten ter beschikking stellen: a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, het afschrift van de bijlagen bij het milieujaarverslag, vermeld in artikel 4.1.8.2; b) alle al dan niet door de milieureglementering opgelegde relevante documenten die verband houden met het milieu en/of de externe veiligheid; inzonderheid de inlichtingen, verslagen, adviezen en documenten die de eigen onderneming met toepassing van de milieureglementering aan de overheid moet verschaffen of ter inzage moet houden;
4.2.5.2.1, § 4, laatste zin | De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.3.1, § 4, laatste zin | De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.4.2, § 2 | De exploitant moet de resultaten van de uitgevoerde metingen bijhouden in een meetdossier dat steeds ter inzage van de toezichthouders ligt.
4.3.2.2, § 3, derde lid, eerste zin | De afdeling, bevoegd voor milieuhandhaving dient tenminste 10 dagen vóór de aanvang van de werken in kennis gesteld van de aanleg van de in het eerste lid bedoelde meetputten.
4.3.2.2, § 3, derde lid, laatste zin | De exploitant moet een technische steekkaart, opgemaakt of geattesteerd door de aannemer die de meetputten heeft aangelegd, en die alle technische gegevens in verband met de constructie en de uitgevoerde testpomping bevat, ter beschikking houden van de toezichthouder.
4.3.2.3, § 3 | In het geval, vermeld in paragraaf 1, meldt de exploitant aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, de monsternames, metingen of analyses die hij zelf uitvoert en het laboratorium dat de goedkeuring van de methode, vermeld in paragraaf 2, verleend heeft. De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat voor de toezichthouder altijd ter inzage ligt.
4.4.2.4, eerste volzin | De exploitant houdt de schoorsteenhoogteberekening, vermeld in artikel 4.4.2.3, ter beschikking van de toezichthouder.
4.4.5.3, § 1 | De in artikel 4.4.5.2. bedoelde exploitant dient zich in staat van paraatheid te houden voor het treffen van de in artikel 4.4.5.2. bedoelde maatregelen zodra: 1° ofwel het gemeten glijdend 24-uurgemiddelde (over een periode van 24 opeenvolgende uren) van zwaveldioxyde in de omgevingslucht hoger is dan 190 μg/m3; 2° ofwel gedurende drie opeenvolgende uren het gemeten uurgemiddelde van stikstofdioxide in de omgevingslucht hoger is dan 150 μg/m3.
4.4.6.2.1, § 4 | Het programma, vermeld in paragraaf 1, bestaat uit de volgende onderdelen : 1° een opdeling van de inrichting in productie-eenheden, als dat van toepassing is; 2° een inventaris van alle apparaten die het registratiecriterium overschrijden; 3° een meet- en herstelprogramma; 4° een berekening van de emissies; 5° een rapportering.
4.4.6.2.2,§ 2 | Als de meetwaarde van een gemeten apparaat het registratiecriterium overschrijdt, of als er bij een apparaat met een IR-camera een lek gedetecteerd wordt, worden binnen een termijn van twee maanden na de meting de volgende gegevens in een inventaris opgenomen of geactualiseerd: 1° identificatie van het apparaat : type, locatie, identificatienummer; 2° naam product; 3° beschrijving van de productstroom : a) gas of vloeibaar; b) gew% organische stoffen (exclusief methaan; vol% bij gassen), met een dampdruk groter dan 0,3 kPa bij 20 °C; 4° datum en resultaten van de uitgevoerde metingen; 5° de uitgevoerde herstelling en de datum van 
[... 1688 more characters]
```

### flemish-vlarem-ii-1995 p-c4c3a4e6ec867ac8165b6d9a (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART. 5.61.1. (vanaf 2019-04-01)
```

### flemish-vlarem-ii-1995 p-f55d437c2e7c034ca9618721 (cited by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen ingedeeld onder rubriek 61 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-85f270c0bb172700c3389b8d (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het Bodemdecreet van 27 oktober 2006.
```

