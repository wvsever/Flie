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
  "seconds": 14.0,
  "detail": "run by the remote factory executor at df243f52c8b81b770d8d8773eb0111e6bb2cf09d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at df243f52c8b81b770d8d8773eb0111e6bb2cf09d"
 }
]
```

## lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a

- inputSha256: `af4b139050c45d1e6ad6cd6f7811ecda4f35f97c66c894f8ce99213fa9768298`
- dependencyDigests: `{"lk-9f12cc85-8f29-4758-a940-354cd7e382da": "4711e6fbcb1b37b2ff12805577467fa1d9899f069438a690c33b4a33c18d4dbc"}`
- passages: tachograph-royal-decree-2016/p-a47c1ac003ea0cf438b398c5 (cited), tachograph-royal-decree-2016/p-f3b3169eb370d36b814d4c49 (cited), tachograph-royal-decree-2016/p-ab8017909d3288dca35a4973 (cited), tachograph-royal-decree-2016/p-670d2ae416e2feb09b4c06c7 (cited), tachograph-royal-decree-2016/p-aa207be6075a798c539b61db (context), tachograph-royal-decree-2016/p-e006d586def825064bcfef69 (context), tachograph-royal-decree-2016/p-69dbc9275e1100515102dadd (cited), tachograph-royal-decree-2016/p-94892cd1d7c5a44884195bfe (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-64735617c1edbc874a04bc0b (context), tachograph-royal-decree-2016/p-ba357a391e519886a851a695 (cited), tachograph-royal-decree-2016/p-bbac625ca0ac1e0cdd6c0a5d (context), tachograph-royal-decree-2016/p-3b68d62c5b7367d0dc4ddbc6 (context), tachograph-royal-decree-2016/p-89ae1917e284d286842f1ca1 (cited), tachograph-royal-decree-2016/p-b197c262e73e54f83239b17a (context), tachograph-royal-decree-2016/p-370e9d32b6e7b37f398ef69d (context), tachograph-royal-decree-2016/p-b5da83bbfb395365378991d9 (context), tachograph-royal-decree-2016/p-449b1834aa50045069ed185b (cited), eu-driving-times-regulation-561-2006/p-ce5e81358f8ce5add6295ef0 (context), eu-driving-times-regulation-561-2006/p-bf7ee8031c289f85a3aba260 (cited), eu-driving-times-regulation-561-2006/p-148f87920c29d12a6b24b739 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a","kind":"obligation","title":"Royal Decree of 17 October 2016 on the tachograph and on driving and rest times, Articles 35 to 37 (in force since 24 October 2016): the company keeps downloaded tachograph data for at least five years, in one secure place open only to authorised persons and without altering them, and they are made available to inspectors for analysis on request","jurisdiction":"BE","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"tachograph-royal-decree-2016","passageId":"p-f3b3169eb370d36b814d4c49","quote":"Het bedrijf bewaart de overgebrachte gegevens ten minste vijf jaar."},{"id":"e2","sourceId":"tachograph-royal-decree-2016","passageId":"p-f3b3169eb370d36b814d4c49","quote":"De overgebrachte gegevens uit het geheugen van de voertuigunit van alle voertuigen van een zelfde bedrijf en uit het geheugen van de bestuurderskaart van alle door dit bedrijf tewerkgestelde bestuurders, worden bewaard op een zelfde beveiligde plek, waartoe slechts gerechtigde personen toegang hebben."},{"id":"e3","sourceId":"tachograph-royal-decree-2016","passageId":"p-ab8017909d3288dca35a4973","quote":"Noch de overbrenging, noch de bewaring van de gegevens mag deze wijzigen of aantasten."},{"id":"e4","sourceId":"tachograph-royal-decree-2016","passageId":"p-670d2ae416e2feb09b4c06c7","quote":"Op verzoek van de in artikel 47, § 1, bedoelde controleambtenaren worden de door de bedrijven of werkplaatsen overgebrachte gegevens hun ter beschikking gesteld voor analysedoeleinden."},{"id":"e5","sourceId":"tachograph-royal-decree-2016","passageId":"p-69dbc9275e1100515102dadd","quote":"en van dit besluit worden belast :"},{"id":"e6","sourceId":"tachograph-royal-decree-2016","passageId":"p-69dbc9275e1100515102dadd","quote":"1° het personeel van het operationele kader van de federale politie en van de lokale politie;"},{"id":"e7","sourceId":"tachograph-royal-decree-2016","passageId":"p-69dbc9275e1100515102dadd","quote":"2° de ambtenaren van het Directoraat-generaal Wegvervoer en Verkeersveiligheid van de Federale Overheidsdienst Mobiliteit en Vervoer, bekleed met de hoedanigheid van gerechtelijke politie;"},{"id":"e8","sourceId":"tachograph-royal-decree-2016","passageId":"p-69dbc9275e1100515102dadd","quote":"3° de ambtenaren van de Administratie der Douane en Accijnzen;"},{"id":"e9","sourceId":"tachograph-royal-decree-2016","passageId":"p-69dbc9275e1100515102dadd","quote":"4° de sociale inspecteurs en sociale controleurs die toezien op de sociale wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg."},{"id":"e10","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :"},{"id":"e11","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;"},{"id":"e12","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"- voertuigen bedoeld in artikel 3 van Verordening 561/2006;"},{"id":"e13","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"- voertuigen bedoeld in artikel 40;"},{"id":"e14","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e15","sourceId":"tachograph-royal-decree-2016","passageId":"p-ba357a391e519886a851a695","quote":"Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e16","sourceId":"tachograph-royal-decree-2016","passageId":"p-89ae1917e284d286842f1ca1","quote":"Publicatie: 24 oktober 2016"},{"id":"e17","sourceId":"tachograph-royal-decree-2016","passageId":"p-89ae1917e284d286842f1ca1","quote":"Inwerkingtreding : 24 oktober 2016"},{"id":"e18","sourceId":"tachograph-royal-decree-2016","passageId":"p-a47c1ac003ea0cf438b398c5","quote":"De in het geheugen van de voertuigunit opgeslagen gegevens worden door het bedrijf overgebracht naar een beveiligd extern opslagmedium ten minste om de twee maanden te rekenen vanaf de laatste overbrenging."},{"id":"e19","sourceId":"tachograph-royal-decree-2016","passageId":"p-a47c1ac003ea0cf438b398c5","quote":"De in het geheugen van de bestuurderskaart opgeslagen gegevens worden overgebracht naar een beveiligd extern opslagmedium ten minste om de eenentwintig dagen, te rekenen vanaf de laatste overbrenging."},{"id":"e20","sourceId":"tachograph-royal-decree-2016","passageId":"p-449b1834aa50045069ed185b","quote":"Dit besluit voorziet in de uitvoering van :"},{"id":"e21","sourceId":"tachograph-royal-decree-2016","passageId":"p-449b1834aa50045069ed185b","quote":"Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad;"},{"id":"e22","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"zorgt ervoor dat alle gegevens die van de voertuigunit en de bestuurderskaart worden overgebracht gedurende ten minste twaalf maanden vanaf de registratie ervan worden bewaard en op verzoek van de met controle belaste ambtenaar in de vestigingen van de onderneming rechtstreeks of op afstand toegankelijk zijn;"}],"actor":{"text":"The company (\"het bedrijf\"), named in the first paragraph of Article 35. The second paragraph and Articles 36 and 37 are in the passive; the second paragraph concerns the vehicles and drivers of the same company, and Article 37 concerns data downloaded by companies or workshops.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Must keep the downloaded data for at least five years. The data are kept in one and the same secure place to which only authorised persons have access. Neither the download nor the keeping may alter or damage the data. At the request of the inspectors the downloaded data are made available to them for analysis.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The one secure place is for the data downloaded from the vehicle units of all vehicles of the company and from the driver cards of all drivers it employs.","evidenceIds":["e2"]},{"text":"Making the data available (Article 37) requires a request by inspectors named in Article 47, § 1: operational staff of the federal and local police; officials of the Directorate-General for Road Transport and Road Safety with the status of judicial police; customs and excise officials; and the social inspectors and controllers who supervise the social laws of the Federal Public Service Employment, Labour and Social Dialogue.","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"exceptions":[{"text":"The tachograph need not be installed or, if installed, used in four groups of vehicles (Article 3): vehicles that do no road transport within the meaning of Article 2 of Regulation (EC) No 561/2006; vehicles referred to in Article 3 of that Regulation; vehicles referred to in Article 40 of the decree; and vehicles referred to in Article 2(2) of the AETR.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"The company keeps the downloaded data for at least five years (Article 35).","evidenceIds":["e1"]},{"text":"In force since 24 October 2016: the decree enters into force on the day of its publication in the Belgian Official Gazette (Article 52), and the archived heading gives that date for both.","evidenceIds":["e15","e16","e17"]}],"quantities":[{"text":"At least five years.","evidenceIds":["e1"]}],"limitations":["UNKNOWN: from when the five years run. Article 35 does not say whether they run from the recording or from the download. Whether they also cover data downloaded before 24 October 2016 is not stated in Article 35.","UNKNOWN: to which companies Articles 35 to 37 apply by territory. The text does not say whether the company must be established in Belgium, the vehicle registered there or the transport carried out there. Article 46 (p-e006d586def825064bcfef69) punishes infringements of the decree that are found in Belgium or reported by the authority of another country, also when committed abroad; it does not settle this question.","UNKNOWN: the Belgian rule before 24 October 2016. Article 51 (p-64735617c1edbc874a04bc0b) repeals the Royal Decree of 14 July 2005, except its Article 14, § 3, and the Royal Decree of 9 April 2007. Neither is archived. The five years are therefore not stated for any earlier date.","Article 1 (p-449b1834aa50045069ed185b) says that the decree implements Regulation (EC) No 561/2006, Regulation (EU) No 165/2014 and the AETR and, by an amendment in force since 1 February 2025, partly the EU-UK Trade and Cooperation Agreement. Articles 34 to 37 do not name the instrument or the type of recording equipment to which they apply. Whether they also apply to transport under the AETR or that Agreement is UNKNOWN; the AETR is not archived.","Regulation (EC) No 561/2006 requires at least twelve months, for undertakings using vehicles with Annex I B recording equipment; see lk-17bf4d0a-88da-48ed-ad26-c312a806d757. Articles 35 to 37 do not contain that equipment condition. How the two periods relate was not examined further.","Not stated: a maximum retention period, how quickly the data must be made available and in which file format. The decree does not define \"bedrijf\" (company). Data-protection rules for these personal data are outside this record.","Articles 35, 36 and 37 stay in one record because they set how the same company keeps the same downloaded data: how long, where, unaltered and available to inspectors. Article 36 also covers the download itself. The separate rules for approved workshops (Articles 22 and 23) are not recorded here.","That these articles have no object for vehicles in which no tachograph is used is a reading of Article 3, not a statement in the decree. If such a vehicle has a tachograph and it is used, the effect of Article 3 is not stated. The points of Article 40, each with its own limits, are not restated.","Penalties: Article 46 (p-e006d586def825064bcfef69) refers for infringements of the decree to Articles 2 and 2bis of the Act of 18 February 1969 or Articles 4 and 4bis of the Act of 21 June 1985. Neither Act is archived, so the penalties are UNKNOWN.","Read in the archived Dutch Justel text, updated to 19 March 2025. The archived list of amended articles (p-ce953dd29260a07f7468cd05) does not name Articles 34 to 37. The French text and the authentic Gazette text were not compared; later amendments are not archived. The English wording is a translation. Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"publication":{"status":"KNOWN","value":"2016-10-24","note":"Publication in the Belgian Official Gazette, as shown in the archived heading.","evidenceIds":["e16"]},"entryIntoForce":{"status":"KNOWN","value":"2016-10-24","note":"Day of publication in the Belgian Official Gazette (Article 52).","evidenceIds":["e15","e16","e17"]},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text, updated to 19 March 2025, shows no end date; later changes not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-70939f43-6f2c-47dc-be29-fd7ff973c0dc","evidenceIds":["e1","e2","e3","e4"],"note":"Successor for the Belgian retention rules."},{"type":"DEPENDS_ON","target":"lk-9f12cc85-8f29-4758-a940-354cd7e382da","evidenceIds":["e1","e18","e19"],"note":"The data to be kept are the downloaded data; Article 34, stated in that record, sets when they are downloaded."},{"type":"IMPLEMENTS","target":"lk-17bf4d0a-88da-48ed-ad26-c312a806d757","evidenceIds":["e20","e21","e22","e1"],"note":"Article 1 says that the decree implements Regulation (EC) No 561/2006. The five-year period is a Belgian rule and is longer than the minimum in Article 10(5)(a)(ii)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### tachograph-royal-decree-2016 p-a47c1ac003ea0cf438b398c5 (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 34. § 1. De in het geheugen van de voertuigunit opgeslagen gegevens worden door het bedrijf overgebracht naar een beveiligd extern opslagmedium ten minste om de twee maanden te rekenen vanaf de laatste overbrenging.
§ 2. Indien het voertuig uit het verkeer wordt genomen of ter beschikking wordt gesteld van een ander bedrijf in welke vorm dan ook, worden de in het geheugen van de voertuigunit opgeslagen gegevens overgebracht voor de lopende periode sinds de laatste overbrenging.
§ 3. De in het geheugen van de bestuurderskaart opgeslagen gegevens worden overgebracht naar een beveiligd extern opslagmedium ten minste om de eenentwintig dagen, te rekenen vanaf de laatste overbrenging.
§ 4. De in het geheugen van de bestuurderskaart opgeslagen gegevens worden overgebracht voor de lopende periode sinds de laatste overbrenging, wanneer de bestuurder zijn activiteiten binnen het bedrijf stopzet of vóór de kaart voor vervanging of vernieuwing naar de bevoegde instantie teruggestuurd wordt.
Een overbrenging van de gegevens over een bepaalde periode kan door de in artikel 47, §§ 1 en 2 bedoelde controleambtenaren geëist worden.
```

### tachograph-royal-decree-2016 p-f3b3169eb370d36b814d4c49 (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 35. Het bedrijf bewaart de overgebrachte gegevens ten minste vijf jaar.
De overgebrachte gegevens uit het geheugen van de voertuigunit van alle voertuigen van een zelfde bedrijf en uit het geheugen van de bestuurderskaart van alle door dit bedrijf tewerkgestelde bestuurders, worden bewaard op een zelfde beveiligde plek, waartoe slechts gerechtigde personen toegang hebben.
```

### tachograph-royal-decree-2016 p-ab8017909d3288dca35a4973 (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 36. Noch de overbrenging, noch de bewaring van de gegevens mag deze wijzigen of aantasten.
```

### tachograph-royal-decree-2016 p-670d2ae416e2feb09b4c06c7 (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 37. Op verzoek van de in artikel 47, § 1, bedoelde controleambtenaren worden de door de bedrijven of werkplaatsen overgebrachte gegevens hun ter beschikking gesteld voor analysedoeleinden.
Deze ambtenaren kunnen op hun beurt de gegevens overbrengen naar hun eigen opslagmedium voor verdere analyse.
```

### tachograph-royal-decree-2016 p-aa207be6075a798c539b61db (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 38. Indien een bestuurder omwille van objectieve technische redenen geen geregistreerde gegevens kan voorleggen, mag hij met het attest "verklaring van activiteiten" aantonen dat hij :
- geen voertuig heeft kunnen besturen ingevolge ziekte, rust of vakantie;
- een voertuig heeft bestuurd waarop Verordening 561/2006 niet van toepassing is;
- andere werkzaamheden heeft verricht;
- beschikbaar was voor de onderneming.
Ingeval van het eerste lid moet het formulier gebruikt worden dat werd ingevoerd bij het besluit 2009/959/EU van de Commissie van 14 december 2009 tot wijziging van Beschikking 2007/230/EG tot vaststelling van een formulier in het kader van de sociale wetgeving met betrekking tot het wegvervoer.
HOOFDSTUK 3. - Rij- en rusttijden
```

### tachograph-royal-decree-2016 p-e006d586def825064bcfef69 (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 46.De inbreuken op Verordening 561/2006, Verordening 165/2014, de AETR [1 afdelingen 2, 3 en 4 van deel B en afdeling 2 van deel C van bijlage Road-1 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 en dit besluit, vastgesteld in België of aangegeven door de bevoegde overheid van een andere lidstaat of van een derde land, worden bestraft overeenkomstig de artikelen 2 en 2bis van de wet van 18 februari 1969 betreffende de maatregelen ter uitvoering van de internationale verdragen en akten inzake vervoer over zee, vervoer over de weg, de spoorweg of de waterweg of de artikelen 4 en 4bis van de wet van 21 juni 1985 betreffende de technische eisen waaraan elk voertuig voor vervoer te land, de onderdelen ervan evenals het veiligheidstoebehoren moeten voldoen, ook als de inbreuk is begaan op het grondgebied van een andere lidstaat of van een derde land, al naargelang zij betrekking hebben op het gebruik van de tachograaf of op zijn technische kenmerken.
----------
(1)<KB 2024-12-08/04, art. 13, 004; Inwerkingtreding : 01-02-2025>
```

### tachograph-royal-decree-2016 p-69dbc9275e1100515102dadd (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 47.§ 1. Met het opsporen en vaststellen van de inbreuken op de bepalingen van Verordening 561/2006, van Verordening 165/2014 [2 van de AETR, van de afdelingen 2, 3 en 4 van deel B en afdeling 2 van deel C van bijlage Road-1 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]2 en van dit besluit worden belast :
1° het personeel van het operationele kader van de federale politie en van de lokale politie;
2° de ambtenaren van het Directoraat-generaal Wegvervoer en Verkeersveiligheid van de Federale Overheidsdienst Mobiliteit en Vervoer, bekleed met de hoedanigheid van gerechtelijke politie;
3° de ambtenaren van de Administratie der Douane en Accijnzen;
4° de sociale inspecteurs en sociale controleurs die toezien op de sociale wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
§ 2. Met het opsporen en vaststellen van de inbreuken op de bepalingen van Verordening 561/2006 [2 van de AETR, van afdeling 2 van deel B van bijlage Road-1 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]2 en van de hoofdstukken 3 en 4 van dit besluit worden belast :
1° [1 ...]1
2° de sociale inspecteurs en sociale controleurs van de Rijksdienst voor Sociale Zekerheid.
§ 3. Met het opsporen en vaststellen van de inbreuken op de bepalingen van het hoofdstuk 4 van dit besluit worden belast : de bevoegde controleambtenaren van de Algemene Directie Controle en Bemiddeling van de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie.
----------
(1)<KB 2017-06-22/02, art. 32, 002; Inwerkingtreding : 01-07-2017>
(2)<KB 2024-12-08/04, art. 14, 004; Inwerkingtreding : 01-02-2025>
```

### tachograph-royal-decree-2016 p-94892cd1d7c5a44884195bfe (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 48. Controles uitgevoerd op basis van door de ondernemingen verstrekte documenten of relevante gegevens ten kantore van de controlediensten of in de administratieve verblijfplaats van het personeel, de inspecteurs en de ambtenaren opgesomd in artikel 47, worden beschouwd als controles ter plaatse bij de ondernemingen.
```

### tachograph-royal-decree-2016 p-9707d77d8f34b88c93edfeff (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder :
1° Verordening 165/2014 : Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad van 4 februari 2014 betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer;
2° Verordening 561/2006 : Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad;
3° AETR : Europese overeenkomst nopens de arbeidsvoorwaarden voor de bemanningen van motorrijtuigen in het internationale vervoer over de weg, ondertekend te Genève op 1 juli 1970, zoals gewijzigd bij amendementen 1 tot en met 6;
4° Richtlijn 2002/15 : Richtlijn 2002/15/EG van het Europees Parlement en de Raad van 11 maart 2002 betreffende de organisatie van de arbeidstijd van personen die mobiele werkzaamheden in het wegvervoer uitoefenen;
5° de administratie : het Directoraat-generaal Wegvervoer en Verkeersveiligheid van de Federale Overheidsdienst Mobiliteit en Vervoer;
6° de Minister : de minister die het wegvervoer en de verkeersveiligheid onder zijn bevoegdheden heeft;
7° de afgevaardigde van de Minister : de Directeur-generaal van het Directoraat-generaal Wegvervoer en Verkeersveiligheid bij de Federale Overheidsdienst Mobiliteit en Vervoer;
8° bevoegde instantie : de instantie die de uitgifte en de verdeling van de tachograafkaarten als opdracht heeft;
9° erkende werkplaats : ieder installateur of hersteller in bezit van de in artikel 6 bedoelde erkenning;
10° [1 tachograaflokaal : beveiligd lokaal in de erkende werkplaats waar de overeenkomstig dit besluit en zijn bijlagen vereiste zaken bewaard worden, waaronder gedownloade tachograafgegevens en werkplaatskaarten, evenals alle noodzakelijk materiaal voor tachograafwerkzaamheden (verzegeltangen, verzegelingen, installatieklevers, reserveonderdelen, ...) en dat bij afwezigheid in het lokaal van een erkende installateur of hersteller op slot moet zijn;]1
11° houder van het voertuig : hetzij de eigenaar, hetzij de tijdelijke gebruiker, hetzij de bestuurder;
12° zelfstandige bestuurder : eenieder wiens voornaamste beroepsactiviteit erin bestaat met een communautaire vergunning of een andere beroepsbevoegdheid wegvervoer te verrichten, tegen vergoeding personen of goederen over de weg te vervoeren en die gerechtigd is om voor eigen rekening te werken en die niet aan een werkgever gebonden is door een arbeidsovereenkomst of door enige andere arbeidsrechtelijke ondergeschiktheidsrelatie, die de bedoelde activiteiten vrij kan organiseren, wiens inkomsten rechtstreeks afhankelijk zijn van de gemaakte winst en die vrij is om individueel of in samenwerking met andere zelfstandige bestuurders handelsbetrekkingen met een of verscheidene klanten te onderhouden;
13° arbeidstijd van zelfstandige bestuurders : elke periode tussen het begin en het einde van het werk, waarin de zelfstandige bestuurder op de werkplek is, ter beschikking van de klant staat en zijn taken of activiteiten uitoefent, andere dan algemeen administratief werk dat niet direct verband houdt met het specifieke vervoer in kwestie;
14° week : de periode tussen maandag 00.00 uur en zondag 24.00 uur;
15° nachttijd : een periode van ten minste vijf uur, tussen 00.00 uur en 07.00 uur;
16° nachtarbeid : elk werk dat in de nachttijd wordt verricht.
----------
(1)<KB 2019-04-07/10, art. 1, 003; Inwerkingtreding : 04-05-2019>
```

### tachograph-royal-decree-2016 p-d0077e18884318120fe35c05 (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :
- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;
- voertuigen bedoeld in artikel 3 van Verordening 561/2006;
- voertuigen bedoeld in artikel 40;
- voertuigen bedoeld in artikel 2, lid 2 van de AETR.
HOOFDSTUK 2. - Bepalingen inzake de tachograaf
Afdeling 1. - Productie en typegoedkeuringen van tachografen en hun accessoires
```

### tachograph-royal-decree-2016 p-b005550f4c13ca90ae565374 (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 4.§ 1. Elke aanvraag om goedkeuring van een type van tachograaf, registratieblad, interface of geheugenkaart wordt ingediend door de fabrikant of zijn gevolmachtigde bij de [1 Federale Overheidsdienst Mobiliteit en Vervoer, Directoraat Generaal Wegvervoer en Verkeersveiligheid, Directie Certificatie en Toezicht]1.
Deze dienst bepaalt de frequentie van de testen zoals bedoeld in artikel 20, lid 1 van Verordening 165/2014.
Deze dienst mag, onder zijn toezicht en zijn verantwoordelijkheid, de uitvoering van bepaalde voorafgaande proeven aan andere laboratoria toewijzen, voor zover deze erkend zijn conform de tot de reeks EN 17000 behorende normen. De accreditatie wordt verleend :
1° hetzij door BELAC, Belgische accreditatieinstelling;
2° hetzij door een accreditatieinstelling die lid is van de EA (European Cooperation for Accreditation).
De aanvraag gaat vergezeld van beschrijvende documenten die toelaten de gelijkvormigheid van het type aan de voorschriften bepaald in artikel 12 van Verordening 165/2014 controleren.
§ 2. [1 de Minister bevoegd voor Mobiliteit]1 of zijn afgevaardigde verleent de goedkeuring, schorst ze of trekt ze in. Hij kent het in artikel 14 van Verordening 165/2014 bedoelde typegoedkeuringsmerk toe.
----------
(1)<KB 2019-04-07/10, art. 2, 003; Inwerkingtreding : 04-05-2019>
```

### tachograph-royal-decree-2016 p-64735617c1edbc874a04bc0b (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 51. Opgeheven worden :
- het koninklijk besluit van 14 juli 2005 houdende uitvoering van de verordening (EEG) nr. 3821/85 van 20 december 1985 betreffende het controleapparaat in het wegvervoer, met uitzondering van artikel 14, § 3;
- het koninklijk besluit van 9 april 2007 houdende uitvoering van verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van verordening (EEG) nr. 3820/85 van de Raad en houdende gedeeltelijke omzetting van de Richtlijn 2002/15/EG van het Europees Parlement en de Raad van 11 maart 2002 betreffende de organisatie van de arbeidstijd van personen die mobiele werkzaamheden in het wegvervoer uitoefenen.
Verwijzingen naar de ingetrokken koninklijke besluiten gelden als verwijzingen naar dit besluit.
```

### tachograph-royal-decree-2016 p-ba357a391e519886a851a695 (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 52. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt.
```

### tachograph-royal-decree-2016 p-bbac625ca0ac1e0cdd6c0a5d (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 53. De minister bevoegd voor het Vervoer over de weg, de minister bevoegd voor Economie, de minister bevoegd voor Binnenlandse Zaken, de minister bevoegd voor Justitie, de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Financiën en de minister bevoegd voor de Bestrijding van sociale fraude, zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. - VOORWAARDEN OM DE ERKENNING ALS INSTALLATEUR OF HERSTELLER VAN TACHOGRAFEN TE BEKOMEN
A. SPECIFIEKE BEPALINGEN BETREFFENDE DE ERKENNING ALS INSTALLATEUR VAN ANALOGE TACHOGRAFEN
De erkenning in de hoedanigheid van installateur is onderworpen aan het bezit, op het tijdstip van de indiening van het verzoek, van de volgende uitrusting:
I. Ten aanzien van de controle van de tachografen vóór de opstelling in de voertuigen :
a)een snelheidssimulator die het gehele meetbereik van de op te stellen tachografen kan doorlopen. De meetresultaten in omwentelingen per km moeten op één omwenteling na en de snelheden in 0,1 km/h afleesbaar zijn;
b) een geschikte gelijkspanningsbron;
c) een afleesinrichting voor de registratiebladen (schijven) met een ingebouwd vergrootglas;
d) een voorraad geschikte registratiebladen voor de te installeren tachografen.
[1 Het in de punten a) en b) genoemd materiaal is niet vereist wanneer de installateur geen mechanische tachografen behandelt.]1
Deze uitrusting bevindt zich in een lokaal dat bestemd is voor de bedoelde werkzaamheden, metingen en controles.
II. Ten aanzien van de opstelling in de voertuigen :
a) een meetbaan van min. 20 m nuttige lengte op een horizontale en vlakke grond, steeds beschikbaar binnen het bedrijf voor de bepaling van de coëfficiënt " w " met een nauwkeurigheid van 0,25 %. In geval van overmacht behoorlijk vastgesteld is een meetbaan in de onmiddellijke nabijheid van het bedrijf toegestaan.
De begin- en eindmerken worden op een zichtbare, onuitwisbare en onverplaatsbare wijze aangebracht;
b) een richtspriet;
c) een stalen lint, dubbele decameter waarvoor een kalibreringsattest werd afgeleverd of die in de nauwkeurigheidsklasse II, werd geijkt, schaaldeel 0,5 cm of minder;
d) een manometer voor het nazicht van de bandendruk en een oppompsysteem waarmede de door de fabrikanten van banden en voertuigen voorgeschreven druk kan bereikt worden. Deze manometer, met geschikt meetbereik, mag geen schaaldeelwaarde vertonen van meer dan 0,25 bar en de miswijzing mag niet meer bedragen dan 2 % van de bovengrenswaarde van de meetschaal;
e) een drievoet met een aftekeningsas voor het aanbrengen van de merktekens op de banden, en op de grond, of een schietlood;
f) een impulsenteller met een schaaldeel van 1 impuls of minder;
```

### tachograph-royal-decree-2016 p-3b68d62c5b7367d0dc4ddbc6 (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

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
Justel databank
Dossiernummer : 2016101701
Naar boven
Naar boven
```

### tachograph-royal-decree-2016 p-89ae1917e284d286842f1ca1 (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Titel
2016014165
17 OKTOBER 2016. - Koninklijk besluit inzake de tachograaf en de rij- en rusttijden(NOTA : Raadpleging van vroegere versies vanaf 24-10-2016 en tekstbijwerking tot 19-03-2025)
Bron: Mobiliteit en Vervoer
Publicatie: 24 oktober 2016
Nummer: 2016014165
bladzijde: 71461
Dossiernummer: 2016-10-17/01
Inwerkingtreding : 24 oktober 2016
Deze tekst heeft de volgende teksten gewijzigd:
2007014122 2005014115 2000014182
4 gearchiveerde versies
4 uitvoeringbesluiten
```

### tachograph-royal-decree-2016 p-b197c262e73e54f83239b17a (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepalingen
```

### tachograph-royal-decree-2016 p-370e9d32b6e7b37f398ef69d (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Art. 33. § 1. Niemand mag een als verloren of gestolen gemelde kaart gebruiken.
§ 2. De kaarten worden in beslag genomen door de in artikel 47 bedoelde controleambtenaren en ingetrokken door de bevoegde instantie wanneer de kaart vervalst is, wanneer de bestuurder een kaart gebruikt waarvan hij niet de houder is of wanneer de kaart bekomen werd op basis van valse verklaringen en/of vervalste documenten.
```

### tachograph-royal-decree-2016 p-b5da83bbfb395365378991d9 (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Tekst
HOOFDSTUK 1. - Inleidende bepalingen
```

### tachograph-royal-decree-2016 p-449b1834aa50045069ed185b (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Artikel 1.Dit besluit voorziet in de uitvoering van :
-Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad;
- Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad van 4 februari 2014 betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer;
- de Europese overeenkomst nopens de arbeidsvoorwaarden voor de bemanningen van motorrijtuigen in het internationale vervoer over de weg, ondertekend te Genève op 1 juli 1970, zoals gewijzigd bij amendementen 1 tot 6.
Dit besluit voorziet eveneens in de gedeeltelijke omzetting van Richtlijn 2002/15/EG van het Europees Parlement en de Raad van 11 maart 2002 betreffende de organisatie van de arbeidstijd van personen die mobiele werkzaamheden in het wegvervoer uitoefenen [1 en in de gedeeltelijke uitvoering van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1.
----------
(1)<KB 2024-12-08/04, art. 8, 004; Inwerkingtreding : 01-02-2025>
```

### eu-driving-times-regulation-561-2006 p-ce5e81358f8ce5add6295ef0 (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Artikel 9 bis
Uiterlijk 31 december 2025 stelt de Commissie een verslag op met een beoordeling van het gebruik van autonome rijsystemen in de lidstaten. In dat verslag wordt bijzondere aandacht besteed aan de mogelijke gevolgen van deze systemen voor de rij- en rusttijden, en dient zij dit in bij het Europees Parlement en de Raad. Dat verslag gaat zo nodig vergezeld van een wetgevingsvoorstel ter wijziging van deze verordening.
▼B
HOOFDSTUK III
AANSPRAKELIJHEID VAN DE VERVOERSONDERNEMING
```

### eu-driving-times-regulation-561-2006 p-bf7ee8031c289f85a3aba260 (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
Artikel 10
▼M3
1.
Een vervoersonderneming mag bestuurders die zij in dienst heeft of die haar ter beschikking zijn gesteld, niet betalen, zelfs niet in de vorm van premies of loontoeslagen, naargelang de afgelegde afstand, de leveringssnelheid en/of de hoeveelheid vervoerde goederen indien dergelijke betalingen van die aard zijn de verkeersveiligheid in gevaar te brengen en/of inbreuken op deze verordening aan te moedigen.
▼B
2.
De vervoersonderneming organiseert het werk van de bestuurders zoals bedoeld in lid 1 zodanig dat deze Verordening (EEG) nr. 3821/85 en hoofdstuk II van deze verordening kunnen naleven. De vervoersonderneming instrueert de bestuurder naar behoren, en zij controleert daartoe regelmatig of het bepaalde in Verordening (EEG) nr. 3821/85 en in hoofdstuk II van de onderhavige verordening wordt nageleefd.
3.
De vervoersonderneming is aansprakelijk voor inbreuken van de bestuurders van de onderneming, ook wanneer die inbreuken zijn begaan op het grondgebied van een andere lidstaat of van een derde land.
Onverminderd het recht van de lidstaten om de vervoersondernemingen volledig aansprakelijk te stellen, kunnen de lidstaten die aansprakelijkheid laten afhangen van de vraag of de onderneming een inbreuk tegen de leden 1 en 2 heeft begaan. De lidstaten mogen alle bewijsstukken in overweging nemen die kunnen staven dat de vervoersonderneming redelijkerwijs niet aansprakelijk kan worden gesteld voor de begane inbreuk.
4.
Ondernemingen, expediteurs, bevrachters, touroperators, hoofd‐ en onderaannemers en uitleenbedrijven voor bestuurders zorgen ervoor dat contractueel overeengekomen tijdschema's voor het vervoer aan deze verordening voldoen.
5.
a)
Een vervoersonderneming die gebruikmaakt van voertuigen die zijn uitgerust met een controleapparaat dat in overeenstemming is met bijlage I B van Verordening (EEG) nr. 3821/85 en die onder het toepassingsgebied en de bepalingen van deze verordening vallen:
i)
zorgt ervoor dat alle relevante gegevens zo vaak als is voorgeschreven door de lidstaat, van de voertuigunit en de bestuurderskaart worden overgebracht. Tevens brengt de vervoersonderneming de relevante gegevens frequenter over om ervoor te zorgen dat alle door of voor die onderneming verrichte activiteiten worden overgebracht;
ii)
zorgt ervoor dat alle gegevens die van de voertuigunit en de bestuurderskaart worden overgebracht gedurende ten minste twaalf maanden vanaf de registratie ervan worden bewaard en op verzoek van de met controle belaste ambtenaar in de vestigingen van de onderneming rechtstreeks of op afstand toegankelijk zijn;
b)
```

### eu-driving-times-regulation-561-2006 p-148f87920c29d12a6b24b739 (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a)

```text
in dit lid heeft „overbrengen” de betekenis die daaraan wordt toegekend in Verordening (EEG) nr. 3821/85, bijlage I B, hoofdstuk I, onder s);
c)
de uiterste termijn waarbinnen de relevante gegevens ingevolge alinea a), onder i), moeten worden overgebracht, kan door de Commissie worden vastgesteld volgens de raadplegingsprocedure van artikel 24, lid 2.
HOOFDSTUK IV
UITZONDERINGEN
```

