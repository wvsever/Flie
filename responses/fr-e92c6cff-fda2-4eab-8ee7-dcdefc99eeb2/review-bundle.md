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
  "seconds": 14.6,
  "detail": "run by the remote factory executor at 0f04f0e1eff7ad036408e3fd82dd30d5f0504ded"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 0f04f0e1eff7ad036408e3fd82dd30d5f0504ded"
 }
]
```

## lk-0b0de976-a97c-404c-9778-39bce6ef86a8

- inputSha256: `d4dde31f0e37ef41987d5c8ed8d4290712a3b71ac83793e077e0361185536100`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0b564fa0820959decd886341 (context), flemish-vlarebo-2007/p-e6a6b51961651870335f8bc3 (cited), flemish-vlarebo-2007/p-b294012d1bf4cfa391bfff1b (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), ovam-vlarem-i-annex1-2015-05-31/p-8113e05375bbcbd57db75ac1 (cited), ovam-vlarem-i-annex1-2015-05-31/p-5b453807cb29b27be1b4e915 (cited), ovam-vlarem-i-annex1-2015-05-31/p-024ecb87304b16e11e30d327 (context), ovam-vlarem-i-annex1-2015-05-31/p-a66f358cc62c80676b8f3462 (context), flemish-vlarebo-2007/p-49187057208961b4566085e9 (context), flemish-vlarebo-2007/p-8d5f231af0e1173990f091ea (cited), flemish-vlarebo-2007/p-e0158b08939f852a6eaf211b (cited), flemish-vlarebo-2007/p-3581384961759967bf69ab5a (context), flemish-soil-decree-2006/p-935bc585d513ad41f4d0e95d (context), flemish-soil-decree-2006/p-c906e22c66b096a7057ac557 (cited), flemish-soil-decree-2006/p-f0216ae822f6264ce3f2c042 (cited), flemish-soil-decree-2006/p-79cbabc71f7ce2357734b776 (context), ovam-vlarem-i-annex1-2015-05-31/p-154ee608a5e0b82c8a53b299 (context), ovam-vlarem-i-annex1-2015-05-31/p-56cee290d9a28027087beb00 (cited), ovam-vlarem-i-annex1-2015-05-31/p-6e355e7879563ce5f934f198 (cited), ovam-vlarem-i-annex1-2015-05-31/p-de36f2c950e8477374be3ebf (cited), ovam-vlarem-i-annex1-2015-05-31/p-1cb9e8389b55678beb1987a4 (context), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context), flemish-vlarebo-2007/p-626b95a9c550efcb30e39df0 (cited), flemish-vlarebo-2007/p-2ca687835df7a3441098758f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b0de976-a97c-404c-9778-39bce6ef86a8","kind":"reference","title":"VLAREBO Annex I (risk establishments whose exploitation began before 1 June 2015), rubric 33.1: industrial manufacture of paper pulp from wood or other fibrous materials is category O, with the mark S (separate investigation duty of the operator, Soil Decree art. 33bis)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"33.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"De fabricage, in industriële installaties, van papierpulp uit hout of uit andere vezelstoffen"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-5b453807cb29b27be1b4e915","quote":"33.1. De fabricage, in industriële 1 M,X,Yk A P J,R O,S\ninstallaties, van papierpulp uit\nhout of uit andere vezelstoffen"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-8113e05375bbcbd57db75ac1","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-8d5f231af0e1173990f091ea","versionId":"1356683","versionStart":"2019-04-01","quote":"Diverse industrieën: Inrichtingen voor de chemische fabricage van papierpap met een productiecapaciteit van:\n1°\n1.000 ton tot en met 25.000 ton per jaar"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-e0158b08939f852a6eaf211b","versionId":"1356683","versionStart":"2019-04-01","quote":"B\n2°\nmeer dan 25.000 ton per jaar\nB"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e24","sourceId":"flemish-soil-decree-2006","passageId":"p-c906e22c66b096a7057ac557","versionId":"1256768","versionStart":"2017-02-23","quote":"§ 1. Naar aanleiding van de aanvang van de exploitatie van de door de Vlaamse Regering aangewezen risico-inrichtingen die vergunningsplichtig zijn krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt op initiatief en op kosten van de exploitant een oriënterend bodemonderzoek uitgevoerd.\nHet oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan wordt aan de OVAM bezorgd vóór de omgevingsvergunningsaanvraag voor de exploitatie van de risico-inrichting bij de vergunningverlenende overheid wordt ingediend."},{"id":"e25","sourceId":"flemish-soil-decree-2006","passageId":"p-f0216ae822f6264ce3f2c042","versionId":"1256768","versionStart":"2017-02-23","quote":"§ 2. Voor de risico-inrichtingen, vermeld in paragraaf 1, waarvoor op het moment van de aanvang van de exploitatie de onderzoeksplicht, vermeld in § 1, niet van toepassing was, wordt op initiatief en op kosten van de exploitant eenmalig een oriënterend bodemonderzoek uitgevoerd.\nDe Vlaamse Regering bepaalt voor welke van die risico-inrichtingen het oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan aan de OVAM wordt bezorgd vóór 7 januari 2014, en voor welke van die risico-inrichtingen die verplichtingen worden uitgevoerd vóór 7 juli 2015."},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-56cee290d9a28027087beb00","quote":"S= Inrichting waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet\nvan 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de\nmilieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake\nmilieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de"},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-56cee290d9a28027087beb00","quote":"de exploitant onder leiding van\neen bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag\nervan aan de OVAM bezorgt op het volgende tijdstip:\n1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de"},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-6e355e7879563ce5f934f198","quote":"vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen\nwordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de\nvergunningverlenende overheid wordt ingediend;\n2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de\nvergunningverlenende overheid werd ingediend en de inrichting in gebruik genomen\nwerd vóór 20 september 2013, of als het gaat om een inrichting waarvoor de\nmilieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en\nvóór 20 september 2013 werd ingediend en de inrichting in gebruik genomen wordt op of\nna 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend\nbodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is\nonder een van de volgende rubrieken:\na) 2.4.1. en 2.4.2 voor activiteiten die niet vielen onder de rubrieken 2.2.4.g), 2.2.7,\n2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10 zoals geldig vóór 20 september 2013;\nb) 2.4.3.a), iii) tot en met v);\nc) 2.4.3.b);\nd) 2.4.5;\ne) 2.4.6;\nf) 3.6.7;\ng) 19.4.4°;\nh) 20.1.3.b);"},{"id":"e29","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-de36f2c950e8477374be3ebf","quote":"i) 5.5. voor activiteiten betreffende productie door biologische omzetting;\nj) 7.11. voor activiteiten betreffende productie door biologische omzetting;\nk) 43.3. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW;\n3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari\n2013 bij de vergunningverlenende overheid werd ingediend en de inrichting nog niet in\ngebruik genomen werd op 20 september 2013: vóór de inrichting in gebruik genomen\nwordt."},{"id":"e30","sourceId":"flemish-vlarebo-2007","passageId":"p-626b95a9c550efcb30e39df0","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 3. Voor de onderzoeksplicht, vermeld in artikel 33bis, § 2, van het Bodemdecreet, wordt geen nieuw oriënterend bodemonderzoek uitgevoerd als in het kader van de exploitatie van de risico-inrichting op de grond in het verleden al een oriënterend bodemonderzoek is uitgevoerd."},{"id":"e31","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015."}],"actor":{"text":"Installation matching archived rubric 33.1.: De fabricage, in industriële installaties, van papierpulp uit hout of uit andere vezelstoffen","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category O for this rubric: orienting soil investigation at transfer, closure and bankruptcy. Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing). The row is also marked S in the VLAREM I list of 31 May 2015: Soil Decree art. 33bis separately requires the operator to have an orienting soil investigation carried out because the exploitation begins or, if that duty did not yet apply then, once (see timing).","evidenceIds":["e1","e2","e3","e4","e5","e15","e19","e24","e25"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015. The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]},{"text":"Row 33.1 is not the only Annex I row that can cover a pulp mill. Row 20.5 (same version 1356683) lists the chemical manufacture of paper pulp (papierpap) with a production capacity of 1,000 tonnes a year or more in category B: investigation at transfer, closure and bankruptcy and also every ten years. A chemical pulp mill can meet both descriptions. Annex I does not say how such a double listing is resolved; that stays UNKNOWN, and category O must not be assumed to be the only category for such a mill.","evidenceIds":["e2","e3","e21","e22","e23"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. In the unofficial consolidation of that list row 33.1 has no remark or exception of its own; the heading of rubric 33 defines areas, which this row does not use.","evidenceIds":["e7","e19","e20"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e17","e18"]},{"text":"For the one-time duty of Soil Decree art. 33bis, § 2, no new orienting soil investigation is carried out if one was already carried out on the land in the past in the context of operating the risk establishment (VLAREBO art. 64, § 3, version from 23 January 2025).","evidenceIds":["e30"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e15","e16"]},{"text":"Mark S: in the VLAREM I list of 31 May 2015 (read in the unofficial consolidation) this row is marked 'O,S'; Annex I itself prints only the category letter. S stands for the investigation duty of Soil Decree art. 33bis for designated risk establishments that need a permit. § 1: because the exploitation begins, an orienting soil investigation is carried out on the initiative and at the expense of the operator, and the report goes to OVAM before the permit application is filed. § 2: if § 1 did not apply when the exploitation began, the operator has it carried out once, also on the operator's initiative and at the operator's expense. The explanation of S in that list, which has it led by a soil remediation expert, gives these moments: (1°) permit application filed and establishment taken into use on or after 20 September 2013: before the application is filed; (2°) application filed and establishment in use before 20 September 2013, or application filed after 6 January 2013 and before 20 September 2013 and establishment taken into use on or after 20 September 2013: before 7 January 2014; (3°) application filed before 7 January 2013 and establishment not yet in use on 20 September 2013: before it is taken into use. The later date of 7 July 2015 holds only for the rubrics listed there, and this row is not one of them. The date of 7 January 2014 has passed; the text does not say that the duty lapses for an operator who missed it. The duty of § 2 is recorded in lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674. VLAREBO art. 21, third paragraph, still refers to this duty.","evidenceIds":["e19","e26","e27","e28","e29","e24","e25","e31"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 29, row 1 (global row 669); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check Soil Decree art. 31 (see timing), the operative schedule (Articles 61–62 as applicable), Article 64 transfer exemptions, Soil Decree art. 33bis for the mark S (see timing) and the site history. No generic construction-site obligation is inferred.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, is added.","The current classification list (annex 1 of VLAREM II, version from 3 November 2026, passage p-4d3992732df306a746fef5d0) also marks this rubric 'O,S'. It governs establishments begun after 31 May 2015 (VLAREBO art. 21) and is not used for this row.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived.","LR7 improvement 2026-12-26: the mark S with Soil Decree art. 33bis and its exemption, the overlap with row 20.5 and the content of the historical rubric are added; the start date moves to that of VLAREBO art. 64."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e30","e8","e9","e10","e11","e12","e13","e14"],"note":"Latest version start among the quoted passages: art. 64 of VLAREBO, whose § 3 is stated as an exception, is archived in the version from 23 January 2025. This is the day from which all quoted versions apply together, not the day the classification first applied. Art. 21 is quoted from the version of 12 February 2024, the Annex I row and legend from 1 April 2019 and the footnotes from 1 February 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-408360ec-33dc-4ca9-8f79-21bea130a36a

- inputSha256: `0deec85a16ffe7e680733171cb21e34dcad681b29b14c9905d1315dc2f420a7c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a8ca442caf8b92d029def3b1 (context), flemish-vlarebo-2007/p-3f25c0c310ea490484d1ec0e (cited), flemish-vlarebo-2007/p-85afec1b9c7133d09bfdbd11 (context), flemish-vlarebo-2007/p-4f7cc932ed30d95d38a4bd51 (context), flemish-vlarebo-2007/p-d37e6331c3be775f7b67dab2 (cited), flemish-vlarebo-2007/p-57d6aa2d8ec269ac464ec189 (cited), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (cited), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-3a895d9d7bda447c0bc8624b (context), ovam-vlarem-i-annex1-2015-05-31/p-565e0ef37d511bcb2e0adaef (cited), ovam-vlarem-i-annex1-2015-05-31/p-9f103f083f4f5511ae688ffd (cited), ovam-vlarem-i-annex1-2015-05-31/p-626b9b8c9e23efdcd0881c59 (context), ovam-vlarem-i-annex1-2015-05-31/p-7da4c5088106141503cb3b75 (context), ovam-vlarem-i-annex1-2015-05-31/p-c7229b4b8a49cfd7132d585f (cited), ovam-vlarem-i-annex1-2015-05-31/p-2ebd3a08a1626ef4de84cc50 (context), ovam-vlarem-i-annex1-2015-05-31/p-d4f546441660eb8b76cc7482 (context), ovam-vlarem-i-annex1-2015-05-31/p-1d732ba02e9abf6219d0ab9d (cited), ovam-vlarem-i-annex1-2015-05-31/p-02cb8472bd944976513769f4 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), ovam-vlarem-i-annex1-2015-05-31/p-59e918ff339cca14bf8ab17c (cited), ovam-vlarem-i-annex1-2015-05-31/p-47fb6ee60e565957fb295137 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2bc3e3075fb363b8476392d4 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e546fcdf8658f22961f599b0 (context), ovam-vlarem-i-annex1-2015-05-31/p-b07a67014297a069141cbec8 (context), ovam-vlarem-i-annex1-2015-05-31/p-32e8e269fcec1c46d814ef2a (cited), ovam-vlarem-i-annex1-2015-05-31/p-f8733665d77f00650eaae5ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-408360ec-33dc-4ca9-8f79-21bea130a36a","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 29.5.7, degreasing of metals or metal objects with organic solvents, categories O and B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3f25c0c310ea490484d1ec0e","versionId":"1356683","versionStart":"2019-04-01","quote":"Metalen of voorwerpen uit metaal (bewerking of behandeling van)"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"29.5.7."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"Ontvetten van metalen of voorwerpen van metaal door middel van:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"gehalogeneerde oplosmiddelen of oplosmiddelen met een ontvlammingspunt tot en met 55° C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"10 l tot en met 1.000 l, wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"10 l tot en met 300 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 5.000 l"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 5.000 l"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e27","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e28","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e29","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e30","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e31","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e32","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-565e0ef37d511bcb2e0adaef","quote":"29.5.7. Ontvetten van metalen of\nvoorwerpen van metaal door\nmiddel van:\nOpmerkingen:\nDe inrichtingen voor het\nontvetten van metalen of\nvoorwerpen uit metaal met\norganische oplosmiddelen,"},{"id":"e33","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-9f103f083f4f5511ae688ffd","quote":"vallend onder de toepassing van\nrubriek 15.5 en rubriek 19.8,\nzijn niet ingedeeld in\nonderhavige rubriek."},{"id":"e34","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-9f103f083f4f5511ae688ffd","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden\nzoals bepaald door de\nstedenbouwkundige\nvoorschriften van een\ngoedgekeurd plan van aanleg,\neen ruimtelijk uitvoeringsplan of\neen behoorlijk vergunde, niet\nvervallen\nverkavelingsvergunning."},{"id":"e35","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c7229b4b8a49cfd7132d585f","quote":"Rubriek 15.5. Standaardgarages en -carrosseriebedrijven"},{"id":"e36","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-1d732ba02e9abf6219d0ab9d","quote":"Rubriek 19.8. Standaardhoutbewerkingsbedrijven"},{"id":"e37","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e38","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e39","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e40","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."},{"id":"e41","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden\nzoals bepaald door de\nstedenbouwkundige voorschriften\nvan een goedgekeurd plan van\naanleg, een ruimtelijk\nuitvoeringsplan of een behoorlijk\nvergunde, niet vervallen\nverkavelingsvergunning.\nAls de bestemming is vastgelegd in\neen ruimtelijk uitvoeringsplan,\nwordt onder “industriegebied” de\ncategorie van gebiedsaanduiding\n“bedrijvigheid” verstaan, met\nuitzondering van de volgende\ngebiedsaanduidingen die onder deze\ncategorie vallen:\n- specifiek regionaal\nbedrijventerrein voor kantoren;"},{"id":"e42","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2bc3e3075fb363b8476392d4","quote":"- specifiek regionaal\nbedrijventerrein voor kleinhandel;\n- buffer voor bedrijventerreinen."},{"id":"e43","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59e918ff339cca14bf8ab17c","quote":"Uitzondering:\nHet mechanisch, thermisch of\nfysisch bewerken van metaal,\nalsook het stralen met zand of\nandere producten gekoppeld aan de\nuitvoering van eigenlijke bouw- of\nsloopwerken, is niet in deze rubriek"},{"id":"e44","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"ingedeeld."},{"id":"e45","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-32e8e269fcec1c46d814ef2a","quote":"De in de indelingslijst genoemde drempelwaarden hebben in het algemeen betrekking op de\nproductiecapaciteit of op het vermogen. Wanneer een exploitant in dezelfde inrichting of op dezelfde\nplaats verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de\nactiviteiten bij elkaar opgeteld."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 29.5.7. The table classifies installations; it does not name a contractor.","evidenceIds":["e2","e3","e18"]},"action":{"text":"The archived table lists category O for the small volumes of 1° and category B for the larger volumes of 1° and 2°.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e18","e25","e26"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e21","e22","e23","e24"]},{"text":"The row is part of rubric 29.5, working or treatment of metals or metal objects.","evidenceIds":["e1"]},{"text":"The volume is the total capacity of the treatment and rinsing baths or, if no such baths are used, of the vessels that collect the chemicals used.","evidenceIds":["e4","e13"]},{"text":"Meaning of the areas in rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: the areas are those set by the zoning rules of an approved plan of construction (plan van aanleg), a spatial implementation plan (ruimtelijk uitvoeringsplan) or a duly granted subdivision permit that has not lapsed. If a spatial implementation plan sets the destination, 'industrial area' means the category 'bedrijvigheid' (business), except specific regional business parks for offices, those for retail, and buffers for business parks. The area decides the category: 500 litres of halogenated solvent is category O if the installation lies entirely in an industrial area and category B elsewhere.","evidenceIds":["e24","e32","e34","e41","e42","e5","e10","e6","e12"]},{"text":"Adding up: the introduction to the VLAREM I list of 31 May 2015 (read in the unofficial consolidation) says that, if an operator carries out several activities of the same rubric in the same establishment or at the same place, their capacities are added up. This rule stands outside the descriptions of the rubrics. Whether annex I footnote (4), which applies the explanations, remarks and exceptions in those descriptions, also covers it is UNKNOWN; separate units at one place that only together reach a threshold need a check.","evidenceIds":["e45","e24"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e27","e28","e29","e30","e31"]},{"text":"Remark to rubric 29.5.7 of the VLAREM I list of 31 May 2015, applied by Annex I footnote 4 (read in the unofficial consolidation of that list): installations for degreasing metals or metal objects with organic solvents that fall under rubric 15.5 (standard garages and coachwork businesses) and rubric 19.8 (standard woodworking businesses) are not classified under this rubric. Such an installation is not classified by this row; the row of those rubrics, which is not stated here, must be checked instead.","evidenceIds":["e24","e32","e33","e35","e36"]},{"text":"Exception of rubric 29 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the carrying out of actual building or demolition works, is not classified under rubric 29. The text does not settle whether degreasing with solvents is such working; do not assume that it is.","evidenceIds":["e24","e43","e44"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e39","e40"]}],"timing":[{"text":"Annex I legend: category O: exploratory soil investigation at transfer, closure and bankruptcy; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e19","e20"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e37","e38"]}],"quantities":[{"text":"1°, halogenated solvents or solvents with a flash point up to and including 55 °C, 10 to 1,000 litres entirely in an industrial area, or 10 to 300 litres wholly or partly elsewhere: category O.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"1°, more than 1,000 to 5,000 litres entirely in an industrial area, more than 300 to 5,000 litres wholly or partly elsewhere, or more than 5,000 litres anywhere: category B.","evidenceIds":["e4","e9","e10","e11","e12"]},{"text":"2°, other organic solvents, more than 1,000 to 5,000 litres entirely in an industrial area, more than 300 to 5,000 litres wholly or partly elsewhere, or more than 5,000 litres anywhere: category B.","evidenceIds":["e13","e14","e15","e16","e12","e17"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 631 to 641).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check Soil Decree art. 31 (see timing), art. 61 (category B schedule, stated in lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is archived only as an unofficial consolidation (EMIS, published by OVAM); its official text is not archived, so the remarks stated here from that consolidation are not checked against the authentic text. No general duty for a construction site or a contractor follows from this row.","For other organic solvents (2°) the archived table lists no band a), so smaller volumes are not classified by this row.","Degreasing without organic solvents is not covered by this row. Whether an installation also falls under rubric 29.5.5 was not settled.","The same row appears in another archived version of the annex for rubric 29 (from 1 April 2019).","LR5 improvement 2026-12-25: added the remarks to rubric 29.5.7 of the VLAREM I list of 31 May 2015, which Annex I footnote 4 applies, as read in the archived unofficial consolidation: degreasing with organic solvents under rubrics 15.5 and 19.8 is not classified here, and the areas named are those of the listed planning instruments. The limitation on that list now says that only an unofficial consolidation is archived. The due-date limitation now points to art. 61 for category B.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, is added.","In that consolidation no part of row 29.5.7 carries the mark S, so this row does not bring the investigation duty of Soil Decree art. 33bis.","LR7 improvement 2026-12-26: the meaning of industrial area under a spatial implementation plan, the exception of rubric 29 for building and demolition works and the rule on adding up capacities are added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e25","e27","e18"],"note":"Latest start among the quoted parts: VLAREBO art. 21, which gives Annex I its effect and holds the exclusions stated as exceptions, is archived in the version from 12 February 2024. Annex I itself, with row 29.5.7, is archived in the version from 1 April 2019, so the classification probably applied earlier. The row concerns only installations whose operation began before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-6c27854f-1936-45ac-9565-3daf96a8d58e

- inputSha256: `ee404dc10318f7e2a56869c4cc06e7a6ce6b25906e7a037f9f5dcd42f693f435`
- dependencyDigests: `{"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650": "287f5ea9d19853f698de7659a8fbe31f9421bd0c6c35e8edc2e94d0ea285a036", "lk-68560b7a-ee04-474c-8c26-c877d10d2a05": "810a3eeef0a114ee77cfdde6de722925952505a299ab2938ce31c16962b0038d", "lk-7016b71a-2f4a-42a2-af92-000000000003": "6b771e2ad339a469ced4bd8113a2b31facba4dedf6a6072a12f2d3d3c301bfa2"}`
- passages: flemish-vlarebo-2007/p-92db4e3b25536d257e3fc1bf (context), flemish-vlarebo-2007/p-99e973e7180e48e80a4900cf (cited), flemish-vlarebo-2007/p-cf0b7b9f6252e91e27aeb1ba (context), flemish-vlarebo-2007/p-bfdf4b4ceb02273c4f8ed5d6 (context), flemish-vlarebo-2007/p-22816d4edede6200c82a2a4e (cited), flemish-vlarebo-2007/p-c81a2455c3fa037b4d5e4138 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-soil-decree-2006/p-c384dca2577112959bf4efd0 (context), flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (cited), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context), flemish-soil-decree-2006/p-5a965ced4a7aaf553ada727d (context), flemish-soil-decree-2006/p-495fa598aba771ad91d1021b (cited), flemish-soil-decree-2006/p-c13248e9a4fbf00dc1a55fb1 (context), flemish-soil-decree-2006/p-588b4b5b6e80eff19d825e68 (context), flemish-soil-decree-2006/p-409966f54ae2115b642d6c8b (cited), flemish-soil-decree-2006/p-1bf364c815944e0491f4cc2e (context), flemish-vlarem-ii-1995/p-c4bee0f9e7e53cc4cea14e48 (context), flemish-vlarem-ii-1995/p-37b7a3974f7eb33e52dd0c1d (cited), flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), ovam-vlarem-i-annex1-2015-05-31/p-72e5a738b91f4b82d9fff046 (cited), ovam-vlarem-i-annex1-2015-05-31/p-bff8c138a6da30620272ba66 (cited), ovam-vlarem-i-annex1-2015-05-31/p-ad332716d4b93dac7d5e1cde (cited), ovam-vlarem-i-annex1-2015-05-31/p-7dd1b69084909f67a562d6d5 (context), ovam-vlarem-i-annex1-2015-05-31/p-9d6301d1a7c3f48fb1806d55 (context), flemish-soil-decree-2006/p-6b82063272e8429464dca946 (context), flemish-soil-decree-2006/p-1cc6f670adecf049a59f2ce5 (cited), flemish-soil-decree-2006/p-92dd74a43c0e9dfe587778da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c27854f-1936-45ac-9565-3daf96a8d58e","kind":"threshold","title":"VLAREBO annex I, rubric 52.1.1, 2° (risk installations whose operation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 52.1): inside water abstraction areas and protection zones, indirect discharge into groundwater of industrial waste water, for the dangerous substances of VLAREM I annex 2B, is category O (exploratory soil investigation on transfer, closure and bankruptcy)","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"52.1 Binnen de waterwingebieden en beschermingszones\n52.1.1. Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:\n2° indirecte lozing van bedrijfsafvalwater in grondwater O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-22816d4edede6200c82a2a4e","versionId":"1356683","versionStart":"2019-04-01","quote":"52.1\nBinnen de waterwingebieden en beschermingszones\n52.1.1.\nIndirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:\n2°\nindirecte lozing van bedrijfsafvalwater in grondwater\nO"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"52.2. Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:\nIndirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-1525021332a20f911ba28f64","versionId":"1376530","versionStart":"2019-06-29","quote":"In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;\n2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.\nIn de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :\na) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;\nb) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;\n2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;\n3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;\n4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.\nHet nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet."},{"id":"e20","sourceId":"flemish-soil-decree-2006","passageId":"p-495fa598aba771ad91d1021b","versionId":"1124453","versionStart":"2009-02-14","quote":"Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond."},{"id":"e21","sourceId":"flemish-soil-decree-2006","passageId":"p-409966f54ae2115b642d6c8b","versionId":"1248661","versionStart":"2015-01-01","quote":"§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37b7a3974f7eb33e52dd0c1d","versionStart":"2026-11-03","quote":"Kolom 7 “VLAREBO”"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-bff8c138a6da30620272ba66","quote":"52.1. Handelingen binnen de\nwaterwingebieden en de\nbeschermingszone type I, II of III,\nvoor zover ze niet verboden zijn\nkrachtens het decreet van 24\njanuari 1984 houdende\nmaatregelen inzake het\ngrondwaterbeheer en zijn\nuitvoeringsbesluiten, met"},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-ad332716d4b93dac7d5e1cde","quote":"uitzondering van de uitspreiding\nvan meststoffen en andere stoffen\nvoor gebruik in land- en tuinbouw\nmits de opgelegde normen of\ntoegelaten hoeveelheden worden\nnageleefd."},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-72e5a738b91f4b82d9fff046","quote":"Elke directe lozing in grondwater\nvan gevaarlijke stoffen bedoeld in\nde bijlage 2B bij titel I van het\nVLAREM, alsmede elke indirecte\nlozing van gevaarlijke stoffen\nbedoeld in lijst 1 van dezelfde\nbijlage, is verboden krachtens het\ndecreet van 24 januari 1984"},{"id":"e26","sourceId":"flemish-soil-decree-2006","passageId":"p-1cc6f670adecf049a59f2ce5","versionId":"1451112","versionStart":"2022-07-18","quote":"De eigenaar van de risicogrond die een vrijstelling van de bodemonderzoeksplicht, vermeld in artikel 31, § 1, heeft verkregen, is van rechtswege vrijgesteld van de onderzoeksplicht, vermeld in het eerste lid en artikel 29, als sedert de vrijstellingsbeslissing op de risicogrond geen risico-inrichtingen zijn geëxploiteerd."}],"actor":{"text":"The operator (exploitant) of an indirect discharge of industrial waste water (bedrijfsafvalwater) into groundwater under rubric 52.1.1, 2°, and the transferor of risk land on which it takes or took place. On bankruptcy of a trader or company that owns the risk land, the investigation is carried out on the initiative of the curator, who takes that initiative within sixty days after establishing that the bankrupt owns risk land (Soil Decree arts. 34 and 123, § 1).","evidenceIds":["e1","e2","e11","e18","e20","e21"]},"action":{"text":"The activity is category O: an exploratory soil investigation is compulsory, in accordance with the Soil Decree and VLAREBO, on transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The discharge takes place inside the water abstraction areas (waterwingebieden) and protection zones and is an indirect discharge into groundwater of the dangerous substances of annex 2B to title I of VLAREM.","evidenceIds":["e1","e2"]},{"text":"Outside these areas rubric 52.2 applies instead. Annex I prints the exception for spreading fertilisers and other substances in agriculture and horticulture only in rubric 52.2, but the VLAREM I list of 31 May 2015 has it for rubric 52.1 too, and footnote (4) applies it here (see the exceptions).","evidenceIds":["e3","e13","e24"]},{"text":"Annex I is the list of risk installations whose operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°; annex I heading).","evidenceIds":["e5","e6"]},{"text":"If operation began after 31 May 2015, column 8 of the classification list of DABM art. 5.2.1, § 1, applies instead of annex I (art. 21, first paragraph, 2°). In the VLAREM II classification list as consolidated from 3 November 2026, the legend heads that column 'Kolom 7 “VLAREBO”'; art. 21 still says column 8.","evidenceIds":["e7","e22"]},{"text":"Legislation that a rubric refers to is the legislation in force on 31 May 2015, unless expressly stated otherwise; the rubric number is only indicative (annex I footnotes (1) and (2)).","evidenceIds":["e11","e12"]},{"text":"Risk land is land on which a risk installation is or was located (Soil Decree art. 2, 13°), so the category stays relevant for a transfer after the activity has ended.","evidenceIds":["e18"]}],"exceptions":[{"text":"Not regarded as risk installations (VLAREBO art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities; mobile or movable installations or activities; use of waste for a functional hard surface on top of existing soil; and installations within soil remediation works for which the certificate of conformity counts as notification or environmental permit.","evidenceIds":["e8"]},{"text":"DABM art. 5.1.1 defines the two exclusions that matter on a building site. Temporary: designated by the Flemish Government, used for at most one year if linked to a building site and at most three months otherwise, without lasting effects. Mobile or movable: designated installations that by their nature can be used at different locations.","evidenceIds":["e10","e9"]},{"text":"Description of rubric 52.1 in the VLAREM I list of 31 May 2015, whose remarks and exceptions annex I footnote (4) applies; read in the unofficial consolidation of that list. The spreading of fertilisers and other substances for use in agriculture and horticulture is excepted if the imposed standards or permitted quantities are observed. The rubric covers activities in the water abstraction areas and protection zones type I, II or III only as far as they are not prohibited under the decree of 24 January 1984 on groundwater management and its implementing decrees. Its introduction names as prohibited: every direct discharge into groundwater of the dangerous substances of annex 2B, and every indirect discharge of those in list 1 of that annex.","evidenceIds":["e13","e23","e24","e25"]},{"text":"Art. 164: in connection with arts. 9 to 135 and 160 the Flemish Government may, among other things, grant derogations and conclude agreements. Whether it did so for a given case was not checked.","evidenceIds":["e17"]},{"text":"On a transfer, no new exploratory investigation is needed in the two cases of VLAREBO art. 64, § 1, unless one of the four situations listed there requires one all the same.","evidenceIds":["e19"]},{"text":"An owner does not have to carry out the investigation of art. 31 if OVAM finds that the cumulative conditions of art. 31, § 3, 1° to 4°, are met.","evidenceIds":["e16"]},{"text":"An owner of risk land who has obtained the exemption from the duty of art. 31, § 1, is by operation of law also exempt from the investigation before a transfer (art. 29 and art. 102, § 1, first paragraph), if no risk installations have been operated on the land since the exemption decision (art. 102, § 1, third paragraph, version from 18 July 2022).","evidenceIds":["e26"]}],"timing":[{"text":"Transfer, closure and bankruptcy are the moments for category O; the legend sets no periodic investigation for O.","evidenceIds":["e4"]},{"text":"One-off term, only for risk land without an exploratory investigation according to the land information register: if a category O installation is operated there and its operation began before 29 October 1995, the operator has the investigation carried out and reported before 31 January 2027 (art. 31, § 1, 1°, and § 2, 1°).","evidenceIds":["e14","e15"]},{"text":"Same register condition, for the owner of risk land on which risk installations, all of category O, were operated from before 29 October 1995: also before 31 January 2027 (art. 31, § 1, 2°, and § 2, 2°, c)).","evidenceIds":["e14","e15"]}],"quantities":[{"text":"The row states no volume or concentration threshold.","evidenceIds":["e1","e2"]}],"limitations":["The consolidated annex I (version from 1 April 2019) repeats this row with the same wording; the row, heading and footnotes are quoted from the archived fragment and from the consolidated annex. No end date is given for either.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. It does not say whether land with a discharge that was prohibited under the decree of 24 January 1984 counts as risk land; do not conclude from this record that it does not.","The Flemish Government designations of temporary and mobile installations were not checked for this rubric.","UNKNOWN: annex 2B to title I of VLAREM, which lists the dangerous substances, is not archived in the version of 31 May 2015. Whether a given waste water contains them cannot be decided from this record. The meaning of \"indirect discharge\" and \"industrial waste water\" at that date was not verified either.","Item 1° of the rubric does not appear in annex I. Item 3° (activities not classified elsewhere that could cause an indirect discharge) is a separate row with category A and is not recorded here.","This record gives the soil category only. It does not say that such a discharge is allowed. The introduction to rubric 52 in the list of 31 May 2015 says that direct discharge into groundwater of the substances of annex 2B, and indirect discharge of those of its list 1, are prohibited.","Negative scenario: a discharge whose operation began after 31 May 2015 is not classified by this row but by column 8 of the current list.","LR5 improvement 2026-12-24: Soil Decree art. 31 also has an archived future version (Codex 1429116, publisher start 3000-01-01, condition 'DateToBeDeterminedByFlemishGovernment'), so its commencement is unknown and it is not current law; in that version §§ 1 and 2 read the same as in the current version 1329949. The one-off terms quoted here may still change when it commences.","LR5 improvement 2026-12-24: the actor now names the curator, who takes the initiative on bankruptcy of a trader or company owning the risk land (arts. 34 and 123, § 1); the column 8 condition notes that the current classification list numbers the VLAREBO column 7.","LR5 improvement 2026-12-25: the exception and the limit of rubric 52.1 were added from the archived consolidation of the VLAREM I list of 31 May 2015; the earlier statement that rubric 52.1.1 does not have the exception for fertilisers was removed; a start date was added.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. No executable rule, eligibility determination or government submission.","LR7 improvement 2026-12-25: the exemption at a transfer of art. 102, § 1, third paragraph, is added."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000003","evidenceIds":["e4"],"note":"Meaning of category O."},{"type":"DEPENDS_ON","target":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","evidenceIds":["e6","e7"],"note":"Which list applies, by start of operation."},{"type":"DEPENDS_ON","target":"lk-68560b7a-ee04-474c-8c26-c877d10d2a05","evidenceIds":["e14","e15"],"note":"Term for category O installations operated since before 29 October 1995."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e9","e10","e22"],"note":"Latest start among the quoted parts: art. 5.1.1 of the Flemish decree of 5 April 1995 on environmental policy (definitions of temporary and mobile installations) and the legend of the VLAREM II classification list are archived in versions from 3 November 2026. Row 52.1.1, 2°, is archived from 4 October 2014, the consolidated annex I from 1 April 2019 and art. 21 of VLAREBO from 12 February 2024, so the classification probably applied earlier. The row is not ended: art. 21 still makes annex I the list of risk installations whose operation began before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text for the classification. The one-off terms of art. 31 of the Soil Decree stated under timing run out on their own date (before 31 January 2027); that does not end the category."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000098

- inputSha256: `df2802aa1a4790249feb7cb9f25c5d3b21a57236ef00c3200ecd37eaa92a8999`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2a96ffdefbe9e7699cec3bda (context), flemish-vlarebo-2007/p-b64933fbc3944967935420ba (cited), flemish-vlarebo-2007/p-88fa5f212359d51c074da825 (context), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (context), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (cited), flemish-vlarebo-2007/p-0b564fa0820959decd886341 (cited), flemish-vlarebo-2007/p-e6a6b51961651870335f8bc3 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), ovam-vlarem-i-annex1-2015-05-31/p-93d1a68df03e0306c6f23ba9 (context), ovam-vlarem-i-annex1-2015-05-31/p-63ca356359262872fe45ece6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7b4c67975fe0f4e51a8c794f (context), ovam-vlarem-i-annex1-2015-05-31/p-4cbfe60a295610a28dcbfec5 (context), ovam-vlarem-i-annex1-2015-05-31/p-be255456f6295b7ea5c6376a (cited), ovam-vlarem-i-annex1-2015-05-31/p-d5f318fc106d515db96d1d75 (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-soil-decree-2006/p-935bc585d513ad41f4d0e95d (context), flemish-soil-decree-2006/p-c906e22c66b096a7057ac557 (cited), flemish-soil-decree-2006/p-f0216ae822f6264ce3f2c042 (cited), flemish-soil-decree-2006/p-79cbabc71f7ce2357734b776 (context), ovam-vlarem-i-annex1-2015-05-31/p-154ee608a5e0b82c8a53b299 (context), ovam-vlarem-i-annex1-2015-05-31/p-56cee290d9a28027087beb00 (cited), ovam-vlarem-i-annex1-2015-05-31/p-6e355e7879563ce5f934f198 (cited), ovam-vlarem-i-annex1-2015-05-31/p-de36f2c950e8477374be3ebf (cited), ovam-vlarem-i-annex1-2015-05-31/p-1cb9e8389b55678beb1987a4 (context), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context), flemish-vlarebo-2007/p-626b95a9c550efcb30e39df0 (cited), flemish-vlarebo-2007/p-2ca687835df7a3441098758f (context), ovam-vlarem-i-annex1-2015-05-31/p-32e8e269fcec1c46d814ef2a (cited), ovam-vlarem-i-annex1-2015-05-31/p-f8733665d77f00650eaae5ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000098","kind":"threshold","title":"VLAREBO Annex I (risk establishments whose exploitation began before 1 June 2015), rubric 30.2, 2°: production of cement clinker in rotary kilns with a production capacity above 500 tonnes per day or in other kilns above 50 tonnes per day is category O (orienting soil investigation at transfer, closure and bankruptcy) with the mark S (separate investigation duty of the operator, Soil Decree art. 33bis), unless art. 21 excludes the establishment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b64933fbc3944967935420ba","versionId":"1540326","versionStart":"2014-10-04","quote":"2° cementklinkers in draaiovens met een productiecapaciteit van meer dan 500 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-e4eade3c2e83b957d11b808d","versionId":"1356683","versionStart":"2019-04-01","quote":"30.2.\nDe productie van:"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0b564fa0820959decd886341","versionId":"1356683","versionStart":"2019-04-01","quote":"2°\ncementklinkers in draaiovens met een productiecapaciteit van meer dan 500 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag\nO"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-63ca356359262872fe45ece6","quote":"zie ook rubriek 20.3\nDe in deze rubriek vermelde\ngebieden betreffen de gebieden"},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-be255456f6295b7ea5c6376a","quote":"2° cementklinkers in draaiovens 1 X,Yk B J,R O,S\nmet een productiecapaciteit\nvan meer dan 500 ton per dag\nof in andere ovens met een\nproductiecapaciteit van meer\ndan 50 ton per dag"},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e19","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."},{"id":"e20","sourceId":"flemish-soil-decree-2006","passageId":"p-c906e22c66b096a7057ac557","versionId":"1256768","versionStart":"2017-02-23","quote":"§ 1. Naar aanleiding van de aanvang van de exploitatie van de door de Vlaamse Regering aangewezen risico-inrichtingen die vergunningsplichtig zijn krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt op initiatief en op kosten van de exploitant een oriënterend bodemonderzoek uitgevoerd.\nHet oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan wordt aan de OVAM bezorgd vóór de omgevingsvergunningsaanvraag voor de exploitatie van de risico-inrichting bij de vergunningverlenende overheid wordt ingediend."},{"id":"e21","sourceId":"flemish-soil-decree-2006","passageId":"p-f0216ae822f6264ce3f2c042","versionId":"1256768","versionStart":"2017-02-23","quote":"§ 2. Voor de risico-inrichtingen, vermeld in paragraaf 1, waarvoor op het moment van de aanvang van de exploitatie de onderzoeksplicht, vermeld in § 1, niet van toepassing was, wordt op initiatief en op kosten van de exploitant eenmalig een oriënterend bodemonderzoek uitgevoerd.\nDe Vlaamse Regering bepaalt voor welke van die risico-inrichtingen het oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan aan de OVAM wordt bezorgd vóór 7 januari 2014, en voor welke van die risico-inrichtingen die verplichtingen worden uitgevoerd vóór 7 juli 2015."},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-56cee290d9a28027087beb00","quote":"S= Inrichting waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet\nvan 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de\nmilieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake\nmilieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-56cee290d9a28027087beb00","quote":"de exploitant onder leiding van\neen bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag\nervan aan de OVAM bezorgt op het volgende tijdstip:\n1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de"},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-6e355e7879563ce5f934f198","quote":"vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen\nwordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de\nvergunningverlenende overheid wordt ingediend;\n2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de\nvergunningverlenende overheid werd ingediend en de inrichting in gebruik genomen\nwerd vóór 20 september 2013, of als het gaat om een inrichting waarvoor de\nmilieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en\nvóór 20 september 2013 werd ingediend en de inrichting in gebruik genomen wordt op of\nna 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend\nbodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is\nonder een van de volgende rubrieken:\na) 2.4.1. en 2.4.2 voor activiteiten die niet vielen onder de rubrieken 2.2.4.g), 2.2.7,\n2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10 zoals geldig vóór 20 september 2013;\nb) 2.4.3.a), iii) tot en met v);\nc) 2.4.3.b);\nd) 2.4.5;\ne) 2.4.6;\nf) 3.6.7;\ng) 19.4.4°;\nh) 20.1.3.b);"},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-de36f2c950e8477374be3ebf","quote":"i) 5.5. voor activiteiten betreffende productie door biologische omzetting;\nj) 7.11. voor activiteiten betreffende productie door biologische omzetting;\nk) 43.3. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW;\n3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari\n2013 bij de vergunningverlenende overheid werd ingediend en de inrichting nog niet in\ngebruik genomen werd op 20 september 2013: vóór de inrichting in gebruik genomen\nwordt."},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-626b95a9c550efcb30e39df0","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 3. Voor de onderzoeksplicht, vermeld in artikel 33bis, § 2, van het Bodemdecreet, wordt geen nieuw oriënterend bodemonderzoek uitgevoerd als in het kader van de exploitatie van de risico-inrichting op de grond in het verleden al een oriënterend bodemonderzoek is uitgevoerd."},{"id":"e27","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015."},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-32e8e269fcec1c46d814ef2a","quote":"De in de indelingslijst genoemde drempelwaarden hebben in het algemeen betrekking op de\nproductiecapaciteit of op het vermogen. Wanneer een exploitant in dezelfde inrichting of op dezelfde\nplaats verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de\nactiviteiten bij elkaar opgeteld."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment producing cement clinker in rotary kilns (draaiovens) with a production capacity above 500 tonnes per day, or in other kilns above 50 tonnes per day (VLAREBO Annex I, rubric 30.2, 2°).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Category O, for a risk establishment within VLAREBO art. 21 (Annex I covers establishments whose exploitation began before 1 June 2015): under the Annex I legend an orienting soil investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy. The legend gives category O no periodic investigation. Soil Decree art. 31 separately imposes a one-time orienting soil investigation keyed to these letters for land on which establishments begun before 29 October 1995 are or were operated (see timing). The row is also marked S in the VLAREM I list of 31 May 2015: Soil Decree art. 33bis separately requires the operator to have an orienting soil investigation carried out because the exploitation begins or, if that duty did not yet apply then, once (see timing).","evidenceIds":["e1","e3","e4","e5","e16","e15","e20","e21"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version in force from 12 February 2024).","evidenceIds":["e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); this record does not state the category of such establishments.","evidenceIds":["e6","e27"]},{"text":"Annex I footnote (1): the rubric number corresponds to the VLAREM I Annex 1 classification list as in force on 31 May 2015 and is only indicative; a later change of that list does not change the operator's or transferor's Soil Decree or VLAREBO obligations. The description of the rubric controls.","evidenceIds":["e12"]},{"text":"Adding up: the introduction to the VLAREM I list of 31 May 2015 (read in the unofficial consolidation) says that, if an operator carries out several activities of the same rubric in the same establishment or at the same place, their capacities are added up. This rule stands outside the descriptions of the rubrics. Whether annex I footnote (4), which applies the explanations, remarks and exceptions in those descriptions, also covers it is UNKNOWN; separate units at one place that only together reach a threshold need a check.","evidenceIds":["e28","e13"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. In the unofficial consolidation of that list row 30.2, 2° has no remark or exception of its own; the heading of rubric 30 refers to rubric 20.3 and defines areas, which this row does not use.","evidenceIds":["e13","e14","e15"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e18","e19"]},{"text":"For the one-time duty of Soil Decree art. 33bis, § 2, no new orienting soil investigation is carried out if one was already carried out on the land in the past in the context of operating the risk establishment (VLAREBO art. 64, § 3, version from 23 January 2025).","evidenceIds":["e26"]}],"timing":[{"text":"Annex I legend, category O: orienting soil investigation at transfer, at closure and at bankruptcy; no periodic investigation. Soil Decree art. 31 adds a one-time investigation for some O land (next entry).","evidenceIds":["e4"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e16","e17"]},{"text":"Mark S: in the VLAREM I list of 31 May 2015 (read in the unofficial consolidation) this row is marked 'O,S'; Annex I itself prints only the category letter. S stands for the investigation duty of Soil Decree art. 33bis for designated risk establishments that need a permit. § 1: because the exploitation begins, an orienting soil investigation is carried out on the initiative and at the expense of the operator, and the report goes to OVAM before the permit application is filed. § 2: if § 1 did not apply when the exploitation began, the operator has it carried out once, also on the operator's initiative and at the operator's expense. The explanation of S in that list, which has it led by a soil remediation expert, gives these moments: (1°) permit application filed and establishment taken into use on or after 20 September 2013: before the application is filed; (2°) application filed and establishment in use before 20 September 2013, or application filed after 6 January 2013 and before 20 September 2013 and establishment taken into use on or after 20 September 2013: before 7 January 2014; (3°) application filed before 7 January 2013 and establishment not yet in use on 20 September 2013: before it is taken into use. The later date of 7 July 2015 holds only for the rubrics listed there, and this row is not one of them. The date of 7 January 2014 has passed; the text does not say that the duty lapses for an operator who missed it. The duty of § 2 is recorded in lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674. VLAREBO art. 21, third paragraph, still refers to this duty.","evidenceIds":["e15","e22","e23","e24","e25","e20","e21","e27"]}],"quantities":[{"text":"Production capacity of more than 500 tonnes per day in rotary kilns, or more than 50 tonnes per day in other kilns; each threshold is strict (more than).","evidenceIds":["e1","e3"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","O, A and B are soil-investigation categories under the Soil Decree and VLAREBO, not environmental-permit classes; the classification says nothing about whether the activity is permitted. Whether a transfer of risk land needs a new orienting investigation is governed by VLAREBO art. 64, § 1 and the Soil Decree, not restated here.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived.","Sources: art. 21 of VLAREBO (version 1494946, from 12 February 2024) and the consolidated Annex I (version 1356683, from 1 April 2019; same wording as the cited fragment 1540326, whose 2014 Codex start date is publisher metadata). DABM art. 5.1.1 was not read.","The operator's one-time term for category O (Soil Decree art. 31) is also recorded in lk-68560b7a-ee04-474c-8c26-c877d10d2a05 and the transfer of an owner exemption (art. 31, § 4) in lk-561bde0e-37ef-4e50-ab4b-b12d54e454c9.","LR7 improvement 2026-12-25: the content of the unofficial consolidation of the VLAREM I list for this row and the one-time investigation of Soil Decree art. 31, with its terms and the owner exemption, are added.","The current classification list (annex 1 of VLAREM II, version from 3 November 2026, passage p-fd06f9bf5107679ef9915583) also marks this rubric 'O,S'. It governs establishments begun after 31 May 2015 (VLAREBO art. 21) and is not used for this row.","LR7 improvement 2026-12-26: the mark S with Soil Decree art. 33bis and its exemption and the rule on adding up capacities are added; the start date moves to that of VLAREBO art. 64."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e26","e5","e6","e7","e8","e9","e10","e11"],"note":"Latest version start among the quoted passages: art. 64 of VLAREBO, whose § 3 is stated as an exception, is archived in the version from 23 January 2025. This is the day from which all quoted versions apply together, not the day the classification first applied. Art. 21 is quoted from the version of 12 February 2024 and Annex I from 1 April 2019; an earlier version may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000108

- inputSha256: `fcc816aa45d5e46b9f3b1235d86303d32eedee828171a7c66c2d939ce0e50a24`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-864ee21f1c7656767cdd93b1 (cited), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (cited), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (context), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (cited), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (context), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context), flemish-vlarebo-2007/p-65bea184d5d14c0141525a99 (context), flemish-vlarebo-2007/p-6c42be50ae432ae1e943743f (cited), flemish-vlarebo-2007/p-068d7820ee369a04e469000a (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-b1f580e7776e7b703968adb6 (context), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (cited), ovam-vlarem-i-annex1-2015-05-31/p-004f6d790b6f12f6b602326e (cited), ovam-vlarem-i-annex1-2015-05-31/p-c8a950830e02e6b36ed5a30b (cited), ovam-vlarem-i-annex1-2015-05-31/p-a9fdd2090a4eafaf73620202 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (cited), ovam-vlarem-i-annex1-2015-05-31/p-171c1347c2633d9c49fa57a2 (context), ovam-vlarem-i-annex1-2015-05-31/p-5db72949b5e6899066798ef4 (cited), ovam-vlarem-i-annex1-2015-05-31/p-bb4749adee7c2a1e75f84862 (context), ovam-vlarem-i-annex1-2015-05-31/p-1cb9e8389b55678beb1987a4 (context), ovam-vlarem-i-annex1-2015-05-31/p-1388f909bb42780d9a21314f (context), ovam-vlarem-i-annex1-2015-05-31/p-41aa36736058a80c40139ec6 (cited), ovam-vlarem-i-annex1-2015-05-31/p-e992666088291256422b8b12 (context), flemish-soil-decree-2006/p-935bc585d513ad41f4d0e95d (context), flemish-soil-decree-2006/p-c906e22c66b096a7057ac557 (cited), flemish-soil-decree-2006/p-f0216ae822f6264ce3f2c042 (cited), flemish-soil-decree-2006/p-79cbabc71f7ce2357734b776 (context), ovam-vlarem-i-annex1-2015-05-31/p-154ee608a5e0b82c8a53b299 (context), ovam-vlarem-i-annex1-2015-05-31/p-56cee290d9a28027087beb00 (cited), ovam-vlarem-i-annex1-2015-05-31/p-6e355e7879563ce5f934f198 (cited), ovam-vlarem-i-annex1-2015-05-31/p-de36f2c950e8477374be3ebf (cited), flemish-vlarebo-2007/p-626b95a9c550efcb30e39df0 (cited), flemish-vlarebo-2007/p-2ca687835df7a3441098758f (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000108","kind":"threshold","title":"VLAREBO annex (list of risk establishments), rubric 2.4.4, for risk establishments whose exploitation began before 1 June 2015 and that neither art. 21 nor the exceptions of rubric 2 exclude: a landfill other than for inert waste that receives more than 10 tonnes per day or has a total capacity above 25,000 tonnes is category B (orienting soil investigation at transfer, closure and bankruptcy and every ten years, subject to the operative schedule and transfer exceptions) with the mark S (separate investigation duty of the operator, Soil Decree art. 33bis)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ed03268162a6e284f069ec81","versionId":"1540429","versionStart":"2016-02-01","quote":"2.4.4. Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen. B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;\n2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.\nIn de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :\na) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;\nb) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;\n2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;\n3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;\n4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.\nHet nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"2.4.4."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-864ee21f1c7656767cdd93b1","versionId":"1540429","versionStart":"2016-02-01","quote":"2.4. Afvalbeheer in het kader van industriële emissies"},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"De opslag van afvalstoffen die ontstaan\nuit de aanvaardingsplicht of\nterugnameplicht of de vrijwillige\nterugname van stoffen, is geen inrichting\nvoor de verwerking van afvalstoffen"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"indien aan beide volgende voorwaarden is\nvoldaan :\nde opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen;\nde opslag gebeurt in functie van\neen georganiseerde regelmatige\nafvoer van de afvalstoffen, tenzij\nanders bepaald in deze bijlage.\nDeze opslag kan wel ingedeeld zijn\nvolgens een andere rubriek."},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"Hergebruikcentra voor EEA waar\nuitsluitend afgedankte EEA die een\nvisuele voorselectie op herbruikbaarheid\nhebben ondergaan,\nworden opgeslagen, gesorteerd, getest\nen, als dat nodig is, worden gereinigd\nen/of hersteld, zijn geen inrichtingen voor\nde verwerking van afvalstoffen."},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b39f9caca83ab5eeea53d686","quote":"De opslag van afgedankte draagbare\nbatterijen, zoals gedefinieerd in het\nbesluit van de Vlaamse Regering van 17\nfebruari 2012 tot vaststelling van het\nVlaams reglement betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen, op\neen inzamelpunt waar alleen"},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"De opslag van heel kleine huishoudelijke\nafgedankte elektrische en elektronische\napparaten"},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-004f6d790b6f12f6b602326e","quote":"eindgebuikers ze kunnen inleveren, is\ngeen inrichting voor de verwerking van\nafvalstoffen als de afvalstoffen regelmatig\nvoor verwerking worden afgevoerd en als\ndat gekoppeld is aan educatieve acties\ninzake preventie."},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c8a950830e02e6b36ed5a30b","quote":"is geen inrichting voor de verwerking van\nafvalstoffen als er cumulatief aan de\nvolgende voorwaarden wordt voldaan"},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d0c7c382adf80a2f7016b99","quote":"De hieronder genoemde drempelwaarden\nhebben in het algemeen betrekking op de\nproductiecapaciteit, op het vermogen, of\nop de opslagcapaciteit. Wanneer de\nexploitant in dezelfde milieutechnische\neenheid verscheidene activiteiten van\ndezelfde rubriek verricht, worden de\ncapaciteiten van de activiteiten bij elkaar\nopgeteld.\nOpslagcapaciteit : waar opslagcapaciteit\nwordt gebruikt, wordt de som bedoeld\nvan alle capaciteiten voor opslag van de\nverschillende soorten afvalstoffen"},{"id":"e29","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-5db72949b5e6899066798ef4","quote":"(Er kan een overlapping zijn met\nandere subrubrieken van rubriek 2.)"},{"id":"e30","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0fba26945ce5940abec23440","quote":"afvalstoffen overeenkomstig het decreet\nvan 23 december 2011 betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen\n(Materialendecreet)"},{"id":"e31","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-41aa36736058a80c40139ec6","quote":"2.4.4. Stortplaatsen die meer dan 10 ton 1 G,O,T,X A P J,R B,S\nper dag ontvangen of een totale\ncapaciteit van meer dan 25.000 ton\nhebben, met uitzondering van\nstortplaatsen voor inerte\nafvalstoffen."},{"id":"e32","sourceId":"flemish-soil-decree-2006","passageId":"p-c906e22c66b096a7057ac557","versionId":"1256768","versionStart":"2017-02-23","quote":"§ 1. Naar aanleiding van de aanvang van de exploitatie van de door de Vlaamse Regering aangewezen risico-inrichtingen die vergunningsplichtig zijn krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt op initiatief en op kosten van de exploitant een oriënterend bodemonderzoek uitgevoerd.\nHet oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan wordt aan de OVAM bezorgd vóór de omgevingsvergunningsaanvraag voor de exploitatie van de risico-inrichting bij de vergunningverlenende overheid wordt ingediend."},{"id":"e33","sourceId":"flemish-soil-decree-2006","passageId":"p-f0216ae822f6264ce3f2c042","versionId":"1256768","versionStart":"2017-02-23","quote":"§ 2. Voor de risico-inrichtingen, vermeld in paragraaf 1, waarvoor op het moment van de aanvang van de exploitatie de onderzoeksplicht, vermeld in § 1, niet van toepassing was, wordt op initiatief en op kosten van de exploitant eenmalig een oriënterend bodemonderzoek uitgevoerd.\nDe Vlaamse Regering bepaalt voor welke van die risico-inrichtingen het oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan aan de OVAM wordt bezorgd vóór 7 januari 2014, en voor welke van die risico-inrichtingen die verplichtingen worden uitgevoerd vóór 7 juli 2015."},{"id":"e34","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-56cee290d9a28027087beb00","quote":"S= Inrichting waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet\nvan 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de\nmilieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake\nmilieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de"},{"id":"e35","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-56cee290d9a28027087beb00","quote":"de exploitant onder leiding van\neen bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag\nervan aan de OVAM bezorgt op het volgende tijdstip:\n1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de"},{"id":"e36","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-6e355e7879563ce5f934f198","quote":"vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen\nwordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de\nvergunningverlenende overheid wordt ingediend;\n2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de\nvergunningverlenende overheid werd ingediend en de inrichting in gebruik genomen\nwerd vóór 20 september 2013, of als het gaat om een inrichting waarvoor de\nmilieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en\nvóór 20 september 2013 werd ingediend en de inrichting in gebruik genomen wordt op of\nna 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend\nbodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is\nonder een van de volgende rubrieken:\na) 2.4.1. en 2.4.2 voor activiteiten die niet vielen onder de rubrieken 2.2.4.g), 2.2.7,\n2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10 zoals geldig vóór 20 september 2013;\nb) 2.4.3.a), iii) tot en met v);\nc) 2.4.3.b);\nd) 2.4.5;\ne) 2.4.6;\nf) 3.6.7;\ng) 19.4.4°;\nh) 20.1.3.b);"},{"id":"e37","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-de36f2c950e8477374be3ebf","quote":"i) 5.5. voor activiteiten betreffende productie door biologische omzetting;\nj) 7.11. voor activiteiten betreffende productie door biologische omzetting;\nk) 43.3. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW;\n3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari\n2013 bij de vergunningverlenende overheid werd ingediend en de inrichting nog niet in\ngebruik genomen werd op 20 september 2013: vóór de inrichting in gebruik genomen\nwordt."},{"id":"e38","sourceId":"flemish-vlarebo-2007","passageId":"p-626b95a9c550efcb30e39df0","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 3. Voor de onderzoeksplicht, vermeld in artikel 33bis, § 2, van het Bodemdecreet, wordt geen nieuw oriënterend bodemonderzoek uitgevoerd als in het kader van de exploitatie van de risico-inrichting op de grond in het verleden al een oriënterend bodemonderzoek is uitgevoerd."},{"id":"e39","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015."},{"id":"e40","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e41","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e42","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e43","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, a landfill other than an inert waste landfill classified under rubric 2.4.4 in the VLAREBO list of risk establishments.","evidenceIds":["e1","e3","e14","e15","e16"]},"action":{"text":"Category B for the specified capacity, for a risk establishment within art. 21 VLAREBO (annex I applies to establishments whose exploitation began before 1 June 2015): the Annex I legend provides for orienting investigation at transfer, closure and bankruptcy and every ten years, subject to the applicable Soil Decree and VLAREBO conditions, including the operative periodic schedule in art. 61 and transfer exceptions in art. 64 § 1. The row is also marked S in the VLAREM I list of 31 May 2015: Soil Decree art. 33bis separately requires the operator to have an orienting soil investigation carried out because the exploitation begins or, if that duty did not yet apply then, once (see timing).","evidenceIds":["e1","e2","e5","e12","e13","e31","e32","e33"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; this record does not state the category of such establishments.","evidenceIds":["e6"]},{"text":"Table context: row 2.4.4 sits under Annex I rubric 2 'Afvalstoffen' (establishments for the processing of waste under the decree of 2 July 1981 on the prevention and management of waste and its implementing decrees, as in force on 31 May 2015 under footnote (2)) and sub-heading 2.4 'Waste management in the context of industrial emissions'. That is the wording of Annex I; the VLAREM I list of 31 May 2015 names the Materials Decree of 23 December 2011 instead.","evidenceIds":["e18","e19","e30"]},{"text":"Thresholds: under the remarks of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list, the thresholds generally refer to production capacity, power or storage capacity. If the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste. The list adds that rows of 2.4 can overlap with other subrubrics of rubric 2.","evidenceIds":["e4","e28","e29"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. Not installations for processing waste: (a) provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise; (b) storage of waste that arises from an acceptance duty, a take-back duty or voluntary take-back, if it is kept at the final seller, intermediary, producer or importer of the substances and in function of an organised, regular removal, unless that list provides otherwise (it can then be classified under another rubric). Further exceptions, each with its own conditions, concern collection points for discarded portable batteries, reuse centres for discarded electrical equipment, and short collection campaigns for very small household appliances. Row 2.4.4 itself has no exception other than landfills for inert waste.","evidenceIds":["e4","e20","e21","e22","e23","e24","e26","e25","e27","e31"]},{"text":"Art. 64 § 1 (version from 23 January 2025) exempts covered risk-land transfers from a new orienting investigation if no risk installation was present since signature of the most recent report, or if one was present and that signature is less than one year before transfer. A new investigation is nevertheless required for a spatial mismatch (unless the land is wholly within the investigated area or comprises investigated land plus land with no past or present risk installation), a changed destination type with a lower remediation standard, a damage event since signature, or a pre-report art. 21 first paragraph 3° risk installation unless the investigation dates after 12 February 2024. The exception is for transfer under Soil Decree arts. 29, 30 and 102, not a blanket waiver of periodic duties.","evidenceIds":["e13"]},{"text":"For the one-time duty of Soil Decree art. 33bis, § 2, no new orienting soil investigation is carried out if one was already carried out on the land in the past in the context of operating the risk establishment (VLAREBO art. 64, § 3, version from 23 January 2025).","evidenceIds":["e38"]},{"text":"The owner duty of Soil Decree art. 31, § 1, 2° does not apply if OVAM, on the basis of the land file or the owner's reasoned position, finds that the following conditions are met cumulatively: the owner did not operate the risk establishments; they were operated on the land before the owner acquired it; since acquisition the owner has used the land only for private use; and, where the land was inherited, the testator met those three conditions (art. 31, § 3). The owner's reasoned request may be filed at any time but, on pain of inadmissibility, at the latest within ninety days after receiving OVAM's letter pointing out the owner's independent duty.","evidenceIds":["e42","e43"]}],"timing":[{"text":"Orienting investigation at transfer, at closure, at bankruptcy and every ten years. Soil Decree art. 31 adds a one-time investigation for some land (see below).","evidenceIds":["e2"]},{"text":"Art. 61 (version from 23 February 2017) requires the operator to undertake the first investigation at its own expense: before 31 December 2011 for operations started before 29 October 1995; before 31 December 2015 for operations started between 29 October 1995 and the decree's entry into force; for operations started after entry into force, within six years if no orienting investigation occurred in the preceding ten years, otherwise within ten years of commencement. Subsequently every ten years. These are the statutory terms; the actual due date requires the site history and other applicable provisions.","evidenceIds":["e12"]},{"text":"Mark S: in the VLAREM I list of 31 May 2015 (read in the unofficial consolidation) this row is marked 'B,S'; Annex I itself prints only the category letter. S stands for the investigation duty of Soil Decree art. 33bis for designated risk establishments that need a permit. § 1: because the exploitation begins, an orienting soil investigation is carried out on the initiative and at the expense of the operator, and the report goes to OVAM before the permit application is filed. § 2: if § 1 did not apply when the exploitation began, the operator has it carried out once, also on the operator's initiative and at the operator's expense. The explanation of S in that list, which has it led by a soil remediation expert, gives these moments: (1°) permit application filed and establishment taken into use on or after 20 September 2013: before the application is filed; (2°) application filed and establishment in use before 20 September 2013, or application filed after 6 January 2013 and before 20 September 2013 and establishment taken into use on or after 20 September 2013: before 7 January 2014; (3°) application filed before 7 January 2013 and establishment not yet in use on 20 September 2013: before it is taken into use. The later date of 7 July 2015 holds only for the rubrics listed there, and this row is not one of them. The date of 7 January 2014 has passed; the text does not say that the duty lapses for an operator who missed it. The duty of § 2 is recorded in lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674. VLAREBO art. 21, third paragraph, still refers to this duty.","evidenceIds":["e31","e34","e35","e36","e37","e32","e33","e39"]},{"text":"Soil Decree art. 31 (version 1329949, in force from 12 February 2018 until a date to be set; the archived future version 1429116, commencement unknown, has the same §§ 1 and 2): for risk land on which, according to the land information register, no orienting soil investigation has yet been carried out, an orienting soil investigation must be carried out on the initiative and at the expense of (1°) the operator, where one or more category O establishments of annex 1 whose exploitation began before 29 October 1995 are operated on it, and (2°) the owner of the risk land, where one or more annex 1 establishments whose exploitation began before 29 October 1995 were operated on it. The investigation must be carried out and its report filed with OVAM: for the operator before 31 January 2027; for the owner before 31 December 2021 if at least one of the establishments is category B, before 31 December 2023 if at least one is A and none is B, and before 31 January 2027 if all are O. The soil remediation expert who led the investigation files the report. On 24 December 2026 the 31 January 2027 terms are still running and the 2021 and 2023 terms have passed; the owner's term depends on all annex 1 establishments on the land, not only this row.","evidenceIds":["e40","e41"]}],"quantities":[{"text":"More than 10 tonnes/day or total capacity more than 25,000 tonnes. Capacities of activities of the same rubric in the same environmental-technical unit are added up.","evidenceIds":["e1","e28"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","Annex I row from version 1540429 (from 1 February 2016), with the same row, category and legend in the consolidated Annex I 1356683 (from 1 April 2019); art. 21 from version 1494946 (from 12 February 2024); earlier versions were not compared. For a construction company the record rarely applies, since temporary and mobile site establishments are excluded.","The Annex I legend does not establish a site's actual investigation deadline or whether a transfer requires a new investigation. Apply art. 61 and art. 64 § 1 on actual site history. The separate duty of Soil Decree art. 33bis is stated under timing.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. The introduction to that list says that research and development activities and the testing of new products and processes are deemed not classified under rubrics marked X, as this one is. That rule stands outside the rubric description, so whether footnote (4) applies it here is UNKNOWN.","LR5 improvement 2026-12-25: the exceptions of rubric 2 and the rule for adding up capacities were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used.","The current classification list (annex 1 of VLAREM II, version from 3 November 2026, passage p-5a21df2a304171c44103cddb) also marks this rubric 'B,S'. It governs establishments begun after 31 May 2015 (VLAREBO art. 21) and is not used for this row.","LR7 improvement 2026-12-26: the mark S with Soil Decree art. 33bis and its exemption and the one-time investigation of Soil Decree art. 31 are added."],"relationships":[{"type":"MERGED_FROM","target":"lk-e00f8af6-e41e-43e1-9533-45225bc65b26","evidenceIds":["e1","e14","e15","e16","e17"],"note":"lk-e00f8af6-e41e-43e1-9533-45225bc65b26 stated the same Annex I row 2.4.4. and category B from the consolidated Annex I 1356683; its row quotations are carried over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e13"],"note":"Start of the archived Codex Vlaanderen version of Art. 64, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-ee1a482c-c1b6-4391-9932-d61462887b58

- inputSha256: `88f3c90cd1e0353946de64f30453a246c8244ea3061b123626628b3d686a79ad`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-e037c76115c398a01b18c8e1 (context), flemish-vlarel-2010/p-21e809de639142ac5015ab75 (cited), flemish-vlarel-2010/p-9d664c85229c7e0f3cec31bc (context), flemish-vlarel-2010/p-45e8a7f3f8ff9be486288012 (context), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (cited), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (cited), flemish-vlarel-2010/p-12ac68192c4242feb91982df (context), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (cited), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (context), flemish-vlarel-2010/p-91228dfe74eae1f76ecdf5db (context), flemish-vlarel-2010/p-1c57a4c977ef2c4e79620047 (cited), flemish-vlarel-2010/p-51b97d46d0a78c39a0e3e32e (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (cited), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-5a6c960a6f4e6edeb1109b85 (context), flemish-vlarel-2010/p-e4bd613e027208511758215f (cited), flemish-vlarel-2010/p-4e9e00198ad5a2a7f8c7170b (cited), flemish-vlarel-2010/p-2bdcd3c7fe1ec29387601495 (context), flemish-vlarel-2010/p-dd21ee0031dfe004fad89eaa (cited), flemish-vlarel-2010/p-70776ac28a89af87a215d368 (context), flemish-vlarel-2010/p-3055dffbba9b9d5451d8814c (cited), flemish-vlarel-2010/p-f3fa961199e40ec881d162ff (cited), flemish-vlarel-2010/p-43c656f01510132aba3e3a4d (context), flemish-vlarel-2010/p-55aeb75fec277ebf43872f2b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a91363141e678620db90fb57 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-490876bbb803797d1105ec47 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-f42e30ce60c7f9c4057807f8 (context), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (context), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (cited), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context), flemish-vlarel-2010/p-b28a630f39ac98c06d9a1b48 (context), flemish-vlarel-2010/p-bdb3167304c98d66eb7e1e69 (cited), flemish-vlarel-2010/p-80e28e756395ad9c5ef71178 (cited), flemish-vlarel-2010/p-a503433ca2eae0bdb00a12de (context), flemish-vlarel-2010/p-46b3e575b85bf330373e3693 (context), flemish-vlarel-2010/p-af7dd40d0e5faf6aaef94a7a (cited), flemish-vlarel-2010/p-ed0c7883cb3b61c89f0314b2 (context), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-5e66257c3c50671a5a39ea76 (context), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (cited), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-ee65ef8e6b5eb45aab9672b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee1a482c-c1b6-4391-9932-d61462887b58","kind":"obligation","title":"VLAREL arts. 6, 2°, d), 17 and 32, § 2, 4° (same wording for these points before and after 1 January 2027): the fuel-oil tank technician (stookolietechnicus), the technician of VLAREM II art. 6.5.6.3, is recognised by right as a natural person holding a certificate of competence for the inspection and maintenance of fuel-oil tanks issued by a recognised training centre after the training and a passed examination, with a passed refresher course if more than five years have gone by since that examination was passed; the recognition starts when its use is reported to the competent division, the department division for recognitions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-21e809de639142ac5015ab75","versionStart":"2022-11-26","quote":"1° een natuurlijke persoon zijn;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-21e809de639142ac5015ab75","versionStart":"2022-11-26","quote":"2° in het bezit zijn van een certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, e), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/3, § 1."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-21e809de639142ac5015ab75","versionStart":"2022-11-26","quote":"Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-dc930ebbf9c2aa058e2e4f90","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-1c57a4c977ef2c4e79620047","versionStart":"2024-07-01","quote":"§3. de bevoegde afdeling kan een stookolietank die door een erkende stookolietechnicus gecontroleerd, onderhouden of buiten gebruik gesteld is als vermeld in afdeling 5.17.2, 5.17.3, 6.5.4 en 6.5.5 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-90dca65d0595dbe20a64e255","versionStart":"2027-01-01","quote":"d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-e4bd613e027208511758215f","versionStart":"2027-01-01","quote":"4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-dd21ee0031dfe004fad89eaa","versionStart":"2027-01-01","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-4e9e00198ad5a2a7f8c7170b","versionStart":"2027-01-01","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-3055dffbba9b9d5451d8814c","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-f3fa961199e40ec881d162ff","versionStart":"2027-01-01","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-490876bbb803797d1105ec47","versionStart":"2013-05-03","quote":"De erkende stookolietechnicus is een natuurlijke persoon, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-490876bbb803797d1105ec47","versionStart":"2013-05-03","quote":"Alleen de technici die krachtens de bepalingen van dit reglement zijn erkend, mogen de benaming « stookolietechnicus, in het bezit van het certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks » voeren en de taken uitvoeren die door dit reglement aan hen worden toegewezen."},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-249bc6a48b44d16b96006a10","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-bdb3167304c98d66eb7e1e69","versionStart":"2013-05-03","quote":"§ 1. Dienstverrichters die zijn gevestigd in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, en die over een aantoonbare beroepskwalificatie beschikken die in hun lidstaat of gewest toegang geeft tot het uitoefenen van het beroep van technicus, vermeld in artikel 6, 2°, zijn voor de tijdelijke en incidentele uitoefening van dat beroep vrijgesteld van het verkrijgen van een voorafgaande erkenning."},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-80e28e756395ad9c5ef71178","versionStart":"2013-05-03","quote":"§ 2. De personen, vermeld in paragraaf 1, brengen de bevoegde afdeling door middel van een schriftelijke verklaring, met daarin de gegevens over de verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid, vooraf op de hoogte van het feit dat ze de vermelde diensten gaan verrichten in het Vlaamse Gewest. Overeenkomstig artikel 7 van de EU-Richtlijn 2005/36/EG worden bij die verklaring van de volgende documenten gevoegd :\n1° een bewijs van de nationaliteit van de dienstverrichter;\n2° een attest dat de houder ervan rechtmatig in een lidstaat gevestigd is om er de werkzaamheden in kwestie uit te oefenen, en dat hem op het moment van afgifte van het attest geen beroepsuitoefeningsverbod is opgelegd, ook niet tijdelijk;\n3° een bewijs van beroepskwalificaties."},{"id":"e20","sourceId":"flemish-vlarel-2010","passageId":"p-af7dd40d0e5faf6aaef94a7a","versionStart":"2024-07-01","quote":"De erkende technicus, vermeld in artikel 6, 2°, a) , b) en d) :"},{"id":"e21","sourceId":"flemish-vlarel-2010","passageId":"p-af7dd40d0e5faf6aaef94a7a","versionStart":"2024-07-01","quote":"3° volgt vijfjaarlijks de bijscholing, vermeld in bijlage 1, hoofdstuk 3, die bij dit besluit is gevoegd, en slaagt voor de bijhorende proef. Die bijscholing wordt gevolgd in een daartoe erkend opleidingscentrum."},{"id":"e22","sourceId":"flemish-vlarel-2010","passageId":"p-af7dd40d0e5faf6aaef94a7a","versionStart":"2024-07-01","quote":"Als het certificaat van bekwaamheid, vermeld in artikel 14, 2°, artikel 15, 2°, of artikel 17, 2°, ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, moet de technicus de bijscholing, vermeld in het eerste lid, 3°, gevolgd hebben, en voor het bijhorende examen, vermeld in het eerste lid, 3°, geslaagd zijn voor hij de desbetreffende erkenning van rechtswege, vermeld in artikel 32, § 2, eerste lid, 1°, 2° en 4°, kan gebruiken."},{"id":"e23","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :\n1° als hij de bijscholing niet heeft gevolgd;\n2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.\nIn dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°."},{"id":"e24","sourceId":"flemish-vlarel-2010","passageId":"p-40af349db8ce4902ccd16f5e","versionStart":"2027-01-01","quote":"§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :\n1° als hij de bijscholing niet heeft gevolgd;\n2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.\nIn dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°."},{"id":"e25","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.\n§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt."},{"id":"e26","sourceId":"flemish-vlarel-2010","passageId":"p-92c93f871f810ae9ca235d5a","versionStart":"2027-01-01","quote":"§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.\n§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt."}],"actor":{"text":"A person who wants to act as recognised fuel-oil tank technician (stookolietechnicus) under VLAREM II art. 6.5.6.3.","evidenceIds":["e1","e8","e15"]},"action":{"text":"Be a natural person with a certificate of competence for the inspection and maintenance of fuel-oil tanks, issued by a training centre recognised under art. 6, 4°, e) after the training was followed and the examination passed; the person is then recognised by right as stookolietechnicus. Only recognised technicians may use that name and carry out the tasks that VLAREM II assigns to them, apart from the exemption of VLAREL art. 57 from prior recognition for temporary and incidental work by service providers from another EEA state or Belgian region (see exceptions). A recognised technician follows the refresher and passes its test every five years.","evidenceIds":["e2","e3","e5","e9","e16","e18","e20","e21"]},"conditions":[{"text":"If the certificate is older than five years counted from the date on which the examination was passed, the person must also prove that a refresher course was followed and its examination passed.","evidenceIds":["e4"]},{"text":"Before the recognition can be used: if the certificate is older than five years after the date of issue shown on it, the technician must first have followed the refresher of art. 40, first paragraph, 3°, and passed its examination (art. 40, last paragraph). Art. 17 counts the five years from the date of passing the examination and art. 40 from the date of issue; the text does not reconcile the two, so check both dates.","evidenceIds":["e22","e4"]},{"text":"The recognition starts on the date on which its use is reported to the competent division and the identification data of annex 19 are delivered to it.","evidenceIds":["e11","e12"]},{"text":"The competent division for this recognition is the department division competent for recognitions.","evidenceIds":["e6","e10"]},{"text":"A fuel-oil tank inspected, maintained or taken out of use by such a technician under VLAREM II sections 5.17.2, 5.17.3, 6.5.4 and 6.5.5 can at any time be subjected by the competent division to a check by an inspection body designated by that division.","evidenceIds":["e7"]}],"exceptions":[{"text":"Recognition by right does not apply to persons who do not meet the general recognition conditions of art. 8.","evidenceIds":["e13","e14"]},{"text":"Technician recognition only (VLAREL art. 57): a service provider established in another EEA state or in another Belgian region, who has a demonstrable professional qualification giving access there to the profession of technician of VLAREL art. 6, 2° (which lists the fuel-oil tank technician in d)), is exempt from obtaining prior recognition for the temporary and incidental exercise of that profession.","evidenceIds":["e18","e17","e1","e8"]},{"text":"Persons using the art. 57 exemption notify the competent department beforehand, by a written declaration, that they will provide the services in the Flemish Region. The declaration contains the data on insurance cover or similar protection for professional liability, and comes with proof of nationality, an attestation of lawful establishment in a member state for the activity and of no (even temporary) ban on practising when it is issued, and proof of professional qualifications.","evidenceIds":["e19"]}],"timing":[{"text":"The quoted points of arts. 4, 6 and 32 have the same wording in the versions until 31 December 2026 and from 1 January 2027 (only the list of categories in art. 4, § 1, 43°, a) loses the reference to art. 6, 3°).","evidenceIds":["e1","e5","e6","e8","e9","e10","e17"]},{"text":"After recognition: the technician follows the refresher every five years and passes its test (art. 40, first paragraph, 3°). The recognition lapses by operation of law if the refresher is not followed or its test is not passed in time; it can only be granted again after the refresher is followed and the examination passed (art. 55, § 2, same wording until 31 December 2026 and from 1 January 2027). It does not lapse if the competent division decides that force majeure prevented the technician, or all such holders, from following the refresher or taking the test; the division then sets a new period (art. 55, §§ 3 and 3/0). This rule is recorded in lk-97f53fc1-6bea-4407-9767-4d84a566f683.","evidenceIds":["e20","e21","e23","e24","e25","e26"]},{"text":"The written declaration under VLAREL art. 57, § 2, is made before the services are provided.","evidenceIds":["e19"]}],"limitations":["For Flie, a recognition number, certificate category or certificate date can only be stored as the company's own unvalidated data; Flie cannot confirm a recognition with the competent authority and must not present it as verified.","Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","Which fuel-oil tanks must be checked by a recognised fuel-oil tank technician, and which by an environmental expert in the discipline of containers for gases or dangerous substances (art. 6, 1°, a)), is set by VLAREM II chapters 5.17 and 6.5. Only art. 6.5.6.3 was read for this record.","Art. 32, § 1 also gives recognition by right to holders of a title found equivalent under art. 31; that route is not restated. The general recognition conditions of art. 8 (no relevant environmental conviction in the last three years, no withdrawn recognition for the same subject in the last two years) are not restated in full.","VLAREL art. 57 does not define 'temporary and incidental'; whether a given provider's activity qualifies is UNKNOWN. It exempts from obtaining the recognition; it does not say whether the provider may use the name stookolietechnicus. Art. 55 has other grounds for suspension or lapse, such as the reported end of use (§ 1) and an unpaid fee (§ 2/2), which are not restated here.","LR7 improvement 2026-12-24: evidence now cites the art. 6 version from 11 December 2026 and the versions from 1 January 2027. The refresher condition is corrected (five years counted from the date the examination was passed), and the examination, the start of the recognition, the general conditions and VLAREM II art. 6.5.6.3 are added.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","LR7 improvement 2026-12-26: the exemption of art. 57 with its prior declaration, the five-yearly refresher of art. 40 and the lapse of art. 55 are added."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e17","e2","e3","e4","e5","e6","e7","e11","e13","e15"],"note":"Start of the oldest archived version of VLAREL art. 6, the latest start among the parts stated. Arts. 4 and 32 are archived from 2 March 2025, the control rule from 1 July 2024, art. 17 from 26 November 2022 and VLAREM II art. 6.5.6.3 from 3 May 2013. Art. 55 is archived from 1 January 2025, art. 40 from 1 July 2024 and art. 57 from 3 May 2013. The rule probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"Arts. 17, 40 and 57 have no later version in the archive, and the versions of arts. 4, 6, 32 and 55 from 1 January 2027 keep the quoted points; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-0b564fa0820959decd886341 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000098)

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

### flemish-vlarebo-2007 p-e6a6b51961651870335f8bc3 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000098)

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

### flemish-vlarebo-2007 p-b294012d1bf4cfa391bfff1b (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8)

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

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-4b62adab5e717eb82d53e244 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-soil-decree-2006 p-d6f426300e5d99da503f20f1 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
...
```

### flemish-soil-decree-2006 p-5ec9643f4e6c5838931d3e99 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:
1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;
2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.
De bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM.
```

### flemish-soil-decree-2006 p-ebd4450c8c76bf131a38bf47 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:
1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;
2° voor de risicogronden, vermeld in paragraaf 1, 2° :
a) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;
b) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;
c) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027.
```

### flemish-soil-decree-2006 p-bb2dea57996875406ae9a152 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:
1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;
2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;
3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;
4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°.
De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren. De OVAM onderzoekt het gemotiveerd standpunt van de ontvankelijke aanvraag en oordeelt of de eigenaar voldoet aan de vrijstellingsvoorwaarden. De OVAM stelt de eigenaar in kennis van haar beslissing binnen een termijn van negentig dagen na ontvangst van de aanvraag.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9b269763a12d276b4dec9e91 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
§ 4. Als de eigenaar van de risicogrond vrijstelling van de bodemonderzoeksplicht heeft verkregen, gaat die vrijstelling op het moment van de overdracht van de grond van rechtswege over op de verwerver als die de risico-inrichtingen niet zelf heeft geëxploiteerd op de grond.
```

### ovam-vlarem-i-annex1-2015-05-31 p-8113e05375bbcbd57db75ac1 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8)

```text
Rubriek 33. PAPIER (papierdeeg, papier, karton en soortgelijke materialen)
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 132/199
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
33. Papier (papierdeeg, papier, karton
en soortgelijke materialen)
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
```

### ovam-vlarem-i-annex1-2015-05-31 p-5b453807cb29b27be1b4e915 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8)

```text
“bedrijvigheid” verstaan, met
uitzondering van de volgende
gebiedsaanduidingen die onder deze
categorie vallen:
- specifiek regionaal
bedrijventerrein voor kantoren;
- specifiek regionaal
bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Rubriek 33.1. Fabricage van papierpulp
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
33.1. De fabricage, in industriële 1 M,X,Yk A P J,R O,S
installaties, van papierpulp uit
hout of uit andere vezelstoffen
Rubriek 33.2. Papier- en kartonfabrieken
Rubriek Omschrijving en Klasse Bemer- Coördi- Audit jaar- Vlarebo
Subrubrieken kingen nator verslag
33.2. Papier- en kartonfabrieken:
a) Vervaardigen van
```

### ovam-vlarem-i-annex1-2015-05-31 p-024ecb87304b16e11e30d327 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8)

```text
papier met minder dan
15 % as van kraft-liner
en edele verpakkingen
en/of van tissues met
een geïnstalleerde
totale drijfkracht van:
1° a) 5 kW tot en 3 O
met 200 kW,
wanneer de
inrichting
volledig is
gelegen in een
industriegebied
b) 5 kW tot en 3 O
met 100 kW,
wanneer de
inrichting
volledig of
gedeeltelijk is
gelegen in een
```

### ovam-vlarem-i-annex1-2015-05-31 p-a66f358cc62c80676b8f3462 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8)

```text
tot en met c))
plaatsvindt
4° Permanente omlopen 1 N
voor motorvoertuigen
of motorvaartuigen
met een
geluidsemissie van
meer dan 98 dB (A),
uitgezonderd
outdoorcartings
5° Permanente race- en 1 N
testbanen voor
motorvoertuigen of
motorvaartuigen met
een oppervlakte van 5
ha of meer.
Er kan een
overlapping zijn met
andere deelrubrieken
van rubriek 32.9.
```

### flemish-vlarebo-2007 p-49187057208961b4566085e9 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8)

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

### flemish-vlarebo-2007 p-8d5f231af0e1173990f091ea (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8)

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

### flemish-vlarebo-2007 p-e0158b08939f852a6eaf211b (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8)

```text
B
2°
meer dan 25.000 ton per jaar
B
Rubriek21. KLEURSTOFFEN EN PIGMENTEN
21.1.
Inrichtingen voor het vervaardigen van natuurlijke kleurstoffen en pigmenten, met een geïnstalleerde totale drijfkracht van:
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

### flemish-vlarebo-2007 p-3581384961759967bf69ab5a (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8)

```text
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
21.2.
Inrichtingen voor het vervaardigen van kunstmatige kleurstoffen en pigmenten, met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O,I
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O,I
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
```

### flemish-soil-decree-2006 p-935bc585d513ad41f4d0e95d (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
§ 3. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 12, § 1 of § 2, kan oplopen op basis van voor dit decreet van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt.
```

### flemish-soil-decree-2006 p-c906e22c66b096a7057ac557 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
§ 1. Naar aanleiding van de aanvang van de exploitatie van de door de Vlaamse Regering aangewezen risico-inrichtingen die vergunningsplichtig zijn krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt op initiatief en op kosten van de exploitant een oriënterend bodemonderzoek uitgevoerd.
Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan wordt aan de OVAM bezorgd vóór de omgevingsvergunningsaanvraag voor de exploitatie van de risico-inrichting bij de vergunningverlenende overheid wordt ingediend.
```

### flemish-soil-decree-2006 p-f0216ae822f6264ce3f2c042 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
§ 2. Voor de risico-inrichtingen, vermeld in paragraaf 1, waarvoor op het moment van de aanvang van de exploitatie de onderzoeksplicht, vermeld in § 1, niet van toepassing was, wordt op initiatief en op kosten van de exploitant eenmalig een oriënterend bodemonderzoek uitgevoerd.
De Vlaamse Regering bepaalt voor welke van die risico-inrichtingen het oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan aan de OVAM wordt bezorgd vóór 7 januari 2014, en voor welke van die risico-inrichtingen die verplichtingen worden uitgevoerd vóór 7 juli 2015.
```

### flemish-soil-decree-2006 p-79cbabc71f7ce2357734b776 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
Als de bodemsaneringswerken handelingen, inrichtingen of activiteiten omvatten die meldings- of vergunningsplichtig zijn krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of krachtens titel IV, hoofdstuk II, van de Vlaamse Codex Ruimtelijke Ordening, geldt het conformiteitsattest als meldingsakte of omgevingsvergunning.
```

### ovam-vlarem-i-annex1-2015-05-31 p-154ee608a5e0b82c8a53b299 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
tweede niveau dient aangesteld.
N = Inrichting waarvoor overeenkomstig titel II van het VLAREM vrijstelling is verleend van de
verplichting tot aanstelling van een milieucoördinator.
Kolom 6 "Audit"
E = Inrichting waarvoor overeenkomstig titel II van het VLAREM door de vergunningverlenende
overheid een eenmalige milieuaudit kan worden opgelegd.
P = Inrichting waarvoor overeenkomstig titel II van het VLAREM door de vergunningverlenende
overheid een periodieke milieuaudit kan worden opgelegd.
Kolom 7 "Jaarverslag"
Inrichting waarvoor overeenkomstig titel II van het VLAREM een milieujaarverslag moet
J=
worden ingediend.
R = Inrichting waarvoor de exploitant op grond van de verordening nr. 166/2006 van het
Europees Parlement en de Raad van 18 januari 2006 jaarlijks moet rapporteren op basis van
metingen, berekeningen of ramingen voor de stoffen, vermeld in de verordening,
overeenkomstig de in verordening vermelde drempelwaarden.
Kolom 8 " "
Onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende
de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering
van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
```

### ovam-vlarem-i-annex1-2015-05-31 p-56cee290d9a28027087beb00 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
O= Inrichting waarvoor conform het Bodemdecreet van 27 oktober 2006 en het VLAREBO van 14
december 2007 een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A= Inrichting waarvoor conform het Bodemdecreet van 27 oktober 2006 en het VLAREBO van 14
december 2007 een oriënterend onderzoek verplicht is bij overdracht, sluiting en
faillissement, en om de twintig jaar
B= Inrichting waarvoor conform het Bodemdecreet van 27 oktober 2006 en het VLAREBO van 14
december 2007 een oriënterend onderzoek verplicht is bij overdracht, sluiting en
faillissement, en om de tien jaar
S= Inrichting waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet
van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de
milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake
milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 2/199
bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het
Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies
(geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van
een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag
ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de
```

### ovam-vlarem-i-annex1-2015-05-31 p-6e355e7879563ce5f934f198 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen
wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de
vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de
vergunningverlenende overheid werd ingediend en de inrichting in gebruik genomen
werd vóór 20 september 2013, of als het gaat om een inrichting waarvoor de
milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en
vóór 20 september 2013 werd ingediend en de inrichting in gebruik genomen wordt op of
na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend
bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is
onder een van de volgende rubrieken:
a) 2.4.1. en 2.4.2 voor activiteiten die niet vielen onder de rubrieken 2.2.4.g), 2.2.7,
2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10 zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g) 19.4.4°;
h) 20.1.3.b);
```

### ovam-vlarem-i-annex1-2015-05-31 p-de36f2c950e8477374be3ebf (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
i) 5.5. voor activiteiten betreffende productie door biologische omzetting;
j) 7.11. voor activiteiten betreffende productie door biologische omzetting;
k) 43.3. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari
2013 bij de vergunningverlenende overheid werd ingediend en de inrichting nog niet in
gebruik genomen werd op 20 september 2013: vóór de inrichting in gebruik genomen
wordt.
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
Rubriek 1.1. Raffinage, distillatie, kraken, vergassen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
1.1. Niet in rubriek 20.1.2. begrepen 1 M,X,Yk A P J,R B,S
inrichtingen voor de raffinage, voor de
distillatie, het kraken, het vergassen of
enige andere wijze van verwerking van
aardolie of aardolieproducten (Voor het
raffineren van ruwe aardolie: zie rubriek
20.1.2.)
Rubriek 1.2. Opslagplaats voor aardpek, teer, asfalt, pek > 5.000 kg
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar-
```

### ovam-vlarem-i-annex1-2015-05-31 p-1cb9e8389b55678beb1987a4 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
Vlarebo
kingen nator verslag
1.2. Opslagplaats voor aardpek, teer, asfalt, 2 A
pek en dergelijke stoffen van meer dan
5.000 kg
Uitzondering : de tijdelijke opslag op een
bouwplaats is niet ingedeeld.
Rubriek 1.3. Commerciële winning van aardolie
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
1.3. Commerciële winning van aardolie 1 E,N A P J B
wanneer de gewonnen hoeveelheid meer
dan 500 ton aardolie per dag bedraagt
Rubriek 1.4. Opslag van aardolie, petrochemische of chemische producten
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 3/199
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
1.4. Installaties voor de opslag van aardolie, 1 A P J B
petrochemische of chemische producten
```

### flemish-vlarebo-2007 p-3f2d99b657b6a45f74ca1c09 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
§ 2. ...
```

### flemish-vlarebo-2007 p-626b95a9c550efcb30e39df0 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
§ 3. Voor de onderzoeksplicht, vermeld in artikel 33bis, § 2, van het Bodemdecreet, wordt geen nieuw oriënterend bodemonderzoek uitgevoerd als in het kader van de exploitatie van de risico-inrichting op de grond in het verleden al een oriënterend bodemonderzoek is uitgevoerd.
```

### flemish-vlarebo-2007 p-2ca687835df7a3441098758f (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
De OVAM brengt de eigenaars en gebruikers van de gronden waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren binnen een termijn van veertien dagen na ontvangst van het bodemsaneringsproject op de hoogte dat een ontvankelijk en volledig bodemsaneringsproject bij de OVAM werd ingediend.
In de kennisgeving vermeldt de OVAM dat ze de mogelijkheid hebben om :
1° kennis te nemen van het bodemsaneringsproject op de zetel van de OVAM, en bij de diensten van de gemeente als de bodemsaneringswerken inrichtingen omvatten die vergunningsplichtig zijn krachtens het decreet betreffende de omgevingsvergunning;
2° bezwaren of opmerkingen op het bodemsaneringsproject bij brief aan de OVAM mee te delen binnen een termijn van dertig dagen na ontvangst van die kennisgeving.
Als de grond waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren een mede-eigendom als vermeld in artikel 3.84 van het Burgerlijk Wetboek betreft, doet de OVAM de kennisgeving, in afwijking van het eerste lid, alleen aan de vereniging van mede-eigenaars. De vereniging van mede-eigenaars brengt de eigenaars en gebruikers van die mede-eigendom op de hoogte van de kennisgeving van de OVAM binnen een termijn van tien dagen na ontvangst ervan.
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

### flemish-vlarebo-2007 p-4c26cbbf4b8071721c8ef43e (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-7016b71a-2f4a-42a2-af92-000000000098)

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

### flemish-vlarebo-2007 p-e4eade3c2e83b957d11b808d (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-7016b71a-2f4a-42a2-af92-000000000098)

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

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098)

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

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
Bijlage II
```

### ovam-vlarem-i-annex1-2015-05-31 p-3a895d9d7bda447c0bc8624b (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### ovam-vlarem-i-annex1-2015-05-31 p-565e0ef37d511bcb2e0adaef (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
b) door indompeling, in baden
met een vloeibaar metaal
(verzinken, vertinnen, enz.)
en met een gezamenlijk
inhoudsvermogen van de
baden en de spoelbaden :
1° 10 l tot en met 300 l 3
2° meer dan 300 l tot en 2 B
met 5.000 l
3° meer dan 5.000 l 1 B
Er kan overlapping zijn tussen
a) en b).
29.5.7. Ontvetten van metalen of
voorwerpen van metaal door
middel van:
Opmerkingen:
De inrichtingen voor het
ontvetten van metalen of
voorwerpen uit metaal met
organische oplosmiddelen,
```

### ovam-vlarem-i-annex1-2015-05-31 p-9f103f083f4f5511ae688ffd (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
vallend onder de toepassing van
rubriek 15.5 en rubriek 19.8,
zijn niet ingedeeld in
onderhavige rubriek.
De in deze rubriek vermelde
gebieden betreffen de gebieden
zoals bepaald door de
stedenbouwkundige
voorschriften van een
goedgekeurd plan van aanleg,
een ruimtelijk uitvoeringsplan of
een behoorlijk vergunde, niet
vervallen
verkavelingsvergunning.
1° gehalogeneerde
oplosmiddelen of
oplosmiddelen met een
vlampunt tot en met 55° C
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 119/199
```

### ovam-vlarem-i-annex1-2015-05-31 p-626b9b8c9e23efdcd0881c59 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
met een totaal
inhoudsvermogen van de
baden en de spoelbaden of
van de opvangrecipiënten
voor de opvang van de
gebruikte chemicaliën als
niet gebruikgemaakt wordt
van behandelingsbaden en
spoelbaden, van:
a) 1) 10 l tot en met 3 O
1.000 l, wanneer de
inrichting volledig is
gelegen in een
industriegebied
2) 10 l tot en met 300 3 O
l, wanneer de
inrichting volledig of
gedeeltelijk is
gelegen in een
gebied ander dan
```

### ovam-vlarem-i-annex1-2015-05-31 p-7da4c5088106141503cb3b75 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
15.4. Niet-huishoudelijke inrichtingen
voor het wassen van voertuigen en
hun aanhangwagens, andere dan
deze bedoeld in rubriek 15.5:
1° volledig gelegen in een 3
industriegebied
2° volledig of gedeeltelijk gelegen
in een gebied ander dan het
sub 1° vermelde
industriegebied, waarin:
a) minder dan 10 voertuigen 3
en hun aanhangwagens per
dag worden gewassen
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 60/199
b) 10 en meer voertuigen en 2
hun aanhangwagens per
dag worden gewassen
```

### ovam-vlarem-i-annex1-2015-05-31 p-c7229b4b8a49cfd7132d585f (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Rubriek 15.5. Standaardgarages en -carrosseriebedrijven
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
15.5. STANDAARDGARAGES EN - 3 A
CAROSSERIEBEDRIJVEN
Garages en/of carrosseriebedrijven die:
1° ten minste één of meer van de
volgende onderdelen omvatten:
a) werkplaatsen voor het nazicht, het
herstellen en het onderhouden van
motorvoertuigen (al of niet met
inbegrip van
carrosseriewerkzaamheden) met
gebruik van maximum 4
schouwputten of hefbruggen,
wanneer volledig of gedeeltelijk
gelegen in een gebied ander dan
industriegebied, respectievelijk
maximum 10 schouwputten of
hefbruggen, wanneer volledig
```

### ovam-vlarem-i-annex1-2015-05-31 p-2ebd3a08a1626ef4de84cc50 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
gelegen in industriegebied
b) installaties voor het mechanisch,
pneumatisch of elektrostatisch
aanbrengen van
bedekkingsmiddelen waarmee
enkel producten voor het
overspuiten van voertuigen
worden aangebracht met een
maximaal gehalte aan vluchtige
organische stoffen, zoals conform
de EG-richtlijn 2004/42/EG
bepaald in bijlage 2B van het
koninklijk besluit van 7 oktober
2005 inzake de reductie van het
gehalte aan vluchtige organische
stoffen in bepaalde verven en
vernissen en in producten voor het
overspuiten van voertuigen (zie B
van voetnota onder rubriek 4.3,
b)), met een geïnstalleerde totale
```

### ovam-vlarem-i-annex1-2015-05-31 p-d4f546441660eb8b76cc7482 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
gebied ander dan
industriegebied:
a) meer dan 20 ton tot en met 3
100 ton of meer dan 40 tot
en met 200 m³ in een
lokaal
b) meer dan 100 ton tot en 3
met 400 ton of meer dan
200 m³ tot en met 800 m³
in open lucht
3° a) meer dan 200 ton of 400 2 T
m³ in een lokaal of 800 ton
of 1.600 m³ in open lucht,
wanneer de inrichting
volledig is gelegen in een
industriegebied
b) meer dan 100 ton of 200 2 T
m³ in een lokaal of 400 ton
of 800 m³ in open lucht,
wanneer de inrichting
```

### ovam-vlarem-i-annex1-2015-05-31 p-1d732ba02e9abf6219d0ab9d (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
volledig of gedeeltelijk is
gelegen in een gebied
ander dan industriegebied
Rubriek 19.7. Houtvezelplaat- spaanderplaat-, duplex-, triplex- en multiplexfabrieken met een
productiecapaciteit van 200 ton en meer
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi Audit jaar- Vlarebo
kingen -nator verslag
19.7. Houtvezelplaat- spaanderplaat-, 1 B
duplex-, triplex- en
multiplexfabrieken met een
productiecapaciteit van 200 ton per
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 82/199
dag en meer.
Er kan overlapping zijn met een of
meer subrubrieken van rubriek 19.
Rubriek 19.8. Standaardhoutbewerkingsbedrijven
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi Audit jaar- Vlarebo
kingen -nator verslag
19.8 STANDAARDHOUTBEWERKINGSBEDRIJVEN 3
```

### ovam-vlarem-i-annex1-2015-05-31 p-02cb8472bd944976513769f4 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Houtbewerkingsbedrijven die:
1° ten minste één of meer van de
volgende onderdelen omvatten:
a) werkplaatsen voor het mechanisch
behandelen en het vervaardigen
van artikelen van hout e.d. met een
geïnstalleerde totale drijfkracht van
5 kW tot en met 100 kW, wanneer
volledig of gedeeltelijk gelegen in
gebied ander dan industriegebied,
respectievelijk van 5 kW tot en met
200 kW wanneer volledig gelegen in
industriegebied
b) installaties voor houtverduurzaming
met een jaarlijks
oplosmiddelenverbruik van
maximum 25 ton met:
producten met minder dan 150 g
VOS/l op emulsie- of dispersiebasis
door instrijken/indompeling of
```

### ovam-vlarem-i-annex1-2015-05-31 p-59e918ff339cca14bf8ab17c (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### ovam-vlarem-i-annex1-2015-05-31 p-47fb6ee60e565957fb295137 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### ovam-vlarem-i-annex1-2015-05-31 p-2bc3e3075fb363b8476392d4 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### ovam-vlarem-i-annex1-2015-05-31 p-e546fcdf8658f22961f599b0 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### ovam-vlarem-i-annex1-2015-05-31 p-b07a67014297a069141cbec8 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### ovam-vlarem-i-annex1-2015-05-31 p-32e8e269fcec1c46d814ef2a (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
VLAREM I + bijlage(n)
Besluit van de Vlaamse regering van 6 februari 1991 houdende
vaststelling van het vlaams reglement betreffende de
milieuvergunning
Bijlage 1 Lijst van als hinderlijk beschouwde inrichtingen
Tot vaststelling, overeenkomstig het bedoelde in artikel 3 van het decreet van 28 juni 1985
betreffende de milieuvergunning, bij welke van de drie klassen van inrichtingen zij worden ingedeeld,
naargelang van de graad waarin zij geacht worden belastend te zijn voor de mens en het leefmilieu.
De in onderhavige lijst opgenomen inrichtingen worden als hinderlijk ingedeeld in de klasse,
aangegeven in de derde kolom van de tabel van de hierna vermelde lijst.
De in de indelingslijst genoemde drempelwaarden hebben in het algemeen betrekking op de
productiecapaciteit of op het vermogen. Wanneer een exploitant in dezelfde inrichting of op dezelfde
plaats verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de
activiteiten bij elkaar opgeteld.
Wanneer een inrichting onder de toepassing valt van verschillende indelingsrubrieken behorend tot
verschillende klassen, geldt voor deze inrichting de procedure van de hoogste klasse.
Met behoud van de toepassing van de definities van dit besluit zijn tevens de definities, vermeld in
```

### ovam-vlarem-i-annex1-2015-05-31 p-f8733665d77f00650eaae5ba (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
artikel 1.1.2 van titel II van het VLAREM van toepassing.
Onderzoeksactiviteiten, ontwikkelingsactiviteiten of het testen van nieuwe producten en processen
worden geacht niet ingedeeld te zijn:
1° onder een rubriek met de vermelding X of Y;
2° onder de rubriek 59.";
VERKLARING VAN DE SYMBOLEN AANGEGEVEN IN DE KOLOMMEN 4 TOT EN MET 8:
Kolom 4 "bemerkingen"
A = inrichting van klasse 2 waarvoor de overheidsorganen, vermeld in artikel 20, §1, 1° en 2°,
van titel I van het VLAREM, advies verstrekken.
E = Inrichting waarvoor het Vlaams Energieagentschap advies verstrekt.
G = Inrichting waarvoor de afdeling van het Agentschap Zorg en Gezondheid, bevoegd voor het
toezicht volksgezondheid, advies verstrekt.
M = Inrichting waarvoor de afdeling van de Vlaame Milieumaatschappij, bevoegd voor het lozen
van afvalwater en de emissie van afvalgassen in de atmosfeer, advies verstrekt.
O = Inrichting waarvoor de Openbare Vlaamse Afvalstoffenmaatschappij advies verstrekt.
T = Inrichting waarvoor een tijdelijke vergunning kan worden verkregen.
W = Inrichting waarvoor de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor
grondwater advies verstrekt.
N = Inrichting waarvoor de afdeling, bevoegd voor natuurlijke rijkdommen, advies verstrekt.
X = Inrichting als vermeld in artikel 1, 16°, van titel I van het VLAREM en als vermeld in
```

### flemish-vlarebo-2007 p-92db4e3b25536d257e3fc1bf (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 50. ZOUT (strooizout)
50. Opslagplaatsen van strooizout, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 20 ton A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-99e973e7180e48e80a4900cf (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 52. LOZINGEN IN GRONDWATER
52.1 Binnen de waterwingebieden en beschermingszones
52.1.1. Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:
2° indirecte lozing van bedrijfsafvalwater in grondwater O
3° niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben A
52.1.2. Binnen de beschermingszones type III: niet-elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II A
52.2. Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:
Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:
2° indirecte lozing van bedrijfsafvalwater in grondwater O
3° niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-cf0b7b9f6252e91e27aeb1ba (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 57. VLIEGVELDEN
57.1. Terreinen voor vliegvelden met een start- en landingsbaan:
Voor de toepassing van deze rubriek wordt onder vliegvelden verstaan de vliegvelden die beantwoorden aan de definitie van het Verdrag van Chicago van 1944 tot oprichting van de Internationale burgerlucht-vaartorganisatie (bijlage 14 begrip “aerodrome”)
1° minder dan 800 meter A
2° ten minste 800 meter A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-bfdf4b4ceb02273c4f8ed5d6 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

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

### flemish-vlarebo-2007 p-22816d4edede6200c82a2a4e (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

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

### flemish-vlarebo-2007 p-c81a2455c3fa037b4d5e4138 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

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

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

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

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-soil-decree-2006 p-c384dca2577112959bf4efd0 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§ 4. Voorzorgsmaatregelen worden uitgevoerd onder leiding van een bodemsaneringsdeskundige.
```

### flemish-soil-decree-2006 p-1525021332a20f911ba28f64 (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten.
De verbintenis tot uitvoering van een bodemonderzoek, bodemsanering en eventuele nazorg die in het kader van een overeenkomst met toepassing van het eerste lid wordt aangegaan, moet worden uitgevoerd conform de voorwaarden en de termijn van de voormelde overeenkomst.
```

### flemish-soil-decree-2006 p-7c94da8cc001eb7a90ac2eec (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd:
1° in dat privatieve deel is of was een risico-inrichting gevestigd;
2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel.
Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of desgevallend de gemandateerde.
```

### flemish-soil-decree-2006 p-efab74f12874401c32b08165 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
...
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
In dit decreet wordt verstaan onder :
1° bodem : vaste deel van de aarde met inbegrip van het grondwater, en de andere bestanddelen en organismen die er zich in bevinden;
2° waterbodem : waterbodem, zoals gedefinieerd in het decreet van 18 juli 2003 betreffende het integraal waterbeleid;
3° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
4° bodemverontreiniging : aanwezigheid van stoffen of organismen, veroorzaakt door menselijke activiteiten, op of in de bodem of opstallen, die de kwaliteit van de bodem op rechtstreekse of onrechtstreekse wijze nadelig beïnvloeden of kunnen beïnvloeden;
5° ernstige bodemverontreiniging : bodemverontreiniging die een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu.
Bij de evaluatie van de ernst van de bodemverontreiniging wordt in concreto rekening gehouden met :
a) de kenmerken, functies, bestemmingen en eigenschappen van de bodem;
b) de aard en de concentratie van de verontreinigingsfactoren;
c) de mogelijkheid op verspreiding van de verontreinigingsfactoren;
6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;
7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;
8° gemengde bodemverontreiniging : bodemverontreiniging die tot stand gekomen is gedeeltelijk voor 29 oktober 1995 en gedeeltelijk na 28 oktober 1995;
9° grond : de bodem of de opstallen die zich op of in de bodem bevinden, met uitzondering van de opstallen die door de Vlaamse Regering worden bepaald;
10° verontreinigde gronden : gronden waar de bodemverontreiniging tot stand kwam en gronden waar de verontreinigende stoffen of organismen zich hebben verspreid of waar de bodemverontreiniging schadelijke gevolgen heeft;
11° grond waar de bodemverontreiniging tot stand kwam : grond waar een emissie plaatsvindt of heeft plaatsgevonden die rechtstreeks of onrechtstreeks de bodem heeft verontreinigd;
12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;
13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;
14° risico-inrichtingen : fabrieken, werkplaatsen, opslagplaatsen, machines, installaties, toestellen en handelingen die een verhoogd risico op bodemverontreiniging kunnen inhouden en die voorkomen op een lijst die de Vlaamse Regering opstelt;
15° site : verzameling van verontreinigde gronden of potentieel verontreinigde gronden, vastgesteld krachtens dit decreet;
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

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

### flemish-vlarebo-2007 p-5cade6f85b76336e5eb0d9e0 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
Met behoud van de toepassing van artikel 76 van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019, kan de OVAM in de volgende gevallen de uitbetaalde cofinanciering geheel of gedeeltelijk terugvorderen:
1° bij vaststelling dat de cofinanciering uitbetaald is op basis van onjuiste of onvolledige gegevens, opgenomen in de aanvraag tot cofinanciering;
2° bij vaststelling dat de bepalingen, vastgesteld bij of krachtens het Bodemdecreet, niet zijn nageleefd bij de uitvoering van het beschrijvend bodemonderzoek.
In geval van terugvordering wordt de Europese referentievoet voor terugvordering van onrechtmatig verleende staatssteun toegepast.
```

### flemish-vlarebo-2007 p-7070783f5b21753df632941f (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :
1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;
2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.
In de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :
1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :
a) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;
b) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;
2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;
3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;
4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.
Het nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet.
```

### flemish-soil-decree-2006 p-5a965ced4a7aaf553ada727d (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
De bepalingen van dit decreet treden in werking op de data, die door de Vlaamse Regering worden bepaald.
```

### flemish-soil-decree-2006 p-495fa598aba771ad91d1021b (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond.
```

### flemish-soil-decree-2006 p-c13248e9a4fbf00dc1a55fb1 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Als bodemverontreiniging kan worden behandeld door bodemsaneringswerken die maximaal hon-derdtachtig dagen in beslag nemen en slechts een beperkte impact hebben op mens en milieu, kan in plaats van een bodemsaneringsproject een beperkt bodemsaneringsproject worden opgesteld, op voorwaarde dat de eigenaars en gebruikers van de gronden waarop bodemsaneringswerken zullen plaatsvinden die noodzakelijk zijn om het beperkt bodemsaneringsproject uit te voeren zich schriftelijk akkoord verklaren met de uitvoering van de bodemsaneringswerken. De beperkte impact kan nader omschreven worden in de standaardprocedure, vermeld in artikelen 57 en 47, § 2.
```

### flemish-soil-decree-2006 p-588b4b5b6e80eff19d825e68 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
...
```

### flemish-soil-decree-2006 p-409966f54ae2115b642d6c8b (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond.
```

### flemish-soil-decree-2006 p-1bf364c815944e0491f4cc2e (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-c4bee0f9e7e53cc4cea14e48 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging ondergaat, de voorwaarden voor nieuwe installaties.
Art. Toelichting (vanaf 2026-11-03)
BIJLAGE 1.
INDELINGSLIJST
Lijst, vastgesteld overeenkomstig artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die bestaat uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten waarvan de exploitatie ernstige risico’s of hinder voor de mens en het milieu kunnen inhouden.
De inrichtingen en activiteiten die opgenomen zijn in deze lijst, worden als hinderlijk ingedeeld in drie klassen, aangegeven in de derde kolom van de onderstaande tabel. De inrichtingen of activiteiten van de eerste klasse brengen de grootste risico’s of hinder mee. De inrichtingen of activiteiten van de derde klasse brengen de minste risico’s of hinder mee.
De drempelwaarden, vermeld in de indelingslijst, hebben in het algemeen betrekking op de productiecapaciteit of op het vermogen. Als een exploitant in dezelfde ingedeelde inrichting of activiteit op een bepaalde locatie verscheidene inrichtingen of activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de inrichtingen of activiteiten bij elkaar opgeteld.
Onderzoeksactiviteiten, ontwikkelingsactiviteiten of het testen van nieuwe producten en processen worden geacht niet ingedeeld te zijn:
1° onder een rubriek met de vermelding X of Y;
2° onder de rubriek 59.
Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 7:
Kolom 4 "opmerkingen"
E =inrichtingof activiteit waarvoor het Vlaams Energie- en Klimaatagentschap advies verstrekt
G = inrichting of activiteit waarvoor het Departement Zorg, advies verstrekt
M = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering over het afvalwater of voor advisering over lucht, advies verstrekt
O = inrichting of activiteit waarvoor de Openbare Vlaamse Afvalstoffenmaatschappij advies verstrekt
T = inrichting of activiteit waarvoor een tijdelijke vergunning kan worden verkregen
W = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering grondwater, advies verstrekt
N = inrichting of activiteit waarvoor de afdeling, bevoegd voor natuurlijke rijkdommen, advies verstrekt
X = GPBV-installatie als vermeld in artikel 5.1.1, 6°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
```

### flemish-vlarem-ii-1995 p-37b7a3974f7eb33e52dd0c1d (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Y = een BKG-installatie als vermeld in artikel 49, tweede lid, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Als blijkt dat een Y-rubriek van toepassing is, behoren alle eenheden waarin brandstoffen worden verbrand, met uitzondering van eenheden voor de verbranding van gevaarlijke afvalstoffen of stedelijk afval, tot de BKG-installatie. Onder verbranden wordt het oxideren van brandstoffen, ongeacht de wijze waarop de warmte, de elektrische of de mechanische energie die tijdens dat proces vrijkomt wordt gebruikt, en andere rechtstreeks daarmee verband houdende activiteiten, met inbegrip van rookgasreiniging, verstaan.
De subindexen hebben betrekking op het soort broeikasgas waarvoor de verplichtingen, vermeld in titel II van het VLAREM, gelden:
a) Yk heeft betrekking op de emissies van koolstofdioxide (CO2);
b) Ym heeft betrekking op de emissies van methaan (CH4);
c) Yd heeft betrekking op de emissies van distikstofoxide (N2O);
d) Yf heeft betrekking op de emissies van fluorkoolwaterstoffen (HFK’s);
e) Yp heeft betrekking op de emissies van perfluorkoolstoffen (PFK’s);
f) Yz heeft betrekking op de emissies van zwavelhexafluoride (SF6).
Installaties waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad , worden geacht niet ingedeeld te zijn met de vermelding Y. Het voldoen aan deze criteria wordt aangetoond door een bewijs van duurzaamheid als vermeld in artikel 4.10.1.5, §2bis, eerste lid, of voor biomassa die wordt gebruikt van 1 januari 2026 tot en met 31 december 2026 als vermeld in artikel 4.10.1.5, §2bis, tweede lid.
Rubrieken, aangeduid met de letter Y, kunnen overlappen met andere rubrieken.
Als het totale nominaal thermisch ingangsvermogen van een installatie wordt berekend met betrekking tot een rubriek die aangeduid is met de vermelding Y, wordt het nominaal thermisch ingangsvermogen van alle technische eenheden die deel uitmaken van de installatie en waarin brandstoffen worden verbrand, bij elkaar opgeteld. Die eenheden kunnen onder andere alle soorten stook- of verwarmingsketels, branders, turbines, verwarmingstoestellen, (smelt)ovens, verbrandingsovens, gloeiovens, draai- of keramiekovens, droog- en bakovens, drogers, motoren, brandstofcellen, chemische looping-verbrandingseenheden, fakkels en thermische of katalytische naverbranders omvatten. Eenheden met een nominaal thermisch ingangsvermogen van minder dan 3 MW en eenheden waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, worden bij de berekening buiten beschouwing gelaten.
Biomassa wordt onder deze hoofding steeds geïnterpreteerd als biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad.
Kolom 5 "coördinator"
A = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het eerste niveau moet worden aangesteld
B = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het tweede niveau moet worden aangesteld
N = inrichting of activiteit waarvoor overeenkomstig dit besluit vrijstelling is verleend van de verplichting tot aanstelling van een milieucoördinator
Kolom 6 "milieubeheersystemen"
M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor
M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen
Kolom 7 “VLAREBO”
```

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar
B = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar
S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:
a) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g)19.4.4°;
h) 20.1.3.b);
i) 5.5 voor activiteiten betreffende productie door biologische omzetting;
j) 7.11 voor activiteiten betreffende productie door biologische omzetting;
k) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt.
A*= inrichting of activiteit waarvoor:
```

### ovam-vlarem-i-annex1-2015-05-31 p-72e5a738b91f4b82d9fff046 (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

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

### ovam-vlarem-i-annex1-2015-05-31 p-bff8c138a6da30620272ba66 (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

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

### ovam-vlarem-i-annex1-2015-05-31 p-ad332716d4b93dac7d5e1cde (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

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

### ovam-vlarem-i-annex1-2015-05-31 p-7dd1b69084909f67a562d6d5 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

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

### ovam-vlarem-i-annex1-2015-05-31 p-9d6301d1a7c3f48fb1806d55 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
4° inrichtingen voor activiteiten 1 G A P J
van maximaal risiconiveau 4
Rubriek 51.2. Pathogene organismen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
51.2 Pathogene organismen
Andere inrichtingen dan bedoeld
in rubriek 51.1 voor activiteiten
waarbij doelbewust pathogene
organismen worden gekweekt,
opgeslagen, getransporteerd,
vernietigd, verwijderd of
anderszins gebruikt :
1° inrichtingen voor activiteiten 1 G N
van maximaal risiconiveau
2;
2° inrichtingen voor activiteiten 1 G A P J
van maximaal risiconiveau
3;
3° inrichtingen voor activiteiten 1 G A P J
```

### flemish-soil-decree-2006 p-6b82063272e8429464dca946 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
In de volgende gevallen moet voor een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek, een oriënterend bodemonderzoek worden uitgevoerd op initiatief en op kosten van de vereniging van mede-eigenaars voor 31 december 2014 :
1° voor de vestiging van de gedwongen mede-eigendom was een risico-inrichting gevestigd op de grond waarop de gedwongen mede-eigendom gevestigd is;
2° in de gemeenschappelijke delen was een risico-inrichting gevestigd die bestemd was ten behoeve van de gedwongen mede-eigendom.
Bij afwezigheid van een vereniging van mede-eigenaars wordt het oriënterend bodemonderzoek uitgevoerd op initiatief en op kosten van de mede-eigenaars.
```

### flemish-soil-decree-2006 p-1cc6f670adecf049a59f2ce5 (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§ 1. Risicogronden kunnen slechts overgedragen worden als er vooraf een orienterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd.
In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek. Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht.
De eigenaar van de risicogrond die een vrijstelling van de bodemonderzoeksplicht, vermeld in artikel 31, § 1, heeft verkregen, is van rechtswege vrijgesteld van de onderzoeksplicht, vermeld in het eerste lid en artikel 29, als sedert de vrijstellingsbeslissing op de risicogrond geen risico-inrichtingen zijn geëxploiteerd.
```

### flemish-soil-decree-2006 p-92dd74a43c0e9dfe587778da (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§ 2. Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30.
```

### flemish-vlarebo-2007 p-2a96ffdefbe9e7699cec3bda (context by lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
b) 1.000 ton tot en met 25.000 ton mest B
c) meer dan 25.000 ton mest B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-b64933fbc3944967935420ba (cited by lk-7016b71a-2f4a-42a2-af92-000000000098)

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

### flemish-vlarebo-2007 p-88fa5f212359d51c074da825 (context by lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### ovam-vlarem-i-annex1-2015-05-31 p-93d1a68df03e0306c6f23ba9 (context by lk-7016b71a-2f4a-42a2-af92-000000000098)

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

### ovam-vlarem-i-annex1-2015-05-31 p-63ca356359262872fe45ece6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000098)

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

### ovam-vlarem-i-annex1-2015-05-31 p-7b4c67975fe0f4e51a8c794f (context by lk-7016b71a-2f4a-42a2-af92-000000000098)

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

### ovam-vlarem-i-annex1-2015-05-31 p-4cbfe60a295610a28dcbfec5 (context by lk-7016b71a-2f4a-42a2-af92-000000000098)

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

### ovam-vlarem-i-annex1-2015-05-31 p-be255456f6295b7ea5c6376a (cited by lk-7016b71a-2f4a-42a2-af92-000000000098)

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

### ovam-vlarem-i-annex1-2015-05-31 p-d5f318fc106d515db96d1d75 (context by lk-7016b71a-2f4a-42a2-af92-000000000098)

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

### flemish-vlarebo-2007 p-864ee21f1c7656767cdd93b1 (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
a) monostortplaatsen voor baggerspecie en/of ruimingsspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur A, I
c) opslag van sub a) bedoelde baggerspecie en/of ruimingsspecie in afwachting van behandeling A, I
d) mechanische, fysisch-chemische en/of biologische behandeling van sub a) bedoelde baggerspecie en/of ruimingsspecie A, I
2.3.9. Installaties voor de verwijdering van niet-gevaarlijke afvalstoffen, met een capaciteit van meer dan 50 ton per dag, met uitzondering van de installaties, vermeld in 2.4.3, a), i en ii. A
2.3.11. Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:
a) geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval; A, I
b) een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd; A, I
2.4. Afvalbeheer in het kader van industriële emissies
2.4.1. De verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten:
a) biologische behandeling;
b) fysisch-chemische behandeling;
c) mengen of vermengen voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
d) herverpakking voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
e) terugwinning/regeneratie van oplosmiddelen;
f) recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen;
g) regeneratie van zuren of basen;
h) terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan;
i) terugwinning van bestanddelen uit katalysatoren;
j) herraffinage van olie en ander hergebruik van olie;
k) opslag in waterbekkens.
```

### flemish-vlarebo-2007 p-3a3cdf867b23d11a83f77919 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-69d966f71da0e8828495b495 (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-2a3db7343f2b9138aa331d20 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen A
c) niet gevaarlijke afvalstoffen bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw en sloopafval, met een opslagcapaciteit van:
1° maximaal 100 ton A
2° meer dan 100 ton B
d) andere niet gevaarlijke afvalstoffen, met een opslagcapaciteit van :
1° maximaal 100 ton A
2° meer dan 100 ton A
e) gevaarlijke afvalstoffen, uitgezonderd de in subrubriek 2.2.1, b) ingedeelde inrichtingen, met een opslagcapaciteit van:
2° meer dan 1 ton voor afvalstoffen andere dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B
3° meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B
2.2.2. Opslag en mechanische behandeling van:
a) inerte afvalstoffen, met een opslagcapaciteit van:
1° maximaal 1.000 m³ A
2° meer dan 1.000 m³ A
b) niet gevaarlijke afvalstoffen uit 2.2.1.c., met een opslagcapaciteit van:
1° maximaal 100 ton A
2° meer dan 100 ton B
c) niet gevaarlijk schroot, met een opslagcapaciteit van:
1° maximaal 10 ton O
2° meer dan 10 ton tot en met 100 ton A
```

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-65bea184d5d14c0141525a99 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-6c42be50ae432ae1e943743f (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-068d7820ee369a04e469000a (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-b1f580e7776e7b703968adb6 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
g) waterzuiveringsslib A
2.3.5. Opslag en reiniging van metalen recipiënten door uitbranden B
2.3.6. Stortplaatsen, andere dan die vermeld in rubriek 2.3.7, van:
Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voorzover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem, mergel en grindafzettingen) is geen stortactiviteit0
a) Categorie 3: stortplaats voor inerte afvalstoffen
1) stortplaats voor inerte afvalstoffen A, I
2) monostortplaats voor inerte afvalstoffen A, I
b) Categorie 2: stortplaats voor niet gevaarlijke afvalstoffen
1) stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval B, I
2) stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen B, I
3) stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte B, I
4) monostortplaats voor niet-gevaarlijke afvalstoffen, andere dan inerte afvalstoffen B, I
5) stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet gevaarlijk afval (criteria: zie afdeling 5.2.4 van titel II van het VLAREM) B, I
6) stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bij voorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de onder 5° vermelde niet gevaarlijke afvalstoffen, en die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van titel II van het VLAREM); die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet gevaarlijke afvalstoffen bestemd zijn B, I
c) Categorie 1: stortplaats voor gevaarlijke afvalstoffen
1) stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van titel II van het VLAREM) B, I
2) monostortplaats voor gevaarlijke afvalstoffen B, I
3) monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B, I
4) Ondergrondse opslagplaats voor gevaarlijke afvalstoffen B, I
2.3.7. Opslag, behandeling en verwijdering van baggerspecie met uitzondering van het ter plaatse uitspreiden van niet-verontreinigde ruimingsspecie
```

### ovam-vlarem-i-annex1-2015-05-31 p-e8927e5b7f1f2065c06f7b6a (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
februari 2012 tot vaststelling van het
Vlaams reglement betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen als
gevaarlijke afvalstoffen zijn gedefinieerd.
Niet gevaarlijke afvalstoffen zijn alle
afvalstoffen die overeenkomstig het
besluit van de Vlaamse Regering van 17
februari 2012 tot vaststelling van het
Vlaams reglement betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen niet
als gevaarlijke afvalstoffen zijn
gedefinieerd.
Voor de begrippen verwijdering en
nuttige toepassing gelden de definities
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 4/199
van hetbesluit van de Vlaamse Regering
van 17 februari 2012 tot vaststelling van
```

### ovam-vlarem-i-annex1-2015-05-31 p-c071c72be889963d6d2cd669 (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
het Vlaams reglement betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen.
[...]
Uitzonderingen:
De voorlopige opslag en het demonteren,
klieven, knippen, persen en / of zagen
van afvalstoffen op de plaats van de
productie, voorafgaand aan elke
inzameling, zijn geen inrichtingen voor
het verwerken van afvalstoffen indien de
opslag en de mechanische behandeling
gebeuren in functie van een
georganiseerde afvoer van afvalstoffen,
tenzij anders bepaald in deze bijlage.
De opslag van afvalstoffen die ontstaan
uit de aanvaardingsplicht of
terugnameplicht of de vrijwillige
terugname van stoffen, is geen inrichting
voor de verwerking van afvalstoffen
```

### ovam-vlarem-i-annex1-2015-05-31 p-b39f9caca83ab5eeea53d686 (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
indien aan beide volgende voorwaarden is
voldaan :
de opslag gebeurt bij de
eindverkoper, tussenhandelaar,
producent of invoerder van de
stoffen;
de opslag gebeurt in functie van
een georganiseerde regelmatige
afvoer van de afvalstoffen, tenzij
anders bepaald in deze bijlage.
Deze opslag kan wel ingedeeld zijn
volgens een andere rubriek.
De opslag van afgedankte draagbare
batterijen, zoals gedefinieerd in het
besluit van de Vlaamse Regering van 17
februari 2012 tot vaststelling van het
Vlaams reglement betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen, op
een inzamelpunt waar alleen
```

### ovam-vlarem-i-annex1-2015-05-31 p-004f6d790b6f12f6b602326e (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
eindgebuikers ze kunnen inleveren, is
geen inrichting voor de verwerking van
afvalstoffen als de afvalstoffen regelmatig
voor verwerking worden afgevoerd en als
dat gekoppeld is aan educatieve acties
inzake preventie.
Uitzonderingen:
Hergebruikcentra voor EEA waar
uitsluitend afgedankte EEA die een
visuele voorselectie op herbruikbaarheid
hebben ondergaan,
worden opgeslagen, gesorteerd, getest
en, als dat nodig is, worden gereinigd
en/of hersteld, zijn geen inrichtingen voor
de verwerking van afvalstoffen.
Uitzonderingen :
De opslag van heel kleine huishoudelijke
afgedankte elektrische en elektronische
apparaten als vermeld in artikel 1.2.1, §
3/1, 6°, van het besluit van de Vlaamse
```

### ovam-vlarem-i-annex1-2015-05-31 p-c8a950830e02e6b36ed5a30b (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 5/199
Regering van 17 februari 2012 tot
vaststelling van het Vlaams reglement
betreffende het duurzaam beheer van
materiaalkringlopen en afvalstoffen, met
uitzondering van lampen en rookmelders,
is geen inrichting voor de verwerking van
afvalstoffen als er cumulatief aan de
volgende voorwaarden wordt voldaan :
1° de opslag vindt plaats in een geschikt
recipiënt op een plaats waar maximaal
twee maal per jaar gedurende
maximaal zeven aansluitende
kalenderdagen heel kleine
huishoudelijke afgedankte elektrische
en elektronische apparaten worden
opgeslagen;
2° uiterlijk drie werkdagen na de
afsluiting van de periode, vermeld in
```

### ovam-vlarem-i-annex1-2015-05-31 p-a9fdd2090a4eafaf73620202 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
punt 1°, wordt alles opgehaald door
een geregistreerd inzamelaar,
afvalstoffenhandelaar of -makelaar,
die daarover een overeenkomst heeft
gesloten met een beheersorganisme
ter uitvoering van een
milieubeleidsovereenkomst of met een
producent die beschikt over een
goedgekeurd individueel
afvalpreventie- en afvalbeheerplan;
3° de inzamelactie werd goedgekeurd
door de OVAM of georganiseerd door
het beheersorganisme ter uitvoering
van een milieubeleidsovereenkomst of
van een producent die beschikt over
een goedgekeurd individueel
afvalpreventie- en afvalbeheerplan als
vermeld in artikel 5.2.5.5 van het
besluit van de Vlaamse Regering van
17 februari 2012 tot vaststelling van
```

### ovam-vlarem-i-annex1-2015-05-31 p-0fba26945ce5940abec23440 (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
met een opslagcapaciteit van 100.000 ton
of meer
Rubriek 1.5. Winning vloeibare koolwaterstoffen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
1.5. Winning van andere dan in 1.3 genoemde 1 E,N A P J B
vloeibare koolwaterstoffen, zoals
gedefinieerd in artikel 2, 2°, van het
decreet van 8 mei 2009 betreffende de
diepe ondergrond
Rubriek 2. AFVALSTOFFEN
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
2. Afvalstoffen
inrichtingen voor de verwerking van
afvalstoffen overeenkomstig het decreet
van 23 december 2011 betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen
(Materialendecreet) en zijn
```

### ovam-vlarem-i-annex1-2015-05-31 p-7d0c7c382adf80a2f7016b99 (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
uitvoeringsbesluiten.
Opmerkingen:
De hieronder genoemde drempelwaarden
hebben in het algemeen betrekking op de
productiecapaciteit, op het vermogen, of
op de opslagcapaciteit. Wanneer de
exploitant in dezelfde milieutechnische
eenheid verscheidene activiteiten van
dezelfde rubriek verricht, worden de
capaciteiten van de activiteiten bij elkaar
opgeteld.
Opslagcapaciteit : waar opslagcapaciteit
wordt gebruikt, wordt de som bedoeld
van alle capaciteiten voor opslag van de
verschillende soorten afvalstoffen (bv. de
gerecupereerde afvalstoffen, de
restfracties).
Gevaarlijke afvalstoffen zijn alle
afvalstoffen die overeenkomstig het
besluit van de Vlaamse Regering van 17
```

### ovam-vlarem-i-annex1-2015-05-31 p-171c1347c2633d9c49fa57a2 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
worden dammen of andere structuren
gerekend voor het bevatten,
vasthouden, beperken of anderszins
ondersteunen van een dergelijke
voorziening, alsmede, maar niet
uitsluitend, afvalbergen en bekkens,
maar met uitzondering van
uitgravingen waarin afval wordt
teruggeplaatst na extractie van het
mineraal met het oog op rehabilitatie-
en bouwdoeleinden.
2.3.12 Dierenbegraafplaatsen 2 O,W N
2.3.13 Opslag en behandeling met vochtige 1 G,O,M,T A J O
hitte en mechanische verkleining
van infectieuze afvalstoffen
Rubriek 2.4. Afvalbeheer in het kader van industriële emissies
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
2.4. Afvalbeheer in het kader van
industriële emissies.
```

### ovam-vlarem-i-annex1-2015-05-31 p-5db72949b5e6899066798ef4 (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
Voor de rubrieken 2.4.1. en 2.4.3 a)
en b) wordt de capaciteit bepaald op
dit rubrieksniveau en niet op het
niveau van de onderliggende
opsplitsing van die rubrieken.
(Er kan een overlapping zijn met
andere subrubrieken van rubriek 2.)
2.4.1. De verwijdering of nuttige 1 G,M,O,T,X A P J,R B,S
toepassing van gevaarlijke
afvalstoffen met een capaciteit van
meer dan 10 ton per dag door
middel van een of meer van de
volgende activiteiten:
a) biologische behandeling;
b) fysisch-chemische behandeling;
c) mengen of vermengen
voorafgaand aan een van de
onder rubriek 2.4.1 en 2.4.2
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 21/199
```

### ovam-vlarem-i-annex1-2015-05-31 p-bb4749adee7c2a1e75f84862 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
vermelde behandelingen;
d) herverpakking voorafgaand aan
een van de onder rubriek 2.4.1
en 2.4.2 vermelde
behandelingen;
e) terugwinning/regeneratie van
oplosmiddelen;
f) recycling/terugwinning van
andere anorganische materialen
dan metalen of
metaalverbindingen;
g) regeneratie van zuren of basen;
h) terugwinning van bestanddelen
die worden gebruikt om
vervuiling tegen te gaan;
i) terugwinning van bestanddelen
uit katalysatoren;
j) herraffinage van olie en ander
hergebruik van olie;
k) opslag in waterbekkens.
```

### ovam-vlarem-i-annex1-2015-05-31 p-1388f909bb42780d9a21314f (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
activiteiten, met uitzondering
van de activiteiten, vermeld in
rubriek 3.6.4:
(Als de behandeling van het afval
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 22/199
beperkt blijft tot anaërobe
vergisting, bedraagt de
capaciteitsdrempelwaarde voor
die activiteit 100 ton per dag.)
1° biologische behandeling; 1 G,M,O,T,X A P J,R A,S
2° voorbehandeling van afval 1 G,M,O,T,X A P J,R A,S
voor verbranding of
meeverbranding;
3° behandeling van slakken en 1 G,M,O,T,X A P J,R B,S
as;
4° behandeling in shredders van 1 G,M,O,T,X A P J,R B,S
metaalafval, met inbegrip van
afgedankte elektrische en
elektronische apparatuur en
```

### ovam-vlarem-i-annex1-2015-05-31 p-41aa36736058a80c40139ec6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
autowrakken en de
onderdelen daarvan.
2.4.4. Stortplaatsen die meer dan 10 ton 1 G,O,T,X A P J,R B,S
per dag ontvangen of een totale
capaciteit van meer dan 25.000 ton
hebben, met uitzondering van
stortplaatsen voor inerte
afvalstoffen.
2.4.5. Tijdelijke opslag van gevaarlijke 1 G,O,T,X A P J,R B,S
afvalstoffen die niet onder rubriek
2.4.4. vallen, in afwachting van de
behandelingen, vermeld onder
rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 ,
met een totale capaciteit van meer
dan 50 ton, met uitsluiting van
tijdelijke opslag op de plaats van
productie die aan inzameling
voorafgaat.
2.4.6. Ondergrondse opslag van 1 N,O,W,T,X A P J B,S
gevaarlijke afvalstoffen met een
```

### ovam-vlarem-i-annex1-2015-05-31 p-e992666088291256422b8b12 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
totale capaciteit van meer dan 50
ton.
2.4.7. De destructie of verwerking van 1 G,M,O,T,X A P J,R A,S
kadavers of dierlijk afval met een
verwerkingscapaciteit van meer dan
10 ton per dag.
Rubriek 3. AFVALWATER EN KOELWATER
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
3. Afvalwater en koelwater
Opmerkingen:
1. Indien de lozing niet kan worden
ingedeeld volgens de
debietsafhankelijke criteria, kunnen de
volgende omrekeningseenheden
worden toegepast om de klasse te
bepalen :
- indelingscriterium x 10 = m³/dag
- indelingscriterium x 200 =
m³/maand
```

### flemish-vlarel-2010 p-2c1c256e6620333a0ccd02fe (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6. (vanaf 2026-12-11 tot 2026-12-31)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-9b5e68cee2f72f0f9e49c5c4 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-e037c76115c398a01b18c8e1 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 15. (vanaf 2022-11-26)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid inzake gasvormige brandstof, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, c), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het examen, vermeld in artikel 43/1, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 40, eerste lid, 3°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, c);
3° ...
```

### flemish-vlarel-2010 p-21e809de639142ac5015ab75 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 17. (vanaf 2022-11-26)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een stookolietechnicus als vermeld in artikel 6, 2°, d) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, e), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/3, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 40, eerste lid, 3°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, e) ;
3° ...
```

### flemish-vlarel-2010 p-9d664c85229c7e0f3cec31bc (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART 17/1. (vanaf 2022-11-26)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een koeltechnicus als vermeld in artikel 6, 2°, e) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), nadat de persoon geslaagd is voor het examen, vermeld in artikel 43/6, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, legt de koeltechnicus een bewijs voor dat hij geslaagd is voor het actualisatie-examen in een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), of voor een gelijkwaardig examen als vermeld in artikel 40/1, 4°;
3° ...
```

### flemish-vlarel-2010 p-45e8a7f3f8ff9be486288012 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 1. Personen die houder zijn van een titel die krachtens artikel 31 gelijkwaardig is bevonden aan een erkenning als vermeld in artikel 6, zijn voor die laatste erkenning van rechtswege erkend.
De erkenning gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-dc930ebbf9c2aa058e2e4f90 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. De volgende personen zijn van rechtswege erkend als :
1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;
2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;
3°...;
4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;
5° milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit, vermeld in artikel 6, 3°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 19.
6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1.
7° koeltechnicus als vermeld in artikel 6, 2°, e) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
9° technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/3;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;
10° technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/4;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;
11° technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
```

### flemish-vlarel-2010 p-526068b0af03f07f67f4407e (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/5;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 307/2008 een geldig certificaat hebben behaald;
12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
a) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;
b) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
14° keuringsinstelling als vermeld in artikel 6, 8° : de instellingen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/6;
15° milieucoördinator als vermeld in artikel 6, 3°, a), van dit besluit: de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 18 van dit besluit.
De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning.
De erkenning, vermeld in het eerste lid, 14°, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de afdeling, bevoegd voor milieuvergunningen, en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon, vermeld in het eerste lid, 15°, legt zijn getuigschrift van aanvullende vorming voor milieucoördinatoren van het eerste, het tweede of overgangsniveau voor aan de bevoegde afdeling, bij melding van het gebruik van de erkenning.
```

### flemish-vlarel-2010 p-12ac68192c4242feb91982df (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
20° compendium : bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden;
21° code van goede praktijk : door de bevoegde afdeling aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen, vermeld in dit besluit;
22° deeldomein afvalwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de emissiegrenswaarden voor afvalwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
23° deeldomein oppervlaktewater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor oppervlaktewater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
24° deeldomein grondwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor grondwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
25° deeldomein drinkwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot het besluit van de Vlaamse Regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie. Die concentratieniveaus kunnen door de minister vastgelegd worden.
26° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
27° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
28° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
29° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;
31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;
32° Mestbank : de afdeling Mestbank van de Vlaamse Landmaatschappij;
33° Mestdecreet : het Mestdecreet van 22 december 2006;
34° gps-datalogger : systeem dat plaats en tijdstip van een monsterneming ondubbelzinnig registreert op basis van global positioning;
35° het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet : het methodenboek met bemonsterings- en analysemethodes voor meststoffen, bodem en diervoeders in het kader van het Mestdecreet, vermeld in artikel 61, § 8, eerste lid, van het Mestdecreet;
36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;
37° VMM : Vlaamse Milieumaatschappij;
38° ...;
39° ...;
```

### flemish-vlarel-2010 p-f74e9e4c95cd430f64135d4a (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
40° ...;
41° ...
42° agentschap Onroerend Erfgoed : het agentschap Onroerend Erfgoed van het beleidsdomein Omgeving;
43° bevoegde afdeling :
a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;
b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;
c) voor de erkenning, vermeld in artikel 6, 5°, c) en d): de Mestbank;
d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;
e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;
f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;
g) voor de registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid of de registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan: de Mestbank;
h) ...;
i) voor de erkenning, vermeld in artikel 6, 1°, h): de entiteit binnen de VMM die bevoegd is voor de erkenning van deskundigen overstromingsattest;
44° ...
45° titel III van het VLAREM : het besluit van de Vlaamse Regering van 16 mei 2014 houdende bijkomende algemene en sectorale milieuvoorwaarden voor GPBV-installaties;
46° verordening nr. 1005/2009 : verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
47° verordening nr. 517/2014 : verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
48° verordening nr. 2015/2066 : uitvoeringsverordening (EU) 2015/2066 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen die gefluoreerde broeikasgassen bevattende elektrische schakelinrichtingen installeren, servicen, onderhouden, repareren of buiten dienst stellen of gefluoreerde broeikasgassen terugwinnen uit stationaire elektrische schakelinrichtingen;
49° verordening nr. 2015/2067 : uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat;
50° verordening nr. 304/2008 : verordening (EG) nr. 304/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van bedrijven en personeel op het gebied van stationaire brandbeveiligingssystemen en brandblusapparaten die bepaalde gefluoreerde broeikasgassen bevatten;
```

### flemish-vlarel-2010 p-7fc6019a34d12a819c34a36c (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
51° verordening nr. 306/2008 : verordening (EG) nr. 306/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van personeel voor de terugwinning van bepaalde oplosmiddelen op basis van gefluoreerde broeikasgassen uit apparatuur;
52° verordening nr. 307/2008 : verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen;
53° gefluoreerde broeikasgassen : fluorkoolwaterstoffen, perfluorkoolstoffen, zwavelhexafluoride en andere broeikasgassen die fluor bevatten als vermeld in bijlage I van verordening nr. 517/2014, afzonderlijk of in een mengsel;
54° ozonlaagafbrekende stoffen : de stoffen die zijn opgenomen in bijlage I van verordening nr. 1005/2009, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of geregenereerde stoffen betreft;
55° koelinstallatie : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
56° ton CO2-equivalent : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
57° aardopwarmingsvermogen : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening nr. 517/2014 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van verordening nr. 517/2014;
58° brandbeveiligingsapparatuur : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
59° instantie die het sectorale opleidingsbeleid ondersteunt : een instantie die het sectorale opleidingsbeleid ondersteunt zoals bepaald in de collectieve arbeidsovereenkomsten van de sectoren voor het Garagebedrijf (P.C. 112), het Koetswerk (P.s.C. 149.02), de Metaalhandel (P.s.C. 149.04) en de Terugwinning van metalen (P.s.C. 142.01);
60° klimaatregelingsapparatuur in bepaalde motorvoertuigen : de apparatuur die hoofdzakelijk bedoeld is om de luchttemperatuur en de vochtigheid in de passagiersruimte van een voertuig te regelen;
61° elektrische schakelinrichtingen : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
62° installatie : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
63° onderhoud : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening nr. 517/2014 en artikel 23 van verordening nr. 1005/2009 die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
64° reparatie : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
65° buitendienststelling : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
66° terugwinning : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
67° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
68° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
69° VLAREMA: het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
```

### flemish-vlarel-2010 p-91228dfe74eae1f76ecdf5db (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. de bevoegde afdeling kan de keuringen, vermeld in artikel 39/1, eerste lid, 2°, of de keuringsverslagen, vermeld in artikel 39/1, eerste lid, 3°, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle keuringsverslagen die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-1c57a4c977ef2c4e79620047 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§3. de bevoegde afdeling kan een stookolietank die door een erkende stookolietechnicus gecontroleerd, onderhouden of buiten gebruik gesteld is als vermeld in afdeling 5.17.2, 5.17.3, 6.5.4 en 6.5.5 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-51b97d46d0a78c39a0e3e32e (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 4. de bevoegde afdeling kan een koelinstallatie, een warmtepomp of een koeleenheid op koelwagens en koelaanhangwagens die door een erkende koeltechnicus of een erkend koeltechnisch bedrijf geïnstalleerd, onderhouden, gerepareerd of buiten dienst gesteld werd, die door een erkende koeltechnicus gecontroleerd werd op lekkage of waaruit gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden teruggewonnen door een erkende koeltechnicus als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling. Bovendien kan de bevoegde afdeling het gebruik van de erkenning als koeltechnicus of als koeltechnisch bedrijf onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-d62194cccf309d6badd7ce17 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6. (vanaf 2027-01-01)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-90dca65d0595dbe20a64e255 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3°...;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.2.2, §2 en 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
```

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-5a6c960a6f4e6edeb1109b85 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 1. Personen die houder zijn van een titel die krachtens artikel 31 gelijkwaardig is bevonden aan een erkenning als vermeld in artikel 6, zijn voor die laatste erkenning van rechtswege erkend.
De erkenning gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-e4bd613e027208511758215f (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. De volgende personen zijn van rechtswege erkend als :
1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;
2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;
3°...;
4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;
5° ...
6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1.
7° koeltechnicus als vermeld in artikel 6, 2°, e) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
9° technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/3;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;
10° technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/4;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;
11° technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
```

### flemish-vlarel-2010 p-4e9e00198ad5a2a7f8c7170b (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/5;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 307/2008 een geldig certificaat hebben behaald;
12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
a) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;
b) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
14° keuringsinstelling als vermeld in artikel 6, 8° : de instellingen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/6;
15° ...
De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning.
De erkenning, vermeld in het eerste lid, 14°, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de afdeling, bevoegd voor milieuvergunningen, en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-2bdcd3c7fe1ec29387601495 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
20° compendium : bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden;
21° code van goede praktijk : door de bevoegde afdeling aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen, vermeld in dit besluit;
22° deeldomein afvalwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de emissiegrenswaarden voor afvalwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
23° deeldomein oppervlaktewater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor oppervlaktewater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
24° deeldomein grondwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor grondwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
25° deeldomein drinkwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot het besluit van de Vlaamse Regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie. Die concentratieniveaus kunnen door de minister vastgelegd worden.
26° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
27° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
28° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
29° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;
31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;
32° Mestbank : de afdeling Mestbank van de Vlaamse Landmaatschappij;
33° Mestdecreet : het Mestdecreet van 22 december 2006;
34° gps-datalogger : systeem dat plaats en tijdstip van een monsterneming ondubbelzinnig registreert op basis van global positioning;
35° het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet : het methodenboek met bemonsterings- en analysemethodes voor meststoffen, bodem en diervoeders in het kader van het Mestdecreet, vermeld in artikel 61, § 8, eerste lid, van het Mestdecreet;
36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;
37° VMM : Vlaamse Milieumaatschappij;
38° ...;
39° ...;
```

### flemish-vlarel-2010 p-dd21ee0031dfe004fad89eaa (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
40° ...;
41° ...
42° agentschap Onroerend Erfgoed : het agentschap Onroerend Erfgoed van het beleidsdomein Omgeving;
43° bevoegde afdeling :
a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;
b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;
c) voor de erkenning, vermeld in artikel 6, 5°, c) en d): de Mestbank;
d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;
e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;
f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;
g) voor de registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid of de registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan: de Mestbank;
h) ...;
i) voor de erkenning, vermeld in artikel 6, 1°, h): de entiteit binnen de VMM die bevoegd is voor de erkenning van deskundigen overstromingsattest;
44° ...
45° titel III van het VLAREM : het besluit van de Vlaamse Regering van 16 mei 2014 houdende bijkomende algemene en sectorale milieuvoorwaarden voor GPBV-installaties;
46° verordening nr. 1005/2009 : verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
47° verordening nr. 517/2014 : verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
48° verordening nr. 2015/2066 : uitvoeringsverordening (EU) 2015/2066 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen die gefluoreerde broeikasgassen bevattende elektrische schakelinrichtingen installeren, servicen, onderhouden, repareren of buiten dienst stellen of gefluoreerde broeikasgassen terugwinnen uit stationaire elektrische schakelinrichtingen;
49° verordening nr. 2015/2067 : uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat;
50° verordening nr. 304/2008 : verordening (EG) nr. 304/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van bedrijven en personeel op het gebied van stationaire brandbeveiligingssystemen en brandblusapparaten die bepaalde gefluoreerde broeikasgassen bevatten;
```

### flemish-vlarel-2010 p-70776ac28a89af87a215d368 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
51° verordening nr. 306/2008 : verordening (EG) nr. 306/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van personeel voor de terugwinning van bepaalde oplosmiddelen op basis van gefluoreerde broeikasgassen uit apparatuur;
52° verordening nr. 307/2008 : verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen;
53° gefluoreerde broeikasgassen : fluorkoolwaterstoffen, perfluorkoolstoffen, zwavelhexafluoride en andere broeikasgassen die fluor bevatten als vermeld in bijlage I van verordening nr. 517/2014, afzonderlijk of in een mengsel;
54° ozonlaagafbrekende stoffen : de stoffen die zijn opgenomen in bijlage I van verordening nr. 1005/2009, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of geregenereerde stoffen betreft;
55° koelinstallatie : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
56° ton CO2-equivalent : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
57° aardopwarmingsvermogen : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening nr. 517/2014 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van verordening nr. 517/2014;
58° brandbeveiligingsapparatuur : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
59° instantie die het sectorale opleidingsbeleid ondersteunt : een instantie die het sectorale opleidingsbeleid ondersteunt zoals bepaald in de collectieve arbeidsovereenkomsten van de sectoren voor het Garagebedrijf (P.C. 112), het Koetswerk (P.s.C. 149.02), de Metaalhandel (P.s.C. 149.04) en de Terugwinning van metalen (P.s.C. 142.01);
60° klimaatregelingsapparatuur in bepaalde motorvoertuigen : de apparatuur die hoofdzakelijk bedoeld is om de luchttemperatuur en de vochtigheid in de passagiersruimte van een voertuig te regelen;
61° elektrische schakelinrichtingen : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
62° installatie : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
63° onderhoud : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening nr. 517/2014 en artikel 23 van verordening nr. 1005/2009 die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
64° reparatie : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
65° buitendienststelling : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
66° terugwinning : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
67° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
68° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
69° VLAREMA: het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
```

### flemish-vlarel-2010 p-3055dffbba9b9d5451d8814c (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-f3fa961199e40ec881d162ff (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-43c656f01510132aba3e3a4d (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART 38. (vanaf 2025-03-02)
De erkende MER-deskundige, vermeld in artikel 6, 1°, d) :
1° beschikt over de nodige software voor het voorspellen van effecten van plannen en projecten op mens en milieu en kan die hanteren en de resultaten ervan correct interpreteren;
2° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
3° blijft op de hoogte van de recentste ontwikkelingen en wetgeving over de discipline waarvoor hij erkend is, door jaarlijks acht bijscholingspunten te verzamelen als vermeld in bijlage 26, die bij dit besluit is gevoegd;
4° mag zijn erkenning niet gebruiken als :
a) hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
b) de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
c) hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
d) er financiële banden zijn tussen hem en de opdrachtgever;
e) hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.
```

### flemish-vlarel-2010 p-55aeb75fec277ebf43872f2b (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 41. (vanaf 2027-01-01)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-a91363141e678620db90fb57 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
- het afzuigen van het stof onder de band;
- het omdraaien van de band na het keerpunt;
- het plaatsen van een zelfreinigende opvanggoot onder de terugkerende band;
4° voor storttrechters :
a. de operator laat de grijper zo laag mogelijk zakken in de storttrechter voor hij die opent;
b. om de valhoogte van het goed te minimaliseren, wordt altijd gewerkt met bijna volledig gevulde storttrechters. Daarbij wordt rekening gehouden met de afzuigpunten als er een afzuiging wordt gebruikt;
c. de volgende vullingsgraden zijn richtinggevend om het overladen van de storttrechter te voorkomen :
- SC1 : 75 %;
- SC2 : 85 %;
- SC3 : 95 %;
5° voor stortgoten, vulbuizen, vulpijpen en transportbanden :
a. het uiteinde van de buis of pijp laat men zakken tot onder de wanden van de laadeenheid;
b. het uiteinde van de buis of de pijp wordt zo laag mogelijk tegen de laadeenheid gebracht en indien mogelijk tot in het reeds gestorte goed;
6° voor het laden en lossen van vrachtwagens en treinwagons :
a. de laad- en losactiviteiten van stuivende stoffen vinden plaats in een behuizing als dat niet leidt tot bijkomende transportbewegingen. Voor stoffen van stuifcategorie SC1 en SC2 wordt die behuizing zoveel mogelijk afgesloten. Als alternatief kan de belading gebeuren onder continue verneveling van water;
b. het overladen van de laadbak wordt vermeden;
7° voor het verkeer op het bedrijfsterrein :
a. het aantal verkeersactiviteiten op het terrein wordt beperkt;
b. het transport op het terrein vindt zo mogelijk continu mechanisch of pneumatisch plaats;
c. er wordt maximaal gebruik gemaakt van vaste routes op verharde wegen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-490876bbb803797d1105ec47 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6.5.6.3. (vanaf 2013-05-03)
De erkende stookolietechnicus is een natuurlijke persoon, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
Alleen de technici die krachtens de bepalingen van dit reglement zijn erkend, mogen de benaming « stookolietechnicus, in het bezit van het certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks » voeren en de taken uitvoeren die door dit reglement aan hen worden toegewezen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f42e30ce60c7f9c4057807f8 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6.5.6.4. (vanaf 2013-05-03)
De inrichtingen die de opleiding aanbieden, worden erkend als opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, volgens het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
Alleen de inrichtingen die krachtens de bepalingen van dit reglement zijn erkend, mogen de benaming « erkende inrichting voor het organiseren van de opleiding en het afleveren van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks » dragen en de taken uitvoeren die door dit reglement aan hen worden toegewezen.
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6. (vanaf 2026-01-01 tot 2026-12-10)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-249bc6a48b44d16b96006a10 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-b28a630f39ac98c06d9a1b48 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 57. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-bdb3167304c98d66eb7e1e69 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 1. Dienstverrichters die zijn gevestigd in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, en die over een aantoonbare beroepskwalificatie beschikken die in hun lidstaat of gewest toegang geeft tot het uitoefenen van het beroep van technicus, vermeld in artikel 6, 2°, zijn voor de tijdelijke en incidentele uitoefening van dat beroep vrijgesteld van het verkrijgen van een voorafgaande erkenning.
```

### flemish-vlarel-2010 p-80e28e756395ad9c5ef71178 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. De personen, vermeld in paragraaf 1, brengen de bevoegde afdeling door middel van een schriftelijke verklaring, met daarin de gegevens over de verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid, vooraf op de hoogte van het feit dat ze de vermelde diensten gaan verrichten in het Vlaamse Gewest. Overeenkomstig artikel 7 van de EU-Richtlijn 2005/36/EG worden bij die verklaring van de volgende documenten gevoegd :
1° een bewijs van de nationaliteit van de dienstverrichter;
2° een attest dat de houder ervan rechtmatig in een lidstaat gevestigd is om er de werkzaamheden in kwestie uit te oefenen, en dat hem op het moment van afgifte van het attest geen beroepsuitoefeningsverbod is opgelegd, ook niet tijdelijk;
3° een bewijs van beroepskwalificaties.
```

### flemish-vlarel-2010 p-a503433ca2eae0bdb00a12de (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 91. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-46b3e575b85bf330373e3693 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 23. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-af7dd40d0e5faf6aaef94a7a (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 40. (vanaf 2024-07-01)
De erkende technicus, vermeld in artikel 6, 2°, a) , b) en d) :
1° toont, op eenvoudig verzoek, het materiaal dat hij gebruikt bij het uitvoeren van de taken met betrekking tot de verleende erkenning;
2° maakt uitsluitend gebruik van apparatuur die voldoet aan alle reglementaire eisen, vermeld in bijlage 6, die bij dit besluit is gevoegd;
3° volgt vijfjaarlijks de bijscholing, vermeld in bijlage 1, hoofdstuk 3, die bij dit besluit is gevoegd, en slaagt voor de bijhorende proef. Die bijscholing wordt gevolgd in een daartoe erkend opleidingscentrum.
4° voert de keuring, onderhoudsbeurt, vermeld in artikel 12 en 13 van het besluit inzake het onderhoud en nazicht van stooktoestellen, correct uit;
5° levert de attesten en rapporten af en houdt die ter beschikking, zoals bepaald in artikel 15 van het besluit inzake het onderhoud en nazicht van stooktoestellen.
Als het certificaat van bekwaamheid, vermeld in artikel 14, 2°, artikel 15, 2°, of artikel 17, 2°, ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, moet de technicus de bijscholing, vermeld in het eerste lid, 3°, gevolgd hebben, en voor het bijhorende examen, vermeld in het eerste lid, 3°, geslaagd zijn voor hij de desbetreffende erkenning van rechtswege, vermeld in artikel 32, § 2, eerste lid, 1°, 2° en 4°, kan gebruiken.
```

### flemish-vlarel-2010 p-ed0c7883cb3b61c89f0314b2 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 43. (vanaf 2024-07-01)
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-5e66257c3c50671a5a39ea76 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-40af349db8ce4902ccd16f5e (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-92c93f871f810ae9ca235d5a (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-ee65ef8e6b5eb45aab9672b2 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

