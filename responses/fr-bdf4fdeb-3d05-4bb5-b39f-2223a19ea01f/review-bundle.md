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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at 402baf6cb1618b4cbc48c44c93df2c6158e8b4ce"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 402baf6cb1618b4cbc48c44c93df2c6158e8b4ce"
 }
]
```

## lk-17bf4d0a-88da-48ed-ad26-c312a806d757

- inputSha256: `27bff57c81c80c966e8fa229c5ac8b9ed1881fcbd63ddb397146fccf43a145bf`
- dependencyDigests: `{"lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43": "80a7e16634ddc1efdc0628f58825c237a55798be46f11043e231192dfc8a32e5"}`
- passages: eu-driving-times-regulation-561-2006/p-ce5e81358f8ce5add6295ef0 (context), eu-driving-times-regulation-561-2006/p-bf7ee8031c289f85a3aba260 (cited), eu-driving-times-regulation-561-2006/p-148f87920c29d12a6b24b739 (context), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (context), eu-driving-times-regulation-561-2006/p-d6d594c922620a5b29238f4c (cited), eu-driving-times-regulation-561-2006/p-345226454060e9557c296290 (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-95ff0c1e7397c9c4c9bb49df (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-964aff1263e691484fb53cf3 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-cdd2c8e75b666f73db082cec (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-f3699c950026c88ef09ff85b (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-f9a55a67f247228df73605c7 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-c26844da2320b0db863168bd (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-d32df367b4c59817aa3c709f (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-91ef9306fc5b68509d78631d (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-44e38440c95a93735c4bd24d (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-4e6b4b2d938f10192fbbf62d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17bf4d0a-88da-48ed-ad26-c312a806d757","kind":"obligation","title":"Regulation (EC) No 561/2006, Article 10(5)(a)(ii): a transport undertaking must keep all data downloaded from the vehicle unit and the driver card for at least twelve months after recording and make them accessible to an inspecting officer on request","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"Een vervoersonderneming die gebruikmaakt van voertuigen die zijn uitgerust met een controleapparaat dat in overeenstemming is met bijlage I B van Verordening (EEG) nr. 3821/85 en die onder het toepassingsgebied en de bepalingen van deze verordening vallen:"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d6d594c922620a5b29238f4c","quote":"„vervoersonderneming”: een natuurlijke persoon, een rechtspersoon, een vereniging of een groep mensen zonder rechtspersoonlijkheid, met of zonder winstoogmerk, of een officiële instantie, met eigen rechtspersoonlijkheid of afhankelijk van een autoriteit met een rechtspersoonlijkheid, die zich bezighoudt met wegvervoer voor rekening van derden of voor eigen rekening;"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"zorgt ervoor dat alle gegevens die van de voertuigunit en de bestuurderskaart worden overgebracht gedurende ten minste twaalf maanden vanaf de registratie ervan worden bewaard en op verzoek van de met controle belaste ambtenaar in de vestigingen van de onderneming rechtstreeks of op afstand toegankelijk zijn;"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e16","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"Bestuurders van voertuigen die ritten als bedoeld in artikel 462 uitvoeren:"},{"id":"e17","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"houden zich aan de voorschriften inzake rij- en werktijden, rusttijden, pauzes en het gebruik van tachografen overeenkomstig bijlage 31, deel B, afdelingen 2 tot en met 4."},{"id":"e18","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-f9a55a67f247228df73605c7","quote":"zorgt ervoor dat alle gegevens die van de voertuigunit en de bestuurderskaart worden gedownload, gedurende ten minste twaalf maanden vanaf de registratie ervan worden bewaard en op verzoek van de met controle belaste ambtenaar in de vestigingen van de ondernemer van goederenvervoer over de weg rechtstreeks of op afstand toegankelijk zijn."},{"id":"e20","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"Op internationaal wegvervoer dat gedeeltelijk buiten het grondgebied van de Partijen plaatsvindt is voor de gehele rit, in plaats van lid 1, punt b), de Europese Overeenkomst nopens de arbeidsvoorwaarden voor de bemanningen van motorrijtuigen in het internationale vervoer over de weg (AETR), gedaan te Genève op 1 juli 1970, van toepassing."},{"id":"e21","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."},{"id":"e22","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"Wanneer een bestuurder een in artikel 462 van deze overeenkomst bedoelde rit uitvoert, zijn de voorschriften van deze afdeling van toepassing op elk door die bestuurder verricht vervoer over de weg tussen de grondgebieden van de Partijen en tussen de lidstaten."},{"id":"e23","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"wanneer de maximaal toegestane massa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e24","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"met ingang van 1 juli 2026, waarbij de maximaal toegestane massa van de voertuigen, aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt."},{"id":"e25","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"Deze afdeling is niet van toepassing op vervoer door:"},{"id":"e26","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"voertuigen of een samenstel van voertuigen met een maximaal toegestane massa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e27","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e28","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e29","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-44e38440c95a93735c4bd24d","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e30","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-44e38440c95a93735c4bd24d","quote":"voertuigen met een maximaal toegestane massa, die van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuurt;"}],"actor":{"text":"The transport undertaking (Article 4(p)): a natural or legal person, an association or group without legal personality, whether profit-making or not, or an official body, that engages in road transport for third parties or on its own account. A company that carries its own goods is therefore included.","evidenceIds":["e1","e2"]},"action":{"text":"Must ensure that all data downloaded from the vehicle unit and the driver card are kept for at least twelve months after they were recorded and are accessible, directly or remotely, at the premises of the undertaking at the request of an inspecting officer.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The vehicles are fitted with recording equipment that complies with Annex I B of Regulation (EEC) No 3821/85 and fall within the scope of Regulation (EC) No 561/2006.","evidenceIds":["e1"]},{"text":"The transport falls within the Regulation (Article 2): carriage of goods with a maximum permissible mass of the vehicles, including any trailer or semi-trailer, of more than 3.5 tonnes; from 1 July 2026 also carriage of goods in international transport or cabotage with a maximum permissible mass, including any trailer or semi-trailer, of more than 2.5 tonnes; or carriage of passengers by vehicles constructed or permanently adapted, and intended, to carry more than nine persons including the driver. The transport takes place exclusively within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e4","e5","e6","e7","e8"]}],"exceptions":[{"text":"The Regulation does not apply to the transport listed in Article 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"]},{"text":"For goods journeys between the EU and the United Kingdom under Article 462 of the EU-UK Trade and Cooperation Agreement, drivers comply with Annex 31, Part B, Sections 2 to 4 of that Agreement (Article 465(1)(b)). Section 2, Article 7(5), contains the corresponding duty to keep the data for at least twelve months and make them accessible. When a driver makes such a journey, Section 2 applies to all road transport by that driver between the territories of the Parties and between Member States (Section 2, Article 1(2)). It applies where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes or, from 1 July 2026, more than 2.5 tonnes (Article 1(3)). It does not apply to the transport listed in Article 1(4), points (a) to (i). Examples: point (a), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points of Article 1(4) are not restated. Where the international transport takes place partly outside the territory of the Parties, the AETR applies for the whole journey instead of point (b) (Article 465(2)).","evidenceIds":["e16","e17","e18","e22","e23","e24","e25","e26","e27","e28","e29","e30","e20"]}],"timing":[{"text":"At least twelve months from the recording of the data.","evidenceIds":["e3"]},{"text":"Article 10(5) has been in force since 1 May 2006 (Article 29).","evidenceIds":["e21"]}],"quantities":[{"text":"At least twelve months.","evidenceIds":["e3"]}],"limitations":["The twelve months are a minimum. Belgium has its own, longer period of at least five years, in force since 24 October 2016 and stated in lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a (Article 35 of the Royal Decree of 17 October 2016). Article 10(5)(a)(ii) does not mention a longer national period; how the two relate was not examined further. The start date of 1 May 2006 in this record is that of Article 10(5) only.","A maximum retention period and the data-protection rules for these personal data are outside this record.","The archived text does not say how quickly access must be given or in which file format.","Record sheets and printouts have their own period of at least one year after use (Article 33(2) of Regulation (EU) No 165/2014, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64). The last sentence of that paragraph also requires record sheets, printouts and downloaded data to be produced or handed over at the request of inspectors.","Article 10(5) names only recording equipment that complies with Annex I B of Regulation (EEC) No 3821/85. Whether it also covers smart tachographs under Annex I C of Implementing Regulation (EU) 2016/799 is not stated in Article 10 and is not decided here; that regulation was not read.","Article 10 still cites Regulation (EEC) No 3821/85. Article 47 of Regulation (EU) No 165/2014 repeals that regulation and reads references to it as references to Regulation (EU) No 165/2014.","Article 10 is not among the articles named in Article 13(1) (exceptions to Articles 5 to 9) and Article 14(1) (exceptions to Articles 6 to 9). Article 14(2), on urgent temporary exceptions of at most 30 days, names no articles, and Article 13(3) allows, with Commission approval, limited exceptions to the Regulation for defined areas with fewer than five inhabitants per square kilometre. Whether Belgium has made an exception under either is not in the archived texts: UNKNOWN.","Not covered here: the Belgian rule on vehicles in which no tachograph need be installed or used (Article 3 of the Royal Decree of 17 October 2016, tachograph-royal-decree-2016, p-d0077e18884318120fe35c05). It is stated in lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a.","For international transport partly outside the areas of Article 2(2) the AETR applies instead of the Regulation (Article 2(3), see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003). The text of the AETR is not archived, so whether it has the same rule is UNKNOWN.","Belgian penalties: Article 46 of the Royal Decree of 17 October 2016 (tachograph-royal-decree-2016, p-e006d586def825064bcfef69) refers for infringements of the Regulation to Articles 2 and 2bis of the Act of 18 February 1969 or Articles 4 and 4bis of the Act of 21 June 1985. Neither Act is archived, so the penalties are UNKNOWN.","Read in the archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024, which is not the authentic text. That is a consolidation date, not a date of application; later amendments are not archived and stay unknown. The English wording is a translation. Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2006-05-01","note":"Entry into force of Article 10(5) (Article 29).","evidenceIds":["e21"]},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-70939f43-6f2c-47dc-be29-fd7ff973c0dc","evidenceIds":["e1","e3"],"note":"Successor for the duty in the Regulation."},{"type":"DEPENDS_ON","target":"lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43","evidenceIds":["e3"],"note":"The data to be kept are the data downloaded under Article 10(5)(a)(i), stated in that record."}]}
```

## lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43

- inputSha256: `80a7e16634ddc1efdc0628f58825c237a55798be46f11043e231192dfc8a32e5`
- dependencyDigests: `{"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380004": "ae4e1d16661a9c50968078be46eb8d57f57f19f5c3ceb87bdd7c33893c6779f5"}`
- passages: eu-driving-times-regulation-561-2006/p-ce5e81358f8ce5add6295ef0 (context), eu-driving-times-regulation-561-2006/p-bf7ee8031c289f85a3aba260 (cited), eu-driving-times-regulation-561-2006/p-148f87920c29d12a6b24b739 (cited), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (context), eu-driving-times-regulation-561-2006/p-d6d594c922620a5b29238f4c (cited), eu-driving-times-regulation-561-2006/p-345226454060e9557c296290 (context), eu-driving-times-regulation-561-2006/p-a694eb58040964469d49c634 (context), eu-tachograph-regulation-165-2014/p-46e1c27b037befa23a7c573e (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (cited), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (context), eu-tachograph-regulation-165-2014/p-04bc9560e46f9ed37d21638d (context), eu-tachograph-regulation-165-2014/p-7d16188b0e9457b6de9675bb (cited), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-95ff0c1e7397c9c4c9bb49df (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-964aff1263e691484fb53cf3 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-cdd2c8e75b666f73db082cec (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-f3699c950026c88ef09ff85b (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-f9a55a67f247228df73605c7 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-c26844da2320b0db863168bd (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-d32df367b4c59817aa3c709f (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-91ef9306fc5b68509d78631d (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-44e38440c95a93735c4bd24d (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-4e6b4b2d938f10192fbbf62d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43","kind":"obligation","title":"Regulation (EC) No 561/2006, Article 10(5)(a)(i): a transport undertaking must download the data from the vehicle unit and the driver card as often as the Member State prescribes, and more often where needed so that all activities carried out by or for it are downloaded","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"Een vervoersonderneming die gebruikmaakt van voertuigen die zijn uitgerust met een controleapparaat dat in overeenstemming is met bijlage I B van Verordening (EEG) nr. 3821/85 en die onder het toepassingsgebied en de bepalingen van deze verordening vallen:"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d6d594c922620a5b29238f4c","quote":"„vervoersonderneming”: een natuurlijke persoon, een rechtspersoon, een vereniging of een groep mensen zonder rechtspersoonlijkheid, met of zonder winstoogmerk, of een officiële instantie, met eigen rechtspersoonlijkheid of afhankelijk van een autoriteit met een rechtspersoonlijkheid, die zich bezighoudt met wegvervoer voor rekening van derden of voor eigen rekening;"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"zorgt ervoor dat alle relevante gegevens zo vaak als is voorgeschreven door de lidstaat, van de voertuigunit en de bestuurderskaart worden overgebracht. Tevens brengt de vervoersonderneming de relevante gegevens frequenter over om ervoor te zorgen dat alle door of voor die onderneming verrichte activiteiten worden overgebracht;"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-148f87920c29d12a6b24b739","quote":"in dit lid heeft „overbrengen” de betekenis die daaraan wordt toegekend in Verordening (EEG) nr. 3821/85, bijlage I B, hoofdstuk I, onder s);"},{"id":"e5","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ead12ac5d76b15863689d31b","quote":"Verordening (EEG) nr. 3821/85 wordt ingetrokken. Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening."},{"id":"e6","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-7d16188b0e9457b6de9675bb","quote":"„het downloaden” van een digitale tachograaf : het kopiëren, samen met een digitale handtekening, van (een gedeelte van) de gegevensbestanden die in het geheugen van de voertuigunit of in het geheugen van de tachograafkaart zijn geregistreerd, op voorwaarde dat dit proces geen opgeslagen gegevens wijzigt of vernietigt;"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e16","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e17","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e18","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e19","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"Bestuurders van voertuigen die ritten als bedoeld in artikel 462 uitvoeren:"},{"id":"e20","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"houden zich aan de voorschriften inzake rij- en werktijden, rusttijden, pauzes en het gebruik van tachografen overeenkomstig bijlage 31, deel B, afdelingen 2 tot en met 4."},{"id":"e21","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-f9a55a67f247228df73605c7","quote":"De uiterste termijn waarbinnen de relevante gegevens uit hoofde van punt i) van dit lid moeten worden gedownload, bedraagt 90 dagen voor gegevens van de voertuigunit en 28 dagen voor gegevens van de bestuurderskaart."},{"id":"e23","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"Op internationaal wegvervoer dat gedeeltelijk buiten het grondgebied van de Partijen plaatsvindt is voor de gehele rit, in plaats van lid 1, punt b), de Europese Overeenkomst nopens de arbeidsvoorwaarden voor de bemanningen van motorrijtuigen in het internationale vervoer over de weg (AETR), gedaan te Genève op 1 juli 1970, van toepassing."},{"id":"e24","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-148f87920c29d12a6b24b739","quote":"de uiterste termijn waarbinnen de relevante gegevens ingevolge alinea a), onder i), moeten worden overgebracht, kan door de Commissie worden vastgesteld volgens de raadplegingsprocedure van artikel 24, lid 2."},{"id":"e25","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."},{"id":"e26","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"Wanneer een bestuurder een in artikel 462 van deze overeenkomst bedoelde rit uitvoert, zijn de voorschriften van deze afdeling van toepassing op elk door die bestuurder verricht vervoer over de weg tussen de grondgebieden van de Partijen en tussen de lidstaten."},{"id":"e27","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"wanneer de maximaal toegestane massa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e28","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"met ingang van 1 juli 2026, waarbij de maximaal toegestane massa van de voertuigen, aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt."},{"id":"e29","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"Deze afdeling is niet van toepassing op vervoer door:"},{"id":"e30","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"voertuigen of een samenstel van voertuigen met een maximaal toegestane massa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e31","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e32","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e33","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-44e38440c95a93735c4bd24d","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e34","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-44e38440c95a93735c4bd24d","quote":"voertuigen met een maximaal toegestane massa, die van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuurt;"}],"actor":{"text":"The transport undertaking (Article 4(p)): a natural or legal person, an association or group without legal personality, whether profit-making or not, or an official body, that engages in road transport for third parties or on its own account. A company that carries its own goods is therefore included.","evidenceIds":["e1","e2"]},"action":{"text":"Must ensure that all relevant data are downloaded from the vehicle unit and the driver card as often as the Member State prescribes, and must download them more frequently where needed so that all activities carried out by or for the undertaking are downloaded.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The vehicles are fitted with recording equipment that complies with Annex I B of Regulation (EEC) No 3821/85 and fall within the scope of Regulation (EC) No 561/2006.","evidenceIds":["e1"]},{"text":"Downloading has the meaning of Annex I B, Chapter I, point (s), of Regulation (EEC) No 3821/85 (Article 10(5)(b)). References to that repealed regulation are read as references to Regulation (EU) No 165/2014, which defines downloading as copying, with a digital signature, some or all of the data files recorded in the vehicle unit or on the tachograph card, without altering or destroying stored data.","evidenceIds":["e4","e5","e6"]},{"text":"The transport falls within the Regulation (Article 2): carriage of goods with a maximum permissible mass of the vehicles, including any trailer or semi-trailer, of more than 3.5 tonnes; from 1 July 2026 also carriage of goods in international transport or cabotage with a maximum permissible mass, including any trailer or semi-trailer, of more than 2.5 tonnes; or carriage of passengers by vehicles constructed or permanently adapted, and intended, to carry more than nine persons including the driver. The transport takes place exclusively within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"The Regulation does not apply to the transport listed in Article 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]},{"text":"For goods journeys between the EU and the United Kingdom under Article 462 of the EU-UK Trade and Cooperation Agreement, drivers comply with Annex 31, Part B, Sections 2 to 4 of that Agreement (Article 465(1)(b)). Section 2, Article 7(5), has its own download duty, with a maximum period of 90 days for vehicle unit data and 28 days for driver card data. When a driver makes such a journey, Section 2 applies to all road transport by that driver between the territories of the Parties and between Member States (Section 2, Article 1(2)). It applies where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes or, from 1 July 2026, more than 2.5 tonnes (Article 1(3)). It does not apply to the transport listed in Article 1(4), points (a) to (i). Examples: point (a), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points of Article 1(4) are not restated. Where the international transport takes place partly outside the territory of the Parties, the AETR applies for the whole journey instead of point (b) (Article 465(2)).","evidenceIds":["e19","e20","e21","e26","e27","e28","e29","e30","e31","e32","e33","e34","e23"]}],"timing":[{"text":"The Member State sets how often the data are downloaded; Article 10(5) gives no interval itself.","evidenceIds":["e3"]},{"text":"The Commission may set the maximum period within which the data must be downloaded (Article 10(5)(c)).","evidenceIds":["e24"]},{"text":"Article 10(5) has been in force since 1 May 2006 (Article 29).","evidenceIds":["e25"]}],"limitations":["The Belgian periods are national law with their own start date, 24 October 2016, and are stated in lk-9f12cc85-8f29-4758-a940-354cd7e382da (Article 34 of the Royal Decree of 17 October 2016). The start date of 1 May 2006 in this record is that of Article 10(5) only and says nothing about Belgian periods.","UNKNOWN: which Member State's frequency an undertaking follows. Article 10(5) says \"the Member State\" without naming the link, such as the place of establishment, the registration of the vehicle or the place of transport.","UNKNOWN: whether the Commission has set a maximum period under Article 10(5)(c), and which. No such act is archived. The archived EU-UK Agreement, when it adapts the technical annex for digital tachographs, replaces references to Commission Regulation (EU) No 581/2010 by references to Section 2, Article 7(5), of that Agreement. This suggests that the regulation deals with this period, but it is not archived and was not read. The 90 and 28 days of the Agreement are not presented here as the EU limit.","Article 10(5) does not define \"relevant data\".","The original definition in Annex I B, Chapter I, point (s), is not archived. Reading it through Article 47 as the definition in Regulation (EU) No 165/2014 is an inference. Article 10 still cites Regulation (EEC) No 3821/85. Article 47 of Regulation (EU) No 165/2014 repeals that regulation and reads references to it as references to Regulation (EU) No 165/2014.","Article 10(5) names only recording equipment that complies with Annex I B of Regulation (EEC) No 3821/85. Whether it also covers smart tachographs under Annex I C of Implementing Regulation (EU) 2016/799 is not stated in Article 10 and is not decided here; that regulation was not read.","Keeping the downloaded data and giving access to them is recorded in lk-17bf4d0a-88da-48ed-ad26-c312a806d757; the driver's right to a copy in lk-f9011f22-d116-4de8-b33a-c13dc73441b7.","Article 10 is not among the articles named in Article 13(1) (exceptions to Articles 5 to 9) and Article 14(1) (exceptions to Articles 6 to 9). Article 14(2), on urgent temporary exceptions of at most 30 days, names no articles, and Article 13(3) allows, with Commission approval, limited exceptions to the Regulation for defined areas with fewer than five inhabitants per square kilometre. Whether Belgium has made an exception under either is not in the archived texts: UNKNOWN.","Not covered here: the Belgian rule on vehicles in which no tachograph need be installed or used (Article 3 of the Royal Decree of 17 October 2016, tachograph-royal-decree-2016, p-d0077e18884318120fe35c05). It is stated in lk-9f12cc85-8f29-4758-a940-354cd7e382da.","For international transport partly outside the areas of Article 2(2) the AETR applies instead of the Regulation (Article 2(3), see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003). The text of the AETR is not archived, so whether it has the same rule is UNKNOWN.","Belgian penalties: Article 46 of the Royal Decree of 17 October 2016 (tachograph-royal-decree-2016, p-e006d586def825064bcfef69) refers for infringements of the Regulation to Articles 2 and 2bis of the Act of 18 February 1969 or Articles 4 and 4bis of the Act of 21 June 1985. Neither Act is archived, so the penalties are UNKNOWN.","Read in the archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024, which is not the authentic text. That is a consolidation date, not a date of application; later amendments are not archived and stay unknown. The English wording is a translation. Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2006-05-01","note":"Entry into force of Article 10(5) (Article 29).","evidenceIds":["e25"]},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d6c4625b-d196-4969-9282-5411e4ce8cae","evidenceIds":["e1","e3"],"note":"Successor for the duty in the Regulation."},{"type":"DEPENDS_ON","target":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380004","evidenceIds":["e4","e5","e6"],"note":"That record states what downloading means in Regulation (EU) No 165/2014, to which references to the repealed Regulation (EEC) No 3821/85 now point."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-driving-times-regulation-561-2006 p-ce5e81358f8ce5add6295ef0 (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 9 bis
Uiterlijk 31 december 2025 stelt de Commissie een verslag op met een beoordeling van het gebruik van autonome rijsystemen in de lidstaten. In dat verslag wordt bijzondere aandacht besteed aan de mogelijke gevolgen van deze systemen voor de rij- en rusttijden, en dient zij dit in bij het Europees Parlement en de Raad. Dat verslag gaat zo nodig vergezeld van een wetgevingsvoorstel ter wijziging van deze verordening.
▼B
HOOFDSTUK III
AANSPRAKELIJHEID VAN DE VERVOERSONDERNEMING
```

### eu-driving-times-regulation-561-2006 p-bf7ee8031c289f85a3aba260 (cited by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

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

### eu-driving-times-regulation-561-2006 p-148f87920c29d12a6b24b739 (cited by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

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

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-d32df367b4c59817aa3c709f (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
5.2.2.
het moet voor de bevoegde instanties mogelĳk zĳn om bevoegde personen de opleidingscursussen van de erkende centra te laten bĳwonen, en zĳ moeten het recht hebben om er controle uit te oefenen op de ingezette middelen en het goede verloop van de opleidingen en de examens;
5.2.3.
de goedkeuring kan worden ingetrokken of geschorst, indien niet aan de voorwaarden ter zake wordt voldaan.
Het erkende centrum moet garanderen dat de instructeurs goed bekend zĳn met de meest recente ontwikkelingen in de beroepsopleidingsvoorschriften en -eisen. De instructeurs moeten in het kader van een specifieke selectieprocedure aantonen dat zĳ didactisch en pedagogisch onderlegd zĳn. Wat het praktĳkgedeelte van de opleiding betreft, moeten de instructeurs aantonen dat zĳ ervaring als beroepsbestuurders of een analoge ervaring als bestuurder hebben, zoals die van instructeurs die les geven in het besturen van zware vrachtwagens.
Het lesprogramma moet worden opgesteld overeenkomstig de goedkeuring, op basis van de op de lĳst in afdeling 1 genoemde onderwerpen.
Aanhangsel 31-B-1-2
IN DEEL B, AFDELING 1, ARTIKEL 9, VAN DEZE BIJLAGE BEDOELD MODEL VAN DE KWALIFICATIEKAART BESTUURDER
AFDELING 2
RIJTIJDEN, ONDERBREKINGEN EN RUSTTIJDEN
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-91ef9306fc5b68509d78631d (cited by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 1
Werkingssfeer
1.
Deze afdeling bevat de in artikel 465, lid 1, punt b), van deze overeenkomst bedoelde voorschriften inzake rijtijden, onderbrekingen en rusttijden voor bestuurders die ritten uitvoeren als bedoeld in artikel 462 van deze overeenkomst.
2.
Wanneer een bestuurder een in artikel 462 van deze overeenkomst bedoelde rit uitvoert, zijn de voorschriften van deze afdeling van toepassing op elk door die bestuurder verricht vervoer over de weg tussen de grondgebieden van de Partijen en tussen de lidstaten.
3.
Deze afdeling is van toepassing:
a)
wanneer de maximaal toegestane massa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of
b)
met ingang van 1 juli 2026, waarbij de maximaal toegestane massa van de voertuigen, aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt.
4.
Deze afdeling is niet van toepassing op vervoer door:
a)
voertuigen of een samenstel van voertuigen met een maximaal toegestane massa van niet meer dan 7,5 ton die gebruikt worden voor:
i)
het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of
ii)
het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-44e38440c95a93735c4bd24d (cited by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;
b)
voertuigen met een toegelaten maximumsnelheid van ten hoogste 40 km/u;
c)
voertuigen van, of zonder bestuurder gehuurd door, de strijdkrachten, civiele bescherming, brandweer en korpsen voor de handhaving van de openbare orde voor zover het vervoer plaatsvindt in het kader van de taak waarmee die organen zijn belast en onder hun controle valt;
d)
voertuigen die gebruikt worden in noodsituaties of voor reddingsoperaties;
e)
speciaal voor medische doeleinden gebruikte voertuigen;
f)
voertuigen die speciaal zijn uitgerust voor reparaties en wegslepen, binnen een straal van 100 km rond hun standplaats;
g)
voertuigen die op de weg worden getest in verband met technische verbeteringen, reparatie of onderhoud, en nieuwe of omgebouwde voertuigen die nog niet in het verkeer zijn gebracht;
h)
voertuigen met een maximaal toegestane massa, die van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuurt;
i)
commerciële voertuigen die volgens de wetgeving van de lidstaat waar ermee wordt gereden een historisch statuut hebben, en die voor niet-commercieel goederenvervoer worden gebruikt.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-4e6b4b2d938f10192fbbf62d (context by lk-17bf4d0a-88da-48ed-ad26-c312a806d757, lk-e91a21a7-f1e8-4b49-9579-7a76dd755f43)

```text
Artikel 2
Definities
Voor de toepassing van deze afdeling wordt verstaan onder:
a)
"wegvervoer": elke verplaatsing die geheel of gedeeltelijk over voor openbaar gebruik toegankelijke wegen plaatsvindt, in lege of beladen toestand;
b)
"onderbreking": elke periode waarin de bestuurder niet mag rijden en ook geen andere werkzaamheden mag verrichten en die uitsluitend dient om te rusten;
c)
"andere werkzaamheden": alle activiteiten die worden gedefinieerd als arbeidstijd in deel B, afdeling 3, artikel 2, lid 1, punt a), behalve "rijden", met inbegrip van alle werkzaamheden voor dezelfde of voor een andere werkgever in of buiten de vervoerssector;
d)
"rust": iedere ononderbroken periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken;
e)
"dagelijkse rusttijd": de dagelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een "normale dagelijkse rusttijd" en een "verkorte dagelijkse rusttijd" omvat:
i)
"normale dagelijkse rusttijd": een periode van rust van ten minste elf uur, die kan worden opgesplitst in twee perioden, waarvan de eerste ten minste drie ononderbroken uren bedraagt en de tweede ten minste negen ononderbroken uren bedraagt; en
ii)
"verkorte dagelijkse rusttijd": een periode van rust van ten minste negen uur maar minder dan elf uur;
f)
"wekelijkse rusttijd": een wekelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een "normale wekelijkse rusttijd" en een "verkorte wekelijkse rusttijd" omvat:
i)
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

