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
  "seconds": 11.6,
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

## lk-17bf4d0a-88da-48ed-ad26-c312a806d757

- inputSha256: `59a4540118d11ce344c309a2c85c3cac2b6ac191d92a4515cf8a3b68ab81aa75`
- dependencyDigests: `{"lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43": "9dc3cb7a8e3baa0c532e0d0aa062b7e6016e37928e010b6f7586755b520a2b14"}`
- passages: eu-driving-times-regulation-561-2006/p-ce5e81358f8ce5add6295ef0 (context), eu-driving-times-regulation-561-2006/p-bf7ee8031c289f85a3aba260 (cited), eu-driving-times-regulation-561-2006/p-148f87920c29d12a6b24b739 (context), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (context), eu-driving-times-regulation-561-2006/p-d6d594c922620a5b29238f4c (cited), eu-driving-times-regulation-561-2006/p-345226454060e9557c296290 (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-95ff0c1e7397c9c4c9bb49df (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-964aff1263e691484fb53cf3 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-cdd2c8e75b666f73db082cec (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-f3699c950026c88ef09ff85b (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-f9a55a67f247228df73605c7 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-c26844da2320b0db863168bd (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-c8a98df57ca69d5f1c43d881 (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-9ce0d04816372e7965362384 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-bb62079a0f861b4e6d377efb (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-17bf4d0a-88da-48ed-ad26-c312a806d757","kind":"obligation","title":"Regulation (EC) No 561/2006, Article 10(5)(a)(ii): a transport undertaking must keep all data downloaded from the vehicle unit and the driver card for at least twelve months after recording and make them accessible to an inspecting officer on request","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"Een vervoersonderneming die gebruikmaakt van voertuigen die zijn uitgerust met een controleapparaat dat in overeenstemming is met bijlage I B van Verordening (EEG) nr. 3821/85 en die onder het toepassingsgebied en de bepalingen van deze verordening vallen:"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d6d594c922620a5b29238f4c","quote":"„vervoersonderneming”: een natuurlijke persoon, een rechtspersoon, een vereniging of een groep mensen zonder rechtspersoonlijkheid, met of zonder winstoogmerk, of een officiële instantie, met eigen rechtspersoonlijkheid of afhankelijk van een autoriteit met een rechtspersoonlijkheid, die zich bezighoudt met wegvervoer voor rekening van derden of voor eigen rekening;"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"zorgt ervoor dat alle gegevens die van de voertuigunit en de bestuurderskaart worden overgebracht gedurende ten minste twaalf maanden vanaf de registratie ervan worden bewaard en op verzoek van de met controle belaste ambtenaar in de vestigingen van de onderneming rechtstreeks of op afstand toegankelijk zijn;"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e16","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"Bestuurders van voertuigen die ritten als bedoeld in artikel 462 uitvoeren:"},{"id":"e17","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"houden zich aan de voorschriften inzake rij- en werktijden, rusttijden, pauzes en het gebruik van tachografen overeenkomstig bijlage 31, deel B, afdelingen 2 tot en met 4."},{"id":"e18","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-f9a55a67f247228df73605c7","quote":"zorgt ervoor dat alle gegevens die van de voertuigunit en de bestuurderskaart worden gedownload, gedurende ten minste twaalf maanden vanaf de registratie ervan worden bewaard en op verzoek van de met controle belaste ambtenaar in de vestigingen van de ondernemer van goederenvervoer over de weg rechtstreeks of op afstand toegankelijk zijn."},{"id":"e19","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-9ce0d04816372e7965362384","quote":"Deze afdeling is van toepassing op het besturen van voertuigen door iemand die in dienst is van of werkt voor een ondernemer van goederenvervoer over de weg van een Partij die ritten uitvoert als bedoeld in artikel 462 van deze overeenkomst en die gebruikmaakt van voertuigen waarvoor een rijbewijs van categorie C1, C1+E, C of C+E of een door het Gespecialiseerd Comité voor het wegvervoer als gelijkwaardig erkend rijbewijs vereist is."},{"id":"e20","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"Op internationaal wegvervoer dat gedeeltelijk buiten het grondgebied van de Partijen plaatsvindt is voor de gehele rit, in plaats van lid 1, punt b), de Europese Overeenkomst nopens de arbeidsvoorwaarden voor de bemanningen van motorrijtuigen in het internationale vervoer over de weg (AETR), gedaan te Genève op 1 juli 1970, van toepassing."},{"id":"e21","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."}],"actor":{"text":"The transport undertaking (Article 4(p)): a natural or legal person, an association or group without legal personality, whether profit-making or not, or an official body, that engages in road transport for third parties or on its own account. A company that carries its own goods is therefore included.","evidenceIds":["e1","e2"]},"action":{"text":"Must ensure that all data downloaded from the vehicle unit and the driver card are kept for at least twelve months after they were recorded and are accessible, directly or remotely, at the premises of the undertaking at the request of an inspecting officer.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The vehicles are fitted with recording equipment that complies with Annex I B of Regulation (EEC) No 3821/85 and fall within the scope of Regulation (EC) No 561/2006.","evidenceIds":["e1"]},{"text":"The transport falls within the Regulation (Article 2): carriage of goods with a maximum permissible mass of the vehicles, including any trailer or semi-trailer, of more than 3.5 tonnes; from 1 July 2026 also carriage of goods in international transport or cabotage with a maximum permissible mass, including any trailer or semi-trailer, of more than 2.5 tonnes; or carriage of passengers by vehicles constructed or permanently adapted, and intended, to carry more than nine persons including the driver. The transport takes place exclusively within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e4","e5","e6","e7","e8"]}],"exceptions":[{"text":"The Regulation does not apply to the transport listed in Article 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"]},{"text":"For goods journeys between the EU and the United Kingdom under Article 462 of the EU-UK Trade and Cooperation Agreement, drivers comply with Annex 31, Part B, Sections 2 to 4 of that Agreement (Article 465(1)(b)). Section 2, Article 7(5), contains the corresponding duty to keep the data for at least twelve months and make them accessible. Section 2 covers only vehicles that require a driving licence of category C1, C1+E, C or C+E, or one recognised as equivalent by the Specialised Committee on Road Transport (Section 2, Article 1). Where the international transport takes place partly outside the territory of the Parties, the AETR applies for the whole journey instead of point (b) (Article 465(2)).","evidenceIds":["e16","e17","e18","e19","e20"]}],"timing":[{"text":"At least twelve months from the recording of the data.","evidenceIds":["e3"]},{"text":"Article 10(5) has been in force since 1 May 2006 (Article 29).","evidenceIds":["e21"]}],"quantities":[{"text":"At least twelve months.","evidenceIds":["e3"]}],"limitations":["The twelve months are a minimum. Belgium has its own, longer period of at least five years, in force since 24 October 2016 and stated in lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a (Article 35 of the Royal Decree of 17 October 2016). Article 10(5)(a)(ii) does not mention a longer national period; how the two relate was not examined further. The start date of 1 May 2006 in this record is that of Article 10(5) only.","A maximum retention period and the data-protection rules for these personal data are outside this record.","The archived text does not say how quickly access must be given or in which file format.","Record sheets and printouts have their own period of at least one year after use (Article 33(2) of Regulation (EU) No 165/2014, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64). The last sentence of that paragraph also requires record sheets, printouts and downloaded data to be produced or handed over at the request of inspectors.","Article 10(5) names only recording equipment that complies with Annex I B of Regulation (EEC) No 3821/85. Whether it also covers smart tachographs under Annex I C of Implementing Regulation (EU) 2016/799 is not stated in Article 10 and is not decided here; that regulation was not read.","Article 10 still cites Regulation (EEC) No 3821/85. Article 47 of Regulation (EU) No 165/2014 repeals that regulation and reads references to it as references to Regulation (EU) No 165/2014.","Article 10 is not among the articles named in Article 13(1) (exceptions to Articles 5 to 9) and Article 14(1) (exceptions to Articles 6 to 9). Article 14(2), on urgent temporary exceptions of at most 30 days, names no articles, and Article 13(3) allows, with Commission approval, limited exceptions to the Regulation for defined areas with fewer than five inhabitants per square kilometre. Whether Belgium has made an exception under either is not in the archived texts: UNKNOWN.","Not covered here: the Belgian rule on vehicles in which no tachograph need be installed or used (Article 3 of the Royal Decree of 17 October 2016, tachograph-royal-decree-2016, p-d0077e18884318120fe35c05). It is stated in lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a.","For international transport partly outside the areas of Article 2(2) the AETR applies instead of the Regulation (Article 2(3), see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003). The text of the AETR is not archived, so whether it has the same rule is UNKNOWN.","Belgian penalties: Article 46 of the Royal Decree of 17 October 2016 (tachograph-royal-decree-2016, p-e006d586def825064bcfef69) refers for infringements of the Regulation to Articles 2 and 2bis of the Act of 18 February 1969 or Articles 4 and 4bis of the Act of 21 June 1985. Neither Act is archived, so the penalties are UNKNOWN.","Read in the archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024, which is not the authentic text. That is a consolidation date, not a date of application; later amendments are not archived and stay unknown. The English wording is a translation. Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2006-05-01","note":"Entry into force of Article 10(5) (Article 29).","evidenceIds":["e21"]},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-70939f43-6f2c-47dc-be29-fd7ff973c0dc","evidenceIds":["e1","e3"],"note":"Successor for the duty in the Regulation."},{"type":"DEPENDS_ON","target":"lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43","evidenceIds":["e3"],"note":"The data to be kept are the data downloaded under Article 10(5)(a)(i), stated in that record."}]}
```

## lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a

- inputSha256: `af4b139050c45d1e6ad6cd6f7811ecda4f35f97c66c894f8ce99213fa9768298`
- dependencyDigests: `{"lk-9f12cc85-8f29-4758-a940-354cd7e382da": "4711e6fbcb1b37b2ff12805577467fa1d9899f069438a690c33b4a33c18d4dbc"}`
- passages: tachograph-royal-decree-2016/p-a47c1ac003ea0cf438b398c5 (cited), tachograph-royal-decree-2016/p-f3b3169eb370d36b814d4c49 (cited), tachograph-royal-decree-2016/p-ab8017909d3288dca35a4973 (cited), tachograph-royal-decree-2016/p-670d2ae416e2feb09b4c06c7 (cited), tachograph-royal-decree-2016/p-aa207be6075a798c539b61db (context), tachograph-royal-decree-2016/p-e006d586def825064bcfef69 (context), tachograph-royal-decree-2016/p-69dbc9275e1100515102dadd (cited), tachograph-royal-decree-2016/p-94892cd1d7c5a44884195bfe (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-64735617c1edbc874a04bc0b (context), tachograph-royal-decree-2016/p-ba357a391e519886a851a695 (cited), tachograph-royal-decree-2016/p-bbac625ca0ac1e0cdd6c0a5d (context), tachograph-royal-decree-2016/p-3b68d62c5b7367d0dc4ddbc6 (context), tachograph-royal-decree-2016/p-89ae1917e284d286842f1ca1 (cited), tachograph-royal-decree-2016/p-b197c262e73e54f83239b17a (context), tachograph-royal-decree-2016/p-370e9d32b6e7b37f398ef69d (context), tachograph-royal-decree-2016/p-b5da83bbfb395365378991d9 (context), tachograph-royal-decree-2016/p-449b1834aa50045069ed185b (cited), eu-driving-times-regulation-561-2006/p-ce5e81358f8ce5add6295ef0 (context), eu-driving-times-regulation-561-2006/p-bf7ee8031c289f85a3aba260 (cited), eu-driving-times-regulation-561-2006/p-148f87920c29d12a6b24b739 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a","kind":"obligation","title":"Royal Decree of 17 October 2016 on the tachograph and on driving and rest times, Articles 35 to 37 (in force since 24 October 2016): the company keeps downloaded tachograph data for at least five years, in one secure place open only to authorised persons and without altering them, and they are made available to inspectors for analysis on request","jurisdiction":"BE","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"tachograph-royal-decree-2016","passageId":"p-f3b3169eb370d36b814d4c49","quote":"Het bedrijf bewaart de overgebrachte gegevens ten minste vijf jaar."},{"id":"e2","sourceId":"tachograph-royal-decree-2016","passageId":"p-f3b3169eb370d36b814d4c49","quote":"De overgebrachte gegevens uit het geheugen van de voertuigunit van alle voertuigen van een zelfde bedrijf en uit het geheugen van de bestuurderskaart van alle door dit bedrijf tewerkgestelde bestuurders, worden bewaard op een zelfde beveiligde plek, waartoe slechts gerechtigde personen toegang hebben."},{"id":"e3","sourceId":"tachograph-royal-decree-2016","passageId":"p-ab8017909d3288dca35a4973","quote":"Noch de overbrenging, noch de bewaring van de gegevens mag deze wijzigen of aantasten."},{"id":"e4","sourceId":"tachograph-royal-decree-2016","passageId":"p-670d2ae416e2feb09b4c06c7","quote":"Op verzoek van de in artikel 47, § 1, bedoelde controleambtenaren worden de door de bedrijven of werkplaatsen overgebrachte gegevens hun ter beschikking gesteld voor analysedoeleinden."},{"id":"e5","sourceId":"tachograph-royal-decree-2016","passageId":"p-69dbc9275e1100515102dadd","quote":"en van dit besluit worden belast :"},{"id":"e6","sourceId":"tachograph-royal-decree-2016","passageId":"p-69dbc9275e1100515102dadd","quote":"1° het personeel van het operationele kader van de federale politie en van de lokale politie;"},{"id":"e7","sourceId":"tachograph-royal-decree-2016","passageId":"p-69dbc9275e1100515102dadd","quote":"2° de ambtenaren van het Directoraat-generaal Wegvervoer en Verkeersveiligheid van de Federale Overheidsdienst Mobiliteit en Vervoer, bekleed met de hoedanigheid van gerechtelijke politie;"},{"id":"e8","sourceId":"tachograph-royal-decree-2016","passageId":"p-69dbc9275e1100515102dadd","quote":"3° de ambtenaren van de Administratie der Douane en Accijnzen;"},{"id":"e9","sourceId":"tachograph-royal-decree-2016","passageId":"p-69dbc9275e1100515102dadd","quote":"4° de sociale inspecteurs en sociale controleurs die toezien op de sociale wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg."},{"id":"e10","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :"},{"id":"e11","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;"},{"id":"e12","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"- voertuigen bedoeld in artikel 3 van Verordening 561/2006;"},{"id":"e13","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"- voertuigen bedoeld in artikel 40;"},{"id":"e14","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e15","sourceId":"tachograph-royal-decree-2016","passageId":"p-ba357a391e519886a851a695","quote":"Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e16","sourceId":"tachograph-royal-decree-2016","passageId":"p-89ae1917e284d286842f1ca1","quote":"Publicatie: 24 oktober 2016"},{"id":"e17","sourceId":"tachograph-royal-decree-2016","passageId":"p-89ae1917e284d286842f1ca1","quote":"Inwerkingtreding : 24 oktober 2016"},{"id":"e18","sourceId":"tachograph-royal-decree-2016","passageId":"p-a47c1ac003ea0cf438b398c5","quote":"De in het geheugen van de voertuigunit opgeslagen gegevens worden door het bedrijf overgebracht naar een beveiligd extern opslagmedium ten minste om de twee maanden te rekenen vanaf de laatste overbrenging."},{"id":"e19","sourceId":"tachograph-royal-decree-2016","passageId":"p-a47c1ac003ea0cf438b398c5","quote":"De in het geheugen van de bestuurderskaart opgeslagen gegevens worden overgebracht naar een beveiligd extern opslagmedium ten minste om de eenentwintig dagen, te rekenen vanaf de laatste overbrenging."},{"id":"e20","sourceId":"tachograph-royal-decree-2016","passageId":"p-449b1834aa50045069ed185b","quote":"Dit besluit voorziet in de uitvoering van :"},{"id":"e21","sourceId":"tachograph-royal-decree-2016","passageId":"p-449b1834aa50045069ed185b","quote":"Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad;"},{"id":"e22","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"zorgt ervoor dat alle gegevens die van de voertuigunit en de bestuurderskaart worden overgebracht gedurende ten minste twaalf maanden vanaf de registratie ervan worden bewaard en op verzoek van de met controle belaste ambtenaar in de vestigingen van de onderneming rechtstreeks of op afstand toegankelijk zijn;"}],"actor":{"text":"The company (\"het bedrijf\"), named in the first paragraph of Article 35. The second paragraph and Articles 36 and 37 are in the passive; the second paragraph concerns the vehicles and drivers of the same company, and Article 37 concerns data downloaded by companies or workshops.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Must keep the downloaded data for at least five years. The data are kept in one and the same secure place to which only authorised persons have access. Neither the download nor the keeping may alter or damage the data. At the request of the inspectors the downloaded data are made available to them for analysis.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The one secure place is for the data downloaded from the vehicle units of all vehicles of the company and from the driver cards of all drivers it employs.","evidenceIds":["e2"]},{"text":"Making the data available (Article 37) requires a request by inspectors named in Article 47, § 1: operational staff of the federal and local police; officials of the Directorate-General for Road Transport and Road Safety with the status of judicial police; customs and excise officials; and the social inspectors and controllers who supervise the social laws of the Federal Public Service Employment, Labour and Social Dialogue.","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"exceptions":[{"text":"The tachograph need not be installed or, if installed, used in four groups of vehicles (Article 3): vehicles that do no road transport within the meaning of Article 2 of Regulation (EC) No 561/2006; vehicles referred to in Article 3 of that Regulation; vehicles referred to in Article 40 of the decree; and vehicles referred to in Article 2(2) of the AETR.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"The company keeps the downloaded data for at least five years (Article 35).","evidenceIds":["e1"]},{"text":"In force since 24 October 2016: the decree enters into force on the day of its publication in the Belgian Official Gazette (Article 52), and the archived heading gives that date for both.","evidenceIds":["e15","e16","e17"]}],"quantities":[{"text":"At least five years.","evidenceIds":["e1"]}],"limitations":["UNKNOWN: from when the five years run. Article 35 does not say whether they run from the recording or from the download. Whether they also cover data downloaded before 24 October 2016 is not stated in Article 35.","UNKNOWN: to which companies Articles 35 to 37 apply by territory. The text does not say whether the company must be established in Belgium, the vehicle registered there or the transport carried out there. Article 46 (p-e006d586def825064bcfef69) punishes infringements of the decree that are found in Belgium or reported by the authority of another country, also when committed abroad; it does not settle this question.","UNKNOWN: the Belgian rule before 24 October 2016. Article 51 (p-64735617c1edbc874a04bc0b) repeals the Royal Decree of 14 July 2005, except its Article 14, § 3, and the Royal Decree of 9 April 2007. Neither is archived. The five years are therefore not stated for any earlier date.","Article 1 (p-449b1834aa50045069ed185b) says that the decree implements Regulation (EC) No 561/2006, Regulation (EU) No 165/2014 and the AETR and, by an amendment in force since 1 February 2025, partly the EU-UK Trade and Cooperation Agreement. Articles 34 to 37 do not name the instrument or the type of recording equipment to which they apply. Whether they also apply to transport under the AETR or that Agreement is UNKNOWN; the AETR is not archived.","Regulation (EC) No 561/2006 requires at least twelve months, for undertakings using vehicles with Annex I B recording equipment; see lk-17bf4d0a-88da-48ed-ad26-c312a806d757. Articles 35 to 37 do not contain that equipment condition. How the two periods relate was not examined further.","Not stated: a maximum retention period, how quickly the data must be made available and in which file format. The decree does not define \"bedrijf\" (company). Data-protection rules for these personal data are outside this record.","Articles 35, 36 and 37 stay in one record because they set how the same company keeps the same downloaded data: how long, where, unaltered and available to inspectors. Article 36 also covers the download itself. The separate rules for approved workshops (Articles 22 and 23) are not recorded here.","That these articles have no object for vehicles in which no tachograph is used is a reading of Article 3, not a statement in the decree. If such a vehicle has a tachograph and it is used, the effect of Article 3 is not stated. The points of Article 40, each with its own limits, are not restated.","Penalties: Article 46 (p-e006d586def825064bcfef69) refers for infringements of the decree to Articles 2 and 2bis of the Act of 18 February 1969 or Articles 4 and 4bis of the Act of 21 June 1985. Neither Act is archived, so the penalties are UNKNOWN.","Read in the archived Dutch Justel text, updated to 19 March 2025. The archived list of amended articles (p-ce953dd29260a07f7468cd05) does not name Articles 34 to 37. The French text and the authentic Gazette text were not compared; later amendments are not archived. The English wording is a translation. Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"publication":{"status":"KNOWN","value":"2016-10-24","note":"Publication in the Belgian Official Gazette, as shown in the archived heading.","evidenceIds":["e16"]},"entryIntoForce":{"status":"KNOWN","value":"2016-10-24","note":"Day of publication in the Belgian Official Gazette (Article 52).","evidenceIds":["e15","e16","e17"]},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text, updated to 19 March 2025, shows no end date; later changes not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-70939f43-6f2c-47dc-be29-fd7ff973c0dc","evidenceIds":["e1","e2","e3","e4"],"note":"Successor for the Belgian retention rules."},{"type":"DEPENDS_ON","target":"lk-9f12cc85-8f29-4758-a940-354cd7e382da","evidenceIds":["e1","e18","e19"],"note":"The data to be kept are the downloaded data; Article 34, stated in that record, sets when they are downloaded."},{"type":"IMPLEMENTS","target":"lk-17bf4d0a-88da-48ed-ad26-c312a806d757","evidenceIds":["e20","e21","e22","e1"],"note":"Article 1 says that the decree implements Regulation (EC) No 561/2006. The five-year period is a Belgian rule and is longer than the minimum in Article 10(5)(a)(ii)."}]}
```

## lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7

- inputSha256: `2a0ab13a1ce7f014cfff86a4637f4a4c4b77edb2fb2195532cbfbec91d069ad1`
- dependencyDigests: `{"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "6f43649151e8e8371ed6531f8ebfc24f7baa0bd164eba9442197608864f3d27f"}`
- passages: dangerous-goods-royal-decree-2009/p-50a4bdcabe1390aa0f0b03c6 (context), dangerous-goods-royal-decree-2009/p-7dadd6773e21a31e2d23a387 (cited), dangerous-goods-royal-decree-2009/p-d35b50fc5a1a962ec0f0db1d (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (cited), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context), dangerous-goods-royal-decree-2009/p-c7d65d335fca8db241320c1c (context), dangerous-goods-royal-decree-2009/p-2a7737000c85e1d7ef2c28f7 (context), dangerous-goods-royal-decree-2009/p-79996dc48743b4ef480cbd57 (cited), dangerous-goods-royal-decree-2009/p-e124f3e87a65da328fe6b514 (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context), dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (cited), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 4.1, 1° (not Brussels since 27 October 2022): in vehicles registered in Belgium, the fire extinguishers prescribed by section 8.1.4 of the ADR must also carry the BENOR V conformity mark or a conformity mark recognised by another EU Member State or by an EFTA country party to the EEA Agreement and the ADR","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit."},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-56c93f79c554b915537ef928","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-79996dc48743b4ef480cbd57","quote":"3° \" voertuig \" : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e9","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e10","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7fcaf31f04180a26cedb3ea0","quote":"De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn."},{"id":"e11","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e12","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e13","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"Worded in terms of the equipment. No addressee is named. Art. 16 separately forbids the consignor, the forwarding agent, the transport commission agent, the carrier and the driver to load or carry dangerous goods, or have them loaded or carried, if the transport does not comply with the ADR and this decree.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"The fire extinguishers prescribed by section 8.1.4 of the ADR must, in addition, carry the BENOR V conformity mark or a conformity mark recognised by another EU Member State or by an EFTA country that is party to the EEA Agreement and the ADR.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The transport is carried out with vehicles registered in Belgium.","evidenceIds":["e1","e5"]},{"text":"The extinguisher is one that section 8.1.4 of the ADR prescribes.","evidenceIds":["e2","e3"]},{"text":"Vehicle (Art. 1, 3°): a motor vehicle for road use with at least four wheels and a design maximum speed above 25 km/h, and any trailer. Vehicles that run on rails, mobile machinery and agricultural and forestry tractors are excepted, provided that they do not drive faster than 40 km/h when carrying dangerous goods.","evidenceIds":["e6"]},{"text":"Transport of dangerous goods within the scope of the decree: national or international, including loading, unloading, transfer from or to another transport mode and the necessary stops.","evidenceIds":["e7"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e8"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e9"]},{"text":"The minister's delegate may, by way of exception and if safety is not endangered, grant individual permits for transports of dangerous goods on Belgian territory that the decree prohibits, or allow such transports under conditions other than those of the decree, provided that the transports are clearly defined and temporary (Art. 12).","evidenceIds":["e10"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed with effect from 7 December 2017. The archived decree can since then concern road transport only.","evidenceIds":["e11","e12"]}],"timing":[{"text":"The decree entered into force on 10 July 2009.","evidenceIds":["e13"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). The base version and the separate Flemish Region version of the annex have the same wording at point 4.1; the archive shows no separate Walloon version of the annex. The French text and the authentic Gazette text were not compared. No amendment marker stands inside point 4.1 in either version; the annex as a whole was amended several times, and the wording of 2009 was not compared.","UNKNOWN: which text now applies in each Region. The annex is shown as repealed for the Brussels-Capital Region from 27 October 2022; the rules that replaced it there are not archived and were not read. Whether later rules outside this archive have replaced it in the Flemish or Walloon Region is not known. No current nationwide duty is inferred.","The ADR is not archived and was not read: which vehicles need extinguishers, how many and of which capacity, and which exemptions exist for small quantities are UNKNOWN here. This record does not say that every vehicle carrying dangerous goods needs an extinguisher.","The text does not list the recognised marks. Inspection and sealing rules, if any, in the ADR are not restated.","Art. 27 allows, for domestic transport, certain older vehicles that do not conform to the ADR; the text does not say how point 4 applies to them. Vehicles registered outside Belgium are not covered by point 4.","Other rules of point 4: point 4.1, 2° (final validity date) in lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5; point 4.1, 3° (place in the cab) in lk-edc3a459-8300-48cb-84e9-ea87eebfb303; point 4.2 (main switch) in lk-690a723d-dc8a-470b-8e7a-986243575fa6.","Research proposition, not validated; no executable compliance rule. Not an instruction for transporting goods. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b","evidenceIds":["e2","e3"],"note":"Successor for the conformity mark (1°)."},{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e7"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\" (Art. 1, 9°, and Art. 2)."}]}
```

## lk-9f12cc85-8f29-4758-a940-354cd7e382da

- inputSha256: `4711e6fbcb1b37b2ff12805577467fa1d9899f069438a690c33b4a33c18d4dbc`
- dependencyDigests: `{}`
- passages: tachograph-royal-decree-2016/p-370e9d32b6e7b37f398ef69d (context), tachograph-royal-decree-2016/p-a47c1ac003ea0cf438b398c5 (cited), tachograph-royal-decree-2016/p-f3b3169eb370d36b814d4c49 (cited), tachograph-royal-decree-2016/p-ab8017909d3288dca35a4973 (context), eu-driving-times-regulation-561-2006/p-ce5e81358f8ce5add6295ef0 (context), eu-driving-times-regulation-561-2006/p-bf7ee8031c289f85a3aba260 (cited), eu-driving-times-regulation-561-2006/p-148f87920c29d12a6b24b739 (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-64735617c1edbc874a04bc0b (context), tachograph-royal-decree-2016/p-ba357a391e519886a851a695 (cited), tachograph-royal-decree-2016/p-bbac625ca0ac1e0cdd6c0a5d (context), tachograph-royal-decree-2016/p-3b68d62c5b7367d0dc4ddbc6 (context), tachograph-royal-decree-2016/p-89ae1917e284d286842f1ca1 (cited), tachograph-royal-decree-2016/p-b197c262e73e54f83239b17a (context), tachograph-royal-decree-2016/p-b5da83bbfb395365378991d9 (context), tachograph-royal-decree-2016/p-449b1834aa50045069ed185b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9f12cc85-8f29-4758-a940-354cd7e382da","kind":"obligation","title":"Royal Decree of 17 October 2016 on the tachograph and on driving and rest times, Article 34 (in force since 24 October 2016): the company downloads the vehicle unit data at least every two months, and the driver card data are downloaded at least every 21 days, to a secure external storage medium, with a further download when the vehicle or the driver leaves","jurisdiction":"BE","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"tachograph-royal-decree-2016","passageId":"p-a47c1ac003ea0cf438b398c5","quote":"De in het geheugen van de voertuigunit opgeslagen gegevens worden door het bedrijf overgebracht naar een beveiligd extern opslagmedium ten minste om de twee maanden te rekenen vanaf de laatste overbrenging."},{"id":"e2","sourceId":"tachograph-royal-decree-2016","passageId":"p-a47c1ac003ea0cf438b398c5","quote":"Indien het voertuig uit het verkeer wordt genomen of ter beschikking wordt gesteld van een ander bedrijf in welke vorm dan ook, worden de in het geheugen van de voertuigunit opgeslagen gegevens overgebracht voor de lopende periode sinds de laatste overbrenging."},{"id":"e3","sourceId":"tachograph-royal-decree-2016","passageId":"p-a47c1ac003ea0cf438b398c5","quote":"De in het geheugen van de bestuurderskaart opgeslagen gegevens worden overgebracht naar een beveiligd extern opslagmedium ten minste om de eenentwintig dagen, te rekenen vanaf de laatste overbrenging."},{"id":"e4","sourceId":"tachograph-royal-decree-2016","passageId":"p-a47c1ac003ea0cf438b398c5","quote":"De in het geheugen van de bestuurderskaart opgeslagen gegevens worden overgebracht voor de lopende periode sinds de laatste overbrenging, wanneer de bestuurder zijn activiteiten binnen het bedrijf stopzet of vóór de kaart voor vervanging of vernieuwing naar de bevoegde instantie teruggestuurd wordt."},{"id":"e5","sourceId":"tachograph-royal-decree-2016","passageId":"p-f3b3169eb370d36b814d4c49","quote":"Het bedrijf bewaart de overgebrachte gegevens ten minste vijf jaar."},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"Een vervoersonderneming die gebruikmaakt van voertuigen die zijn uitgerust met een controleapparaat dat in overeenstemming is met bijlage I B van Verordening (EEG) nr. 3821/85 en die onder het toepassingsgebied en de bepalingen van deze verordening vallen:"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"zorgt ervoor dat alle relevante gegevens zo vaak als is voorgeschreven door de lidstaat, van de voertuigunit en de bestuurderskaart worden overgebracht. Tevens brengt de vervoersonderneming de relevante gegevens frequenter over om ervoor te zorgen dat alle door of voor die onderneming verrichte activiteiten worden overgebracht;"},{"id":"e8","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :"},{"id":"e9","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;"},{"id":"e10","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"- voertuigen bedoeld in artikel 3 van Verordening 561/2006;"},{"id":"e11","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"- voertuigen bedoeld in artikel 40;"},{"id":"e12","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e13","sourceId":"tachograph-royal-decree-2016","passageId":"p-a47c1ac003ea0cf438b398c5","quote":"Een overbrenging van de gegevens over een bepaalde periode kan door de in artikel 47, §§ 1 en 2 bedoelde controleambtenaren geëist worden."},{"id":"e14","sourceId":"tachograph-royal-decree-2016","passageId":"p-ba357a391e519886a851a695","quote":"Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e15","sourceId":"tachograph-royal-decree-2016","passageId":"p-89ae1917e284d286842f1ca1","quote":"Publicatie: 24 oktober 2016"},{"id":"e16","sourceId":"tachograph-royal-decree-2016","passageId":"p-89ae1917e284d286842f1ca1","quote":"Inwerkingtreding : 24 oktober 2016"},{"id":"e17","sourceId":"tachograph-royal-decree-2016","passageId":"p-449b1834aa50045069ed185b","quote":"Dit besluit voorziet in de uitvoering van :"},{"id":"e18","sourceId":"tachograph-royal-decree-2016","passageId":"p-449b1834aa50045069ed185b","quote":"Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad;"}],"actor":{"text":"The company (\"het bedrijf\"), named in Article 34, § 1, for the regular download from the vehicle unit. Paragraphs 2 to 4 are in the passive and name no one. That the company is meant there too is a reading based on Article 35, which has the company keep the downloaded data, and on Article 10(5)(a)(i) of Regulation (EC) No 561/2006, which puts the download duty for both on the transport undertaking.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"The data stored in the memory of the vehicle unit and of the driver card must be downloaded to a secure external storage medium at the regular intervals. The data for the period since the last download must also be downloaded in the additional cases of §§ 2 and 4.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The data are stored in the memory of a vehicle unit or of a driver card.","evidenceIds":["e1","e3"]},{"text":"Additional vehicle unit download (§ 2): the vehicle is taken out of service or made available to another company in any form.","evidenceIds":["e2"]},{"text":"Additional driver card download (§ 4): the driver stops working in the company, or the card is about to be sent back to the competent body for replacement or renewal.","evidenceIds":["e4"]}],"exceptions":[{"text":"The tachograph need not be installed or, if installed, used in four groups of vehicles (Article 3): vehicles that do no road transport within the meaning of Article 2 of Regulation (EC) No 561/2006; vehicles referred to in Article 3 of that Regulation; vehicles referred to in Article 40 of the decree; and vehicles referred to in Article 2(2) of the AETR.","evidenceIds":["e8","e9","e10","e11","e12"]}],"timing":[{"text":"Vehicle unit (§ 1): at least every two months, counted from the last download.","evidenceIds":["e1"]},{"text":"Driver card (§ 3): at least every 21 days, counted from the last download.","evidenceIds":["e3"]},{"text":"Driver card (§ 4): before the card is sent back for replacement or renewal.","evidenceIds":["e4"]},{"text":"The inspectors referred to in Article 47, §§ 1 and 2, may demand a download for a given period (§ 4, second sentence).","evidenceIds":["e13"]},{"text":"In force since 24 October 2016: the decree enters into force on the day of its publication in the Belgian Official Gazette (Article 52), and the archived heading gives that date for both.","evidenceIds":["e14","e15","e16"]}],"quantities":[{"text":"Two months (vehicle unit); 21 days (driver card). Both are maximum intervals between downloads.","evidenceIds":["e1","e3"]}],"limitations":["UNKNOWN: to which companies Article 34 applies by territory. The text does not say whether the company must be established in Belgium, the vehicle registered there or the transport carried out there. Article 46 (p-e006d586def825064bcfef69) punishes infringements of the decree that are found in Belgium or reported by the authority of another country, also when committed abroad; it does not settle this question.","UNKNOWN: the Belgian rule before 24 October 2016. Article 51 (p-64735617c1edbc874a04bc0b) repeals the Royal Decree of 14 July 2005, except its Article 14, § 3, and the Royal Decree of 9 April 2007. Neither is archived. The two months and 21 days are therefore not stated for any earlier date.","Article 1 (p-449b1834aa50045069ed185b) says that the decree implements Regulation (EC) No 561/2006, Regulation (EU) No 165/2014 and the AETR and, by an amendment in force since 1 February 2025, partly the EU-UK Trade and Cooperation Agreement. Articles 34 to 37 do not name the instrument or the type of recording equipment to which they apply. Whether they also apply to transport under the AETR or that Agreement is UNKNOWN; the AETR is not archived.","The decree does not define \"bedrijf\" (company) or \"overbrengen\" (download) and does not say whether the 21 days are calendar days. The demand by inspectors stands in § 4, on the driver card; whether it also covers vehicle unit data is not stated.","The Regulation adds a duty to download more frequently where needed to cover all activities; see lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43. That record also notes that a maximum period set by the Commission, if any, is UNKNOWN.","The vehicle unit and the driver card stay in one record because Article 34 sets one download duty for the same company, with an interval and an additional case for each data source.","Keeping the downloaded data is recorded in lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a.","That these articles have no object for vehicles in which no tachograph is used is a reading of Article 3, not a statement in the decree. If such a vehicle has a tachograph and it is used, the effect of Article 3 is not stated. The points of Article 40, each with its own limits, are not restated.","Penalties: Article 46 (p-e006d586def825064bcfef69) refers for infringements of the decree to Articles 2 and 2bis of the Act of 18 February 1969 or Articles 4 and 4bis of the Act of 21 June 1985. Neither Act is archived, so the penalties are UNKNOWN.","Read in the archived Dutch Justel text, updated to 19 March 2025. The archived list of amended articles (p-ce953dd29260a07f7468cd05) does not name Articles 34 to 37. The French text and the authentic Gazette text were not compared; later amendments are not archived. The English wording is a translation. Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"publication":{"status":"KNOWN","value":"2016-10-24","note":"Publication in the Belgian Official Gazette, as shown in the archived heading.","evidenceIds":["e15"]},"entryIntoForce":{"status":"KNOWN","value":"2016-10-24","note":"Day of publication in the Belgian Official Gazette (Article 52).","evidenceIds":["e14","e15","e16"]},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text, updated to 19 March 2025, shows no end date; later changes not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d6c4625b-d196-4969-9282-5411e4ce8cae","evidenceIds":["e1","e3"],"note":"Successor for the Belgian download periods."},{"type":"IMPLEMENTS","target":"lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43","evidenceIds":["e17","e18","e7","e1","e3"],"note":"Article 1 says that the decree implements Regulation (EC) No 561/2006; Article 10(5)(a)(i) leaves the download frequency to the Member State."}]}
```

## lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43

- inputSha256: `9dc3cb7a8e3baa0c532e0d0aa062b7e6016e37928e010b6f7586755b520a2b14`
- dependencyDigests: `{"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380004": "ae4e1d16661a9c50968078be46eb8d57f57f19f5c3ceb87bdd7c33893c6779f5"}`
- passages: eu-driving-times-regulation-561-2006/p-ce5e81358f8ce5add6295ef0 (context), eu-driving-times-regulation-561-2006/p-bf7ee8031c289f85a3aba260 (cited), eu-driving-times-regulation-561-2006/p-148f87920c29d12a6b24b739 (cited), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (context), eu-driving-times-regulation-561-2006/p-d6d594c922620a5b29238f4c (cited), eu-driving-times-regulation-561-2006/p-345226454060e9557c296290 (context), eu-driving-times-regulation-561-2006/p-a694eb58040964469d49c634 (context), eu-tachograph-regulation-165-2014/p-46e1c27b037befa23a7c573e (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (cited), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (context), eu-tachograph-regulation-165-2014/p-04bc9560e46f9ed37d21638d (context), eu-tachograph-regulation-165-2014/p-7d16188b0e9457b6de9675bb (cited), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-95ff0c1e7397c9c4c9bb49df (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-964aff1263e691484fb53cf3 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-cdd2c8e75b666f73db082cec (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-f3699c950026c88ef09ff85b (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-f9a55a67f247228df73605c7 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-c26844da2320b0db863168bd (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-c8a98df57ca69d5f1c43d881 (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-9ce0d04816372e7965362384 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-bb62079a0f861b4e6d377efb (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43","kind":"obligation","title":"Regulation (EC) No 561/2006, Article 10(5)(a)(i): a transport undertaking must download the data from the vehicle unit and the driver card as often as the Member State prescribes, and more often where needed so that all activities carried out by or for it are downloaded","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"Een vervoersonderneming die gebruikmaakt van voertuigen die zijn uitgerust met een controleapparaat dat in overeenstemming is met bijlage I B van Verordening (EEG) nr. 3821/85 en die onder het toepassingsgebied en de bepalingen van deze verordening vallen:"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d6d594c922620a5b29238f4c","quote":"„vervoersonderneming”: een natuurlijke persoon, een rechtspersoon, een vereniging of een groep mensen zonder rechtspersoonlijkheid, met of zonder winstoogmerk, of een officiële instantie, met eigen rechtspersoonlijkheid of afhankelijk van een autoriteit met een rechtspersoonlijkheid, die zich bezighoudt met wegvervoer voor rekening van derden of voor eigen rekening;"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"zorgt ervoor dat alle relevante gegevens zo vaak als is voorgeschreven door de lidstaat, van de voertuigunit en de bestuurderskaart worden overgebracht. Tevens brengt de vervoersonderneming de relevante gegevens frequenter over om ervoor te zorgen dat alle door of voor die onderneming verrichte activiteiten worden overgebracht;"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-148f87920c29d12a6b24b739","quote":"in dit lid heeft „overbrengen” de betekenis die daaraan wordt toegekend in Verordening (EEG) nr. 3821/85, bijlage I B, hoofdstuk I, onder s);"},{"id":"e5","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ead12ac5d76b15863689d31b","quote":"Verordening (EEG) nr. 3821/85 wordt ingetrokken. Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening."},{"id":"e6","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-7d16188b0e9457b6de9675bb","quote":"„het downloaden” van een digitale tachograaf : het kopiëren, samen met een digitale handtekening, van (een gedeelte van) de gegevensbestanden die in het geheugen van de voertuigunit of in het geheugen van de tachograafkaart zijn geregistreerd, op voorwaarde dat dit proces geen opgeslagen gegevens wijzigt of vernietigt;"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e16","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e17","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e18","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e19","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"Bestuurders van voertuigen die ritten als bedoeld in artikel 462 uitvoeren:"},{"id":"e20","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"houden zich aan de voorschriften inzake rij- en werktijden, rusttijden, pauzes en het gebruik van tachografen overeenkomstig bijlage 31, deel B, afdelingen 2 tot en met 4."},{"id":"e21","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-f9a55a67f247228df73605c7","quote":"De uiterste termijn waarbinnen de relevante gegevens uit hoofde van punt i) van dit lid moeten worden gedownload, bedraagt 90 dagen voor gegevens van de voertuigunit en 28 dagen voor gegevens van de bestuurderskaart."},{"id":"e22","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-9ce0d04816372e7965362384","quote":"Deze afdeling is van toepassing op het besturen van voertuigen door iemand die in dienst is van of werkt voor een ondernemer van goederenvervoer over de weg van een Partij die ritten uitvoert als bedoeld in artikel 462 van deze overeenkomst en die gebruikmaakt van voertuigen waarvoor een rijbewijs van categorie C1, C1+E, C of C+E of een door het Gespecialiseerd Comité voor het wegvervoer als gelijkwaardig erkend rijbewijs vereist is."},{"id":"e23","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"Op internationaal wegvervoer dat gedeeltelijk buiten het grondgebied van de Partijen plaatsvindt is voor de gehele rit, in plaats van lid 1, punt b), de Europese Overeenkomst nopens de arbeidsvoorwaarden voor de bemanningen van motorrijtuigen in het internationale vervoer over de weg (AETR), gedaan te Genève op 1 juli 1970, van toepassing."},{"id":"e24","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-148f87920c29d12a6b24b739","quote":"de uiterste termijn waarbinnen de relevante gegevens ingevolge alinea a), onder i), moeten worden overgebracht, kan door de Commissie worden vastgesteld volgens de raadplegingsprocedure van artikel 24, lid 2."},{"id":"e25","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."}],"actor":{"text":"The transport undertaking (Article 4(p)): a natural or legal person, an association or group without legal personality, whether profit-making or not, or an official body, that engages in road transport for third parties or on its own account. A company that carries its own goods is therefore included.","evidenceIds":["e1","e2"]},"action":{"text":"Must ensure that all relevant data are downloaded from the vehicle unit and the driver card as often as the Member State prescribes, and must download them more frequently where needed so that all activities carried out by or for the undertaking are downloaded.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The vehicles are fitted with recording equipment that complies with Annex I B of Regulation (EEC) No 3821/85 and fall within the scope of Regulation (EC) No 561/2006.","evidenceIds":["e1"]},{"text":"Downloading has the meaning of Annex I B, Chapter I, point (s), of Regulation (EEC) No 3821/85 (Article 10(5)(b)). References to that repealed regulation are read as references to Regulation (EU) No 165/2014, which defines downloading as copying, with a digital signature, some or all of the data files recorded in the vehicle unit or on the tachograph card, without altering or destroying stored data.","evidenceIds":["e4","e5","e6"]},{"text":"The transport falls within the Regulation (Article 2): carriage of goods with a maximum permissible mass of the vehicles, including any trailer or semi-trailer, of more than 3.5 tonnes; from 1 July 2026 also carriage of goods in international transport or cabotage with a maximum permissible mass, including any trailer or semi-trailer, of more than 2.5 tonnes; or carriage of passengers by vehicles constructed or permanently adapted, and intended, to carry more than nine persons including the driver. The transport takes place exclusively within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"The Regulation does not apply to the transport listed in Article 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]},{"text":"For goods journeys between the EU and the United Kingdom under Article 462 of the EU-UK Trade and Cooperation Agreement, drivers comply with Annex 31, Part B, Sections 2 to 4 of that Agreement (Article 465(1)(b)). Section 2, Article 7(5), has its own download duty, with a maximum period of 90 days for vehicle unit data and 28 days for driver card data. Section 2 covers only vehicles that require a driving licence of category C1, C1+E, C or C+E, or one recognised as equivalent by the Specialised Committee on Road Transport (Section 2, Article 1). Where the international transport takes place partly outside the territory of the Parties, the AETR applies for the whole journey instead of point (b) (Article 465(2)).","evidenceIds":["e19","e20","e21","e22","e23"]}],"timing":[{"text":"The Member State sets how often the data are downloaded; Article 10(5) gives no interval itself.","evidenceIds":["e3"]},{"text":"The Commission may set the maximum period within which the data must be downloaded (Article 10(5)(c)).","evidenceIds":["e24"]},{"text":"Article 10(5) has been in force since 1 May 2006 (Article 29).","evidenceIds":["e25"]}],"limitations":["The Belgian periods are national law with their own start date, 24 October 2016, and are stated in lk-9f12cc85-8f29-4758-a940-354cd7e382da (Article 34 of the Royal Decree of 17 October 2016). The start date of 1 May 2006 in this record is that of Article 10(5) only and says nothing about Belgian periods.","UNKNOWN: which Member State's frequency an undertaking follows. Article 10(5) says \"the Member State\" without naming the link, such as the place of establishment, the registration of the vehicle or the place of transport.","UNKNOWN: whether the Commission has set a maximum period under Article 10(5)(c), and which. No such act is archived. The archived EU-UK Agreement, when it adapts the technical annex for digital tachographs, replaces references to Commission Regulation (EU) No 581/2010 by references to Section 2, Article 7(5), of that Agreement. This suggests that the regulation deals with this period, but it is not archived and was not read. The 90 and 28 days of the Agreement are not presented here as the EU limit.","Article 10(5) does not define \"relevant data\".","The original definition in Annex I B, Chapter I, point (s), is not archived. Reading it through Article 47 as the definition in Regulation (EU) No 165/2014 is an inference. Article 10 still cites Regulation (EEC) No 3821/85. Article 47 of Regulation (EU) No 165/2014 repeals that regulation and reads references to it as references to Regulation (EU) No 165/2014.","Article 10(5) names only recording equipment that complies with Annex I B of Regulation (EEC) No 3821/85. Whether it also covers smart tachographs under Annex I C of Implementing Regulation (EU) 2016/799 is not stated in Article 10 and is not decided here; that regulation was not read.","Keeping the downloaded data and giving access to them is recorded in lk-17bf4d0a-88da-48ed-ad26-c312a806d757; the driver's right to a copy in lk-f9011f22-d116-4de8-b33a-c13dc73441b7.","Article 10 is not among the articles named in Article 13(1) (exceptions to Articles 5 to 9) and Article 14(1) (exceptions to Articles 6 to 9). Article 14(2), on urgent temporary exceptions of at most 30 days, names no articles, and Article 13(3) allows, with Commission approval, limited exceptions to the Regulation for defined areas with fewer than five inhabitants per square kilometre. Whether Belgium has made an exception under either is not in the archived texts: UNKNOWN.","Not covered here: the Belgian rule on vehicles in which no tachograph need be installed or used (Article 3 of the Royal Decree of 17 October 2016, tachograph-royal-decree-2016, p-d0077e18884318120fe35c05). It is stated in lk-9f12cc85-8f29-4758-a940-354cd7e382da.","For international transport partly outside the areas of Article 2(2) the AETR applies instead of the Regulation (Article 2(3), see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003). The text of the AETR is not archived, so whether it has the same rule is UNKNOWN.","Belgian penalties: Article 46 of the Royal Decree of 17 October 2016 (tachograph-royal-decree-2016, p-e006d586def825064bcfef69) refers for infringements of the Regulation to Articles 2 and 2bis of the Act of 18 February 1969 or Articles 4 and 4bis of the Act of 21 June 1985. Neither Act is archived, so the penalties are UNKNOWN.","Read in the archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024, which is not the authentic text. That is a consolidation date, not a date of application; later amendments are not archived and stay unknown. The English wording is a translation. Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2006-05-01","note":"Entry into force of Article 10(5) (Article 29).","evidenceIds":["e25"]},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d6c4625b-d196-4969-9282-5411e4ce8cae","evidenceIds":["e1","e3"],"note":"Successor for the duty in the Regulation."},{"type":"DEPENDS_ON","target":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380004","evidenceIds":["e4","e5","e6"],"note":"That record states what downloading means in Regulation (EU) No 165/2014, to which references to the repealed Regulation (EEC) No 3821/85 now point."}]}
```

## lk-edc3a459-8300-48cb-84e9-ea87eebfb303

- inputSha256: `2cd6dd89aaaa43a64e63d119eb645908ad492b4ec31e3b8725bfb75da33a6b62`
- dependencyDigests: `{"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "6f43649151e8e8371ed6531f8ebfc24f7baa0bd164eba9442197608864f3d27f"}`
- passages: dangerous-goods-royal-decree-2009/p-50a4bdcabe1390aa0f0b03c6 (context), dangerous-goods-royal-decree-2009/p-7dadd6773e21a31e2d23a387 (cited), dangerous-goods-royal-decree-2009/p-d35b50fc5a1a962ec0f0db1d (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (cited), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context), dangerous-goods-royal-decree-2009/p-c7d65d335fca8db241320c1c (context), dangerous-goods-royal-decree-2009/p-2a7737000c85e1d7ef2c28f7 (context), dangerous-goods-royal-decree-2009/p-79996dc48743b4ef480cbd57 (cited), dangerous-goods-royal-decree-2009/p-e124f3e87a65da328fe6b514 (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context), dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (cited), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-edc3a459-8300-48cb-84e9-ea87eebfb303","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 4.1, 3° (not Brussels since 27 October 2022): in vehicles registered in Belgium, the fire extinguishers referred to in section 8.1.4.1 a) of the ADR must be in the cab within the driver's reach","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"3° de brandblusapparaten, bedoeld in afdeling 8.1.4.1 a) van het ADR, moeten zich in de cabine binnen het bereik van de bestuurder bevinden."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"3° de brandblusapparaten, bedoeld in afdeling 8.1.4.1 a) van het ADR, moeten zich in de cabine binnen het bereik van de bestuurder bevinden."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit."},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-56c93f79c554b915537ef928","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-79996dc48743b4ef480cbd57","quote":"3° \" voertuig \" : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e9","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e10","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7fcaf31f04180a26cedb3ea0","quote":"De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn."},{"id":"e11","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e12","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e13","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"Worded in terms of the equipment. No addressee is named. Art. 16 separately forbids the consignor, the forwarding agent, the transport commission agent, the carrier and the driver to load or carry dangerous goods, or have them loaded or carried, if the transport does not comply with the ADR and this decree.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"The fire extinguishers referred to in section 8.1.4.1 a) of the ADR must be in the cab within the driver's reach.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The transport is carried out with vehicles registered in Belgium.","evidenceIds":["e1","e5"]},{"text":"The extinguisher is one referred to in section 8.1.4.1 a) of the ADR; the rule does not extend to the other extinguishers of section 8.1.4.","evidenceIds":["e2","e3"]},{"text":"Vehicle (Art. 1, 3°): a motor vehicle for road use with at least four wheels and a design maximum speed above 25 km/h, and any trailer. Vehicles that run on rails, mobile machinery and agricultural and forestry tractors are excepted, provided that they do not drive faster than 40 km/h when carrying dangerous goods.","evidenceIds":["e6"]},{"text":"Transport of dangerous goods within the scope of the decree: national or international, including loading, unloading, transfer from or to another transport mode and the necessary stops.","evidenceIds":["e7"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e8"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e9"]},{"text":"The minister's delegate may, by way of exception and if safety is not endangered, grant individual permits for transports of dangerous goods on Belgian territory that the decree prohibits, or allow such transports under conditions other than those of the decree, provided that the transports are clearly defined and temporary (Art. 12).","evidenceIds":["e10"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed with effect from 7 December 2017. The archived decree can since then concern road transport only.","evidenceIds":["e11","e12"]}],"timing":[{"text":"The decree entered into force on 10 July 2009.","evidenceIds":["e13"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). The base version and the separate Flemish Region version of the annex have the same wording at point 4.1; the archive shows no separate Walloon version of the annex. The French text and the authentic Gazette text were not compared. No amendment marker stands inside point 4.1 in either version; the annex as a whole was amended several times, and the wording of 2009 was not compared.","UNKNOWN: which text now applies in each Region. The annex is shown as repealed for the Brussels-Capital Region from 27 October 2022; the rules that replaced it there are not archived and were not read. Whether later rules outside this archive have replaced it in the Flemish or Walloon Region is not known. No current nationwide duty is inferred.","The ADR is not archived and was not read: which vehicles need extinguishers, how many and of which capacity, and which exemptions exist for small quantities are UNKNOWN here. Which extinguishers section 8.1.4.1 a) means is also UNKNOWN. This record does not say that every vehicle carrying dangerous goods needs an extinguisher.","Art. 27 allows, for domestic transport, certain older vehicles that do not conform to the ADR; the text does not say how point 4 applies to them. Vehicles registered outside Belgium are not covered by point 4.","Other rules of point 4: point 4.1, 1° (conformity mark) in lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7; point 4.1, 2° (final validity date) in lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5; point 4.2 (main switch) in lk-690a723d-dc8a-470b-8e7a-986243575fa6.","Research proposition, not validated; no executable compliance rule. Not an instruction for transporting goods. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b","evidenceIds":["e2","e3"],"note":"Successor for the place in the cab (3°)."},{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e7"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\" (Art. 1, 9°, and Art. 2)."}]}
```

## lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5

- inputSha256: `c46a8a5083805ca907e1fd2f10820748d5005daa590f93874af3ee8f64e48501`
- dependencyDigests: `{"lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7": "2a0ab13a1ce7f014cfff86a4637f4a4c4b77edb2fb2195532cbfbec91d069ad1", "lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "6f43649151e8e8371ed6531f8ebfc24f7baa0bd164eba9442197608864f3d27f"}`
- passages: dangerous-goods-royal-decree-2009/p-50a4bdcabe1390aa0f0b03c6 (context), dangerous-goods-royal-decree-2009/p-7dadd6773e21a31e2d23a387 (cited), dangerous-goods-royal-decree-2009/p-d35b50fc5a1a962ec0f0db1d (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (cited), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context), dangerous-goods-royal-decree-2009/p-c7d65d335fca8db241320c1c (context), dangerous-goods-royal-decree-2009/p-2a7737000c85e1d7ef2c28f7 (context), dangerous-goods-royal-decree-2009/p-79996dc48743b4ef480cbd57 (cited), dangerous-goods-royal-decree-2009/p-e124f3e87a65da328fe6b514 (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context), dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (cited), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5","kind":"deadline","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 4.1, 2° (not Brussels since 27 October 2022): in vehicles registered in Belgium, fire extinguishers with the BENOR V conformity mark have a final validity date five years after their date of manufacture","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"2° de brandblusapparaten voorzien van het gelijkvormigheidsmerkteken BENOR V hebben een uiterste geldigheidsdatum die gelijk is aan de fabricatiedatum vermeerderd met vijf jaar."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"2° de brandblusapparaten voorzien van het gelijkvormigheidsmerkteken BENOR V hebben een uiterste geldigheidsdatum die gelijk is aan de fabricatiedatum vermeerderd met vijf jaar."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit."},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-56c93f79c554b915537ef928","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-79996dc48743b4ef480cbd57","quote":"3° \" voertuig \" : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e9","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e10","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7fcaf31f04180a26cedb3ea0","quote":"De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn."},{"id":"e11","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e12","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e13","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"},{"id":"e14","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR."},{"id":"e15","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR."}],"actor":{"text":"Worded in terms of the equipment. No addressee is named. Art. 16 separately forbids the consignor, the forwarding agent, the transport commission agent, the carrier and the driver to load or carry dangerous goods, or have them loaded or carried, if the transport does not comply with the ADR and this decree.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Fire extinguishers with the BENOR V conformity mark have a final validity date equal to the date of manufacture plus five years.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The transport is carried out with vehicles registered in Belgium.","evidenceIds":["e1","e5"]},{"text":"The extinguisher carries the BENOR V conformity mark.","evidenceIds":["e2","e3"]},{"text":"Vehicle (Art. 1, 3°): a motor vehicle for road use with at least four wheels and a design maximum speed above 25 km/h, and any trailer. Vehicles that run on rails, mobile machinery and agricultural and forestry tractors are excepted, provided that they do not drive faster than 40 km/h when carrying dangerous goods.","evidenceIds":["e6"]},{"text":"Transport of dangerous goods within the scope of the decree: national or international, including loading, unloading, transfer from or to another transport mode and the necessary stops.","evidenceIds":["e7"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e8"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e9"]},{"text":"The minister's delegate may, by way of exception and if safety is not endangered, grant individual permits for transports of dangerous goods on Belgian territory that the decree prohibits, or allow such transports under conditions other than those of the decree, provided that the transports are clearly defined and temporary (Art. 12).","evidenceIds":["e10"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed with effect from 7 December 2017. The archived decree can since then concern road transport only.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Extinguishers with the BENOR V mark have a final validity date of the date of manufacture plus five years.","evidenceIds":["e2","e3"]},{"text":"The decree entered into force on 10 July 2009.","evidenceIds":["e13"]}],"quantities":[{"text":"Five years from the date of manufacture, for extinguishers with the BENOR V mark.","evidenceIds":["e2","e3"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). The base version and the separate Flemish Region version of the annex have the same wording at point 4.1; the archive shows no separate Walloon version of the annex. The French text and the authentic Gazette text were not compared. No amendment marker stands inside point 4.1 in either version; the annex as a whole was amended several times, and the wording of 2009 was not compared.","UNKNOWN: which text now applies in each Region. The annex is shown as repealed for the Brussels-Capital Region from 27 October 2022; the rules that replaced it there are not archived and were not read. Whether later rules outside this archive have replaced it in the Flemish or Walloon Region is not known. No current nationwide duty is inferred.","The limit is stated only for extinguishers with the BENOR V mark; the text gives no limit for those with another recognised mark.","Point 2° does not repeat the words \"prescribed by section 8.1.4 of the ADR\". Whether it also covers BENOR V extinguishers carried in addition to the prescribed ones is not stated: UNKNOWN. Nor does it say what must happen to an extinguisher after its final validity date.","The ADR is not archived and was not read: which vehicles need extinguishers, how many and of which capacity, and which exemptions exist for small quantities are UNKNOWN here. Inspection and sealing rules, if any, in the ADR are not restated.","Art. 27 allows, for domestic transport, certain older vehicles that do not conform to the ADR; the text does not say how point 4 applies to them. Vehicles registered outside Belgium are not covered by point 4.","Other rules of point 4: point 4.1, 1° (conformity mark) in lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7; point 4.1, 3° (place in the cab) in lk-edc3a459-8300-48cb-84e9-ea87eebfb303; point 4.2 (main switch) in lk-690a723d-dc8a-470b-8e7a-986243575fa6.","Research proposition, not validated; no executable compliance rule. Not an instruction for transporting goods. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b","evidenceIds":["e2","e3"],"note":"Successor for the final validity date (2°)."},{"type":"DEPENDS_ON","target":"lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7","evidenceIds":["e14","e2","e15","e3"],"note":"That record states the conformity mark rule of 1°, including the BENOR V mark on which 2° builds."},{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e7"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\" (Art. 1, 9°, and Art. 2)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-driving-times-regulation-561-2006 p-ce5e81358f8ce5add6295ef0 (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 9 bis
Uiterlijk 31 december 2025 stelt de Commissie een verslag op met een beoordeling van het gebruik van autonome rijsystemen in de lidstaten. In dat verslag wordt bijzondere aandacht besteed aan de mogelijke gevolgen van deze systemen voor de rij- en rusttijden, en dient zij dit in bij het Europees Parlement en de Raad. Dat verslag gaat zo nodig vergezeld van een wetgevingsvoorstel ter wijziging van deze verordening.
▼B
HOOFDSTUK III
AANSPRAKELIJHEID VAN DE VERVOERSONDERNEMING
```

### eu-driving-times-regulation-561-2006 p-bf7ee8031c289f85a3aba260 (cited by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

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

### eu-driving-times-regulation-561-2006 p-148f87920c29d12a6b24b739 (cited by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
in dit lid heeft „overbrengen” de betekenis die daaraan wordt toegekend in Verordening (EEG) nr. 3821/85, bijlage I B, hoofdstuk I, onder s);
c)
de uiterste termijn waarbinnen de relevante gegevens ingevolge alinea a), onder i), moeten worden overgebracht, kan door de Commissie worden vastgesteld volgens de raadplegingsprocedure van artikel 24, lid 2.
HOOFDSTUK IV
UITZONDERINGEN
```

### eu-driving-times-regulation-561-2006 p-2cf6e18a7d42caaa88f745d5 (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
f)
„rust”: iedere ononderbroken periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken;
g)
„dagelijkse rusttijd”: de dagelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale dagelijkse rusttijd” en een „verkorte dagelijkse rusttijd” omvat;
—
„normale dagelijkse rusttijd”: een periode van rust van ten minste elf uur. De normale dagelijkse rusttijd kan ook worden opgesplitst in twee perioden, waarvan de eerste ten minste drie ononderbroken uren bedraagt en de tweede ten minste negen ononderbroken uren bedraagt;
—
„verkorte dagelijkse rusttijd”: een periode van rust van ten minste negen uur doch minder dan elf uur;
h)
„wekelijkse rusttijd”: een wekelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale wekelijkse rusttijd” en een „verkorte wekelijkse rusttijd” omvat:
—
„normale wekelijkse rusttijd”: een periode van rust van ten minste 45 uur;
—
„verkorte wekelijkse rusttijd”: een periode van rust van minder dan 45 uur die, onder de voorwaarden van artikel 8, lid 6, kan worden bekort tot minimaal 24 achtereenvolgende uren;
i)
„week”: de periode tussen 00.00 uur op maandag en 24.00 uur op zondag;
j)
„rijtijd”: de duur van de rijactiviteit zoals geregistreerd:
—
automatisch of semi-automatisch door het controleapparaat zoals bepaald in bijlage I en I B van Verordening (EEG) nr. 3821/85; of
```

### eu-driving-times-regulation-561-2006 p-d6d594c922620a5b29238f4c (cited by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
—
op manuele wijze zoals vereist door artikel 16, lid 2 van Verordening (EEG) nr. 3821/85;
k)
„dagelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd tussen het einde van de ene dagelijkse rusttijd en het begin van de volgende dagelijkse rusttijd of tussen een dagelijkse en een wekelijkse rusttijd;
l)
„wekelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd gedurende een week;
m)
„toegestane maximummassa”: de hoogst toegestane totaalmassa van een voertuig, het laadvermogen daaronder begrepen;
▼M4
n)
“geregeld personenvervoer”: “geregeld vervoer” en “bijzondere vorm van geregeld vervoer” zoals gedefinieerd in artikel 2, respectievelijk punt 2 en punt 3, van Verordening (EG) nr. 1073/2009 van het Europees Parlement en de Raad ( 1 ), hetzij binnenlands, hetzij internationaal;
n bis)
“ongeregeld personenvervoer”: “ongeregeld vervoer” zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, hetzij binnenlands, hetzij internationaal;
▼B
o)
„meervoudige bemanning”: een situatie waarin er zich tijdens elke rijperiode tussen twee opeenvolgende dagelijkse rusttijden of tussen een dagelijkse rusttijd en een wekelijkse rusttijd ten minste twee bestuurders in het voertuig bevinden om het te besturen. Bij meervoudige bemanning is de aanwezigheid van een andere bestuurder of andere bestuurders gedurende het eerste uur facultatief, maar gedurende de resterende periode verplicht;
p)
„vervoersonderneming”: een natuurlijke persoon, een rechtspersoon, een vereniging of een groep mensen zonder rechtspersoonlijkheid, met of zonder winstoogmerk, of een officiële instantie, met eigen rechtspersoonlijkheid of afhankelijk van een autoriteit met een rechtspersoonlijkheid, die zich bezighoudt met wegvervoer voor rekening van derden of voor eigen rekening;
q)
„rijperiode”: de bij elkaar opgetelde rijtijd vanaf het ogenblik dat een bestuurder begint te rijden na een rusttijd of een onderbreking, totdat hij een rusttijd neemt of een onderbreking neemt. Een rijperiode kan al dan niet onderbroken worden;
```

### eu-driving-times-regulation-561-2006 p-345226454060e9557c296290 (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
▼M3
r)
„niet-commercieel vervoer”: elk ander vervoer over de weg dan vervoer voor rekening van derden of voor eigen rekening, waarvoor geen directe of indirecte vergoeding wordt ontvangen en dat geen directe of indirecte inkomsten genereert voor de bestuurder van het voertuig of voor anderen en geen verband houdt met een beroeps- of handelsactiviteit.
▼B
HOOFDSTUK II
BEMANNING, RIJTIJDEN, ONDERBREKINGEN EN RUSTTIJDEN
```

### eu-driving-times-regulation-561-2006 p-e60dff5f537b72c9c446f65b (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 1
Deze verordening geeft voorschriften voor de rijtijden, de onderbrekingen en de rusttijden van bestuurders in het wegvervoer van goederen en personen, met als doel de voorwaarden voor concurrentie tussen verschillende wijzen van vervoer over land te harmoniseren, met name met betrekking tot de wegvervoersector, en ter verbetering van de werkomstandigheden en de verkeersveiligheid. De verordening heeft tevens tot doel betere controle en handhaving door de lidstaten en betere arbeidsomstandigheden in de wegvervoerssector te bevorderen.
```

### eu-driving-times-regulation-561-2006 p-aad2f7fedae942cb597b69da (cited by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 2
1.
Deze verordening is van toepassing op wegvervoer:
a)
van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of
▼M3
a bis)
met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of
▼B
b)
van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd.
2.
Deze verordening is, ongeacht het land waar het voertuig is ingeschreven, van toepassing op wegvervoer dat plaatsvindt:
a)
uitsluitend binnen de Gemeenschap; of
b)
tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte.
3.
De AETR is, in plaats van deze verordening, van toepassing op internationale vervoersactiviteiten over de weg die gedeeltelijk buiten de in lid 2 gedefinieerde gebieden plaatsvinden, met:
a)
```

### eu-driving-times-regulation-561-2006 p-f9c0a2e986dd59ee5e9ad13e (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit.
b)
voertuigen die zijn ingeschreven in een derde land dat geen overeenkomstsluitende partij is bij de AETR, alleen voor het gedeelte van de rit dat plaatsvindt op het grondgebied van de Gemeenschap of van landen die overeenkomstsluitende partij zijn bij de AETR.
De bepalingen van de AETR dienen in overeenstemming gebracht te worden met de bepalingen van deze verordening, opdat de belangrijkste bepalingen van deze verordening, middels de AETR, van toepassing zouden zijn op zulke voertuigen voor enig deel van de rit dat wordt afgelegd binnen de Gemeenschap.
```

### eu-driving-times-regulation-561-2006 p-6569e28506651d81ff2aa429 (cited by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 3
Deze verordening is niet van toepassing op wegvervoer door:
a)
voertuigen die gebruikt worden voor geregelde diensten van personenvervoer over een traject van niet meer dan 50 km;
▼M3
a bis)
voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:
i)
het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of
ii)
voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,
en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;
▼B
b)
voertuigen waarvan de toegestane maximumsnelheid niet meer dan 40 km per uur bedraagt;
c)
voertuigen van, of zonder bestuurder gehuurd door, de strijdkrachten, civiele bescherming, brandweer en korpsen voor de handhaving van de openbare orde voorzover het vervoer plaatsvindt in het kader van de taak waarmee deze organen zijn belast en onder hun controle valt;
d)
voertuigen, met inbegrip van voertuigen gebruikt bij niet-commerciële vervoersoperaties met betrekking tot humanitaire hulp, die gebruikt worden in noodsituaties of voor reddingsoperaties;
e)
```

### eu-driving-times-regulation-561-2006 p-37b581470751bfb978f8e885 (cited by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
speciaal voor medische doeleinden gebruikte voertuigen;
f)
voertuigen die speciaal zijn uitgerust voor reparaties en wegslepen, binnen een straal van 100 km rond hun standplaats;
g)
voertuigen die op de weg worden beproefd met het oog op de technische ontwikkeling, reparatie of onderhoud, en nieuwe of vernieuwde voertuigen die nog niet in gebruik zijn genomen;
h)
voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;
▼M3
h bis)
voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;
▼B
i)
commerciële voertuigen die krachtens de wetgeving van de lidstaat waar ermee wordt gereden een historisch statuut hebben, en die voor niet-commercieel vervoer van personen of goederen worden gebruikt.
```

### eu-driving-times-regulation-561-2006 p-5037a783b310e8cc0e78f73a (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 4
Voor de toepassing van deze verordening gelden de volgende definities:
a)
„wegvervoer”: iedere verplaatsing die geheel of gedeeltelijk over voor openbaar gebruik toegankelijke wegen plaatsvindt, in lege of beladen toestand, door een voertuig, bestemd voor het vervoer van personen of goederen;
b)
„voertuig”: motorrijtuig, trekker, aanhangwagen of oplegger of een combinatie van deze voertuigen, zoals hierna omschreven:
—
„motorrijtuig”: ieder voertuig, gewoonlijk gebruikt voor het vervoer van personen of goederen, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„trekker”: ieder voertuig, in het bijzonder gebouwd voor het trekken, duwen of in beweging brengen van aanhangwagens, opleggers, werktuigen of machines, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„aanhangwagen”: ieder voertuig, bestemd om aan een motorrijtuig of aan een trekker te worden gekoppeld;
—
„oplegger”: een aanhangwagen welke geen vooras heeft en op zodanige wijze aan de trekker of het motorrijtuig wordt gekoppeld dat een belangrijk deel van zijn eigen gewicht en van het gewicht van zijn lading door de trekker of het motorrijtuig wordt gedragen;
c)
„bestuurder”: iedere persoon die het voertuig bestuurt, zelfs gedurende een korte periode, of die zich in het voertuig bevindt is om het, als onderdeel van zijn verplichtingen, zonodig te kunnen besturen;
d)
„onderbreking”: elke periode waarin de bestuurder niet mag rijden en ook geen andere werkzaamheden mag verrichten en die uitsluitend dient om te rusten;
e)
„andere werkzaamheden”: alle activiteiten die worden gedefinieerd als arbeidstijd in artikel 3, onder a), van Richtlijn 2002/15/EG, behalve „rijden”, met inbegrip van alle werkzaamheden voor dezelfde of voor een andere werkgever in of buiten de vervoerssector;
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-95ff0c1e7397c9c4c9bb49df (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
de voor dat vervoer gebruikte voertuigen worden bestuurd door personeel dat in dienst is van de ondernemer van goederenvervoer over de weg of hem krachtens een contractuele verplichting ter beschikking is gesteld;
iv)
de voertuigen waarmee de goederen worden vervoerd, zijn eigendom van de ondernemer van goederenvervoer over de weg, door hem op afbetaling gekocht of gehuurd, en
v)
het desbetreffende vervoer is slechts een secundaire bedrijvigheid in het kader van de algemene werkzaamheden van de ondernemer van goederenvervoer over de weg;
g)
goederenvervoer met motorvoertuigen met een toegestane maximumsnelheid van ten hoogste 40 km per uur.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-964aff1263e691484fb53cf3 (cited by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 465
Voorschriften voor bestuurders
1
Bestuurders van voertuigen die ritten als bedoeld in artikel 462 uitvoeren:
a)
zijn houder van een overeenkomstig bijlage 31, deel B, afdeling 1, afgegeven getuigschrift van vakbekwaamheid, en
b)
houden zich aan de voorschriften inzake rij- en werktijden, rusttijden, pauzes en het gebruik van tachografen overeenkomstig bijlage 31, deel B, afdelingen 2 tot en met 4.
2.
Op internationaal wegvervoer dat gedeeltelijk buiten het grondgebied van de Partijen plaatsvindt is voor de gehele rit, in plaats van lid 1, punt b), de Europese Overeenkomst nopens de arbeidsvoorwaarden voor de bemanningen van motorrijtuigen in het internationale vervoer over de weg (AETR), gedaan te Genève op 1 juli 1970, van toepassing.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-cdd2c8e75b666f73db082cec (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 466
Voorschriften voor voertuigen
1.
Een Partij mag het gebruik op haar grondgebied van een voertuig dat een rit als bedoeld in artikel 462 uitvoert, niet weigeren of verbieden indien het voertuig voldoet aan de voorschriften van bijlage 31, deel C, afdeling 1.
2.
Voertuigen die de in artikel 462 bedoelde ritten uitvoeren, zijn uitgerust met een tachograaf die is gebouwd, geïnstalleerd, gebruikt, getest en gecontroleerd overeenkomstig bijlage 31, deel C, afdeling 2.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-f3699c950026c88ef09ff85b (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
de geplande reis ten minste acht uur zal duren; en
b)
de bestuurder toegang heeft tot een slaapcabine op de veerboot of de trein.
13.
Tijd besteed om te reizen naar een plaats om controle te nemen over een voertuig dat onder het toepassingsgebied van deze afdeling valt, of om terug te keren van die plaats, wanneer het voertuig zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt niet geteld als rust of een onderbreking, tenzij de bestuurder reist met een veerboot of trein en kan beschikken over een slaapcabine, bed of slaapbank.
14.
Tijd besteed door een bestuurder om met een voertuig dat buiten het toepassingsgebied van deze afdeling valt, te rijden naar of van een voertuig dat onder het toepassingsgebied van deze afdeling valt en zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt geteld als "andere werkzaamheden".
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-f9a55a67f247228df73605c7 (cited by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 7
Aansprakelijkheid van ondernemers van goederenvervoer over de weg
1.
Ondernemers van goederenvervoer over de weg uit een Partij mogen bestuurders die zij in dienst hebben of die hun ter beschikking zijn gesteld, niet betalen, zelfs niet in de vorm van premies of loontoeslagen, naargelang de afgelegde afstand, de leveringssnelheid en/of de hoeveelheid vervoerde goederen indien dergelijke betalingen van die aard zijn de verkeersveiligheid in gevaar te brengen en/of inbreuken op deze afdeling aan te moedigen.
2.
Ondernemers van goederenvervoer over de weg uit een Partij organiseren het vervoer over de weg en geven passende instructies aan de bemanningsleden op een zodanige manier dat die bemanningsleden aan de bepalingen van deze afdeling kunnen voldoen.
3.
Ondernemers van goederenvervoer over de weg uit een Partij zijn aansprakelijk voor inbreuken van hun bestuurders, ook wanneer die inbreuken zijn begaan op het grondgebied van de andere Partij.
Onverminderd het recht van de Partijen om de ondernemers van goederenvervoer over de weg volledig aansprakelijk te stellen, kunnen Partijen die aansprakelijkheid laten afhangen van de vraag of de ondernemer een inbreuk tegen de leden 1 en 2 heeft begaan. De Partijen mogen alle bewijsstukken in overweging nemen die kunnen staven dat de ondernemer van goederenvervoer over de weg redelijkerwijs niet aansprakelijk kan worden gesteld voor de begane inbreuk.
4.
Ondernemers van goederenvervoer over de weg, expediteurs, bevrachters, hoofd- en onderaannemers en uitleenbedrijven voor bestuurders zorgen ervoor dat contractueel overeengekomen tijdschema's voor het vervoer in overeenstemming zijn met deze afdeling.
5.
Een ondernemer van goederenvervoer over de weg die gebruikmaakt van voertuigen die zijn uitgerust met een controleapparaat dat in overeenstemming is met deel B, afdeling 4, artikel 2, punt f), g) of h), en die onder het toepassingsgebied van deze afdeling vallen:
i)
zorgt ervoor dat alle relevante gegevens, zo vaak als door de betrokken Partij is voorgeschreven, van de voertuigunit en de bestuurderskaart worden gedownload, en dat de relevante gegevens frequenter worden overgebracht om ervoor te zorgen dat alle door of voor die ondernemer van goederenvervoer over de weg verrichte activiteiten worden overgebracht; en
ii)
zorgt ervoor dat alle gegevens die van de voertuigunit en de bestuurderskaart worden gedownload, gedurende ten minste twaalf maanden vanaf de registratie ervan worden bewaard en op verzoek van de met controle belaste ambtenaar in de vestigingen van de ondernemer van goederenvervoer over de weg rechtstreeks of op afstand toegankelijk zijn.
Voor de toepassing van dit lid heeft "gedownload" de betekenis die daaraan wordt toegekend in deel C, afdeling 2, artikel 2, lid 2, punt h).
De uiterste termijn waarbinnen de relevante gegevens uit hoofde van punt i) van dit lid moeten worden gedownload, bedraagt 90 dagen voor gegevens van de voertuigunit en 28 dagen voor gegevens van de bestuurderskaart.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-c26844da2320b0db863168bd (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 8
Uitzonderingen
1.
Mits de verkeersveiligheid niet in gevaar komt en teneinde een geschikte stopplaats te kunnen bereiken, mag de bestuurder afwijken van de artikelen 4, 5 en 6, voor zover zulks nodig is om de veiligheid van personen, van het voertuig of van zijn lading te waarborgen. De bestuurder tekent uiterlijk bij aankomst op een geschikte stopplaats aard en reden van een dergelijke afwijking met de hand aan op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
2.
Mits de verkeersveiligheid niet in gevaar komt, mag de bestuurder in uitzonderlijke omstandigheden ook afwijken van artikel 4, leden 1 en 2, en van artikel 6, lid 2, door de dagelijkse en wekelijkse rijtijd met maximaal één uur te overschrijden om de exploitatievestiging van de werkgever of zijn woonplaats te kunnen bereiken voor het nemen van een wekelijkse rusttijd.
De bestuurder mag, onder dezelfde omstandigheden, de dagelijkse en wekelijkse rijtijd met maximaal twee uur overschrijden, op voorwaarde dat onmiddellijk vóór het extra rijden een aaneengesloten onderbreking van 30 minuten is genomen, om de exploitatievestiging van de werkgever of de woonplaats van de bestuurder te bereiken met het oog op het nemen van een normale wekelijkse rusttijd.
De bestuurder moet uiterlijk bij aankomst op de bestemming of op de geschikte stopplaats de reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
Elke verlenging van de rijtijd wordt gecompenseerd door een equivalente periode van rust, die voor het einde van de derde week na de betrokken week en bloc in combinatie met een rusttijd moet worden genomen.
3.
Mits de verkeersveiligheid daardoor niet in het gedrang komt, mag elke Partij, en in het geval van de Unie, een lidstaat voor het eigen grondgebied of, met instemming van de andere Partij, voor het grondgebied van de andere Partij, uitzonderingen toestaan op de artikelen 3 tot en met 6, en die uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:
a)
voertuigen van, of zonder bestuurder gehuurd door, de overheid voor wegvervoer dat de particuliere ondernemers voor goederenvervoer over de weg niet beconcurreert;
b)
voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door landbouw-, tuinbouw-, bosbouw-, veeteelt of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c)
land- en bosbouwtrekkers die worden gebruikt voor land- of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat die voertuigen bezit, huurt of leaset;
d)
voertuigen of een samenstel van voertuigen met een maximaal toegestane massa van niet meer dan 7,5 ton die gebruikt worden door aanbieders van universele diensten voor het bezorgen van goederen in het kader van de universele dienst. Die voertuigen mogen alleen binnen een straal van 100 km rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dat vervoer niet de hoofdactiviteit van de bestuurder is;
e)
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-c8a98df57ca69d5f1c43d881 (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
5.
Het Gespecialiseerd Comité voor het wegvervoer stelt de technische en procedurele specificaties voor het gebruik van het IMI-systeem door het Verenigd Koninkrijk vast.
6.
Elke Partij neemt deel in de exploitatiekosten van het IMI-systeem. Het Gespecialiseerd Comité voor het wegvervoer stelt de door elke Partij te dragen kosten vast.
DEEL B
VOORSCHRIFTEN VOOR BESTUURDERS DIE BETROKKEN ZIJN BIJ HET VERVOER VAN GOEDEREN OVEREENKOMSTIG ARTIKEL 465 VAN DEZE OVEREENKOMST
AFDELING 1
GETUIGSCHRIFT VAN VAKBEKWAAMHEID
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-9ce0d04816372e7965362384 (cited by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 1
Werkingssfeer
Deze afdeling is van toepassing op het besturen van voertuigen door iemand die in dienst is van of werkt voor een ondernemer van goederenvervoer over de weg van een Partij die ritten uitvoert als bedoeld in artikel 462 van deze overeenkomst en die gebruikmaakt van voertuigen waarvoor een rijbewijs van categorie C1, C1+E, C of C+E of een door het Gespecialiseerd Comité voor het wegvervoer als gelijkwaardig erkend rijbewijs vereist is.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-bb62079a0f861b4e6d377efb (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 2
Vrijstelling
Een getuigschrift van vakbekwaamheid is niet vereist voor bestuurders van voertuigen:
a)
met een toegelaten maximumsnelheid van ten hoogste 45 km/u;
b)
in gebruik bij of onder controle van de strijdkrachten, de burgerbescherming, de brandweer, diensten verantwoordelijk voor de handhaving van de openbare orde en medische noodvervoersdiensten, voor zover het vervoer voortvloeit uit de opdrachten waarmee die diensten zijn belast;
c)
die op de weg worden getest in verband met technische verbeteringen, reparatie of onderhoud, of voor bestuurders van nieuwe of omgebouwde voertuigen die nog niet in het verkeer zijn gebracht;
d)
die worden gebruikt bĳ noodtoestanden of worden ingezet voor reddingsoperaties;
e)
voor het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, mits het besturen van het voertuig niet de voornaamste activiteit van de bestuurder is; of
f)
die door landbouw-, tuinbouw-, bosbouw-, veeteelt- of visserijbedrijven worden gebruikt, of zonder bestuurder worden gehuurd, voor het vervoer van goederen in het kader van hun eigen bedrijvigheid, behalve als het besturen van het voertuig deel uitmaakt van de voornaamste activiteit van de bestuurder of het rijden over een grotere afstand geschiedt dan de in het nationale recht vastgelegde afstand vanaf de vestigingsplaats van het bedrijf dat het voertuig bezit, huurt of leaset.
```

### eu-driving-times-regulation-561-2006 p-7addc1c2f58720f7775614e6 (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 28
Verordening (EEG) nr. 3820/85 wordt ingetrokken en vervangen door deze verordening.
Niettemin blijft artikel 5, leden 1, 2 en 4 van Verordening (EEG) nr. 3820/85 van toepassing tot de in artikel 15, lid 1, van Richtlijn 2003/59/EG vermelde data.
```

### eu-driving-times-regulation-561-2006 p-764b4abe0dc0a3a746db2e0b (cited by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 29
Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
( 1 ) Verordening (EG) nr. 1073/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gemeenschappelijke regels voor toegang tot de internationale markt voor touringcar- en autobusdiensten en tot wijziging van Verordening (EG) nr. 561/2006 (PB L 300 van 14.11.2009, blz. 88).
( 2 ) Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad van 4 februari 2014 betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer (PB L 60 van 28.2.2014, blz. 1).
( 3 ) Verordening (EU) nr. 1315/2013 van het Europees Parlement en de Raad van 11 december 2013 betreffende richtsnoeren van de Unie voor de ontwikkeling van het trans-Europees vervoersnetwerk en tot intrekking van Besluit nr. 661/2010/EU (PB L 348 van 20.12.2013, blz. 1).
( 4 ) PB L 15 van 21.1.1998, blz. 14.
( 5 ) Verordening (EU) nr. 1024/2012 van het Europees Parlement en de Raad van 25 oktober 2012 betreffende de administratieve samenwerking via het Informatiesysteem interne markt en tot intrekking van Beschikking 2008/49/EG van de Commissie (“de IMI-verordening”) (PB L 316 van 14.11.2012, blz. 1).
( 6 ) Uitvoeringsverordening (EU) 2016/799 van de Commissie van 18 maart 2016 tot uitvoering van Verordening (EU) nr. 165/2014 van het Europees Parlement en de Raad tot vaststelling van de eisen voor de constructie, het testen, de installatie, de bediening en de reparatie van tachografen en hun onderdelen (PB L 139 van 26.5.2016, blz. 1).
( 7 ) PB L 72 van 25.3.1993, blz. 33.
( 8 ) Richtlijn 2006/22/EG van het Europees Parlement en de Raad van 15 maart 2006 inzake minimumvoorwaarden voor de uitvoering van de Verordeningen (EG) nr. 561/2006 en (EU) nr. 165/2014 en van Richtlijn 2002/15/EG betreffende voorschriften van sociale aard voor het wegvervoer en tot intrekking van Richtlijn 88/599/EEG van de Raad (PB L 102 van 11.4.2006, blz. 35).
( 9 ) PB L 123 van 12.5.2016, blz. 1
( 10 ) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
( *1 ) PB L 102 van 11.4.2006, blz. 1.”
( *2 ) PB L 80 van 23.3.2002, blz. 35.”;
( *3 ) PB L 102 van 11.4.2006, blz. 1 ”
```

### tachograph-royal-decree-2016 p-a47c1ac003ea0cf438b398c5 (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

```text
Art. 34. § 1. De in het geheugen van de voertuigunit opgeslagen gegevens worden door het bedrijf overgebracht naar een beveiligd extern opslagmedium ten minste om de twee maanden te rekenen vanaf de laatste overbrenging.
§ 2. Indien het voertuig uit het verkeer wordt genomen of ter beschikking wordt gesteld van een ander bedrijf in welke vorm dan ook, worden de in het geheugen van de voertuigunit opgeslagen gegevens overgebracht voor de lopende periode sinds de laatste overbrenging.
§ 3. De in het geheugen van de bestuurderskaart opgeslagen gegevens worden overgebracht naar een beveiligd extern opslagmedium ten minste om de eenentwintig dagen, te rekenen vanaf de laatste overbrenging.
§ 4. De in het geheugen van de bestuurderskaart opgeslagen gegevens worden overgebracht voor de lopende periode sinds de laatste overbrenging, wanneer de bestuurder zijn activiteiten binnen het bedrijf stopzet of vóór de kaart voor vervanging of vernieuwing naar de bevoegde instantie teruggestuurd wordt.
Een overbrenging van de gegevens over een bepaalde periode kan door de in artikel 47, §§ 1 en 2 bedoelde controleambtenaren geëist worden.
```

### tachograph-royal-decree-2016 p-f3b3169eb370d36b814d4c49 (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

```text
Art. 35. Het bedrijf bewaart de overgebrachte gegevens ten minste vijf jaar.
De overgebrachte gegevens uit het geheugen van de voertuigunit van alle voertuigen van een zelfde bedrijf en uit het geheugen van de bestuurderskaart van alle door dit bedrijf tewerkgestelde bestuurders, worden bewaard op een zelfde beveiligde plek, waartoe slechts gerechtigde personen toegang hebben.
```

### tachograph-royal-decree-2016 p-ab8017909d3288dca35a4973 (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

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

### tachograph-royal-decree-2016 p-9707d77d8f34b88c93edfeff (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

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

### tachograph-royal-decree-2016 p-d0077e18884318120fe35c05 (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

```text
Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :
- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;
- voertuigen bedoeld in artikel 3 van Verordening 561/2006;
- voertuigen bedoeld in artikel 40;
- voertuigen bedoeld in artikel 2, lid 2 van de AETR.
HOOFDSTUK 2. - Bepalingen inzake de tachograaf
Afdeling 1. - Productie en typegoedkeuringen van tachografen en hun accessoires
```

### tachograph-royal-decree-2016 p-b005550f4c13ca90ae565374 (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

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

### tachograph-royal-decree-2016 p-64735617c1edbc874a04bc0b (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

```text
Art. 51. Opgeheven worden :
- het koninklijk besluit van 14 juli 2005 houdende uitvoering van de verordening (EEG) nr. 3821/85 van 20 december 1985 betreffende het controleapparaat in het wegvervoer, met uitzondering van artikel 14, § 3;
- het koninklijk besluit van 9 april 2007 houdende uitvoering van verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van verordening (EEG) nr. 3820/85 van de Raad en houdende gedeeltelijke omzetting van de Richtlijn 2002/15/EG van het Europees Parlement en de Raad van 11 maart 2002 betreffende de organisatie van de arbeidstijd van personen die mobiele werkzaamheden in het wegvervoer uitoefenen.
Verwijzingen naar de ingetrokken koninklijke besluiten gelden als verwijzingen naar dit besluit.
```

### tachograph-royal-decree-2016 p-ba357a391e519886a851a695 (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

```text
Art. 52. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt.
```

### tachograph-royal-decree-2016 p-bbac625ca0ac1e0cdd6c0a5d (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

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

### tachograph-royal-decree-2016 p-3b68d62c5b7367d0dc4ddbc6 (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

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

### tachograph-royal-decree-2016 p-89ae1917e284d286842f1ca1 (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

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

### tachograph-royal-decree-2016 p-b197c262e73e54f83239b17a (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepalingen
```

### tachograph-royal-decree-2016 p-370e9d32b6e7b37f398ef69d (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

```text
Art. 33. § 1. Niemand mag een als verloren of gestolen gemelde kaart gebruiken.
§ 2. De kaarten worden in beslag genomen door de in artikel 47 bedoelde controleambtenaren en ingetrokken door de bevoegde instantie wanneer de kaart vervalst is, wanneer de bestuurder een kaart gebruikt waarvan hij niet de houder is of wanneer de kaart bekomen werd op basis van valse verklaringen en/of vervalste documenten.
```

### tachograph-royal-decree-2016 p-b5da83bbfb395365378991d9 (context by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

```text
Tekst
HOOFDSTUK 1. - Inleidende bepalingen
```

### tachograph-royal-decree-2016 p-449b1834aa50045069ed185b (cited by lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, lk-9f12cc85-8f29-4758-a940-354cd7e382da)

```text
Artikel 1.Dit besluit voorziet in de uitvoering van :
-Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad;
- Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad van 4 februari 2014 betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer;
- de Europese overeenkomst nopens de arbeidsvoorwaarden voor de bemanningen van motorrijtuigen in het internationale vervoer over de weg, ondertekend te Genève op 1 juli 1970, zoals gewijzigd bij amendementen 1 tot 6.
Dit besluit voorziet eveneens in de gedeeltelijke omzetting van Richtlijn 2002/15/EG van het Europees Parlement en de Raad van 11 maart 2002 betreffende de organisatie van de arbeidstijd van personen die mobiele werkzaamheden in het wegvervoer uitoefenen [1 en in de gedeeltelijke uitvoering van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1.
----------
(1)<KB 2024-12-08/04, art. 8, 004; Inwerkingtreding : 01-02-2025>
```

### dangerous-goods-royal-decree-2009 p-50a4bdcabe1390aa0f0b03c6 (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
3.3.2. Op de achterkant van elk tank- of batterijvoertuig (wagen, oplegger of aanhangwagen) moeten volgende gegevens aangebracht worden : de naam of de kenletters van de ondernemer en het telefoonnummer van de ondernemer of van het kantoor der firma, die bij ongeval moet verwittigd worden.
De letters en cijfers van deze aanduidingen moeten ten minste 7 cm hoog en 1 cm breed zijn.
3.4. Tanks uit kunststof
De door hoofdstuk 6.9 van het RID en van het ADR beoogde tanks uit kunststof, waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.4.1. De bepalingen van de punten 3.1.2, 3.2 en 3.3 van onderhavige bijlage gelden ook voor kunststoftanks.
3.4.2. Bij de beproevingen van atmosferische tanks uit gewapende kunststof mag gebruik gemaakt worden van hydraulische druk of van druk uitgeoefend met behulp van een luchtkussen, maar niet van luchtdruk.
3.5 Voor de bouw volgens een goedkeuringscertificaat afgeleverd door een der erkende instellingen bedoeld in artikel 17 van dit besluit, dient de fabrikant een vergunning te bekomen van die erkende instelling alvorens de bouw van de tank aan te vatten.
3.5.1. Om deze vergunning te verkrijgen moet hij de hiernavolgende documenten indienen bij die instelling.
3.5.1.1. Een fabricageschema dat op zijn minst de volgende inlichtingen bevat :
- het goedkeuringsnummer van het prototype;
- de afmetingen van de tank;
en voor vaste tanks :
- de afmetingen van het chassis;
- het bevestigingssysteem van de tank(s) op het chassis;
- de ligging van het zwaartepunt van de tankwagon, de tankoplegger of de tankaanhangwagen.
3.5.1.2. Een inlichtingsfiche die o.m. de volgende gegevens bevat :
- de lijst, de plaatsing en de bescherming van de gebruikte uitrustingen;
- de mechanische eigenschappen en de dikte van de basisfabricagematerialen.
- de tank-code en, in voorkomend geval, de aard van de te vervoeren producten.
3.5.1.3. De goedkeuringsattesten betreffende de lasmethoden.
```

### dangerous-goods-royal-decree-2009 p-7dadd6773e21a31e2d23a387 (cited by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
3.5.1.4. Geldige bekwaamheidsverklaringen van de lassers.
3.5.2. De erkende instelling gaat na of het constructieplan in overeenstemming is met het goedkeuringscertificaat en beantwoordt aan de reglementering. Indien dit het geval is verleent ze de toelating voor constructie.
3.5.3. De voorafgaande bepalingen van 3.5 zijn niet van toepassing op de tanks bestemd voor het vervoer van stoffen van klasse 2 en van de UN-nummers 1051, 1052 en 1790 (met meer dan 85 % fluorwaterstof) die voldoen aan de bepalingen van de Richtlijn 99/36/EG van de Raad van 29 april 1999 betreffende vervoerbare drukapparatuur.
4. VEILIGHEIDSUITRUSTING
De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :
4.1 Brandblusapparaten
1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR.
2° de brandblusapparaten voorzien van het gelijkvormigheidsmerkteken BENOR V hebben een uiterste geldigheidsdatum die gelijk is aan de fabricatiedatum vermeerderd met vijf jaar.
3° de brandblusapparaten, bedoeld in afdeling 8.1.4.1 a) van het ADR, moeten zich in de cabine binnen het bereik van de bestuurder bevinden.
4.2 Hoofdschakelaar
De plaats van de bedieningen van de hoofdschakelaar moet duidelijk aangegeven zijn met het tweetalig opschrift : HOOFDSCHAKELAAR-INTERRUPTEUR' of door een duidelijk pictogram.
5. CONSTRUCTIE EN GOEDKEURING VAN VOERTUIGEN
Voor de voertuigen ingeschreven in België mogen de schokbrekers bij tankvoertuigen niet rechtstreeks aan de tank bevestigd zijn.
6. PRECISERINGEN
6.1. De gemachtigde van de Minister kan zo nodig via richtlijnen de uitvoeringsdetails preciseren van de bepalingen die betrekking hebben op deze bijlage.
Gezien om te worden gevoegd bij Ons besluit van 28 juni 2009 betreffende het vervoer via de weg of per spoor van gevaarlijke stoffen, met uitzondering van ontplofbare en radioactieve stoffen.
----------
(1)<KB 2012-02-17/02, art. 9, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 19, 003; Inwerkingtreding : 01-02-2014>
Art. N_VLAAMS_GEWEST.
```

### dangerous-goods-royal-decree-2009 p-d35b50fc5a1a962ec0f0db1d (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Bijlage.
Preciseringen met betrekking tot de bepalingen van het RID en van het ADR.
1. TOEZICHT OP DE VERVAARDIGING, RECONSTRUCTIE OF RECONDITIONERING VAN VERPAKKINGEN, IBC'S EN GROTE VERPAKKINGEN
1.1. Het toezicht op de vervaardiging, reconstructie of reconditionering :
- van de door de hoofding van hoofdstukken 6.1 en 6.3 van het RID en van het ADR beoogde verpakkingen;
- van de door de hoofding van hoofdstuk 6.5 van het RID en van het ADR beoogde IBC's;
- van de door de hoofding van hoofdstuk 6.6 van het RID en van het ADR beoogde grote verpakkingen,
die van een in België afgeleverd UN-, RID/ADR- of reconditioneringskenmerk voorzien worden, bestaat uit de interne inspectie, uitgeoefend door de fabrikant, en het extern toezicht, uitgeoefend door een door de Minister erkende instelling.
1.2. De interne inspectie wordt in overeenstemming met de instructies van de gemachtigde van de Minister uitgevoerd en bestaat uit de initiële controle, de fabricagecontrole, de eindcontrole en het optekenen van de resultaten.
1.2.1. Bij de initiële controle, vóór de vervaardiging, reconstructie of reconditionering, moet men er zich van vergewissen dat de grondstof, de voorwerpen en de andere materialen die gaan gebruikt worden overeenstemmen met die welke bij de prototypekeuring gebruikt werden.
1.2.2. De fabricagecontrole bestaat uit :
- het testen van de vervaardigings-, reconstructie-, reconditionerings- en controle-installaties met verloren stalen bij het opstarten van de vervaardiging, reconstructie of reconditionering en telkens wanneer de uitrusting aangepast wordt;
- controles op het proces en op het eindproduct tijdens de vervaardiging, reconstructie of reconditionering.
1.2.3. Als eindcontrole worden de verpakkingen, IBC's of grote verpakkingen na de vervaardiging, reconstructie of reconditionering geïnspecteerd. Iedere IBC en iedere grote verpakking moet afzonderlijk geschouwd worden voor hij in gebruik wordt genomen.
De dichtheidsbeproeving voorafgaand aan de ingebruikname van de IBC's wordt door de fabrikant verricht.
1.2.4. De resultaten van de interne inspectie worden opgetekend en blijven gedurende ten minste vijf jaar bewaard.
1.2.5. De interne inspectie moet door competent personeel uitgeoefend worden.
1.2.6. De fabrikant moet over de vereiste installaties beschikken om de interne inspectie uit te voeren.
1.3. Het extern toezicht bestaat enerzijds uit steekproeven om de overeenstemming met het prototype te controleren, en anderzijds uit de supervisie over de interne inspectiedienst van de fabrikant. Dit toezicht vindt minstens één keer per jaar onaangekondigd plaats per vervaardigings-, reconstructie- of reconditioneringsatelier.
1.4. Maatregelen in geval van tekortkoming
```

### dangerous-goods-royal-decree-2009 p-56c93f79c554b915537ef928 (cited by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
3.4.2. Bij de beproevingen van atmosferische tanks uit gewapende kunststof mag gebruik gemaakt worden van hydraulische druk of van druk uitgeoefend met behulp van een luchtkussen, maar niet van luchtdruk.
3.5 Voor de bouw volgens een goedkeuringscertificaat afgeleverd door een der erkende instellingen bedoeld in artikel 17 van dit besluit, dient de fabrikant een vergunning te bekomen van die erkende instelling alvorens de bouw van de tank aan te vatten.
3.5.1. Om deze vergunning te verkrijgen moet hij de hiernavolgende documenten indienen bij die instelling.
3.5.1.1. Een fabricageschema dat op zijn minst de volgende inlichtingen bevat :
- het goedkeuringsnummer van het prototype;
- de afmetingen van de tank;
en voor vaste tanks :
- de afmetingen van het chassis;
- het bevestigingssysteem van de tank(s) op het chassis;
- de ligging van het zwaartepunt van de tankwagon, de tankoplegger of de tankaanhangwagen.
3.5.1.2. Een inlichtingsfiche die o.m. de volgende gegevens bevat :
- de lijst, de plaatsing en de bescherming van de gebruikte uitrustingen;
- de mechanische eigenschappen en de dikte van de basisfabricagematerialen.
- de tank-code en, in voorkomend geval, de aard van de te vervoeren producten.
3.5.1.3. De goedkeuringsattesten betreffende de lasmethoden.
3.5.1.4. Geldige bekwaamheidsverklaringen van de lassers.
3.5.2. De erkende instelling gaat na of het constructieplan in overeenstemming is met het goedkeuringscertificaat en beantwoordt aan de reglementering. Indien dit het geval is verleent ze de toelating voor constructie.
3.5.3. De voorafgaande bepalingen van 3.5 zijn niet van toepassing op de tanks bestemd voor het vervoer van stoffen van klasse 2 en van de UN-nummers 1051, 1052 en 1790 (met meer dan 85 % fluorwaterstof) die voldoen aan de bepalingen van de Richtlijn 99/36/EG van de Raad van 29 april 1999 betreffende vervoerbare drukapparatuur.
4. VEILIGHEIDSUITRUSTING
De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :
```

### dangerous-goods-royal-decree-2009 p-e7b68433930361105849a232 (cited by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
4.1 Brandblusapparaten
1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR.
2° de brandblusapparaten voorzien van het gelijkvormigheidsmerkteken BENOR V hebben een uiterste geldigheidsdatum die gelijk is aan de fabricatiedatum vermeerderd met vijf jaar.
3° de brandblusapparaten, bedoeld in afdeling 8.1.4.1 a) van het ADR, moeten zich in de cabine binnen het bereik van de bestuurder bevinden.
4.2 Hoofdschakelaar
De plaats van de bedieningen van de hoofdschakelaar moet duidelijk aangegeven zijn met het tweetalig opschrift : HOOFDSCHAKELAAR-INTERRUPTEUR' of door een duidelijk pictogram.
5. CONSTRUCTIE EN GOEDKEURING VAN VOERTUIGEN
Voor de voertuigen ingeschreven in België mogen de schokbrekers bij tankvoertuigen niet rechtstreeks aan de tank bevestigd zijn.
6. PRECISERINGEN
6.1. De gemachtigde van de Minister kan zo nodig via richtlijnen de uitvoeringsdetails preciseren van de bepalingen die betrekking hebben op deze bijlage.
Gezien om te worden gevoegd bij Ons besluit van 28 juni 2009 betreffende het vervoer via de weg of per spoor van gevaarlijke stoffen, met uitzondering van ontplofbare en radioactieve stoffen.
----------
(1)<KB 2012-02-17/02, art. 9, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 19, 003; Inwerkingtreding : 01-02-2014>
(3)<BVR 2023-06-02/03, art. 3, 019; Inwerkingtreding : 07-07-2023>
Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-3e564a067acfabc3a7d7e47a (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Handtekening
Gegeven te Brussel, 28 juni 2009.
ALBERT
Van Koningswege :
De Eerste Minister,
H. VAN ROMPUY
De Vice-Eerste Minister en Minister van Financiën en Institutionele Hervormingen,
D. REYNDERS
De Minister van Binnenlandse Zaken,
G. DE PADT
De Staatssecretaris voor Mobiliteit,
E. SCHOUPPE
```

### dangerous-goods-royal-decree-2009 p-901b7b3a0766f08a91da8e36 (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Art. 15. De lijsten met afwijkingen die werden toegestaan door de gemachtigde van de Minister op basis van de artikelen 8, 9 of 14 worden als uittreksel gepubliceerd in het Belgisch Staatsblad.
Art. 15_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK V. - Plichten van de betrokkenen
HOOFDSTUK V. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-826fa182177189b5be79d432 (cited by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Art. 16.Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit.
De eventuele commissionairs-expediteurs en de vervoerscommissionairs zijn onderworpen aan dezelfde verplichtingen als de verzender.
Wanneer de goederen bij de fabrikant of bij de handelaar zelf worden geladen, is deze eveneens onderworpen aan de voorschriften van paragraaf 1.4.2.1.1 van het RID en het ADR die op de verzender toepasselijk zijn.
De verzender moet zich ervan vergewissen dat het vervoerdocument aan de eisen van paragraaf 5.4.1. van het RID en het ADR beantwoordt.
[1 De onderneming moet de opleidingsgeschiedenis van de werknemer zoals bepaald in paragrafen 1.3.3 en 1.10.2.4 van het RID en het ADR bijhouden gedurende een periode van minimum vijf jaar en ter beschikking houden van de werknemer en de bevoegde overheid.]1
----------
(1)<KB 2012-02-17/02, art. 8, 002; Inwerkingtreding : 02-03-2012>
Art. 16_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK VI. - Erkenning van instellingen
HOOFDSTUK VI. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-d631ed0d495f6858076b7ea0 (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Art. 17. De Minister erkent de instellingen die gemachtigd zijn om de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, overeenstemmingsbeoordelingen uit te voeren en toezicht op de interne inspectiedienst uit te oefenen die in het RID en het ADR zijn voorgeschreven.
Art. 17_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-c7d65d335fca8db241320c1c (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
1° op de tanks die uitsluitend binnenlands vervoer verrichten van :
- stoffen van de klasse 3 met een vlampunt groter dan 23 °C en kleiner dan of gelijk aan 60 °C, zonder nevengevaren;
- stoffen van [2 UN-nummer]2 1202 met een vlampunt groter dan 60 °C en kleiner dan of gelijk aan 100 °C;
- stoffen van UN-nummers 3256 en 3257.
2° op de tanks bestemd voor het vervoer van stoffen van klasse 2 en van de UN-nummers 1051, 1052 en 1790 (met meer dan 85 % fluorwaterstof) die voldoen aan de bepalingen van de Richtlijn 99/36/EG van de Raad van 29 april 1999 betreffende vervoerbare drukapparatuur en die voldoen aan een van de in paragraaf 6.8.2.6 of 6.8.3.6 van het ADR vermelde normen;
3° op de tanks waarvan de uitrusting ontworpen werd overeenkomstig één van de in paragraaf 6.8.2.6 van het ADR vermelde normen met betrekking op de uitrusting.
3.2.2. Bescherming van de uitrustingen
Bij de vaste tanks wordt aangenomen dat aan de eisen van paragraaf 6.8.2.2.1 van het ADR betreffende de bescherming van de uitrustingen tegen de risico's van afrukking of beschadiging is voldaan indien de structuur- en dienstuitrustingen die rechtstreeks op de houder zijn bevestigd op de volgende plaatsen aangebracht worden :
- aan de onderkant van de houder, in een sector die reikt over een hoek van 60° aan weerszijden van zijn onderste beschrijvende rechte;
- aan de bovenkant van de houder, in een sector die reikt over een hoek van 30° aan weerszijden van zijn bovenste beschrijvende rechte, indien een bescherming het (of de) toebehoren volledig omsluit; de hoogte van deze bescherming moet groter zijn dan die van het (of de) te beschermen toebehoren en de bescherming mag niet vervormen door de inwerking van het totaal gewicht van het voertuig en zijn nuttige last, in omgekantelde stand;
- op de achterste en voorste wand van de houder, buiten de welvingsstraal en de rechte rand; elk deel van de uitrusting op de achterwand van de houder moet zich ten minste 10 cm vóór het achterste punt van de schokbreker bevinden.
Voor elk ander constructietype moeten de erkende instellingen zich er vooraf mee akkoord verklaren, na er zich van vergewist te hebben dat aan de vereisten van 6.8.2.2.1 van het ADR is voldaan.
3.3. Kenmerken
De kenmerken en opschriften op de tanks waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.3.1. Het kenplaatje van tank- of batterijvoertuigen moet gemakkelijk waarneembaar en leesbaar zijn voor een waarnemer die op de grond staat.
3.3.2. Op de achterkant van elk tank- of batterijvoertuig (wagen, oplegger of aanhangwagen) moeten volgende gegevens aangebracht worden : de naam of de kenletters van de ondernemer en het telefoonnummer van de ondernemer of van het kantoor der firma, die bij ongeval moet verwittigd worden.
De letters en cijfers van deze aanduidingen moeten ten minste 7 cm hoog en 1 cm breed zijn.
3.4. Tanks uit kunststof
De door hoofdstuk 6.9 [3 en 6.13]3 van het RID en van het ADR beoogde tanks uit kunststof, waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.4.1. De bepalingen van de punten 3.1.2, 3.2 en 3.3 van onderhavige bijlage gelden ook voor kunststoftanks.
```

### dangerous-goods-royal-decree-2009 p-2a7737000c85e1d7ef2c28f7 (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied
```

### dangerous-goods-royal-decree-2009 p-79996dc48743b4ef480cbd57 (cited by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Artikel 1.[3 Le présent arrêté transpose partiellement la Directive 2008/68/CE du Parlement européen et du Conseil du 24 septembre 2008 relative au transport intérieur des marchandises dangereuses, modifiée par les Directives 2010/61/UE de la Commission du 2 septembre 2010, 2012/45/UE de la Commission du 3 décembre 2012, 2014/103/UE de la Commission du 21 novembre 2014 et 2016/2309 de la Commission du 16 décembre 2016 . ]3
Voor de toepassing van dit besluit wordt verstaan onder :
1° " ADR " : het Europese verdrag betreffende het internationaal vervoer van gevaarlijke goederen over de weg, ondertekend te Genève op 30 september 1957, als gewijzigd;
2° " RID " : het reglement betreffende het internationaal vervoer van gevaarlijke goederen per spoor, als opgenomen in bijlage C bij het Verdrag betreffende het internationale spoorwegvervoer (COTIF), gesloten te Vilnius op 3 juni 1999, als gewijzigd;
3° " voertuig " : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;
4° " wagon " : spoorvoertuig zonder eigen aandrijving dat op eigen wielen op rails rijdt en wordt gebruikt voor het vervoer van goederen;
5° " Minister " : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort;
6° [2 "Gemachtigde van de minister" : de directeur-generaal van het directoraat-generaal Wegvervoer en Verkeersveiligheid van de Federale Overheidsdienst Mobiliteit en Vervoer voor wat betreft de toepassing van de voorschriften van het ADR - de directeur van de nationale veiligheidsinstantie van de spoorwegen voor wat betreft de toepassing van de voorschriften van het RID;]2
7° " klassen " : de klassen van gevaarlijke goederen opgesomd in paragraaf 2.1.1.1 van het RID en het ADR;
8° [2 "UN-nummer" : het uit vier cijfers bestaande identificatienummer van de gevaarlijke goederen overeenkomstig de "Model Regulations", opgenomen als bijlage bij de "Recommendations on the Transport of Dangerous Goods", gepubliceerd door de Verenigde Naties, in zijn meest recente uitgave;]2
9° [1 gevaarlijke goederen " : de in paragraaf 1.2.1 van het RID en het ADR als dusdanig gedefinieerde goederen die behoren tot de klassen 2, 3 behalve [2 UN-nummers]2 1204, 2059, 3343, 3357 en 3064, 4.1 behalve UNO-nummers 1310, 1320, 1321, 1322, 1336, 1337, 1344, 1347, 1348, 1349, 1354, 1355, 1356, 1357, 1517, 1571, 2852, 2907, 2555, 2556, 2557, 3317, 3319 en 3344, 4.2, 4.3, 5.1 behalve [2 UN-nummers]2 1942, 2067, 2426 en 3375, 5.2, 6.1, 6.2, 8 en 9 behalve [2 UN-nummer]2 3268.]1
10° " verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, [1 vacuümtank voor afvalstoffen]1 vaste tank, afneembare tank, mobiele tank, tankcontainer, wissellaadtank, transporteenheid, batterijvoertuig " : verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, vaste tank, afneembare tank, mobiele tank, tankcontainer, transporteenheid, batterijvoertuig gedefinieerd in afdeling 1.2.1 van het RID en het ADR;
11° " bevoegde overheid " voor de toepassing van de voorschriften van het RID en het ADR : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort, zijn gemachtigde of elke andere instantie die uitdrukkelijk aangeduid is voor een bijzonder geval.
----------
(1)<KB 2012-02-17/02, art. 6, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 15, 003; Inwerkingtreding : 01-02-2014>
(3)<BESL 2017-11-16/19, art. 2, 008; Inwerkingtreding : 11-01-2018>
Art. 1_WAALS_GEWEST.
[9 Bij dit besluit wordt Richtlijn 2008/68/EG van het Europees Parlement en de Raad van 24 september 2008 betreffende het vervoer van gevaarlijke goederen over land, gewijzigd bij de Richtlijnen 2010/61/EU van de Commissie van 2 september 2010, 2012/45/EU van de Commissie van 3 december 2012, 2014/103/EU van de Commissie van 21 november 2014, 2016/2309/EU van de Commissie van 16 december 2016, 2018/217 van de Commissie van 31 januari 2018, 2018/1846/EU van de Commissie van 23 november 2018, 2020/1833/EU van de Commissie van 2 oktober 2020, 2022/2407/EU van de Commissie van 20 september 2022 en 2025/149/EU van de Commissie van 15 november 2024, gedeeltelijk omgezet.]9
Voor de toepassing van dit besluit wordt verstaan onder :
```

### dangerous-goods-royal-decree-2009 p-e124f3e87a65da328fe6b514 (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
1° " ADR " : het Europese verdrag betreffende het internationaal vervoer van gevaarlijke goederen over de weg, ondertekend te Genève op 30 september 1957, als gewijzigd;
2° " RID " : het reglement betreffende het internationaal vervoer van gevaarlijke goederen per spoor, als opgenomen in bijlage C bij het Verdrag betreffende het internationale spoorwegvervoer (COTIF), gesloten te Vilnius op 3 juni 1999, als gewijzigd;
3° " voertuig " : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;
4° " wagon " : spoorvoertuig zonder eigen aandrijving dat op eigen wielen op rails rijdt en wordt gebruikt voor het vervoer van goederen;
5° " Minister " : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort;
6° [2 "Gemachtigde van de minister" : de directeur-generaal van het directoraat-generaal Wegvervoer en Verkeersveiligheid van de Federale Overheidsdienst Mobiliteit en Vervoer voor wat betreft de toepassing van de voorschriften van het ADR - de directeur van de nationale veiligheidsinstantie van de spoorwegen voor wat betreft de toepassing van de voorschriften van het RID;]2
7° " klassen " : de klassen van gevaarlijke goederen opgesomd in paragraaf 2.1.1.1 van het RID en het ADR;
8° [2 "UN-nummer" : het uit vier cijfers bestaande identificatienummer van de gevaarlijke goederen overeenkomstig de "Model Regulations", opgenomen als bijlage bij de "Recommendations on the Transport of Dangerous Goods", gepubliceerd door de Verenigde Naties, in zijn meest recente uitgave;]2
9° [1 gevaarlijke goederen " : de in paragraaf 1.2.1 van het RID en het ADR als dusdanig gedefinieerde goederen die behoren tot de klassen 2, 3 behalve [2 UN-nummers]2 1204, 2059, 3343, 3357 en 3064, 4.1 behalve UNO-nummers 1310, 1320, 1321, 1322, 1336, 1337, 1344, 1347, 1348, 1349, 1354, 1355, 1356, 1357, 1517, 1571, 2852, 2907, 2555, 2556, 2557, 3317, 3319 en 3344, 4.2, 4.3, 5.1 behalve [2 UN-nummers]2 1942, 2067, 2426 en 3375, 5.2, 6.1, 6.2, 8 en 9 behalve [2 UN-nummer]2 3268.]1
10° " verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, [1 vacuümtank voor afvalstoffen]1 vaste tank, afneembare tank, mobiele tank, tankcontainer, wissellaadtank, transporteenheid, batterijvoertuig " : verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, vaste tank, afneembare tank, mobiele tank, tankcontainer, transporteenheid, batterijvoertuig gedefinieerd in afdeling 1.2.1 van het RID en het ADR;
11° " bevoegde overheid " voor de toepassing van de voorschriften van het RID en het ADR : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort, zijn gemachtigde of elke andere instantie die uitdrukkelijk aangeduid is voor een bijzonder geval.
----------
(1)<KB 2012-02-17/02, art. 6, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 15, 003; Inwerkingtreding : 01-02-2014>
(3)<BWG 2015-12-03/31, art. 2, 006; Inwerkingtreding : 20-01-2016>
(4)<BWG 2017-10-26/05, art. 2, 009; Inwerkingtreding : 13-11-2017>
(5)<BWG 2018-06-14/09, art. 2, 012; Inwerkingtreding : 07-07-2018>
(6)<BWG 2019-05-23/37, art. 2, 014; Inwerkingtreding : 23-08-2019>
(7)<BWG 2021-12-03/04, art. 1, 017; Inwerkingtreding : 13-12-2021>
(8)<BWG 2023-12-14/27, art. 1, 020; Inwerkingtreding : 29-01-2024>
```

### dangerous-goods-royal-decree-2009 p-a1dbf4944843b308df60975e (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
(5)<BVR 2017-12-01/07, art. 2, 010; Inwerkingtreding : 18-12-2017>
(6)<BVR 2018-06-22/03, art. 2, 011; Inwerkingtreding : 03-07-2018>
(7)<BVR 2019-06-07/17, art. 6, 015; Inwerkingtreding : 29-09-2019>
(8)<BVR 2021-06-04/17, art. 3, 016; Inwerkingtreding : 04-07-2021>
(9)<BVR 2023-06-02/03, art. 2, 019; Inwerkingtreding : 07-07-2023>
(10)<BVR 2025-06-20/01, art. 4, 021; Inwerkingtreding : 05-07-2025>
Art. 1_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven bij BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-496b504088b9721cfc25943c (cited by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Art. 2. Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer.
De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :
- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;
- dat volledig binnen een afgesloten gebied plaatsvindt.
De bijlage bij dit besluit voorziet bepalingen inzake :
- de bouw en periodieke keuring van houders;
- de bouw van tanks en voertuigen;
- de uitrusting van de voertuigen.
Art. 2_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-8cb819e0ac95dc04f85b4f63 (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Art. 3. De Minister of de gemachtigde van de Minister kan voor het nationale en internationale vervoer van gevaarlijke goederen specifieke veiligheidsvoorschriften instellen met betrekking tot :
- het vervoer van gevaarlijke goederen met voertuigen of wagons, voor zover dit niet onder het toepassingsgebied van dit besluit valt;
- voor zover van toepassing, het gebruik van voorgeschreven routes, of het gebruik van voorgeschreven vormen van vervoer;
- specifieke voorschriften voor het vervoer van gevaarlijke goederen met personentreinen.
Deze beslissing wordt gemotiveerd en zowel aan de betrokken gewestregeringen, als aan de Europese Commissie meegedeeld.
Art. 3_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK II. - Algemene bepalingen
HOOFDSTUK II. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-aa7aa9fcd7e0706ae4dfb2ab (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Art. 11. De gemachtigde van de Minister kan een overeenkomstig artikel 8 of 9 verleende afwijking uitbreiden, mits voorafgaand akkoord door de Europese Commissie.
Art. 11_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-7fcaf31f04180a26cedb3ea0 (cited by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Art. 12. De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn.
Art. 12_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-9cc158736a084b65009435fe (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Art. 13. Als een transport wordt verricht met toepassing van een afwijking die werd verleend overeenkomstig dit hoofdstuk dient een kopij van de toestemming tot afwijking bij het transportdocument te worden gevoegd.
Art. 13_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-8bfbead62ae3427342db6738 (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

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
Dossiernummer : 2009062801
Naar boven
Naar boven
```

### dangerous-goods-royal-decree-2009 p-8bd8bf993a47b99be8c73b6c (cited by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Titel
2009014168
28 JUNI 2009. - [Koninklijk besluit betreffende het vervoer via de weg of per spoor van gevaarlijke goederen, met uitzondering van ontplofbare en radioactieve stoffen] (NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009 betreffende het vervoer via de weg of per spoor van gevaarlijke goederen, met uitzondering van ontplofbare en radioactieve stoffen worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017) <KB 2013-12-21/53, art. 14, 003; Inwerkingtreding : 01-02-2014> (NOTA : Raadpleging van vroegere versies vanaf 30-06-2009 en tekstbijwerking tot 27-11-2025)
Bron: Mobiliteit en Vervoer
Publicatie: 30 juni 2009
Nummer: 2009014168
bladzijde: 45048
Dossiernummer: 2009-06-28/01
Inwerkingtreding : 10 juli 2009
Erratum :Publicatie van 27 mei 2011, nummer 2011014135, bladzijde 31700 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1998014336 2003014060
21 gearchiveerde versies
31 uitvoeringbesluiten
```

### dangerous-goods-royal-decree-2009 p-3252b7eadadc47d00f15566c (context by lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied
```

### eu-driving-times-regulation-561-2006 p-a694eb58040964469d49c634 (context by lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 11
Elke lidstaat kan voor wegvervoer dat geheel op zijn grondgebied plaatsvindt langere minimumonderbrekingen en ‐rusttijden of kortere maximumrijtijd opleggen dan die welke zijn vastgelegd in de artikelen 6 tot en met 9. In dergelijk geval houdt de lidstaat rekening met de toepasselijke collectieve of andere overeenkomsten tussen de sociale partners. Deze verordening blijft evenwel van toepassing op bestuurders die deelnemen aan internationale vervoersactiviteiten.
```

### eu-tachograph-regulation-165-2014 p-46e1c27b037befa23a7c573e (context by lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 46
Overgangsmaatregelen
Zolang de in deze verordening genoemde uitvoeringshandelingen niet zijn vastgesteld en zij niet voor de uitvoering van deze verordening kunnen worden toegepast, blijven de bepalingen van Verordening (EEG) nr. 3821/85 en in bijlage IB daarvan, als overgangsmaatregel van toepassing, tot de datum waarop de in deze verordening genoemde uitvoeringshandelingen van toepassing worden.
```

### eu-tachograph-regulation-165-2014 p-ead12ac5d76b15863689d31b (cited by lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 47
Intrekking
Verordening (EEG) nr. 3821/85 wordt ingetrokken. Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening.
```

### eu-tachograph-regulation-165-2014 p-667c3011a2b3a46e4605904e (context by lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 48
Inwerkingtreding
Deze verordening treedt in werking op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
CONSTRUCTIE-, BEPROEVINGS-, INSTALLATIE- EN CONTROLEVOORSCHRIFTEN VOOR ANALOGE TACHOGRAFEN
I. DEFINITIES
In deze bijlage wordt verstaan onder:
a)
„controleapparaat” of „analoge tachograaf” : in wegvoertuigen in te bouwen apparaat om gegevens betreffende het rijden van deze voertuigen en bepaalde werktijden van hun bestuurders te tonen en automatisch of semi-automatisch te registreren;
b)
„constante van het controleapparaat” : het getal dat de waarde aangeeft van het ingangssignaal dat nodig is ter aan wijzing en registratie van een afgelegde afstand van één kilometer; deze constante moet hetzij in omwentelingen per kilometer (k = … omw/km), hetzij in impulsen per kilometer (k = … imp/km) worden uitgedrukt;
c)
„kenmerkende coëfficiënten” : getal dat de waarde aangeeft van het uitgangssignaal van het op het voertuig aangebrachte onderdeel voor de aansluiting op het controleapparaat (uitgaande as van de versnellingsbak of wiel van het voertuig), wanneer het voertuig de afstand van één kilometer aflegt, gemeten onder normale beproevingsomstandigheden (zie deel VI, punt 4, van deze bijlage). De kenmerkende coëfficiënt wordt hetzij in omwentelingen per kilometer (w = … omw/km), hetzij in impulsen per kilometer (k = … imp/km) uitgedrukt;
d)
„effectieve omtrek der wielbanden” : gemiddelde der afstanden, afgelegd door elk der het voertuig aandrijvende wielen (aandrijfwielen) bij een volledige omwenteling. Het meten van deze afstanden moet plaats vinden onder normale beproevingsomstandigheden (zie deel VI, punt 4, van deze bijlage) en wordt als volgt uitgedrukt: 1 = … mm.
II. ALGEMENE KENMERKERN EN FUNCTIES VAN HET CONTROLEAPPARAAT
Het apparaat moet onderstaande gegevens registreren:
1.
```

### eu-tachograph-regulation-165-2014 p-04bc9560e46f9ed37d21638d (context by lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 2
Definities
1.
In deze verordening gelden de definities van artikel 4 van Verordening (EG) nr. 561/2006.
2.
Naast de in lid 1 bedoelde definities wordt, voor de toepassing van deze verordening verstaan onder:
a)
„tachograaf of controleapparaat” : het in wegvoertuigen in te bouwen apparaat om gegevens betreffende het rijden en de snelheid van deze voertuigen automatisch of semiautomatisch weer te geven, te registreren, af te drukken, op te slaan of door te geven overeenkomstig artikel 4, lid 3, evenals details over bepaalde werktijden van de bestuurder;
b)
„voertuigunit” : de tachograaf met uitzondering van de bewegingssensor en de kabels waarmee de bewegingssensor aangesloten is. De voertuigunit mag één enkele unit zijn, of bestaan uit verscheidene units verspreid over het voertuig, op voorwaarde dat de voertuigunit aan de beveiligingsvoorschriften van deze verordening voldoet; de voertuigunit bestaat uit onder meer een verwerkingseenheid, een geheugen, een tijdmetingsfunctie, twee smartcard-interfaces (bestuurder en bijrijder), een printer, een leesvenster, verbindingen en voorzieningen voor de invoer van de gebruikersgegevens;
c)
„bewegingssensor” : deel van de tachograaf dat een signaal geeft betreffende de snelheid van het voertuig en/of de afgelegde afstand;
d)
„tachograafkaart” : smartcard voor gebruik in de tachograaf waardoor de tachograaf de taak van de kaarthouder kan vaststellen en gegevens kan verzenden en opslaan;
e)
„registratieblad” : een blad dat ontworpen is om gegevens op te nemen en vast te leggen, dat dient te worden aangebracht in een analoge tachograaf en waarop de schrijfstiften van de analoge tachograaf continu de te registreren gegevens optekenen;
f)
„bestuurderskaart” : een door de autoriteiten van een lidstaat aan elke bestuurder afzonderlijk afgegeven tachograafkaart die de bestuurder identificeert en de activiteiten van de bestuurder registreert;
g)
„analoge tachograaf” : een tachograaf waarbij een registratieblad overeenkomstig deze verordening, wordt gebruikt;
```

### eu-tachograph-regulation-165-2014 p-7d16188b0e9457b6de9675bb (cited by lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
h)
„digitale tachograaf” : een tachograaf waarbij een tachograafkaart overeenkomstig deze verordening wordt gebruikt;
i)
„controlekaart” : een door de autoriteiten van een lidstaat aan een nationale bevoegde controleautoriteit afgegeven tachograafkaart die de controleautoriteiten en, eventueel, de controlerend ambtenaar identificeert; en die toegang verschaft tot de in het geheugen, op de bestuurderskaart en, eventueel, op de werkplaatskaart opgeslagen gegevens om deze te lezen, af te drukken en/of te downloaden;
j)
„bedrijfskaart” : een tachograafkaart die door de autoriteiten van een lidstaat is afgegeven aan een vervoersonderneming welke met de tachografen uitgeruste voertuigen moet gebruiken, die de vervoersonderneming identificeert en waarmee de in de tachografen opgeslagen gegevens, die door de vervoersonderneming zijn versleuteld, kunnen worden weergegeven, gedownload en afgedrukt;
k)
„werkplaatskaart” : een tachograafkaart, afgegeven door de autoriteiten van een lidstaat aan door die lidstaat erkende aangewezen personeelsleden van een fabrikant van tachografen, installateur, voertuigfabrikant of werkplaats, die de kaarthouder identificeert en waarmee tachografen kunnen worden getest, gekalibreerd en geactiveerd en/of waarmee gegevens kunnen worden gedownload;
l)
„activering” : de fase waarin de tachograaf volledig operationeel wordt en alle functies, inclusief de veiligheidsfuncties, uitvoert, met gebruikmaking van een werkplaatskaart;
m)
„kalibratie” van de digitale tachograaf : het bijwerken of bevestigen van voertuigparameters, met inbegrip van de identificatie van het voertuig en de voertuigkenmerken, die in het geheugen moeten worden opgeslagen met gebruikmaking van een werkplaatskaart;
n)
„het downloaden” van een digitale tachograaf : het kopiëren, samen met een digitale handtekening, van (een gedeelte van) de gegevensbestanden die in het geheugen van de voertuigunit of in het geheugen van de tachograafkaart zijn geregistreerd, op voorwaarde dat dit proces geen opgeslagen gegevens wijzigt of vernietigt;
o)
„voorval” : een door de digitale tachograaf gedetecteerd abnormaal functioneren dat mogelijk het gevolg is van een fraudepoging;
p)
„fout” : een door de digitale tachograaf gedetecteerd abnormaal functioneren dat mogelijk het gevolg is van een slechte werking van of storing in het apparaat;
q)
„installatie” : het plaatsen van de tachograaf in een voertuig;
```

### eu-tachograph-regulation-165-2014 p-506532382832644847f0cab1 (context by lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
r)
„ongeldige kaart” : een kaart die gebrekkig is gebleken of waarvan de eerste authenticatie is mislukt, of waarvan de geldigheidsduur nog niet begonnen of reeds verstreken is;
s)
„periodieke controle” : een reeks verrichtingen die worden uitgevoerd om te controleren of de tachograaf goed werkt en de instellingen overeenkomen met de voertuigparameters en of er geen manipulatieapparatuur aan de tachograaf is bevestigd;
t)
„reparatie” : reparatie van een bewegingssensor of van een voertuigunit waarvoor de loskoppeling van de stroomvoorziening of, zijn loskoppeling van andere componenten van de tachograaf, of het openen van de bewegingssensor of de voertuigunit, nodig is;
u)
„typegoedkeuring” : een proces ter certificering, door een lidstaat, overeenkomstig artikel 13, dat de tachograaf, de belangrijke componenten ervan of de op de markt in te voeren tachograafkaart voldoen aan de eisen van deze verordening;
v)
„interoperabiliteit” : het vermogen van systemen en van de daaraan ten grondslag liggende bedrijfsprocessen om onderling gegevens uit te wisselen en informatie te delen;
w)
„interface” : een installatie tussen systemen die de communicatiemiddelen verschaft waardoor deze systemen zich met elkaar in verbinding kunnen stellen en met elkaar in wisselwerking kunnen treden;
x)
„tijdmeting” : een permanente digitale vastlegging van de gecoördineerde universele datum en tijd (UTC);
y)
„tijdafstelling” : een automatische afstelling van de lopende tijd met geregelde tussenpozen en binnen een maximale tolerantie van één minuut of een afstelling tijdens een kalibrering;
z)
„open norm” : een norm vastgelegd in een normspecificatiedocument, vrij van of tegen geringe kosten verkrijgbaar en die gratis of voor een gering bedrag gekopieerd, verspreid en gebruikt mag worden.
```

