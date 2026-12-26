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
  "detail": "run by the remote factory executor at 89d039efe71e98120e65aa9237c1921ed300ed66"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.8,
  "detail": "run by the remote factory executor at 89d039efe71e98120e65aa9237c1921ed300ed66"
 }
]
```

## lk-1241ac74-12bd-45b8-9241-925e1d39cefe

- inputSha256: `fb76f282a1471c354fcc01552084eebcc514cfca3227c71c940fa2c6fa300751`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-5f83ff6dde1a5a1aef8be61f (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (cited), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-f9c84475edb48ed67ae4e308 (context), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (cited), flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (context), ovam-vlarem-i-annex1-2015-05-31/p-7da4c5088106141503cb3b75 (context), ovam-vlarem-i-annex1-2015-05-31/p-c7229b4b8a49cfd7132d585f (cited), ovam-vlarem-i-annex1-2015-05-31/p-2ebd3a08a1626ef4de84cc50 (cited), ovam-vlarem-i-annex1-2015-05-31/p-d11cff20420eec52b17c367e (cited), ovam-vlarem-i-annex1-2015-05-31/p-1f50b94d22c8544ae11381a9 (context), ovam-vlarem-i-annex1-2015-05-31/p-4b4c3c69e62fa3a0291f17a3 (context), ovam-vlarem-i-annex1-2015-05-31/p-225496d6d8767dd50fe51e42 (cited), ovam-vlarem-i-annex1-2015-05-31/p-49b105b44bf008ce18793099 (cited), ovam-vlarem-i-annex1-2015-05-31/p-35a7b037ca77b32b700f2378 (cited), ovam-vlarem-i-annex1-2015-05-31/p-fa17aca5b9710e21edad3f9f (context), ovam-vlarem-i-annex1-2015-05-31/p-2a260a4191c0305a7e1c88aa (cited), ovam-vlarem-i-annex1-2015-05-31/p-bd67d94cf8bd1e22694a9b97 (cited), ovam-vlarem-i-annex1-2015-05-31/p-6e8b2c24870b0f1838f4cd39 (cited), ovam-vlarem-i-annex1-2015-05-31/p-59cb3a79cff14d96a18fe533 (context), ovam-vlarem-i-annex1-2015-05-31/p-e2bc2da9c389707b5ba82f16 (cited), ovam-vlarem-i-annex1-2015-05-31/p-0e522184d89e41a40e359e0f (cited), ovam-vlarem-i-annex1-2015-05-31/p-cd60fb431077a832820be5b8 (context), ovam-vlarem-i-annex1-2015-05-31/p-4a3232b69258982227193f33 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1241ac74-12bd-45b8-9241-925e1d39cefe","kind":"reference","title":"VLAREBO Annex I: historical rubric 15.5. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"15.5."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-8321c7c4196dfeb5727f7fc3","versionId":"1540305","versionStart":"2014-10-04","quote":"15.5. STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN A"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c7229b4b8a49cfd7132d585f","quote":"15.5. STANDAARDGARAGES EN - 3 A\nCAROSSERIEBEDRIJVEN\nGarages en/of carrosseriebedrijven die:\n1° ten minste één of meer van de\nvolgende onderdelen omvatten:\na) werkplaatsen voor het nazicht, het\nherstellen en het onderhouden van\nmotorvoertuigen (al of niet met\ninbegrip van\ncarrosseriewerkzaamheden) met\ngebruik van maximum 4\nschouwputten of hefbruggen,\nwanneer volledig of gedeeltelijk\ngelegen in een gebied ander dan\nindustriegebied, respectievelijk\nmaximum 10 schouwputten of\nhefbruggen, wanneer volledig"},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2ebd3a08a1626ef4de84cc50","quote":"gelegen in industriegebied\nb) installaties voor het mechanisch,\npneumatisch of elektrostatisch\naanbrengen van\nbedekkingsmiddelen waarmee\nenkel producten voor het\noverspuiten van voertuigen\nworden aangebracht met een\nmaximaal gehalte aan vluchtige\norganische stoffen, zoals conform\nde EG-richtlijn 2004/42/EG\nbepaald in bijlage 2B van het\nkoninklijk besluit van 7 oktober\n2005 inzake de reductie van het\ngehalte aan vluchtige organische\nstoffen in bepaalde verven en\nvernissen en in producten voor het\noverspuiten van voertuigen (zie B\nvan voetnota onder rubriek 4.3,\nb)), met een geïnstalleerde totale"},{"id":"e18","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-d11cff20420eec52b17c367e","quote":"drijfkracht van 5 kW tot en met 25\nkW wanneer volledig of\ngedeeltelijk gelegen in gebied\nander dan industriegebied,\nrespectievelijk van 5 kW tot en\nmet 60 kW wanneer volledig\ngelegen in industriegebied\n2° en verder, benevens de niet-\ningedeelde aanhorigheden, uitsluitend\nbijkomend één of meer van de\nvolgende onderdelen omvatten:"},{"id":"e19","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-225496d6d8767dd50fe51e42","quote":"g) al dan niet overdekte ruimte\nwaarin:\nUitzonderingen:\n1) De opslag van voertuigwrakken\nof afgedankte voertuigen op de\nplaats van productie is niet\ningedeeld in onderhavige\nrubriek 15.5.2°.g) indien de\nopslag gebeurt in functie van\neen regelmatige afvoer."},{"id":"e20","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-49b105b44bf008ce18793099","quote":"2) De opslag van voertuigwrakken\nof afgedankte voertuigen\nontstaan uit de\naanvaardingsplicht,\nterugnameplicht of de vrijwillige\nterugname, is niet ingedeeld in\nonderhavige rubriek 15.5.2°.g)\nindien de opslag gebeurt bij de\neindverkoper, tussenhandelaar,\nproducent of invoerder van de\nstoffen en indien de opslag\ngebeurt in functie van een\nregelmatige afvoer."},{"id":"e21","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-49b105b44bf008ce18793099","quote":"1° maximaal 25 ton of 25\nvoertuigwrakken of afgedankte\nvoertuigen die noch\nvloeistoffen, noch andere\ngevaarlijke onderdelen\nbevatten, gestald worden"},{"id":"e22","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-35a7b037ca77b32b700f2378","quote":"2° maximaal 5 ton of 5\nvoertuigwrakken of afgedankte\nvoertuigen die nog wel\nvloeistoffen en/of andere\ngevaarlijke onderdelen\nbevatten, gestald worden;\n3° maximaal 25 geaccidenteerde\nvoertuigen gestald worden"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-35a7b037ca77b32b700f2378","quote":"afgedankte voertuigen zijn\nenkel afkomstig van erkende\ncentra"},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-2a260a4191c0305a7e1c88aa","quote":"m) opslagplaatsen voor P3-producten\nmet een totaal inhoudsvermogen\nvan 100 liter tot en met 20.000\nliter"},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-bd67d94cf8bd1e22694a9b97","quote":"p) brandstofverdeelinstallaties voor\nmotorvoertuigen voor de verdeling\nvan P3-producten waarmee\nuitsluitend eigen voertuigen\nworden bevoorraad met maximaal\néén verdeelslang"},{"id":"e26","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-bd67d94cf8bd1e22694a9b97","quote":"r) installaties voor het mechanisch\nbehandelen van metalen met een\ngeïnstalleerde totale drijfkracht\nvan 5 kW tot en met 100 kW\nwanneer volledig of gedeeltelijk"},{"id":"e27","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-6e8b2c24870b0f1838f4cd39","quote":"gelegen in gebied ander dan\nindustriegebied, respectievelijk\nvan 5 kW tot en met 200 kW\nwanneer volledig gelegen in\nindustriegebied"},{"id":"e28","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0e522184d89e41a40e359e0f","quote":"uitvoeringsplan of een behoorlijk\nvergunde, niet vervallen\nverkavelingsvergunning.\nAls de bestemming is vastgelegd in\neen ruimtelijk uitvoeringsplan,\nwordt onder “industriegebied” de\ncategorie van gebiedsaanduiding\n“bedrijvigheid” verstaan, met\nuitzondering van de volgende\ngebiedsaanduidingen die onder deze\ncategorie vallen:\n- specifiek regionaal"},{"id":"e29","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0e522184d89e41a40e359e0f","quote":"bedrijventerrein voor kantoren;\n- specifiek regionaal\nbedrijventerrein voor kleinhandel;\n- buffer voor bedrijventerreinen"},{"id":"e30","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-e2bc2da9c389707b5ba82f16","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden\nzoals bepaald door de\nstedenbouwkundige voorschriften\nvan een goedgekeurd plan van\naanleg, een ruimtelijk"}],"actor":{"text":"Installation described by historical rubric 15.5. (STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN)","evidenceIds":["e1","e2","e3","e4","e5","e15"]},"action":{"text":"Archived Annex I assigns category A.","evidenceIds":["e1","e2","e3","e4","e5","e15"]},"conditions":[{"text":"Operation began before 1 June 2015. Match actual installation, historical definitions and applicable exceptions.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015. The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]},{"text":"What a standard garage or body shop is, under the description of rubric 15.5 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list. 1° It has at least one of these: (a) a workshop for checking, repairing and maintaining motor vehicles, with or without body work, using at most 10 inspection pits or lifts if it lies wholly in an industrial area, and at most 4 otherwise; (b) an installation for applying coatings mechanically, pneumatically or electrostatically, with only vehicle refinishing products within the VOC limits named there, and a total installed power of 5 kW up to 60 kW wholly in an industrial area, and up to 25 kW otherwise. 2° Apart from unclassified accessories, it has only (uitsluitend) the additional parts listed there under a) to w), each within its own limit.","evidenceIds":["e7","e16","e17","e18"]},{"text":"Examples of the limits under 2°: stalling at most 25 tonnes or 25 end-of-life vehicles without liquids or other hazardous parts (from recognised centres only), at most 5 tonnes or 5 that still contain them, and at most 25 crashed vehicles; storage of P3 products from 100 up to 20,000 litres; one fuel hose for P3 products that serves only the operator's own vehicles; metalworking up to 200 kW wholly in an industrial area and up to 100 kW otherwise. A garage that has other parts, or exceeds a limit, does not meet this description; look for its other rows, such as 15.2 or 15.3.","evidenceIds":["e7","e18","e21","e22","e23","e24","e25","e26","e27"]},{"text":"Areas, remark of rubric 15 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4) and read in the unofficial consolidation of that list: the areas are those set by the planning rules of an approved plan (plan van aanleg), a regional zoning plan (ruimtelijk uitvoeringsplan) or a properly granted, unexpired allotment permit. If a ruimtelijk uitvoeringsplan sets the use, \"industrial area\" means its category \"bedrijvigheid\" (business activity), except the designations specific regional business park for offices, specific regional business park for retail, and buffer for business parks. Such an area counts as an area other than industrial area.","evidenceIds":["e7","e30","e28","e29"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Exceptions under point 2°, g), of rubric 15.5 in the same list: end-of-life vehicles stored at the place of production in function of a regular removal, and end-of-life vehicles from an acceptance or take-back duty or voluntary take-back stored at the final seller, intermediary, producer or importer in function of a regular removal, are not classified under rubric 15.5, 2°, g).","evidenceIds":["e7","e19","e20"]}],"timing":[{"text":"Legend: exploratory soil investigation on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1356683. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check the operative schedule (Articles 61–62 as applicable), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred.","LR5 improvement 2026-12-25: lk-7016b71a-2f4a-42a2-af92-000000000125, which stated the same Annex I rubric 15.5 category A row from the per-rubric Codex item version 1540305 (from 2014-10-04, no end date), was merged into this record; its quotation is carried over as e15. The stated rule and its dates did not change.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. Points a) to w) under 2° are not all restated here; read them before treating a garage as a standard garage. The list says elsewhere that some parts of such a garage are not classified separately, for example under rubrics 3, 4.3 and 17.","LR5 improvement 2026-12-25: the description of a standard garage, its limits and exceptions were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had not used."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019. The footnotes are quoted from an annex version of 1 February 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000125","evidenceIds":["e1","e2","e3","e15"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000125 stated the same VLAREBO Annex I rubric 15.5 category A row from the per-rubric Codex item version 1540305 (from 2014-10-04), whose row text and category match the Annex I table version 1356683 quoted here; merged into this record."}]}
```

## lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77

- inputSha256: `b1214c570cb4324fe03a59ae348e18c81f083b6fd05b127388ecb4f69d09b673`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-9898ac6a79d5f076470ac7ac (context), eu-machinery-directive-2006-42/p-30cec0516e9f0e7000be71c8 (cited), eu-machinery-directive-2006-42/p-b22e0002183a0e61222d75ab (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-directive-2006-42/p-78ba41d93c7fd1f22faeee60 (context), eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (cited), eu-machinery-directive-2006-42/p-bac9f24bd11e80fc2b7a7fd3 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77","kind":"threshold","title":"Directive: textile lifting sling working coefficient","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-30cec0516e9f0e7000be71c8","quote":"de gebruikscoëfficiënt van kabels of stroppen van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor de beoogde gebruiksomstandigheden. Indien dit niet het geval is, wordt de coëfficiënt in de regel op een hogere waarde vastgelegd om een gelijkwaardig veiligheidsniveau te bieden."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-851996009f9512abcb30cabd","quote":"De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines die bestemd zijn voor het heffen of hijsen van personen en moeten in de regel worden verdubbeld."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Select an adequate working coefficient based on material, manufacture, dimensions and use; normally seven if high controlled material quality and suitable manufacturing conditions are satisfied; generally higher otherwise for equivalent safety. For machinery intended for lifting persons the coefficient is as a general rule doubled (Annex I, point 6.1.1).","evidenceIds":["e1","e6"]},"conditions":[{"text":"Normal value requires controlled high-quality materials and suitable manufacturing.","evidenceIds":["e1"]}],"exceptions":[{"text":"Generally higher if conditions are not fulfilled.","evidenceIds":["e1"]},{"text":"Machinery intended for lifting persons: the working coefficients for components laid down in Annex I, points 4.1.2.4 and 4.1.2.5, are not sufficient and must as a general rule be doubled (Annex I, point 6.1.1, second paragraph).","evidenceIds":["e6"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"quantities":[{"text":"Normally 7, subject to conditions.","evidenceIds":["e1"]},{"text":"For machinery intended for lifting persons, as a general rule doubled (Annex I, point 6.1.1).","evidenceIds":["e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record.","LR5 improvement 2026-12-26: added the derogation of Annex I, point 6.1.1, second paragraph, of Directive 2006/42/EC (working coefficients of points 4.1.2.4 and 4.1.2.5 not sufficient for machinery intended for lifting persons and as a general rule doubled), quoted from the archived Dutch text."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e7"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-b43240ac-5d39-4fab-9abe-19606bedc483

- inputSha256: `bea1dc11d4779567b3e5527d5e5c4a2c449d32e5d5a53c49b99dfbb8b34d4b92`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (context), antwerp-lez-price-regulation-2026-2027/p-08548d3c7884c36666f3d063 (cited), antwerp-lez-price-regulation-2026-2027/p-d1f313d8137a2155ef34b6eb (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context), antwerp-lez-price-regulation-2026-2027/p-6a022cc548459e00d17749a7 (context), antwerp-lez-price-regulation-2026-2027/p-352af652db8dc45425ac221d (cited), antwerp-lez-price-regulation-2026-2027/p-6154b78493be8af4fc34c5d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b43240ac-5d39-4fab-9abe-19606bedc483","kind":"financial","title":"Antwerp LEZ late registration fee 2026-2027 (price regulation art. 6): EUR 75 per registration, excluding VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-08548d3c7884c36666f3d063","quote":"reglement, bedraagt voor alle motorvoertuigen 75 euro per registratie."},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de\nVlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone\nAntwerpen"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De tarieven in dit reglement zijn exclusief btw"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-352af652db8dc45425ac221d","quote":"De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,\nde bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang\ntot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie."},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-08548d3c7884c36666f3d063","quote":"De retributie voor de laattijdige registratie, zoals bedoeld in artikel 3.4, §2 en 6.3, §2 van het LEZ-"}],"actor":{"text":"The holder of the number plate, the driver of the vehicle concerned or, where applicable, the applicant for access to the low-emission zone; they are jointly and severally liable for the fee (art. 9).","evidenceIds":["e4"]},"action":{"text":"Pay the fee of EUR 75 per registration for a late registration as referred to in arts. 3.4, § 2 and 6.3, § 2 of the LEZ regulation, for all motor vehicles. The rate excludes VAT and follows the applicable VAT rules (art. 1).","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"The registration is a late registration as referred to in arts. 3.4, § 2 and 6.3, § 2 of the Antwerp LEZ regulation.","evidenceIds":["e5"]},{"text":"The fee is levied on the services provided to vehicles that, under the Flemish Government decree on low-emission zones, have no access to the Antwerp low-emission zone (art. 1).","evidenceIds":["e2"]}],"timing":[{"text":"The price regulation applies from 1 January 2026 for a period ending on 31 December 2027 (art. 1).","evidenceIds":["e2"]}],"quantities":[{"text":"EUR 75 per late registration, excluding VAT.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","Not an administrative fine. When a late registration is possible, its deadline and its effect on an administrative fine are set in the LEZ regulation (arts. 3.2, § 2 and 6.2, § 2 in the archived copy antwerp-lez-regulation-2023-12-18), which this record does not state; whether that copy is the version in force in 2026-2027 was not verified.","Split on 25 December 2026 from lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31; this record states only the art. 6 late-registration fee. The day-pass fee of art. 5 is in lk-0d7638cf-46a8-4963-8bd3-efc28064f58a.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31","evidenceIds":["e1"],"note":"Atomic successor: the art. 6 late-registration fee."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e2"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. Fees for 2028 are not archived."},"verifiedOn":"2026-12-25"}}
```

## lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d

- inputSha256: `f33a190d760f3223e8bace1d97de2516b1c86c444265cea3aada6bd1cd38b861`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fe3675b2482262ca67eefc32 (context), eu-clp-regulation-1272-2008/p-405745b0e3832d4c8d0ce39b (cited), eu-clp-regulation-1272-2008/p-d8b472b8b264f6a18d27c7a8 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context), eu-clp-amending-regulation-2024-2865/p-c58944fbb536e7780d2adf9e (context), eu-clp-amending-regulation-2024-2865/p-d029ceb961b5521cfe079d26 (cited), eu-clp-amending-regulation-2024-2865/p-42261f18ca80ae08fca0d007 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (cited), eu-clp-application-dates-regulation-2025-2439/p-df7777feabbe958d68afedd7 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-1a21edf7b5fa8e75da6b83c2 (context), eu-clp-regulation-1272-2008/p-01b63d64d35d06bd826c7a10 (cited), eu-clp-regulation-1272-2008/p-70db84ea2d270ae6b5a8764b (context), eu-clp-regulation-1272-2008/p-769d9662a5b2c3624a051268 (context), eu-clp-regulation-1272-2008/p-cd0ed5b48853f9812d028a62 (cited), eu-clp-regulation-1272-2008/p-d1a2936f6e929413b25e034a (context), eu-clp-amending-regulation-2024-2865/p-b4315751692ea9a2e263535b (context), eu-clp-amending-regulation-2024-2865/p-d58cbf9eabef4408dd5e0256 (cited), eu-clp-amending-regulation-2024-2865/p-da938c6a63e251e320275530 (context), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (context), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (cited), eu-clp-regulation-1272-2008/p-67cc19028c4b748098ba99da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d","kind":"obligation","title":"CLP Regulation art. 29(3) with Annex II, Part 5 (new wording, applies from 1 January 2028): ready-mixed cement and concrete in the wet state that is hazardous and offered to the public without packaging is accompanied by a copy of the label elements of art. 17","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405745b0e3832d4c8d0ce39b","quote":"Stortklaar cement en beton in natte toestand gaan vergezeld van een afschrift van de etiketteringselementen overeenkomstig artikel 17."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst."},{"id":"e3","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-d029ceb961b5521cfe079d26","quote":"deel 5 wordt vervangen door:\n“DEEL 5: GEVAARLIJKE STOFFEN EN MENGSELS WAAROP ARTIKEL 29, LID 3, VAN TOEPASSING IS\nStortklaar cement en beton in natte toestand gaan vergezeld van een afschrift van de etiketteringselementen overeenkomstig artikel 17."},{"id":"e4","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“3 bis. Artikel 1, punten 14, 15, punt c), 26 en 27, bijlage I, punten 2 en 3, en bijlage II, punt 2, zijn van toepassing met ingang van 1 januari 2028.”"},{"id":"e5","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-ac9bd87bfff7f6e06f31ec77","quote":"mogen stoffen en mengsels tot en met 31 december 2027 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punt 14, punt 15, c), en punt 26 van deze verordening en bijlage I, punten 2 en 3, en bijlage II, punt 2, bij deze verordening."},{"id":"e6","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-01b63d64d35d06bd826c7a10","quote":"1. Als gevaarlijk ingedeelde stoffen en mengsels die zijn verpakt, worden van een etiket voorzien dat de volgende elementen bevat:\na) de naam, het adres en het telefoonnummer van de leverancier(s);\nb) de nominale hoeveelheid van de stof of het mengsel in de aan het publiek aangeboden verpakking, tenzij die hoeveelheid elders op de verpakking wordt vermeld;\nc) productidentificaties zoals vermeld in artikel 18;\nd) indien toepasselijk, gevarenpictogrammen overeenkomstig artikel 19;\ne) indien toepasselijk, signaalwoorden overeenkomstig artikel 20;\nf) indien toepasselijk, gevarenaanduidingen overeenkomstig artikel 21;\ng) indien toepasselijk, de toepasselijke veiligheidsaanbevelingen overeenkomstig artikel 22;\nh) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25.\n2. Het etiket wordt gesteld in de officiële taal of talen van de lidstaat (lidstaten) waar de stof of het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cd0ed5b48853f9812d028a62","quote":"3. Afvalstoffen als omschreven in Richtlijn 2006/12/EG van het Europees Parlement en de Raad van 5 april 2006 betreffende afvalstoffen ( 2 ) zijn geen stof, mengsel of voorwerp in de zin van artikel 2 van deze verordening."},{"id":"e11","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-d58cbf9eabef4408dd5e0256","quote":"Verordening (EG) nr. 1272/2008 bevat geen regels voor de etikettering van chemische stoffen die zonder verpakking aan het grote publiek worden geleverd, behalve voor stortklaar cement en beton in natte toestand."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"In het geval van niet-verpakte mengsels moet de UFI op het veiligheidsinformatieblad worden vermeld of moet de UFI, naargelang het geval, worden opgenomen in het in artikel 29, lid 3, bedoelde afschrift van de etiketteringselementen."}],"actor":{"text":"The supplier: the manufacturer, importer, downstream user or distributor that places the hazardous ready-mixed cement or wet concrete on the market (art. 4(4) and art. 2, point 26). Part 5 itself names no actor.","evidenceIds":["e1","e7","e8"]},"action":{"text":"Makes sure that a copy of the label elements of art. 17 goes with the material. As far as each applies, these are: name, address and telephone number of the supplier(s); product identifiers; hazard pictograms; signal words; hazard statements; precautionary statements; and supplemental information (art. 17(1)). The nominal quantity is also in that list, but only for a package offered to the public. The label is in the official language or languages of the Member State where the material is placed on the market, unless that State provides otherwise (art. 17(2)). For an unpackaged mixture, a required UFI goes on the safety data sheet or, as the case may be, in this copy (Annex VIII, Part A, point 5.3).","evidenceIds":["e1","e9","e12"]},"conditions":[{"text":"The ready-mixed cement or wet concrete is classified as hazardous and is offered to the public without packaging (art. 29(3) with Annex II, Part 5).","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Waste is not a substance or mixture under the CLP Regulation (art. 1(3)), so this rule does not cover it.","evidenceIds":["e10"]}],"timing":[{"text":"This wording of Part 5 was brought in by Annex II, point 2, of Regulation (EU) 2024/2865. That point applies from 1 January 2028 (art. 2(3a) of that regulation, inserted by Regulation (EU) 2025/2439). The consolidated CLP text prints the new wording without this date. CHECK THIS DATE BEFORE RELYING ON IT: an EU act that was adopted in November 2026 but is not archived here may postpone it (see limitations).","evidenceIds":["e3","e4"]},{"text":"Until 31 December 2027 the new wording may already be followed by way of derogation from the Part 5 that applied on 9 December 2024 (art. 2(6) of Regulation (EU) 2024/2865, added by Regulation (EU) 2025/2439).","evidenceIds":["e5"]},{"text":"Before this wording applies there is no gap to rely on: recital 20 of Regulation (EU) 2024/2865 says that the CLP Regulation already had a labelling rule for unpackaged ready-mixed cement and wet concrete supplied to the general public. That former Part 5 is not archived.","evidenceIds":["e11"]}],"limitations":["The start date may move. A regulation simplifying the chemicals rules (Council document PE-CONS 48/1/26, procedure 2025/0531 (COD)) was adopted in November 2026. It is not archived. According to web pages read on 26 December 2026, for orientation only and not as evidence, it would replace Part 5 again, keep a rule on ready-mixed cement and wet concrete, and make both that text and the point quoted here apply from 18 months after its own entry into force. No publication in the Official Journal was found on that day, but the search could not rule it out. Until publication and entry into force are confirmed, 1 January 2028 is the date in the archived law. Check the Official Journal before relying on it.","Verify application dates and scope; a delivery ticket or digital record is not automatically sufficient unless all applicable requirements are met.","The former Part 5, which applies until this wording does, is not archived, so its exact words on ready-mixed cement and concrete are UNKNOWN here. Whether a delivery to a professional building site is an offer \"to the public\" is not settled by the texts read; for professional users the safety data sheet rules of REACH art. 31 must be checked separately.","Not worked out here: when the mixture needs a unique formula identifier (UFI). The other exclusions of art. 1 (such as customs supervision, controlled scientific research and defence) are not listed as exceptions.","Read in the consolidated text of 1 July 2026 and the two archived amending regulations only. Later amendments are not archived. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e4","e3","e6","e11"],"note":"Future rule; 1 January 2028 is the date in the archived law. Annex II, point 2, of Regulation (EU) 2024/2865, which replaces Part 5, applies from 1 January 2028 (Art. 2(3 bis), inserted by Regulation (EU) 2025/2439; the earlier date was 1 July 2026). Until 31 December 2027 this wording may be followed voluntarily; the former Part 5 is not archived, but recital 20 of Regulation (EU) 2024/2865 says that a rule on ready-mixed cement and wet concrete already existed. The present Art. 29(3) starts earlier, on 1 July 2026 (Art. 1, point 13). The date must be checked before use: an act adopted in November 2026 (PE-CONS 48/1/26), not archived and not found in the Official Journal on 26 December 2026, may postpone it to 18 months after that act enters into force."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived texts. The adopted but not archived act PE-CONS 48/1/26 may replace this Part 5 with a new text."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-5f83ff6dde1a5a1aef8be61f (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### flemish-vlarebo-2007 p-73f4066aabe0c68c1915ab42 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### flemish-vlarebo-2007 p-667a627ee408a6e85ee980a6 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### flemish-vlarebo-2007 p-4b62adab5e717eb82d53e244 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### flemish-vlarebo-2007 p-f9c84475edb48ed67ae4e308 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### flemish-vlarebo-2007 p-8321c7c4196dfeb5727f7fc3 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### flemish-vlarebo-2007 p-0d986d75fe995ccf0ddf52a2 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### ovam-vlarem-i-annex1-2015-05-31 p-7da4c5088106141503cb3b75 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### ovam-vlarem-i-annex1-2015-05-31 p-c7229b4b8a49cfd7132d585f (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### ovam-vlarem-i-annex1-2015-05-31 p-2ebd3a08a1626ef4de84cc50 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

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

### ovam-vlarem-i-annex1-2015-05-31 p-d11cff20420eec52b17c367e (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
drijfkracht van 5 kW tot en met 25
kW wanneer volledig of
gedeeltelijk gelegen in gebied
ander dan industriegebied,
respectievelijk van 5 kW tot en
met 60 kW wanneer volledig
gelegen in industriegebied
2° en verder, benevens de niet-
ingedeelde aanhorigheden, uitsluitend
bijkomend één of meer van de
volgende onderdelen omvatten:
a) afvalwater:
Voor de toepassing van deze
subrubriek wordt:
a) onder “het gemeentelijk
zoneringsplan” verstaan, het
zoneringsplan bedoeld in
```

### ovam-vlarem-i-annex1-2015-05-31 p-1f50b94d22c8544ae11381a9 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
artikel 1, 6° van het besluit
van de Vlaamse Regering van
10 maart 2006 houdende de
vaststelling van de regels voor
de scheiding tussen de
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 61/199
gemeentelijke en
bovengemeentelijke
saneringsverplichting en de
vaststelling van de
zoneringsplannen;
[...] [...]
[...] [...]
1) het, zonder behandeling in een
afvalwaterzuiveringsinstallatie,
lozen van huishoudelijk
afvalwater, ander dan
afkomstig van
woongelegenheden, met een
```

### ovam-vlarem-i-annex1-2015-05-31 p-4b4c3c69e62fa3a0291f17a3 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
dieselmotor met een totaal
nominaal vermogen van 100 kW
tot en met 300 kW wanneer
volledig gelegen in industriegebied
c) elektrische transformatoren met
een individueel nominaal
vermogen van 100 kVA tot en met
1.000 kVA
d) vaste inrichtingen voor het laden
van elektrische accumulatoren
door middel van toestellen met
een geïnstalleerd totaal vermogen
van meer dan 10 kW
e) al dan niet overdekte ruimten
waarin 3 tot en met 25
autovoertuigen en/of
aanhangwagens worden gestald,
andere dan personenwagens
f) niet-huishoudelijke inrichtingen
voor het wassen van voertuigen en
```

### ovam-vlarem-i-annex1-2015-05-31 p-225496d6d8767dd50fe51e42 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
hun aanhangwagens, beperkt tot
minder dan 10
voertuigen/aanhangwagens per
dag wanneer volledig of
gedeeltelijk gelegen in gebied
ander dan industriegebied,
respectievelijk zonder beperking
wanneer volledig gelegen in
industriegebied
g) al dan niet overdekte ruimte
waarin:
Uitzonderingen:
1) De opslag van voertuigwrakken
of afgedankte voertuigen op de
plaats van productie is niet
ingedeeld in onderhavige
rubriek 15.5.2°.g) indien de
opslag gebeurt in functie van
een regelmatige afvoer.
VLAREM I + bijlage(n)
```

### ovam-vlarem-i-annex1-2015-05-31 p-49b105b44bf008ce18793099 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
Geconsolideerde versie van 31-05-2015 Pagina 63/199
2) De opslag van voertuigwrakken
of afgedankte voertuigen
ontstaan uit de
aanvaardingsplicht,
terugnameplicht of de vrijwillige
terugname, is niet ingedeeld in
onderhavige rubriek 15.5.2°.g)
indien de opslag gebeurt bij de
eindverkoper, tussenhandelaar,
producent of invoerder van de
stoffen en indien de opslag
gebeurt in functie van een
regelmatige afvoer.
1° maximaal 25 ton of 25
voertuigwrakken of afgedankte
voertuigen die noch
vloeistoffen, noch andere
gevaarlijke onderdelen
bevatten, gestald worden (deze
```

### ovam-vlarem-i-annex1-2015-05-31 p-35a7b037ca77b32b700f2378 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
afgedankte voertuigen zijn
enkel afkomstig van erkende
centra);
2° maximaal 5 ton of 5
voertuigwrakken of afgedankte
voertuigen die nog wel
vloeistoffen en/of andere
gevaarlijke onderdelen
bevatten, gestald worden;
3° maximaal 25 geaccidenteerde
voertuigen gestald worden
h) luchtcompressoren en
airconditioning-installaties met een
koelmiddelinhoud < 30 kg met een
totale geïnstalleerde drijfkracht
van 5 kW tot en met 200 kW
i) opslagplaatsen voor
samengeperste, vloeibaar
gemaakte of in oplossing
gehouden gassen in vaste
```

### ovam-vlarem-i-annex1-2015-05-31 p-fa17aca5b9710e21edad3f9f (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
reservoirs met een gezamenlijk
waterinhoudsvermogen tot en met
3.000 liter
j) opslagplaatsen voor corrosieve,
irriterende, schadelijke of
oxiderende stoffen met een totaal
inhoudsvermogen van 200 tot en
met 1.000 kg wanneer volledig of
gedeeltelijk gelegen in gebied
ander dan industriegebied,
respectievelijk 200 tot en met
10.000 kg wanneer volledig
gelegen in industriegebied
k) opslagplaatsen voor P1-producten
in andere recipiënten dan vaste
houders met een totaal
inhoudsvermogen van 50 liter tot
en met 500 liter wanneer volledig
of gedeeltelijk gelegen in gebied
ander dan industriegebied,
```

### ovam-vlarem-i-annex1-2015-05-31 p-2a260a4191c0305a7e1c88aa (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
respectievelijk van 50 liter tot en
met 1.000 liter wanneer volledig
gelegen in industriegebied
l) opslagplaatsen voor P2-producten
in andere recipiënten dan vaste
houders met een totaal
inhoudsvermogen van 100 liter tot
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 64/199
en met 5.000 liter
m) opslagplaatsen voor P3-producten
met een totaal inhoudsvermogen
van 100 liter tot en met 20.000
liter
n) opslagplaatsen voor P4-producten
met een totaal inhoudsvermogen
van 200 liter tot en met 50.000
liter
o) opslagplaatsen voor
milieugevaarlijke stoffen met een
```

### ovam-vlarem-i-annex1-2015-05-31 p-bd67d94cf8bd1e22694a9b97 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
opslagcapaciteit van meer dan 100
kg tot en met 1.000 kg
p) brandstofverdeelinstallaties voor
motorvoertuigen voor de verdeling
van P3-producten waarmee
uitsluitend eigen voertuigen
worden bevoorraad met maximaal
één verdeelslang
q) opslagplaatsen voor gevaarlijke
stoffen (volgens EG-richtlijn
67/548/EEG) in verpakkingen van
maximaal 25 liter of 25 kg voor
zover de maximale opslag
begrepen is tussen 50 kg of 50
liter en 5.000 kg of 5.000 liter
r) installaties voor het mechanisch
behandelen van metalen met een
geïnstalleerde totale drijfkracht
van 5 kW tot en met 100 kW
wanneer volledig of gedeeltelijk
```

### ovam-vlarem-i-annex1-2015-05-31 p-6e8b2c24870b0f1838f4cd39 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
gelegen in gebied ander dan
industriegebied, respectievelijk
van 5 kW tot en met 200 kW
wanneer volledig gelegen in
industriegebied
s) installaties voor het ontvetten van
metalen of voorwerpen uit metaal
[...] met een totaal
inhoudsvermogen van de baden en
spoelbaden of van de
opvangrecipiënten voor de opvang
van de gebuikte chemicaliën als
niet gebruikgemaakt wordt van
behandelingsbaden en spoelbaden
van 10 liter tot en met 300 liter
wanneer volledig of gedeeltelijk
gelegen in gebied ander dan
industriegebied, respectievelijk
van 10 liter tot en met 1.000 liter
wanneer volledig gelegen in
```

### ovam-vlarem-i-annex1-2015-05-31 p-59cb3a79cff14d96a18fe533 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
industriegebied
t) vast opgestelde motoren met een
totaal nominaal vermogen van 10
kW tot en met 300 kW wanneer de
inrichting volledig gelegen is in een
industriegebied, respectievelijk 10
kW tot en met 100 kW wanneer de
inrichting volledig of gedeeltelijk is
gelegen in een gebied ander dan
industriegebied
Voor de vast opgestelde motoren
met minder dan 360 bedrijfsuren
per kalenderjaar die
noodgeneratoren aandrijven, moet
het nominaal vermogen maar voor
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 65/199
5O % in rekening worden gebracht
voor het bepalen van het totaal
nominaal vermogen.
```

### ovam-vlarem-i-annex1-2015-05-31 p-e2bc2da9c389707b5ba82f16 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
b) meer dan 500 1 B B
kW, wanneer de
inrichting volledig
of gedeeltelijk is
gelegen in een
gebied ander dan
industriegebied
Rubriek 15. GARAGES, PARKEERPLAATSEN EN HERSTELLINGSWERKPLAATSEN VOOR
MOTORVOERTUIGEN.
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
15. Garages, parkeerplaatsen en
herstellingswerkplaatsen voor
motorvoertuigen.
De in deze rubriek vermelde
gebieden betreffen de gebieden
zoals bepaald door de
stedenbouwkundige voorschriften
van een goedgekeurd plan van
aanleg, een ruimtelijk
```

### ovam-vlarem-i-annex1-2015-05-31 p-0e522184d89e41a40e359e0f (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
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
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 59/199
bedrijventerrein voor kantoren;
- specifiek regionaal
bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen
Rubriek 15.1. Stallen van voertuigen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
```

### ovam-vlarem-i-annex1-2015-05-31 p-cd60fb431077a832820be5b8 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
kingen nator verslag
15.1. Al dan niet overdekte ruimte,
andere dan deze bedoeld in rubriek
15.5 en rubriek 19.8, waarin
gestald worden:
1° 3 tot en met 25 3
autovoertuigen en/of
aanhangwagens, andere dan
personenwagens
2° meer dan 25 autovoertuigen 2
en/of aanhangwagens, andere
dan personenwagens
Rubriek 15.2. Werkplaatsen voor het herstellen van motorvoertuigen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
15.2. Werkplaatsen voor het nazicht, het 3 A
herstellen en het onderhouden van
motorvoertuigen (met inbegrip van
carrosseriewerkzaam-heden),
andere dan deze bedoeld in rubriek
```

### ovam-vlarem-i-annex1-2015-05-31 p-4a3232b69258982227193f33 (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
industriegebied
2° a) meer dan 200 kW 2 A A
tot en met 1.000
kW, wanneer de
inrichting volledig
is gelegen in een
industriegebied
b) meer dan 100 kW 2 A A
tot en met 500
kW, wanneer de
inrichting volledig
of gedeeltelijk is
gelegen in een
gebied ander dan
industriegebied
3° a) meer dan 1.000 1 B B
kW, wanneer de
inrichting volledig
is gelegen in een
industriegebied
```

### eu-machinery-directive-2006-42 p-9898ac6a79d5f076470ac7ac (context by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
a)
met fysieke kracht bediende machines en hijs- of hefgereedschappen: 1,5;
b)
andere machines: 1,25 .
De machine moet zodanig zijn ontworpen en gebouwd dat zij zonder defect de dynamische beproeving, die wordt verricht met de maximale werklast vermenigvuldigd met de dynamische-beproevingscoëfficiënt, kan doorstaan. Deze dynamische-beproevingscoëfficiënt wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 1,1 . Deze proeven worden in de regel uitgevoerd met de aangegeven nominale snelheden. Wanneer de bedieningskring van de machine meerdere gelijktijdige bewegingen toelaat, moeten de proeven worden uitgevoerd onder de ongunstigste omstandigheden, hetgeen over het algemeen het geval is wanneer de bewegingen worden gecombineerd.
4.1.2.4. Schijven, trommels, rollen, kabels en kettingen
De diameter van de schijven, trommels en rollen moet zijn afgestemd op de afmetingen van de kabels of kettingen waarmee zij kunnen worden uitgerust.
De trommels en schijven moeten zodanig zijn ontworpen, gebouwd en aangebracht dat de kabels of kettingen waarmee zij zijn uitgerust, kunnen oprollen zonder dat zij er zijdelings aflopen.
De kabels die rechtstreeks lasten dragen of ondersteunen mogen alleen aan de uiteinden een splits hebben. Splitsen zijn echter wel toegelaten in installaties die door hun ontwerp bestemd zijn om regelmatig aan andere gebruiksdoeleinden te worden aangepast.
De gebruikscoëfficiënt van het geheel van kabel en uiteinden wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt bedraagt in de regel 5.
De gebruikscoëfficiënt van hijskettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt bedraagt in de regel 4.
Om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant of diens gemachtigde voor elk rechtstreeks voor het hijsen van de last gebruikt type ketting en kabel en voor elk type kabeluiteinde de passende proeven verrichten of laten verrichten.
4.1.2.5. Hijs- en hefgereedschap en de componenten ervan
Bij de bepaling van de afmetingen van de hijs- en hefhulpstukken en de componenten ervan moet rekening zijn gehouden met moeheids- en verouderingsverschijnselen over een met de beoogde levensduur overeenkomend aantal bedrijfscycli onder de voor de aangegeven toepassing gespecificeerde bedrijfsomstandigheden.
Bovendien geldt het volgende:
a)
de gebruikscoëfficiënt van het geheel van metalen kabel en kabeluiteinden moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 5. De kabels mogen alleen aan de uiteinden een splits of lus hebben;
b)
wanneer kettingen van gelaste schalmen worden gebruikt, moeten deze van het type met korte schalmen zijn. De gebruikscoëfficiënt van de kettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
c)
```

### eu-machinery-directive-2006-42 p-30cec0516e9f0e7000be71c8 (cited by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
de gebruikscoëfficiënt van kabels of stroppen van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor de beoogde gebruiksomstandigheden. Indien dit niet het geval is, wordt de coëfficiënt in de regel op een hogere waarde vastgelegd om een gelijkwaardig veiligheidsniveau te bieden. Kabels of stroppen van textielvezel mogen geen knopen, splitsen of verbindingen hebben, behalve aan het uiteinde van de strop of aan de verbinding van een gesloten strop/lus;
d)
de gebruikscoëfficiënt van alle metalen componenten van een strop, of de in combinatie met een strop gebruikte metalen delen, wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
e)
de maximale werklast van een meerwegstrop wordt berekend op basis van de gebruikscoëfficiënt van de zwakste draad, het aantal draden en een verminderingsfactor die afhangt van de wijze waarop de last wordt aangeslagen;
f)
om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant of diens gemachtigde voor elk van de onder a), b), c) en d) genoemde typen onderdelen de passende proeven verrichten of laten verrichten.
4.1.2.6. Beheersing van de bewegingen
De inrichtingen voor het beheersen van de bewegingen moeten zodanig werken dat de machine waarop zij zijn aangebracht veilig blijft.
a)
De machine moet zodanig zijn ontworpen, gebouwd of uitgerust met inrichtingen dat de amplitude van de bewegingen van haar componenten binnen de daarvoor vastgestelde grenzen blijft. Een waarschuwingssignaal moet in voorkomend geval aankondigen dat die inrichtingen in werking treden.
b)
Wanneer verscheidene vaste of op rails voortbewogen machines tegelijkertijd bewegingen kunnen uitvoeren waarbij kans op botsingen bestaat, moeten deze machines zodanig zijn ontworpen en gebouwd dat zij kunnen worden uitgerust met systemen waarmee dit risico kan worden vermeden.
c)
De machine moet zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken wanneer de krachtbron geheel of gedeeltelijk uitvalt of zelfs wanneer de bediener ophoudt de machine te bedienen.
d)
Het mag onder normale bedrijfsomstandigheden niet mogelijk zijn de last uitsluitend met gebruikmaking van de frictierem te laten zakken, behalve bij machines waarvan de functie een dergelijke toepassing vereist.
e)
De grijporganen moeten zo zijn ontworpen en geconstrueerd dat een ongewild vallen van de last wordt vermeden.
4.1.2.7. Bewegingen bij de behandeling van lasten
```

### eu-machinery-directive-2006-42 p-b22e0002183a0e61222d75ab (context by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
De bedieningspost van de machines moet zich op een plaats bevinden waar het zicht op de baan van de bewegende delen optimaal is om mogelijke botsingen met personen, materieel of andere machines die tegelijkertijd kunnen bewegen en die een mogelijke bron van gevaar zijn, te voorkomen.
Machines met geleide last moeten zodanig zijn ontworpen en gebouwd dat wordt voorkomen dat personen verwond kunnen worden door bewegingen van de last, de drager of eventuele tegengewichten.
4.1.2.8. Machines die vaste stopplaatsen bedienen
4.1.2.8.1. Bewegingen van de drager
De bewegingen van de drager van machines die vaste stopplaatsen bedienen, moeten gebeuren langs starre geleiders voor de bewegingen naar en op de stopplaatsen. Schaarsystemen worden eveneens als starre geleiding beschouwd.
4.1.2.8.2. Toegang tot de drager
Wanneer personen toegang tot de drager hebben, moet de machine zodanig ontworpen en gebouwd zijn dat de drager stationair blijft gedurende de tijd dat personen toegang tot de drager hebben, in het bijzonder tijdens het laden en lossen.
De machine moet zodanig ontworpen en gebouwd zijn dat het niveauverschil tussen de drager en de bedienende stopplaats geen risico voor struikelen oplevert.
4.1.2.8.3. Risico's in verband met contact met de bewegende drager
De doorlopen ruimte moet tijdens de normale werking ontoegankelijk worden gemaakt indien dat nodig is om te voldoen aan het vereiste van punt 4.1.2.7, tweede alinea.
Indien het risico bestaat dat personen die zich tijdens inspectie of onderhoud onder of boven de drager bevinden, geplet kunnen worden tussen de drager en vaste gedeelten, moet voor voldoende vrije ruimte worden gezorgd door middel van veiligheidsruimten of van mechanische inrichtingen die de beweging van de drager blokkeren.
4.1.2.8.4. Risico in verband met een last die van de drager valt
Indien er een risico kan ontstaan doordat de last van de drager valt, moet de machine zodanig zijn ontworpen en gebouwd dat dit risico wordt voorkomen.
4.1.2.8.5. Stopplaatsen
Risico's in verband met contact van personen op stopplaatsen met de bewegende drager of andere bewegende delen moeten worden voorkomen.
Indien het risico bestaat dat personen in de door de drager doorlopen ruimte vallen wanneer de drager niet op de stopplaats aanwezig is, moeten afschermingen worden aangebracht om dit risico te voorkomen. Deze afschermingen mogen niet in de richting van de doorlopen ruimte opengaan. Ze moeten voorzien zijn van een vergrendelingsinrichting bediend door de positie van de drager, ter voorkoming van:
—
gevaarlijke bewegingen van de drager, voordat de afschermingen gesloten en vergrendeld zijn,
—
de gevaarlijke opening van een afscherming, voordat de drager is gestopt op de overeenstemmende stopplaats.
```

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
Artikel 50
Sancties
1.
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op overtredingen van deze verordening door marktdeelnemers, en nemen alle nodige maatregelen om ervoor te zorgen dat deze sancties worden toegepast. De sancties moeten doeltreffend, evenredig en afschrikkend zijn, en kunnen in het geval van ernstige overtredingen strafrechtelijke sancties omvatten.
2.
De lidstaten stellen de Commissie uiterlijk op ►C1 20 oktober 2026 ◄ van die voorschriften en maatregelen in kennis en delen haar onverwijld alle latere wijzigingen daarvan mee.
HOOFDSTUK IX
OVERGANGS- EN SLOTBEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
Artikel 51
Intrekkingen
1.
Richtlijn 73/361/EEG wordt ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 73/361/EEG gelden als verwijzingen naar deze verordening.
2.
Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
02023R1230 — NL — 27.07.2026 — 002.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
(PB L 165 van 29.6.2023, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2024/2748 VAN HET EUROPEES PARLEMENT EN DE RAAD van 9 oktober 2024
L 2748
1
8.11.2024
►M2
VERORDENING (EU) 2026/1744 VAN HET EUROPEES PARLEMENT EN DE RAAD van 8 juli 2026
```

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
L 1744
1
24.7.2026
Gerectificeerd bij:
►C1
Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)
►C2
Rectificatie, PB L 90277, 25.3.2025, blz. 1 (2023/1230)
▼B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
HOOFDSTUK I
ALGEMENE BEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
Artikel 53
Evaluatie en herziening
1.
Uiterlijk op ►C1 20 juli 2028 ◄ en daarna om de vier jaar, dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en herziening van deze verordening. De verslagen worden openbaar gemaakt.
2.
Met inachtneming van de technische vooruitgang en de in de lidstaten opgedane ervaring als bedoeld in artikel 6, neemt de Commissie in haar verslag een evaluatie op van de volgende aspecten van deze verordening:
a)
de essentiële gezondheids- en veiligheidseisen van bijlage III;
b)
de conformiteitsbeoordelingsprocedure voor in bijlage I opgenomen machines en verwante producten.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
3.
Uiterlijk op ►C1 20 juli 2026 ◄ en daarna om de vijf jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in dat specifiek de beoordeling van artikel 6, leden 4 en 5, van deze verordening betreft. De verslagen worden openbaar gemaakt.
De Commissie neemt in haar verslagen de volgende elementen op:
a)
een samenvatting van de gegevens en informatie die de lidstaten overeenkomstig artikel 6, lid 5, tijdens de verslagperiode hebben verstrekt;
b)
een beoordeling van de lijst van categorieën van machines en verwante producten in bijlage I, in het licht van de criteria van artikel 6, lid 4.
In de verslagen gaat de Commissie na of de door de lidstaten verstrekte gegevens en informatie beschikbaar en adequaat zijn, onder andere wat betreft de toereikendheid en geschiktheid ervan voor het maken van vergelijkingen, en stelt zij de eventuele tekortkomingen vast die een doeltreffende werking en handhaving van artikel 6 in de weg staan.
```

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
Artikel 54
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .
De volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:
a)
de artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;
b)
```

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-directive-2006-42 p-78ba41d93c7fd1f22faeee60 (context by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
a)
de technische kenmerken van de machine, met name:
—
de maximale werklast en zo nodig een kopie van het plaatje of de tabel met de werklasten als omschreven in punt 4.3.3, tweede alinea,
—
de op steun- en bevestigingspunten uitgeoefende krachten en, in voorkomend geval, de kenmerken van de banen,
—
zo nodig een omschrijving van de ballast en de manieren om deze aan te brengen;
b)
de inhoud van het onderhoudsboekje voor de machine, indien dit niet met de machine wordt meegeleverd;
c)
de werkwijze die moet worden gevolgd indien het rechtstreekse zicht dat de bediener op de last heeft, niet toereikend is;
d)
indien nodig, een beproevingsverslag met details betreffende de statische en dynamische beproevingen die door of voor de fabrikant of diens gemachtigde zijn verricht;
e)
voor machines die niet in de lokalen van de fabrikant gebruiksklaar worden gemonteerd, de nodige instructies voor het nemen van de in punt 4.1.3 bedoelde maatregelen vóór de eerste inbedrijfstelling ervan.
5. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES DIE BESTEMD ZIJN VOOR GEBRUIK BIJ ONDERGRONDSE WERKZAAMHEDEN
Machines bestemd om bij ondergrondse werkzaamheden te worden gebruikt, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
5.1. RISICO DOOR ONVOLDOENDE STABILITEIT
Wandelondersteuningen moeten zodanig zijn ontworpen en gebouwd dat bij verplaatsing ervan een goede oriëntatie mogelijk is en dat zij niet kantelen voor en tijdens het onder druk brengen en na het wegnemen van de druk. Zij moeten zijn voorzien van verankeringen voor de kopplaten van de afzonderlijke hydraulische steunbalken.
```

### eu-machinery-directive-2006-42 p-851996009f9512abcb30cabd (cited by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
5.2. DOORTOCHT
Wandelondersteuningen moeten personen een ongehinderde doortocht bieden.
5.3. BEDIENINGSORGANEN
De bedieningsorganen voor het versnellen en afremmen van op rails rijdende machines moeten met de hand worden bediend. Vrijgavevoorzieningen mogen echter met voetbediening zijn uitgevoerd.
De bedieningsorganen van wandelondersteuningen moeten zodanig zijn ontworpen en aangebracht dat de bedieners tijdens het schiften beschut zijn door een ter plaatse aanwezige stut. De bedieningsorganen moeten beschermd zijn tegen iedere ongewilde inschakeling.
5.4. STOPPEN
Machines op rails met eigen aandrijving die bestemd zijn voor ondergrondse werkzaamheden, moeten zijn uitgerust met een vrijgavevoorziening die ingrijpt op het circuit dat de beweging van de machine bepaalt, zodat de verplaatsing wordt stopgezet wanneer de bediener de verplaatsing niet langer beheerst.
5.5. RISICO VAN BRAND
Het vereiste van punt 3.5.2, tweede streepje, is verplicht voor machines die sterk ontvlambare delen bevatten.
Het remsysteem van machines die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, moet zodanig zijn ontworpen en geconstrueerd dat het geen vonken of brand kan veroorzaken.
Machines met een verbrandingsmotor die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, mogen uitsluitend zijn uitgerust met een motor waarbij een brandstof met lage dampspanning wordt gebruikt en waarbij elektrische vonken uitgesloten zijn.
5.6. RISICO'S TEN GEVOLGE VAN DE UITSTOOT VAN GASSEN
De uitstoot van uitlaatgassen van verbrandingsmotoren mag niet naar boven worden afgevoerd.
6. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES WAARAAN GEVAREN IN VERBAND MET HET HEFFEN VAN PERSONEN ZIJN VERBONDEN
Machines waaraan gevaren in verband met het heffen of hijsen van personen zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
6.1. ALGEMEEN
6.1.1. Mechanische sterkte
De drager, alsmede eventuele luiken, moeten zodanig ontworpen en gebouwd zijn dat zij qua ruimte en sterkte berekend zijn op het maximale aantal personen en de maximale werklast.
De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines die bestemd zijn voor het heffen of hijsen van personen en moeten in de regel worden verdubbeld. Machines die bestemd zijn voor het heffen van personen of personen en goederen moeten voorzien zijn van een ophangings- of ondersteuningsinrichting voor de drager die zodanig is ontworpen en gebouwd dat een aanvaardbaar algemeen veiligheidsniveau wordt gegarandeerd en dat wordt voorkomen dat de drager valt.
Wanneer de drager aan kabels of kettingen is opgehangen, zijn in de regel ten minste twee onafhankelijke kabels of kettingen vereist, elk met een eigen verankering.
```

### eu-machinery-directive-2006-42 p-bac9f24bd11e80fc2b7a7fd3 (context by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
6.1.2. Controle van de belasting voor machines die worden aangedreven door een andere krachtbron dan menskracht
De eisen van punt 4.2.2 zijn van toepassing ongeacht de waarden van de maximale werklast en van het maximale kantelmoment, tenzij de fabrikant kan aantonen dat er geen risico voor overbelasting of kantelen bestaat.
6.2. BEDIENINGSORGANEN
Wanneer de veiligheidseisen niet verplichten tot andere oplossingen, moet de drager in de regel zodanig zijn ontworpen en gebouwd dat de personen in de drager beschikken over bedieningsorganen om de drager te laten stijgen en dalen en in voorkomend geval andere verplaatsingen.
Tijdens bedrijf moeten deze bedieningsorganen voorrang hebben op alle andere bedieningsorganen voor dezelfde bewegingen, behalve op de noodstopinrichtingen.
De bedieningsorganen voor deze bewegingen moeten van het „hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager zelf volledig omsloten is.
6.3. RISICO VOOR PERSONEN IN OF OP DE DRAGER
6.3.1. Risico's in verband met bewegingen van de drager
Machines voor het heffen of hijsen van personen moeten zodanig zijn ontworpen, gebouwd of uitgerust dat versnelling of vertraging van de drager geen risico voor personen oplevert.
6.3.2. Risico in verband met het uit of van de drager vallen
De drager mag niet zodanig hellen dat er risico voor vallen van de vervoerde personen ontstaat, ook niet tijdens de bewegingen van machine en drager.
Indien de drager is ontworpen om als werkplek te worden gebruikt, moet de stabiliteit ervan worden gewaarborgd en moeten gevaarlijke bewegingen worden voorkomen.
Indien de in punt 1.5.15 bedoelde maatregelen niet voldoende zijn, moet de drager zijn uitgerust met voldoende passende verankeringspunten voor het aantal personen dat zich in de drager kan bevinden. De verankeringspunten moeten sterk genoeg zijn om de persoonlijke beschermingsmiddelen tegen vallen te bevestigen.
Luiken in het grondvlak of het plafond of zijdeuren moeten zodanig zijn ontworpen en gebouwd dat zij niet onopzettelijk kunnen worden geopend, en de openingsrichting ervan het risico van vallen bij onverwacht opengaan ondervangt.
6.3.3. Risico in verband met voorwerpen die op de drager vallen
Indien het risico bestaat dat voorwerpen op de drager vallen en personen in gevaar brengen, moet de drager voorzien zijn van een beschermdak.
6.4. MACHINES DIE VASTE STOPPLAATSEN BEDIENEN
6.4.1. Risico's voor personen die zich in of op de drager bevinden
De drager moet zodanig zijn ontworpen en gebouwd dat risico's in verband met contacten tussen personen en/of voorwerpen in of op de drager, en vaste of bewegende elementen worden voorkomen. Indien nodig moet de drager zelf daartoe volledig worden omsloten en worden uitgerust met deuren die voorzien zijn van een vergrendelingsmechanisme dat gevaarlijke bewegingen van de drager verhindert zolang de deuren niet gesloten zijn. De deuren moeten gesloten blijven wanneer de drager stopt tussen stopplaatsen en als er gevaar bestaat voor uit of van de drager vallen.
De machine moet zodanig zijn ontworpen en gebouwd en, indien nodig, uitgerust zijn met inrichtingen dat ongecontroleerde bewegingen van de drager naar boven of naar beneden worden voorkomen. De inrichtingen moeten in staat zijn om een drager met de maximale werklast bij de voorzienbare maximumsnelheid te stoppen.
```

### eu-machinery-directive-2006-42 p-c5d9aa3c950b8ca397067b2a (context by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
Artikel 25
Intrekking
▼C1
Richtlijn 98/37/EG wordt ingetrokken met ingang van 29 december 2009.
▼B
Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze richtlijn en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-directive-2006-42 p-1cca5de0d8dd87bf6fa9d5bb (cited by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
Artikel 26
Uitvoering
1.
De lidstaten stellen uiterlijk op 29 juni 2008 de bepalingen vast, die nodig zijn om aan deze richtlijn te voldoen, en maken deze bekend. Zij stellen de Commissie onverwijld in kennis van de tekst van deze bepalingen.
Zij passen die bepalingen toe met ingang van 29 december 2009.
Wanneer de lidstaten deze bepalingen aannemen, wordt in die bepalingen zelf of bij de officiële bekendmaking daarvan naar deze richtlijn verwezen. De regels voor deze verwijzing worden vastgesteld door de lidstaten.
2.
De lidstaten delen de Commissie de tekst van de bepalingen van intern recht mee die zij op het onder deze richtlijn vallende gebied vaststellen, alsmede een transponeringstabel waarin wordt aangegeven in welke nationale bepalingen de bepalingen van deze richtlijn zijn verwerkt.
```

### eu-machinery-directive-2006-42 p-bb8064710bb3c640aaf123ed (context by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

```text
Artikel 27
Uitzondering
De lidstaten kunnen tot 29 juni 2011 het op de markt brengen en in bedrijf stellen toestaan van draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen die in overeenstemming zijn met de op de datum van aanneming van deze richtlijn vigerende nationale voorschriften.
```

### antwerp-lez-price-regulation-2026-2027 p-8cc0195d918f2709bf13580e (context by lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 5 – Tarief LEZ-dagpas
De retributie voor de LEZ-dagpas, zoals bedoeld in hoofdstuk 5 van het LEZ-reglement, bedraagt
voor alle motorvoertuigen 45 euro per afgeleverde LEZ-dagpas.
```

### antwerp-lez-price-regulation-2026-2027 p-08548d3c7884c36666f3d063 (cited by lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 6 – Tarief laattijdige registratie
De retributie voor de laattijdige registratie, zoals bedoeld in artikel 3.4, §2 en 6.3, §2 van het LEZ-
reglement, bedraagt voor alle motorvoertuigen 75 euro per registratie.
```

### antwerp-lez-price-regulation-2026-2027 p-d1f313d8137a2155ef34b6eb (context by lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 7 – Terugbetaling LEZ-toelating
```

### antwerp-lez-price-regulation-2026-2027 p-afd5fcfe543068f7a61d82b1 (context by lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
Lage-emissiezone Antwerpen - Retributiereglement 2026-2027
```

### antwerp-lez-price-regulation-2026-2027 p-48b447cdbbf192925474d73d (cited by lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 1 – Geldigheidsduur en toepassingsgebied
Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een
retributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de
Vlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone
Antwerpen, zoals ingevoerd bij gemeenteraadsbesluit van 27 juni 2016 (hierna genoemd ‘LEZ-
reglement’). De diensten bestaan uit het verlenen van de toegang tot de lage-emissiezone,
inclusief het daadwerkelijk faciliteren van die toegang en het waarborgen van een efficiënte en
veilige ontsluiting van de lage-emissiezone waarin milieuhinder wordt beperkt en een verbeterde
luchtkwaliteit wordt beoogd.
De tarieven in dit reglement zijn exclusief btw en volgen de bepalingen van de geldende btw-
regelgeving.
```

### antwerp-lez-price-regulation-2026-2027 p-c22d4a76358daa1a6d0cbf04 (context by lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 2 – Definities
De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens
de definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan.
```

### antwerp-lez-price-regulation-2026-2027 p-6a022cc548459e00d17749a7 (context by lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
o Wanneer er onnodig een LEZ-dagpas wordt aangekocht omdat de aanleiding voor
de aankoop is weggevallen en toegang tot de LEZ dus niet langer nodig is en de
aanvraag tot terugbetaling uiterlijk één week na de startdatum van de
geldigheidsduur van de LEZ-dagpas wordt ingediend.
Het bewijs van dubbele betaling moet steeds worden toegevoegd aan de aanvraag tot
terugbetaling. Het bewijs van dubbele aanvraag of het inschrijvingsbewijs kan facultatief worden
toegevoegd. De laatstbedoelde documenten kunnen steeds opgevraagd worden door de LEZ-
beheerder, waarna ze alsnog door de aanvrager verplicht moeten worden overgemaakt.
Als aan de hiervoor vermelde voorwaarden cumulatief is voldaan, wordt het betaalde tarief voor
de LEZ-dagpas terugbetaald op het opgegeven rekeningnummer. In dat geval wordt de
betreffende LEZ-dagpas ingetrokken (en wordt de ingetrokken LEZ-dagpas geacht nooit te zijn
verleend).
```

### antwerp-lez-price-regulation-2026-2027 p-352af652db8dc45425ac221d (cited by lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 9 – Retributieplichtige
De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,
de bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang
tot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie.
```

### antwerp-lez-price-regulation-2026-2027 p-6154b78493be8af4fc34c5d9 (context by lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 10 – Betaling en betalingsmodaliteiten
De betaling van de verschuldigde retributie dient te gebeuren binnen de termijnen voorzien in
het LEZ-reglement.
```

### eu-clp-regulation-1272-2008 p-fe3675b2482262ca67eefc32 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
e) op het moment van navullen is de leverancier ter plaatse beschikbaar voor onderhoud en onmiddellijke bijstand, inclusief noodhulp;
f) de navulpunten kunnen alleen buitenshuis en buiten de kantooruren worden uitgebaat als er onmiddellijke hulp kan worden geboden;
g) de via een navulpunt verstrekte stoffen of mengsels reageren niet met elkaar op een wijze die de klanten of het personeel in gevaar kan brengen;
h) het personeel van de leverancier krijgt een passende opleiding om de veiligheidsrisico’s voor consumenten, professionele gebruikers en zichzelf tot een minimum te beperken;
i) voor elke navulverpakking wordt er voldaan aan de in titel III van deze verordening vastgestelde voorschriften inzake de voorlichting over gevaren in de vorm van etikettering;
j) voor elke navulverpakking wordt er voldaan aan de in titel IV van deze verordening vastgestelde voorschriften inzake verpakking;
k) gevaarlijke stoffen of mengsels worden niet verstrekt via een navulpunt indien is voldaan aan de criteria voor indeling in een van de volgende gevarenklassen of onderverdelingen:
i) acute toxiciteit, alle categorieën;
ii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, alle categorieën;
iii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;
iv) huidcorrosie, categorie 1, alle subcategorieën;
v) ernstig oogletsel, categorie 1;
vi) sensibilisatie van de luchtwegen, alle categorieën;
vii) sensibilisatie van de huid, alle categorieën;
viii) aspiratiegevaar;
ix) mutageniteit in geslachtscellen, alle categorieën;
x) kankerverwekkendheid, alle categorieën;
xi) voortplantingstoxiciteit, alle categorieën;
xii) ontvlambare gassen, alle categorieën;
xiii) ontvlambare vloeistoffen, categorieën 1 en 2;
```

### eu-clp-regulation-1272-2008 p-405745b0e3832d4c8d0ce39b (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
xiv) ontvlambare vaste stoffen, alle categorieën;
xv) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;
xvi) hormoonontregelende werking met gevolgen voor het milieu, alle categorieën;
xvii) persistent, bioaccumulerend en toxisch;
xviii) zeer persistent en zeer bioaccumulerend;
xix) persistent, mobiel en toxisch;
xx) zeer persistent en zeer mobiel.
In afwijking van punt a) mag één enkel etiket op het navulpunt worden gebruikt voor verschillende stoffen of mengsels waarvoor de in artikel 17, lid 1, bedoelde etiketteringselementen identiek zijn, mits het etiket duidelijk de naam vermeldt van elke stof of elk mengsel waarop het van toepassing is.
▼B
4. DEEL 4: SPECIAAL VOORSCHRIFT VOOR DE ETIKETTERING VAN GEWASBESCHERMINGSMIDDELEN
Onverminderd de overeenkomstig artikel 16 van Richtlijn 91/414/EEG en bijlage V bij die richtlijn te verstrekken informatie moet in de etikettering van onder die richtlijn vallende gewasbeschermingsmiddelen de volgende zin worden opgenomen:
EUH401 — „Volg de gebruiksaanwijzing om gevaar voor de menselijke gezondheid en het milieu te voorkomen”.
▼M37
DEEL 5: GEVAARLIJKE STOFFEN EN MENGSELS WAAROP ARTIKEL 29, LID 3, VAN TOEPASSING IS
Stortklaar cement en beton in natte toestand gaan vergezeld van een afschrift van de etiketteringselementen overeenkomstig artikel 17.
Voor een stof die of mengsel dat in een tankstation wordt geleverd en rechtstreeks in een houder wordt gepompt die integrerend deel uitmaakt van een voertuig en waaruit de stof of het mengsel normaliter niet wordt verwijderd, worden de in artikel 17 bedoelde etiketteringselementen op een zichtbare plaats op de desbetreffende pomp aangebracht. Wanneer voertuigbrandstoffen in een tankstation in draagbare houders worden gepompt die bestemd zijn om brandstof te bevatten, zijn de in artikel 17 bedoelde etiketteringselementen niet alleen zichtbaar op de pomp aangebracht maar wordt een fysieke kopie ervan ook op de houders aangebracht.
▼B
BIJLAGE III
LIJST VAN GEVARENAANDUIDINGEN, AANVULLENDE GEVARENAANDUIDINGEN EN AANVULLENDE ETIKETTERINGSELEMENTEN
1. Deel 1: gevarenaanduidingen
```

### eu-clp-regulation-1272-2008 p-d8b472b8b264f6a18d27c7a8 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
▼M2
De gevarenaanduidingen worden gebruikt overeenkomstig de delen 2, 3, 4 en 5 van bijlage I.
Bij de keuze van de gevarenaanduidingen overeenkomstig de artikelen 21 en 27 mogen de leveranciers de in deze bijlage opgenomen gecombineerde gevarenaanduidingen gebruiken.
Overeenkomstig artikel 27 kunnen de volgende voorrangsbeginselen voor de gevarenaanduidingen op het etiket worden gehanteerd:
a) als de gevarenaanduiding H410 „Zeer giftig voor in het water levende organismen, met langdurige gevolgen” wordt toegekend, mag de gevarenaanduiding H400 „Zeer giftig voor in het water levende organismen” worden weggelaten;
▼M12
b) als de gevarenaanduiding H314 „Veroorzaakt ernstige brandwonden en oogletsel” wordt toegekend, mag de gevarenaanduiding H318 „Veroorzaakt ernstig oogletsel” worden weggelaten;
▼M32
c) als de gevarenaanduiding EUH441 „Sterke accumulatie in het milieu en levende organismen, met inbegrip van mensen” wordt toegekend, mag de gevarenaanduiding EUH440 „Accumulatie in het milieu en levende organismen, met inbegrip van mensen” worden weggelaten;
d) als de gevarenaanduiding EUH451 „Kan zeer langdurige en diffuse verontreiniging van watervoorraden veroorzaken” wordt toegekend, mag de gevarenaanduiding EUH450 „Kan langdurige en diffuse verontreiniging van watervoorraden veroorzaken” worden weggelaten.
▼M2
De gecombineerde gevarenaanduidingen van tabel 1.2 mogen worden gebruikt om de toedienings- of blootstellingsroute aan te geven.
▼B
Tabel 1.1
Gevarenaanduidingen voor materiële gevaren
▼M2 —————
▼B
H200 ►M2 ◄ | Taal | 2.1 — Ontplofbare stoffen, instabiel
| BG | Нестабилен експлозив.
| ES | Explosivo inestable.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 29
Vrijstelling van de voorschriften voor het etiketteren en verpakken
▼M37
1. Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I.
▼B
2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2.
▼M37
3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst.
▼B
4. Voor bepaalde als gevaarlijk voor het milieu ingedeelde mengsels kan in uitzonderingen op bepaalde voorschriften inzake milieuetikettering of in specifieke voorschriften met betrekking tot milieuetikettering worden voorzien overeenkomstig de in artikel 53 bedoelde procedure, indien een beperking van de milieueffecten kan worden aangetoond. Die uitzonderingen of specifieke voorschriften worden omschreven in bijlage II, deel 2.
▼M21
4 bis.
Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan.
▼M37
4 ter.
In afwijking van artikel 17, lid 1, is het etiketteringsvoorschrift van dat artikel niet van toepassing op de verpakking van munitie die is bestemd voor gebruik door de strijdkrachten, indien etikettering overeenkomstig dat voorschrift een onaanvaardbaar veiligheidsrisico voor de munitie, het militair personeel of het burgerpersoneel zou inhouden en er niet voor voldoende camouflage kan worden gezorgd.
In het in de eerste alinea van dit lid bedoelde geval verstrekken fabrikanten, importeurs en downstreamgebruikers aan de strijdkrachten het veiligheidsinformatieblad of, indien er geen veiligheidsinformatieblad vereist is, een kopie van de etiketteringselementen zoals bepaald in artikel 17.
▼B
5. De Commissie kan het Agentschap verzoeken nadere ontwerpen voor vrijstelling van de etiketterings- en verpakkingsvoorschriften op te stellen en die aan haar voor te leggen.
▼M37
```

### eu-clp-regulation-1272-2008 p-85de53858830bd1745a1ecdb (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 30
Aanpassing van de informatie op het etiket
1. In geval van een wijziging van de indeling of etikettering van een stof of een mengsel, die leidt tot de toevoeging van een nieuwe gevarenklasse of een strengere indeling, of die nieuwe aanvullende informatie op het etiket overeenkomstig artikel 25 vereist, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen zes maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
2. Indien een andere dan de in lid 1 van dit artikel bedoelde wijziging van de indeling of etikettering van een stof of mengsel vereist is, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen 18 maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
3. De leden 1 en 2 zijn niet van toepassing wanneer een wijziging van de indeling en etikettering van een stof of mengsel het gevolg is van een geharmoniseerde indeling en etikettering van een stof in een op grond van artikel 37, lid 5, vastgestelde gedelegeerde handeling of van een bepaling in een op grond van artikel 53, lid 1, vastgestelde gedelegeerde handeling. In dergelijke gevallen zorgt de leverancier ervoor dat het etiket wordt bijgewerkt op de datum die in de desbetreffende gedelegeerde handeling is vastgesteld.
4. De leverancier van een stof die of een mengsel dat onder het toepassingsgebied van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012 valt, werkt het etiket bij overeenkomstig die verordeningen.
▼B
HOOFDSTUK 2
Aanbrengen van etiketten
```

### eu-clp-amending-regulation-2024-2865 p-c58944fbb536e7780d2adf9e (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
viii)
aspiratiegevaar;
ix)
mutageniteit in geslachtscellen, alle categorieën;
x)
kankerverwekkendheid, alle categorieën;
xi)
voortplantingstoxiciteit, alle categorieën;
xii)
ontvlambare gassen, alle categorieën;
xiii)
ontvlambare vloeistoffen, categorieën 1 en 2;
xiv)
ontvlambare vaste stoffen, alle categorieën;
xv)
hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;
xvi)
hormoonontregelende werking met gevolgen voor het milieu, alle categorieën;
xvii)
persistent, bioaccumulerend en toxisch;
```

### eu-clp-amending-regulation-2024-2865 p-d029ceb961b5521cfe079d26 (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
xviii)
zeer persistent en zeer bioaccumulerend;
xix)
persistent, mobiel en toxisch;
xx)
zeer persistent en zeer mobiel.
In afwijking van punt a) mag één enkel etiket op het navulpunt worden gebruikt voor verschillende stoffen of mengsels waarvoor de in artikel 17, lid 1, bedoelde etiketteringselementen identiek zijn, mits het etiket duidelijk de naam vermeldt van elke stof of elk mengsel waarop het van toepassing is.”;
2)
deel 5 wordt vervangen door:
“DEEL 5: GEVAARLIJKE STOFFEN EN MENGSELS WAAROP ARTIKEL 29, LID 3, VAN TOEPASSING IS
Stortklaar cement en beton in natte toestand gaan vergezeld van een afschrift van de etiketteringselementen overeenkomstig artikel 17.
Voor een stof die of mengsel dat in een tankstation wordt geleverd en rechtstreeks in een houder wordt gepompt die integrerend deel uitmaakt van een voertuig en waaruit de stof of het mengsel normaliter niet wordt verwijderd, worden de in artikel 17 bedoelde etiketteringselementen op een zichtbare plaats op de desbetreffende pomp aangebracht. Wanneer voertuigbrandstoffen in een tankstation in draagbare houders worden gepompt die bestemd zijn om brandstof te bevatten, zijn de in artikel 17 bedoelde etiketteringselementen niet alleen zichtbaar op de pomp aangebracht maar wordt een fysieke kopie ervan ook op de houders aangebracht.”.
BĲLAGE III
In bijlage VI wordt deel 2 vervangen door:
“2. DEEL 2: DOSSIERS VOOR GEHARMONISEERDE INDELINGEN EN ETIKETTERINGEN
Dit deel bevat de algemene beginselen voor het opstellen van dossiers waarin een geharmoniseerde indeling en etikettering worden voorgesteld en gemotiveerd.
Voor de opzet en het formaat van dossiers worden de desbetreffende gedeelten van de hoofdstukken 1, 2 en 3 van bijlage I bij Verordening (EG) nr. 1907/2006 gevolgd.
Voor alle dossiers wordt eventuele relevante informatie uit de registratiedossiers in aanmerking genomen en kan alle verdere beschikbare informatie worden gebruikt. Bij gebruik van informatie over de gevaren die niet eerder aan het Agentschap is voorgelegd, wordt een deugdelijke onderzoekssamenvatting in het dossier opgenomen.
Een dossier voor geharmoniseerde indeling en etikettering bevat het volgende:
—
```

### eu-clp-amending-regulation-2024-2865 p-42261f18ca80ae08fca0d007 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Voorstel
Het voorstel bevat de identiteit van de desbetreffende stof(fen) en de voorgestelde geharmoniseerde indeling en etikettering.
—
Motivering van de voorgestelde geharmoniseerde indeling en etikettering
Rekening houdend met de algemene beginselen in deel 1 van bijlage I bij deze verordening wordt een vergelijking van de beschikbare informatie met de criteria van de delen 2 tot en met 5 opgesteld en gedocumenteerd volgens het in deel B van het chemisch veiligheidsrapport in bijlage I bij Verordening (EG) nr. 1907/2006 vastgestelde formaat.
—
Motivering van de voorgestelde groepering van stoffen met het oog op een geharmoniseerde indeling en etikettering
Wanneer voor een groep stoffen een voorstel voor een geharmoniseerde indeling en etikettering wordt gedaan, bevat het dossier een wetenschappelijke onderbouwing.
—
Motivering in geval van stoffen met andere effecten op Gemeenschapsniveau.
In het geval van stoffen met andere effecten dan kankerverwekkendheid, mutageniteit, voortplantingstoxiciteit, hormoonontregelende werking voor de menselijke gezondheid of het milieu, persistent, bioaccumulerend en toxisch, zeer persistent en zeer bioaccumulerend, persistent, mobiel en toxisch, zeer persistent en zeer mobiel, en sensibilisatie van de luchtwegen wordt onderbouwd dat er een aantoonbare behoefte is aan optreden op het niveau van de Unie. Dit geldt niet voor een werkzame stof in de zin van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012.”.
BIJLAGE IV
Bijlage VIII bij Verordening (EG) nr. 1272/2008 wordt als volgt gewijzigd:
1)
deel A wordt als volgt gewijzigd:
a)
punt 1 wordt vervangen door:
“1. AANVRAAG
1.1.
De in artikel 45, lid 1 ter en lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs die mengsels voor gebruik door consumenten in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
```

### eu-clp-application-dates-regulation-2025-2439 p-2e771df0230b297d19153f7a (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 1
Wijziging van Verordening (EU) 2024/2865
```

### eu-clp-application-dates-regulation-2025-2439 p-aa2edba3454e27b076a45e53 (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 2 van Verordening (EU) 2024/2865 wordt als volgt gewijzigd:
a)
lid 2 wordt vervangen door:
“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”
;
b)
lid 3 wordt vervangen door:
“3. Artikel 1, punten 1 en 9, artikel 1, punten 24, punt b) en d), en bijlage IV zijn van toepassing met ingang van 1 januari 2027.”
;
c)
het volgende lid wordt ingevoegd:
“3 bis. Artikel 1, punten 14, 15, punt c), 26 en 27, bijlage I, punten 2 en 3, en bijlage II, punt 2, zijn van toepassing met ingang van 1 januari 2028.”
;
d)
lid 4 wordt vervangen door:
“4. In afwijking van artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, artikel 31, lid 1, artikel 35, artikel 40, leden 1 en 2, en artikel 42, lid 1, derde alinea, van Verordening (EG) nr. 1272/2008, en bijlage I, punten 1.2.1, 1.5.1.2, en 1.5.2.4.1, bijlage II, deel 3, bij Verordening (EG) nr. 1272/2008, zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot en met 30 juni 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 18 en 22, artikel 1, punt 23, punt a), van deze verordening, en bijlage I, punten 4, 8 en 10, en bijlage II, punt 1, bij deze verordening.”
;
e)
lid 5 wordt vervangen door:
“5. In afwijking van artikel 1, lid 1, artikel 18, lid 3, punt b), artikel 45, leden 1 en 3, van Verordening (EG) nr. 1272/2008 en bijlage VIII, deel A, punten 1 en 2.1 en punt 2.4, eerste alinea, deel B, punt 1, punt 3.1, derde alinea, punt 3.6, punt 3.7, tabel 3, eerste rij, punt 4.1, eerste alinea, deel C., punten 1.2 en 1.4, deel D, punten 1, 2 en 3, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot en met 31 december 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 1 en 9, artikel 1, punten 24, b) en d), van deze verordening en bijlage IV bij deze verordening.”
```

### eu-clp-application-dates-regulation-2025-2439 p-ac9bd87bfff7f6e06f31ec77 (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
;
f)
het volgende lid wordt toegevoegd:
“6. In afwijking van artikel 30, artikel 31, lid 3, artikel 48 van Verordening (EG) nr. 1272/2008, en bijlage I, punt 1.2.1, en bijlage II, deel 5, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024 mogen stoffen en mengsels tot en met 31 december 2027 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punt 14, punt 15, c), en punt 26 van deze verordening en bijlage I, punten 2 en 3, en bijlage II, punt 2, bij deze verordening.”.
```

### eu-clp-application-dates-regulation-2025-2439 p-df7777feabbe958d68afedd7 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 2
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 26 november 2025.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
M. BJERRE
(1) Advies van 23 oktober 2025 (nog niet bekendgemaakt in het Publicatieblad).
(2) Standpunt van het Europees Parlement van 23 oktober 2025 (nog niet bekendgemaakt in het Publicatieblad) en besluit van de Raad van 17 november 2025.
(3) Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 (PB L 353 van 31.12.2008, blz. 1, ELI: http://data.europa.eu/eli/reg/2008/1272/oj).
(4) Verordening (EU) 2024/2865 van het Europees Parlement en de Raad van 23 oktober 2024 tot wijziging van Verordening (EG) nr. 1272/2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels (PB L, 2024/2865, 20.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2865/oj).
(5) Voorstel voor een verordening van het Europees Parlement en de Raad tot wijziging van de Verordeningen (EG) nr. 1272/2008, (EG) nr. 1223/2009 en (EU) 2019/1009 met betrekking tot vereenvoudiging van bepaalde vereisten en procedures voor chemische producten, COM(2025) 531.
ELI: http://data.europa.eu/eli/reg/2025/2439/oj
ISSN 1977-0758 (electronic edition)
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening gelden de volgende definities:
1. „gevarenklasse”: de aard van het fysische, gezondheids- of milieugevaar;
2. „gevarencategorie”: onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria;
3. „gevarenpictogram”: grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken;
4. „signaalwoord”: woord ter aanduiding van de relatieve ernst van het gevaar, teneinde de lezer voor een mogelijk gevaar te waarschuwen; de volgende twee niveaus worden onderscheiden:
a) „gevaar”: signaalwoord ter aanduiding van de ernstigere gevarencategorieën;
b) „waarschuwing”: signaalwoord ter aanduiding van de minder ernstige gevarencategorieën;
5. „gevarenaanduiding”: een woordcombinatie die geldt voor een gevarenklasse en -categorie, die de aard van de gevaren van een gevaarlijke stof of een gevaarlijk mengsel omschrijft en, in voorkomend geval, de ernst van het gevaar;
6. „veiligheidsaanbeveling”: een woordcombinatie die omschrijft welke de aanbevolen maatregelen zijn om de schadelijke gevolgen van blootstelling aan een gevaarlijke stof of een gevaarlijk mengsel bij gebruik of verwijdering daarvan zo klein mogelijk te maken of te voorkomen;
7. „stof”: een chemisch element en de verbindingen ervan, zoals zij voorkomen in natuurlijke toestand of bij de vervaardiging ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit ervan en alle onzuiverheden ten gevolge van het toegepaste procedé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder aantasting van de stabiliteit van de stof of wijziging van de samenstelling ervan;
8. „mengsel”: een mengsel of oplossing bestaande uit twee of meer stoffen;
9. „voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door zijn chemische samenstelling;
10. „producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;
11. „polymeer”: een stof die bestaat uit moleculen welke worden gekenmerkt door een opeenvolging van een of meer soorten monomeereenheden. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht in de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. Een polymeer bevat het volgende:
a) een gewichtsmeerderheid van moleculen die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden;
b) minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht.
In deze definitie betekent „monomeereenheid” de gereageerde vorm van een monomeer in een polymeer;
12. „monomeer”: een stof die covalente bindingen kan vormen door herhaalde koppeling van soortgelijke of ongelijke moleculen onder de voorwaarden van de voor dat proces gebruikte polymerisatiereactie;
```

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
13. „registrant”: de fabrikant, of importeur van een stof, dan wel de producent of importeur van een voorwerp, die een registratie voor een stof indient overeenkomstig Verordening (EG) nr. 1907/2006;
14. „vervaardiging”: productie of extractie van stoffen in natuurlijke toestand;
15. „fabrikant”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die in de Gemeenschap een stof vervaardigt;
16. „invoer”: het binnen het douanegebied van de Gemeenschap brengen;
17. „importeur”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die voor de invoer verantwoordelijk is;
18. „in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;
19. „downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met uitzondering van de fabrikant en de importeur, die een stof als zodanig, of in een mengsel, gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers. Wederimporteurs die vrijgesteld zijn krachtens artikel 2, lid 7, onder c), van Verordening (EG) nr. 1907/2006, worden als downstreamgebruikers beschouwd;
20. „distributeur”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met inbegrip van detailhandelaren, die een stof, als zodanig of in een mengsel, uitsluitend bewaart en in de handel brengt ten behoeve van derden;
21. „tussenproduct”: een stof die vervaardigd wordt voor en verbruikt wordt in of gebruikt wordt voor een chemische reactie, om omgezet te worden in een andere stof (hierna „synthese” genoemd);
22. „niet-geïsoleerd tussenproduct”: een tussenproduct dat tijdens de synthese niet opzettelijk wordt verwijderd (behalve voor bemonstering) uit de apparatuur waarin de synthese plaatsvindt. Deze apparatuur omvat het reactievat, de bijbehorende apparatuur en alle apparatuur waar de stof of stoffen tijdens een continue stroming of een batchprocedé doorheen gaan alsook het buizenstelsel voor de overbrenging van het ene vat naar het andere ten behoeve van de volgende reactiestap, maar omvat niet de tanks of andere vaten waarin de stof of stoffen na de vervaardiging worden bewaard;
23. „Agentschap”: het Europees Agentschap voor chemische stoffen, opgericht bij Verordening (EG) nr. 1907/2006;
24. „bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
25. „gebruik”: elke vorm van verwerking, formulering, consumptie, opslag, bewaring, behandeling, overbrenging in containers, overbrenging van de ene container naar de andere, vermenging, vervaardiging van een voorwerp of elke andere toepassing;
26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;
27. „metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden. Voor de toepassing van deze verordening worden metaallegeringen als mengsels beschouwd;
28. „UN RTDG”: aanbevelingen van de Verenigde Naties over het vervoer van gevaarlijke goederen;
29. „informatieverstrekker”: de fabrikant of importeur, dan wel de groep fabrikanten of importeurs die informatie verstrekt aan het Agentschap;
30. „wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: wetenschappelijke proefneming, analyse of chemisch onderzoek in gecontroleerde omstandigheden;
31. „ondergrens”: grenswaarde voor ingedeelde verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, boven welke zij mede bepalen of de stof, respectievelijk het mengsel moet worden ingedeeld;
32. „concentratiegrens”: drempel voor verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, die doorslaggevend kan zijn voor de indeling van de stof, respectievelijk het mengsel;
```

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
33. „onderverdeling”: onderscheid binnen gevarenklassen op basis van de blootstellingsroute of de aard van de effecten;
34. „M-factor”: een vermenigvuldigingsfactor. Deze is van toepassing op de concentratie van een stof die ingedeeld is als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, en die gebruikt wordt om middels de sommatiemethode de indeling te bepalen van een mengsel waarin de stof aanwezig is;
35. „pakket”: het volledige verpakkingsproduct, bestaande uit de verpakking en de inhoud;
36. „verpakking”: een of meer houders en andere onderdelen of materialen die nodig zijn om de inhoud te bevatten en andere veiligheidsfuncties te vervullen;
37. „tussenverpakking”: verpakkingsmiddel tussen de binnenverpakkingen of de voorwerpen en de buitenverpakking;
▼M37
38. “acutetoxiciteitsschattingen”: numerieke waarden die worden gebruikt om stoffen en mengsels in te delen in een van de vier acutetoxiciteitscategorieën op basis van de orale of dermale blootstellingsroute of blootstellingsroute via inademing;
39. “gegevensdrager”: een streepjescode die, een tweedimensionaal symbool dat of een ander medium voor het automatisch identificeren en lezen van gegevens dat met een apparaat kan worden gelezen;
40. “navulling”: handeling waarbij een consument of een professionele gebruiker een verpakking vult met een gevaarlijke stof die of een gevaarlijk mengsel dat door een leverancier wordt aangeboden in het kader van een handelsactiviteit, al dan niet tegen betaling;
41. “navulpunt”: een plaats waar een leverancier gevaarlijke stoffen of mengsels aanbiedt die consumenten of professionele gebruikers door middel van navulling kunnen kopen, ofwel handmatig ofwel door middel van automatische of semi-automatische apparatuur.
▼B
```

### eu-clp-regulation-1272-2008 p-1a21edf7b5fa8e75da6b83c2 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 16
Indeling van stoffen die in de inventaris van indelingen en etiketteringen zijn opgenomen
1. Fabrikanten en importeurs mogen een stof anders indelen dan in de inventaris van indelingen en etiketteringen is gebeurd, mits zij bij de kennisgeving overeenkomstig artikel 40 de redenen voor de indeling aan het Agentschap meedelen.
2. Lid 1 is niet van toepassing als de in de inventaris van indelingen en etiketteringen opgenomen indeling een geharmoniseerde indeling is die in bijlage VI, deel 3, is opgenomen.
TITEL III
VOORLICHTING OVER DE GEVAREN VIA HET ETIKET
HOOFDSTUK 1
Inhoud van het etiket
```

### eu-clp-regulation-1272-2008 p-01b63d64d35d06bd826c7a10 (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 17
Algemene voorschriften
1. Als gevaarlijk ingedeelde stoffen en mengsels die zijn verpakt, worden van een etiket voorzien dat de volgende elementen bevat:
a) de naam, het adres en het telefoonnummer van de leverancier(s);
b) de nominale hoeveelheid van de stof of het mengsel in de aan het publiek aangeboden verpakking, tenzij die hoeveelheid elders op de verpakking wordt vermeld;
c) productidentificaties zoals vermeld in artikel 18;
d) indien toepasselijk, gevarenpictogrammen overeenkomstig artikel 19;
e) indien toepasselijk, signaalwoorden overeenkomstig artikel 20;
f) indien toepasselijk, gevarenaanduidingen overeenkomstig artikel 21;
g) indien toepasselijk, de toepasselijke veiligheidsaanbevelingen overeenkomstig artikel 22;
h) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25.
2. Het etiket wordt gesteld in de officiële taal of talen van de lidstaat (lidstaten) waar de stof of het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
Leveranciers mogen op het etiket meer talen gebruiken dan door de lidstaten wordt vereist, mits in alle gebruikte talen dezelfde gegevens worden vermeld.
```

### eu-clp-regulation-1272-2008 p-70db84ea2d270ae6b5a8764b (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 18
Productidentificaties
1. Het etiket bevat gegevens aan de hand waarvan de stof of het mengsel kan worden geïdentificeerd (hierna „productidentificaties” genoemd).
Voor de identificatie van de stof of het mengsel wordt dezelfde term gebruikt als in het veiligheidsinformatieblad dat wordt opgesteld overeenkomstig artikel 31 van Verordening (EG) nr. 1907/2006 (hierna „veiligheidsinformatieblad” genoemd), onverminderd artikel 17, lid 2, van deze verordening.
2. De productidentificatie van een stof bestaat ten minste uit het volgende:
a) indien de stof in bijlage VI, deel 3, is opgenomen, een naam en een identificatienummer zoals aldaar vermeld;
b) indien de stof niet in bijlage VI, deel 3, is opgenomen, maar wel in de inventaris van indelingen en etiketteringen, een naam en een identificatienummer zoals aldaar vermeld;
c) indien de stof noch in bijlage VI, deel 3, noch in de inventaris van indelingen en etiketteringen is opgenomen, het door de CAS toegekende nummer, hierna „CAS-nummer” genoemd, en de naam volgens de nomenclatuur van de IUPAC, hierna „IUPAC-nomenclatuur” genoemd, of het CAS-nummer en een andere internationale chemische naam of namen; of
d) indien er geen CAS-nummer beschikbaar is, de naam volgens de IUPAC-nomenclatuur of een andere internationale chemische naam of namen.
Indien de naam volgens de IUPAC-nomenclatuur meer dan 100 tekens lang is, mag een van de andere namen worden gebruikt (gangbare naam, handelsnaam, afkorting) als bedoeld in sectie 2.1.2 van bijlage VI van Verordening (EG) nr. 1907/2006, mits in de kennisgeving overeenkomstig artikel 40 de naam volgens de IUPAC-nomenclatuur en de gebruikte andere naam worden vermeld.
3. De productidentificatie van een mengsel bestaat uit:
a) de handelsnaam of de benaming van het mengsel, en
b) de identiteit van alle stoffen in het mengsel die bijdragen tot de indeling van het mengsel wat betreft acute toxiciteit, huidcorrosie of ernstig oogletsel, mutageniteit in geslachtscellen, kankerverwekkendheid, voortplantingstoxiciteit, sensibilisatie van de luchtwegen of de huid, specifieke doelorgaantoxiciteit (STOT) of aspiratiegevaar.
Indien op grond van het bepaalde onder b) een groot aantal chemische namen zou moeten worden vermeld, kan met vier chemische namen worden volstaan, tenzij meer dan vier namen nodig zijn om de aard en de ernst van de gevaren aan te geven.
Vermeld worden de chemische namen van de stoffen die in eerste instantie aanleiding geven tot de belangrijkste gezondheidsgevaren waarop de indeling en de gekozen bijbehorende gevarenaanduidingen gebaseerd zijn.
```

### eu-clp-regulation-1272-2008 p-769d9662a5b2c3624a051268 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
►C16 | Rectificatie, PB L 90529, 25.6.2025, blz. 1 (2024/2865)
►C17 | Rectificatie, PB L 90734, 22.9.2025, blz. 1 (2024/1972024/197)
▼B
▼C8
VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 16 december 2008
betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006
▼B
(Voor de EER relevante tekst)
TITEL I
ALGEMENE ASPECTEN
```

### eu-clp-regulation-1272-2008 p-cd0ed5b48853f9812d028a62 (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 1
Doel en toepassingsgebied
1. Deze verordening heeft ten doel een hoog niveau van bescherming van de gezondheid van de mens en het milieu alsmede het vrije verkeer van stoffen, mengsels en voorwerpen als bedoeld in artikel 4, lid 8, te waarborgen door:
a) de criteria voor de indeling van stoffen en mengsels en de voorschriften voor de etikettering en verpakking van gevaarlijke stoffen en mengsels te harmoniseren;
b) te voorzien in de verplichting voor:
i) fabrikanten, importeurs en downstreamgebruikers om in de handel gebrachte stoffen en mengsels in te delen;
ii) leveranciers om in de handel gebrachte verpakte stoffen en mengsels te etiketteren en te verpakken;
iii) fabrikanten, producenten van voorwerpen en importeurs om de niet in de handel verkrijgbare stoffen die onder de registratie- of aanmeldingsplicht van Verordening (EG) nr. 1907/2006 vallen, in te delen;
c) te voorzien in de verplichtingen voor fabrikanten en importeurs van stoffen om de indelingen en etiketteringselementen die niet als onderdeel van de registratie overeenkomstig Verordening (EG) nr. 1907/2006 bij het Agentschap zijn ingediend aan het Agentschap te melden;
d) in bijlage VI, deel 3, een lijst van stoffen met op Gemeenschapsniveau geharmoniseerde indelingen en etiketteringselementen op te stellen;
e) een inventaris van indelingen en etiketteringen van stoffen op te stellen, die bestaat uit alle meldingen, indieningen en geharmoniseerde indelingen en etiketteringselementen als bedoeld onder c) en d).
2. Deze verordening is niet van toepassing op:
a) radioactieve stoffen en mengsels die binnen het toepassingsgebied van Richtlijn 96/29/Euratom van de Raad van 13 mei 1996 tot vaststelling van de basisnormen voor de bescherming van de gezondheid der bevolking en der werkers tegen de aan ioniserende straling verbonden gevaren ( 1 ) vallen;
b) stoffen en mengsels die onder douanetoezicht vallen, voor zover zij niet worden bewerkt of verwerkt, en die in tijdelijke opslag zijn, zich in een vrije zone of een vrij entrepot bevinden met het oog op wederuitvoer, of in transito zijn;
c) niet-geïsoleerde tussenproducten;
d) stoffen en mengsels voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling die niet in de handel verkrijgbaar zijn, voor zover zij onder gecontroleerde omstandigheden worden gebruikt overeenkomstig de communautaire wetgeving inzake de arbeidsplaats en het milieu.
3. Afvalstoffen als omschreven in Richtlijn 2006/12/EG van het Europees Parlement en de Raad van 5 april 2006 betreffende afvalstoffen ( 2 ) zijn geen stof, mengsel of voorwerp in de zin van artikel 2 van deze verordening.
4. De lidstaten kunnen in specifieke gevallen bepaalde stoffen of mengsels van de toepassing van deze verordening vrijstellen wanneer zulks noodzakelijk is in het belang van defensie.
5. Deze verordening is niet van toepassing op de volgende voor de eindgebruiker bestemde stoffen en preparaten in afgewerkte vorm:
a) geneesmiddelen zoals gedefinieerd in Richtlijn 2001/83/EG;
```

### eu-clp-regulation-1272-2008 p-d1a2936f6e929413b25e034a (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
b) geneesmiddelen voor diergeneeskundig gebruik zoals gedefinieerd in Richtlijn 2001/82/EG;
c) cosmetische producten zoals gedefinieerd in Richtlijn 76/768/EEG;
d) medische hulpmiddelen zoals gedefinieerd in de Richtlijnen 90/385/EEG en 93/42/EEG, die invasief zijn of in direct contact komen met het lichaam, en in Richtlijn 98/79/EG;
e) levensmiddelen of diervoeders zoals gedefinieerd in Verordening (EG) nr. 178/2002, mede bij gebruik:
i) als levensmiddelenadditief in waren die binnen het toepassingsgebied van Richtlijn 89/107/EEG vallen;
ii) als aroma in levensmiddelen dat binnen het toepassingsgebied van Richtlijn 88/388/EG en Beschikking 1999/217/EG valt;
iii) als toevoegingsmiddel voor diervoeding dat binnen het toepassingsgebied van Verordening (EG) nr. 1831/2003 valt;
iv) in diervoeding die binnen het toepassingsgebied van Richtlijn 82/471/EEG valt.
6. Behalve waar artikel 33 van toepassing is, geldt deze verordening niet voor het vervoer van gevaarlijke goederen door de lucht, over zee, over de weg, per spoor of over de binnenwateren.
```

### eu-clp-amending-regulation-2024-2865 p-b4315751692ea9a2e263535b (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d; excerpt; retrieve the complete passage with source.passages)

```text
Stoffen met meer dan één bestanddeel zijn samengestelde stoffen. Vanuit toxicologisch oogpunt verschillen stoffen met meer dan één bestanddeel niet van mengsels die uit twee of meer stoffen bestaan. Overeenkomstig artikel 13 van Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad (7), dat tot doel heeft dierproeven tot een minimum te beperken, moeten gegevens over stoffen met meer dan één bestanddeel volgens dezelfde voorwaarden worden gegenereerd als gegevens over andere stoffen, terwijl gegevens over de afzonderlijke bestanddelen van een stof normaliter niet gegenereerd hoeven te worden, behalve wanneer de afzonderlijke bestanddelen ook stoffen zijn die zelf zijn geregistreerd. Wanneer gegevens over afzonderlijke bestanddelen beschikbaar zijn, moeten stoffen met meer dan één bestanddeel worden beoordeeld en ingedeeld volgens dezelfde indelingsregels als mengsels.
(3)
Uit wetenschappelijke gegevens over bepaalde uit planten geëxtraheerde stoffen met meer dan één bestanddeel blijkt dat specifieke bestanddelen afzonderlijk beschouwd gevaarlijke eigenschappen kunnen hebben die niet per se aanwezig zijn in de stof als geheel. Om ervoor te zorgen dat er voldoende tijd is voor een wetenschappelijke beoordeling van de geschiktheid om te eisen dat uit planten geëxtraheerde stoffen met meer dan één bestanddeel om de regels inzake de indeling van stoffen met meer dan één bestanddeel te volgen, moet daarom met het oog op de identificatie en het onderzoek van de informatie over stoffen een afwijking van bepaalde regels worden ingevoerd. Indien er echter over de stof zelf geen relevante informatie beschikbaar is, zouden fabrikanten, importeurs en downstreamgebruikers deze regels kunnen toepassen op hun uit planten geëxtraheerde stoffen, met als doel het huidige beschermingsniveau en de bestaande goede praktijken te handhaven. De Commissie moet binnen vijf jaar vanaf de inwerkingtreding van deze verordening de regels die van toepassing zijn op de identificatie en het onderzoek van de informatie over uit planten geëxtraheerde stoffen met meer dan één bestanddeel evalueren en indien nodig een wetgevingsvoorstel indienen.
(4)
Bij de huidige stand van de wetenschap is het moeilijk om de hormoonontregelende eigenschappen met gevolgen voor de menselijke gezondheid en het milieu en de persistente, bioaccumulerende en mobiele eigenschappen van een stof met meer dan één bestanddeel of van een mengsel afdoende te beoordelen op basis van beschikbare gegevens over die stof of dat mengsel. Daarom moeten de gegevens voor de afzonderlijke stoffen van het mengsel of voor de afzonderlijke bestanddelen van de stof met meer dan één bestanddeel in de regel worden gebruikt als basis voor de identificatie van de gevaren van die stoffen met meer dan één bestanddeel of van mengsels. In bepaalde gevallen kunnen echter ook gegevens over die stoffen met meer dan één bestanddeel zelf relevant zijn. Dit is met name het geval wanneer uit die gegevens hormoonontregelende eigenschappen met gevolgen voor de menselijke gezondheid of het milieu, of persistente, bioaccumulerende en mobiele eigenschappen blijken, of wanneer die gegevens de conclusies ondersteunen die gebaseerd zijn op de gegevens over de afzonderlijke bestanddelen. Daarom is het in die gevallen passend om gegevens over stoffen met meer dan één bestanddeel te gebruiken.
(5)
Om de rechtszekerheid en de toepassing van de regels te verbeteren met betrekking tot de beoordeling van de informatie over de gevaren voor mengsels waarvoor geen of onvoldoende testgegevens beschikbaar zijn voor het mengsel zelf, moet de interactie tussen de toepassing van het extrapolatieprincipe en een bepaling van de bewijskracht op basis van een beoordeling door deskundigen worden verduidelijkt. Die verduidelijking moet ervoor zorgen dat de bepaling van de bewijskracht de toepassing van het extrapolatieprincipe aanvult, maar niet vervangt. Ook moet worden verduidelijkt dat, indien extrapolatieprincipes niet kunnen worden toegepast om een mengsel te beoordelen, fabrikanten, importeurs en downstreamgebruikers de berekeningsmethode of andere in de delen 3 en 4 van bijlage I bij Verordening (EG) nr. 1272/2008 beschreven methoden moeten gebruiken. Ook moet worden verduidelijkt welke criteria, indien zij niet worden vervuld, ertoe leiden dat een bepaling van de bewijskracht aan de hand van de mening van deskundigen moet plaatsvinden.
(6)
Om te voorkomen dat mengsels die stoffen bevatten die louter vanwege de aanwezigheid van een onzuiverheid, additief of afzonderlijk bestanddeel als gevaarlijk worden ingedeeld, alsook mengsels die andere mengsels met dergelijke stoffen bevatten, als gevaarlijker worden ingedeeld dan zij zijn, moet indeling alleen verplicht zijn als die onzuiverheid, dat additief of dat afzonderlijke bestanddeel in het mengsel of in het uiteindelijke mengsel aanwezig is op of boven een bepaalde concentratiegrens als bedoeld in bijlage I bij Verordening (EG) nr. 1272/2008.
(7)
Acutetoxiciteitsschattingen worden voornamelijk gebruikt met het oog op de indeling naar acute toxiciteit voor de gezondheid van de mens van mengsels die stoffen bevatten die zijn ingedeeld voor acute toxiciteit. Stoffen kunnen overeenkomstig bepaalde numerieke criteria op basis van hun orale of dermale blootstellingsroute of blootstellingsroute via inademing in een van de vier gevarencategorieën van acute toxiciteit worden ingedeeld. De acute toxiciteit wordt uitgedrukt in een approximatieve LD50-waarde (oraal, dermaal) of LC50-waarde (inademing), dan wel in acutetoxiciteitsschattingen. Het is passend de betekenis van acutetoxiciteitsschattingen nader te omschrijven om de duidelijkheid en consistentie ervan te verbeteren. Aangezien acutetoxiciteitsschattingen nodig zijn voor de geharmoniseerde indeling en etikettering van stoffen die voor acute toxiciteit zijn ingedeeld, moeten zij worden opgenomen in het voorstel, het advies en het besluit inzake de geharmoniseerde indeling van een stof voor acut
[... 2981 more characters]
```

### eu-clp-amending-regulation-2024-2865 p-d58cbf9eabef4408dd5e0256 (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d; excerpt; retrieve the complete passage with source.passages)

```text
[... 6394 characters before]
ikel 290 van het VWEU gedelegeerde handelingen vast te stellen om Verordening (EG) nr. 1272/2008 aan te vullen door de technische voorschriften voor de digitale etikettering zoals bepaald in deze verordening nader te specificeren.
(19)
Verordening (EG) nr. 1272/2008 bevat momenteel geen specifieke voorschriften voor de etikettering en verpakking van stoffen of mengsels die via navulpunten aan het grote publiek en professionele gebruikers worden geleverd. Gezien de toenemende tendens om producten, waaronder bepaalde chemische stoffen zoals detergentia, zonder verpakking te verkopen teneinde de hoeveelheid afval te verminderen en duurzamere verkoopvormen te vergemakkelijken, is het passend specifieke regels en voorwaarden voor dergelijke soorten verkoop vast te stellen, en een lijst van gevarenklassen en -categorieën op te stellen waarbij de verkoop van stoffen of mengsels die voldoen aan de criteria voor indeling in die gevarenklassen en -categorieën wordt via navulpunten wordt verboden, teneinde de veiligheid en de bescherming van de menselijke gezondheid te waarborgen. Er moeten risicobeperkende maatregelen worden genomen om te waarborgen dat navulling veilig kan verlopen, bijvoorbeeld door overvullen, verontreiniging en met name elk ongecontroleerd gebruik van het navulpunt door kinderen te voorkomen, alsook te vermijden dat stoffen of mengsels die via het navulpunt worden verstrekt, of tussen die stoffen of mengsels, en residuen in de navulverpakking kunnen reageren.
(20)
Verordening (EG) nr. 1272/2008 bevat geen regels voor de etikettering van chemische stoffen die zonder verpakking aan het grote publiek worden geleverd, behalve voor stortklaar cement en beton in natte toestand. Met het oog op meer juridische duidelijkheid en om te zorgen voor een betere bescherming van de burgers is het passend om te voorzien in de etiketteringselementen van bepaalde chemische stoffen, zoals brandstoffen, dieseluitlaatvloeistoffen en voorruitreinigers, die in tankstations worden geleverd en bestemd zijn om in houders te worden gepompt waaruit zij normaliter niet worden verwijderd. Om dezelfde reden moet er in het geval van voertuigbrandstoffen die in draagbare houders worden geleverd voor worden gezorgd dat de etiketteringsinformatie door de gebruiker kan worden geraadpleegd.
(21)
De nieuwe gevarenklassen en -criteria die zijn ingevoerd bij Gedelegeerde Verordening (EU) 2023/707 van de Commissie (9) voorzien in de mogelijkheid van een geharmoniseerde indeling en etikettering van stoffen die het meest zorgwekkend zijn voor de menselijke gezondheid en het milieu; zij moeten daarom normaliter worden onderworpen aan een geharmoniseerde indeling en etikettering en worden toegevoegd aan de lijst van gevarenklassen samen met, onder meer, sensibilisatie van de luchtwegen, mutageniteit in geslachtscellen, kankerverwekkendheid en voortplantingstoxiciteit. Er moet een verdere onderverdeling van de gevarenklasse voor sensibilisatie van de luchtwegen in subcategorie 1A of 1B worden gemaakt wanneer er in die subcategorieën voldoende informatie voor de indeling beschikbaar is om te voorkomen dat de ernst van de gevaren te hoog of te laag wordt ingeschat. Gezien de snelle ontwikke
[... 449 characters after]
```

### eu-clp-amending-regulation-2024-2865 p-da938c6a63e251e320275530 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d; excerpt; retrieve the complete passage with source.passages)

```text
Geharmoniseerde indelings- en etiketteringsvoorstellen hoeven niet noodzakelijk beperkt te blijven tot afzonderlijke stoffen en kunnen betrekking hebben op een groep soortgelijke stoffen, indien een dergelijke gelijkenis, die wetenschappelijk gerechtvaardigd is, een soortgelijke indeling van alle stoffen in de groep mogelijk maakt. Het groeperingsproces moet wetenschappelijk deugdelijk, samenhangend en transparant zijn voor alle belanghebbenden. Een dergelijke groepering is bedoeld om de lasten voor fabrikanten, importeurs en downstreamgebruikers, het Agentschap en de Commissie bij de procedure voor de harmonisatie van de indeling en etikettering van stoffen te verlichten. Ook wordt zo voorkomen dat stoffen worden getest wanneer soortgelijke stoffen als groep kunnen worden ingedeeld. Indien dit wetenschappelijk onderbouwd en mogelijk is, moet in indelingsvoorstellen voorrang worden gegeven aan groepen stoffen boven afzonderlijke stoffen. Bij een voorstel voor een geharmoniseerde indeling en etikettering van een groep stoffen moeten die stoffen worden gegroepeerd op basis van een duidelijke wetenschappelijke redenering die rekening houdt met de manier waarop de beschikbare informatie de groepering van stoffen rechtvaardigt en ervoor zorgt dat de eigenschappen van de stoffen betrouwbaar kunnen worden voorspeld aan de hand van andere stoffen in de groep.
(23)
Om de transparantie en de voorspelbaarheid van de bij het Agentschap ingediende voorstellen te vergroten, moet van de bevoegde instanties van de lidstaten, fabrikanten, importeurs en downstreamgebruikers worden vereist dat zij het Agentschap in kennis stellen van hun voornemen om een voorstel voor geharmoniseerde indeling en etikettering in te dienen, terwijl van de Commissie moet worden vereist dat zij het Agentschap in kennis stelt van haar verzoek aan het Agentschap of de Autoriteit om een dergelijk voorstel op te stellen. Voorts moet van het Agentschap worden vereist dat het zijn informatie over dit voornemen of verzoek publiceert en de informatie over het ingediende voorstel in elk stadium van de procedure voor de geharmoniseerde indeling en etikettering van stoffen bijwerkt. Om dezelfde reden moet een bevoegde instantie die een door een fabrikant, importeur of downstreamgebruiker ingediend voorstel tot herziening van geharmoniseerde indeling en etikettering ontvangt, worden verplicht haar besluit om het voorstel tot herziening al dan niet te aanvaarden, mee te delen aan het Agentschap, dat deze informatie met de andere bevoegde instanties moet delen. Te dien aanzien moet de Commissie onverwijld gedelegeerde handelingen vaststellen, en bij voorkeur vóór het einde van het kalenderjaar volgend op de bekendmaking van het advies van het Comité risicobeoordeling.
(24)
De criteria voor de opname van stoffen in de in artikel 59, lid 1, van Verordening (EG) nr. 1907/2006 bedoelde lijst van stoffen die in aanmerking komen, zijn gelijkwaardig aan die van bepaalde gevarenklassen en -categorieën die zijn opgenomen in bijlage I bij Verordening (EG) nr. 1272/2008. Gezien de hoge bewijslast die vereist is voor opname in de lijst van stoffen die in aanmerking komen, moeten de stoffen die momenteel op die lijst staan, worden opgenomen in tabel 3 in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008. Stoffen die zijn opgenomen in de lijst van stoffen die in aanmerking komen omdat zij hormoonontregelende eigenschappen hebben, moeten in tabel 3 in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 worden opgenomen als stoffen met “hormoonontregelende werking met gevolgen voor de menselijke gezondheid, categorie 1”, of als stoffen met “hormoonontregelende werking met gevolgen voor het milieu, categorie 1”.
(25)
Aangezien de criteria voor stoffen om te worden aangemerkt als een hormoonontregelaar met gevolgen voor de menselijke gezondheid of het milieu die zijn opgenomen in de punten 3.6.5 en 3.8.2 van bijlage II bij Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad (10) en in Gedelegeerde Verordening (EU) 2017/2100 van de Commissie (11), en de criteria om te worden aangemerkt als een hormoonontregelaar met gevolgen voor de menselijke gezondheid of het milieu die zijn opgenomen in bijlage I bij Verordening (EG) nr. 1272/2008, gelijkwaardig zijn, moeten stoffen die in aanmerking komen om te voldoen aan de criteria voor hormoonontregelende eigenschappen hebben overeenkomstig Verordening (EU) 2018/605 van de Commissie (12) en Gedelegeerde Verordening (EU) 2017/2100 in tabel 3 in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 worden opgenomen als stoffen “hormoonontregelende werking met gevolgen voor de menselijke gezondheid, categorie 1”, of als stoffen met “hormoonontregelende werking met gevolgen voor het milieu, categorie 1”.
(26)
Aangezien artikel 5, lid 1, punt e), van Verordening (EU) nr. 528/2012 (13) verwijst naar de criteria persistent, bioaccumulerend en toxisch en zeer persistent en zeer bioaccumulerend die zijn opgenomen in bijlage XIII bij Verordening (EG) nr. 1907/2006 om de persistente, bioaccumulerende en toxische eigenschappen en de zeer persistente en zeer bioaccumulerende eigenschappen van werkzame stoffen vast te stellen en aangezien deze criteria gelijkwaardig zijn aan die die zijn opgenomen in bijlage I bij Verordening (EG) nr. 1272/2008, moeten de werkzame stoffen die voldoen aan de criteria om uit hoofde van Verordening (EU) nr. 528/2012 en bijlage XIII bij Verordening (EG) nr. 1907/2006 als persistent, bioaccumulerend en toxisch en zeer persistent en zeer bioaccumulerend te worden aangemerkt, in tabel 3 in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 worden opgenomen. Aangezien persistente, bioaccumulerende en toxische eigenschappen en zeer persistente en zeer bioaccumulerende eigenschappen in de punten 3.7.2 en 3.7.3 van bijlage II bij Verordening (EG) nr. 1107/2009 gelijkwaardig zijn aan die die zijn opgenomen in bijlage I bij Verordening (EG) nr. 1272/2008, moeten de werkzame
[... 6586 more characters]
```

### eu-clp-regulation-1272-2008 p-56d8365323c9ccec7e27dc9e (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
3) “mengsel voor industrieel gebruik”: een mengsel uitsluitend bedoeld om op industrielocaties te worden gebruikt;
4) “mengsel met een eindgebruik waarvoor geen meldingsplicht geldt”: een mengsel dat verwerkt is in een ander mengsel, waarbij dat laatstgenoemde mengsel bedoeld is om door consumenten of professionele gebruikers te worden gebruikt, maar waarvoor de informatievereisten van artikel 45 niet gelden;
5) “naar wens bereide verf”: een verf die op de plaats van verkoop in beperkte hoeveelheden voor een individuele consument of een professionele gebruiker naar wens wordt geformuleerd door middel van tinten of kleurmenging.
Indien mengsels meer dan één vorm van gebruik hebben, moet aan de voorschriften voor alle relevante categorieën van gebruik worden voldaan.
3. INDIENINGSVOORSCHRIFTEN
3.1. Vóór mengsels in de handel worden gebracht, moeten de indieners in de lidstaat of lidstaten waar een mengsel in de handel wordt gebracht, aan de krachtens artikel 45, lid 1, aangewezen organen (“aangewezen organen”) informatie verstrekken met betrekking tot mengsels die wegens hun gevolgen voor de gezondheid of hun fysische effecten als gevaarlijk zijn ingedeeld.
De indiening moet de in deel B neergelegde informatie bevatten. Zij wordt elektronisch ingediend in het door het Agentschap kosteloos ter beschikking gestelde XML-formaat.
3.2. Indien een aangewezen orgaan na ontvangst van een indiening uit hoofde van punt 3.1 een met redenen omkleed verzoek aan de indiener richt waarin dat orgaan verzoekt om aanvullende informatie of verduidelijking die het nodig heeft voor het vervullen van de taken waarvoor het op grond van artikel 45 verantwoordelijk is, moet de indiener zonder onnodige vertraging de nodige informatie of verduidelijking verstrekken.
3.3. De indiening wordt opgesteld in de officiële taal of talen van de lidstaat (lidstaten) waar het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders is bepaald.
3.4. Het beoogde gebruik van het mengsel wordt omschreven in overeenstemming met een door het Agentschap verstrekt geharmoniseerd productindelingssysteem.
3.5. Als aan de in deel B, punt 4.1, neergelegde voorwaarden is voldaan, moet zonder onnodige vertraging een geactualiseerde indiening worden verstrekt.
4. GEGROEPEERDE INDIENING
4.1. Voor meer dan één mengsel kan één enkele indiening volstaan indien alle mengsels in de groep op dezelfde wijze zijn ingedeeld voor gezondheids- en fysische gevaren. Een dergelijke indiening wordt “gegroepeerde indiening” genoemd.
4.2. Een gegroepeerde indiening is alleen toegestaan als alle mengsels in de groep dezelfde bestanddelen bevatten (zoals vastgesteld in deel B, punt 3.2) en het gerapporteerde concentratiebereik voor elk van de bestanddelen hetzelfde is voor alle mengsels (zoals bedoeld in deel B, punt 3.4).
4.3. In afwijking van punt 4.2 is een gegroepeerde indiening ook toegestaan indien het verschil in samenstelling tussen verscheidene mengsels in de groep alleen betrekking heeft op geurstoffen, op voorwaarde dat de totale concentratie van de afwijkende geurstoffen in geen enkel mengsel meer dan 5 % bedraagt.
4.4. In het geval van een gegroepeerde indiening moet de in deel B vereiste informatie in voorkomend geval voor elk van de in de groep opgenomen mengsels worden verstrekt.
5. UNIEKE FORMULE-IDENTIFICATIE (UNIQUE FORMULA IDENTIFIER — UFI)
5.1. Aan de hand van een door het Agentschap ter beschikking gesteld elektronisch instrument creëert de indiener een unieke formule-identificatie (UFI). De UFI is een unieke alfanumerieke code die de ingediende informatie over de samenstelling van een mengsel of een groep van mengsels onmiskenbaar koppelt aan een specifiek mengsel of een specifieke groep van mengsels. De toekenning van een UFI is gratis.
Wanneer een wijziging in de samenstelling van het mengsel of de groep van mengsels aan een of meer van de in deel B, punt 4.1, eerste alinea, vierde streepje, onder a), b) en c), bedoelde voorwaarden of, naargelang het geval, aan een van de in de tweede alinea van dat punt bedoelde voorwaarden voldoet, moet een nieuwe UFI worden gecreëerd.
In afwijking van de tweede alinea van dit punt is geen nieuwe UFI vereist voor mengsels in een gegroepeerde indiening die geurstoffen bevatten, op voorwaarde dat de wijziging in samenstelling uitsluitend betrekking heeft op die geurstoffen of op de toevoeging van nieuwe geurstoffen.
```

### eu-clp-regulation-1272-2008 p-9e3dfd11e100fe82dab3ff41 (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
In afwijking van de tweede alinea van dit punt is geen nieuwe UFI vereist wanneer een wijziging die aan de voorwaarde van deel B, punt 4.1, eerste alinea, vierde streepje, onder a), voldoet, uitsluitend betrekking heeft op een of meer bestanddelen die zijn opgenomen in een groep van onderling uitwisselbare bestanddelen die reeds in de indiening wordt vermeld overeenkomstig deel B, punt 3.5.
5.2. De UFI moet worden voorafgegaan door de afkorting “UFI” in hoofdletters, gevolgd door een dubbelepunt (“UFI:”) en moet duidelijk zichtbaar, leesbaar en onuitwisbaar worden aangebracht.
5.3. In plaats van de UFI in de aanvullende informatie op het etiket te vermelden, kan de indiener ervoor kiezen deze bij de andere etiketteringselementen op de binnenverpakking af te drukken of aan te brengen.
Indien de vorm van de binnenverpakking van dien aard is, of de binnenverpakking dermate klein is dat het onmogelijk is om de UFI daarop aan te brengen, kan de indiener de UFI bij de andere etiketteringselementen op een buitenverpakking afdrukken of aanbrengen.
In het geval van niet-verpakte mengsels moet de UFI op het veiligheidsinformatieblad worden vermeld of moet de UFI, naargelang het geval, worden opgenomen in het in artikel 29, lid 3, bedoelde afschrift van de etiketteringselementen.
In het geval van verpakte mengsels die worden geleverd voor gebruik op een industrielocatie, kan de indiener, in plaats van de UFI op het etiket of de verpakking te vermelden, ervoor kiezen deze op het veiligheidsinformatieblad te vermelden.
6. FORMATEN EN TECHNISCHE ONDERSTEUNING VOOR DE INDIENING VAN INFORMATIE
6.1. Het Agentschap ontwerpt de specificaties voor het UFI-genereerprogramma, voor de XML-formaten voor de indieningen en voor een geharmoniseerd productindelingssysteem, onderhoudt en actualiseert deze en stelt ze kosteloos ter beschikking op zijn website.
6.2. Het Agentschap verleent technisch en wetenschappelijk advies, technische ondersteuning en levert instrumenten waarmee het indienen van informatie wordt vereenvoudigd.
DEEL B
IN TE DIENEN INFORMATIE
1. IDENTIFICATIE VAN HET MENGSEL EN VAN DE INDIENER
1.1. Productidentificatie van het mengsel
De productidentificatie moet overeenkomstig artikel 18, lid 3, onder a), worden verstrekt.
De volledige handelsnaam van het mengsel moet worden verstrekt, met inbegrip van, in voorkomend geval, de merknaam of merknamen, de naam van het product en varianten daarvan zoals vermeld op het etiket, zonder afkortingen, aan de hand waarvan de specifieke identificatie van het mengsel mogelijk is.
Bovendien moeten de UFI’s in de indiening worden vermeld.
1.2. Gegevens van de indiener en het contactpunt
De naam, het volledige adres, het telefoonnummer en het e‐mailadres van de indiener moeten worden verstrekt en, indien verschillend, de naam, het volledige adres, het telefoonnummer en het e‐mailadres van het contactpunt dat moet worden gebruikt voor het verkrijgen van nadere informatie die relevant is voor respons in noodgevallen met betrekking tot de gezondheid.
1.3. Naam, telefoonnummer en e‐mailadres voor snelle toegang tot aanvullende productinformatie
In het geval van een beperkte indiening zoals bedoeld in deel A, punt 2.3, moeten een naam, een telefoonnummer en een e‐mailadres worden verstrekt waar de gebruiker onverwijld terechtkan voor gedetailleerde aanvullende productinformatie die relevant is voor respons in noodgevallen met betrekking tot de gezondheid in de taal zoals bedoeld in deel A, punt 3.3. Het telefoonnummer moet 24 uur per dag, zeven dagen per week bereikbaar zijn.
```

### eu-clp-regulation-1272-2008 p-67cc19028c4b748098ba99da (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
2. IDENTIFICATIE VAN DE GEVAREN EN AANVULLENDE INFORMATIE
Dit punt bevat de informatie die vereist is met betrekking tot de gezondheids- en fysische gevaren van het mengsel en de passende waarschuwingen voor die gevaren, alsmede de aanvullende informatie die bij een indiening moet worden gevoegd.
2.1. Indeling van het mengsel
De indeling van het mengsel met betrekking tot de gezondheids- en fysische gevaren (gevarenklasse, ‐categorie en ‐aanduiding) wordt aangegeven overeenkomstig de indelingsregels van bijlage I.
2.2. Etiketteringselementen
De volgende krachtens artikel 17 vereiste etiketteringselementen moeten in voorkomend geval worden aangebracht:
— gevarenpictogramcodes (bijlage V);
— signaalwoord;
— gevarenaanduidingscodes (bijlage III, met inbegrip van aanvullende gevareninformatie);
— veiligheidsaanbevelingscodes (bijlage IV).
2.3. Toxicologische informatie
De indiening moet de informatie over de toxicologische effecten van het mengsel of de bestanddelen daarvan bevatten die overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 vereist is in rubriek 11 van het veiligheidsinformatieblad van het mengsel.
2.4. Aanvullende informatie
De volgende aanvullende informatie moet worden verstrekt:
— het type en de grootte van de verpakking waarin het mengsel voor gebruik door consumenten of voor beroepsmatig gebruik in de handel wordt gebracht;
— de kleur(en) en de fysische toestand(en) van het mengsel zoals geleverd;
— de pH, indien beschikbaar, van het mengsel zoals geleverd of, indien het product een vaste stof is, de pH van een waterige vloeistof of oplossing met een bepaalde concentratie. De concentratie van het testmengsel in water moet worden aangegeven. Als de pH niet beschikbaar is, moeten de redenen daarvoor worden opgegeven;
— de productcategorie (zie deel A, punt 3.4);
— het gebruik (door de consument, beroepsmatig gebruik, industrieel gebruik of een combinatie daarvan).
3. INFORMATIE OVER DE BESTANDDELEN VAN MENGSELS
```

