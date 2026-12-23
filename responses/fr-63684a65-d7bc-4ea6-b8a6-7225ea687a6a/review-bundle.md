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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 }
]
```

## lk-07fa74d0-855f-454c-8f7d-be38f9dea8db

- inputSha256: `c38b66672f4641be29387aea8d4eaa6bacf807e1767d387aaca1a4945f754d38`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-c6811e36d20ff58989a2dc30 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-07eb2ebb82cb67391885fc34 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ee1947cf76b3130ca81e50d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-07fa74d0-855f-454c-8f7d-be38f9dea8db","kind":"obligation","title":"Flemish traffic regulation art. 55 (from 1 June 2027): signalling works on the public road is the duty of whoever carries out the works; priority, prohibition, mandatory, stopping and parking signs or temporary lane markings may only be placed with the authorisation of the Flemish minister or delegate (motorways) or the mayor or delegate (other public roads), the authorisation always names the signs used, and the executor removes them as soon as the works end","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;"},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn be�indigd."}],"actor":{"text":"Whoever carries out works on the public road in the Flemish Region (contractor or other executor).","evidenceIds":["e1"]},"action":{"text":"Signals the works; places priority, prohibition, mandatory, stopping and parking signs or temporary lane markings only with the required authorisation, and removes them as soon as the works end.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Authorisation from the Flemish minister for mobility and transport or the minister's delegate on a motorway, and from the mayor or the mayor's delegate on any other public road.","evidenceIds":["e3","e4"]},{"text":"The authorisation always specifies the signs to be used.","evidenceIds":["e5"]}],"timing":[{"text":"Signs placed under the authorisation are removed as soon as the works have ended.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Art. 52 (passage p-57ae1811c145dda158379e08) lets the two Flemish ministers jointly set the minimum dimensions and special placement conditions of traffic signs and the way works and obstructions are signalled; it is a delegation to the ministers, not a condition of the art. 55 duty, and is not claimed here. Their joint decree is not archived; whether the ministerial decree of 7 May 1999 continues to apply in Flanders is unknown (see REG-21d350fa).","Art. 55 does not say that the authorisation must be kept on site; this proposition claims no such duty.","Flie could keep, per site, the authorisation reference, the signs it names and the date they were removed as the company's own record; it should not decide whether an authorisation is needed.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","LR5 improvement 2026-12-23: following the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026), the art. 52 delegation was moved from the conditions to a limitation (it does not condition the executor's art. 55 duty) and its two quotations were removed; the art. 55 duty is unchanged.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769

- inputSha256: `ea29e37dce5725842c7a573578e137f753e6aa82b4466dacc4d6c67bbdaccb27`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-964338148644d1b38ef50ff6 (context), flemish-single-desk-premiums-decree-2022-02-04/p-6f4848c2cc4d55170fd4bb4f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-37b28655a808fcbd443e7d0f (context), flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769","kind":"obligation","title":"Flemish single-desk premiums decree of 4 February 2022, art. 3, read with art. 1 (Justel text updated to 20 June 2025): requests for the Flemish renovation allowance (Housing Code decision Book 5, Part 5, Title 3, ch. 1) and the energy premiums of Energy Decision art. 6.4.1/6 can be filed at the single desk from 1 September 2025 with an electronic form and contain among others a detailed list of the works, copies of the invoices and a certificate from the contractor on the works carried out; on simple request the applicant shows the approved plans and the planning permit dated before the works started, and further supporting evidence","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6f4848c2cc4d55170fd4bb4f","quote":"wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"2� een gedetailleerde opsomming van de uitgevoerde werkzaamheden;\n3� een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;\n4� een attest van de aannemer over de uitgevoerde werkzaamheden;"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan."}],"actor":{"text":"The applicant for a Flemish renovation allowance or energy premium (resident, landlord or investor).","evidenceIds":["e3"]},"action":{"text":"Files the request electronically through the single desk with the listed documents, including the contractor's certificate on the works carried out.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The requests are those for the allowance and premiums listed in art. 1, for which art. 1 sets up the single desk.","evidenceIds":["e1"]},{"text":"On simple request the applicant shows the approved plans and planning permit dated before the works, and further evidence of the works.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The archived consolidated text says requests can be filed from 1 September 2025, a date inserted by BVR 2025-05-23/10; the original start date was not read.","evidenceIds":["e3"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…). The extraction replaces symbols such as § and ° with U+FFFD.","Arts. 1 to 3 are read in the archived Justel consolidation with text updates to 20 June 2025 (art. 3 last amended by BVR 2025-05-23/10, in force 1 July 2025); no later consolidation of this decree is archived, so whether arts. 1 to 3 changed after 20 June 2025 is unknown. The other articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current versions of those decisions were not read here.","Art. 2 (passage p-37b28655a808fcbd443e7d0f) allocates tasks within the single desk: Wonen in Vlaanderen and VEKA handle and process the requests, the electricity distribution system operators or their operating company also take part in handling and processing them, pay out the allowances and premiums and recover wrongly paid ones, and VEKA supervises the operators' tasks (amended by BVR 2023-12-08/12 and BVR 2024-05-03/42). These roles bind the agencies and operators, not the applicant, and are not claimed here.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","For a contractor, the practical point is that clients will ask for a certificate on the works carried out, in a form approved by the agencies (art. 3, last paragraph, not quoted); the form itself was not read.","LR5 improvement 2026-12-23: following the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026), the record is limited to the applicant's filing rule of art. 3 (with art. 1 for which requests are meant); the institutional task allocation of art. 2, which is not a condition of the applicant's duty, moved to a limitation with the operators' part in handling requests added, and the currency note now refers to the 20 June 2025 consolidation.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-727cf6b8-b0e5-4268-8fee-77964b08b099

- inputSha256: `9a36862665ced175705dbbad0e46eec06ac27fcbf9370a02bd110728eec5e9a2`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-c00a75c77bfe7fca58bfa324 (context), flemish-rainwater-decree-2023/p-b9bb62197a1b895e2d3ed92c (cited), flemish-rainwater-decree-2023/p-18a7fac83783015e8050afec (context), flemish-rainwater-decree-2023/p-0df3d7900a5b86d2279d7853 (context), flemish-rainwater-decree-2023/p-80ac819dd79e2985fc3d1a7e (cited), flemish-rainwater-decree-2023/p-71f295c02bdfd03acc21c734 (context), flemish-rainwater-decree-2023/p-e230f7c7fa07d865dd073e3a (cited), flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-727cf6b8-b0e5-4268-8fee-77964b08b099","kind":"obligation","title":"Flemish rainwater regulation 2023 art. 10 (version from 2 October 2023): part or all of the roofs of the building concerned, including existing roofs not yet connected, are connected to the rainwater tank, infiltration or buffer facility, and part or all of the paving, including existing paving, to the infiltration or buffer facility, at least for the counted drained surface, unless this needs additional pipes under or through existing buildings or other regulation forbids it","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-b9bb62197a1b895e2d3ed92c","quote":"Een deel van of alle daken van de overdekte constructie of het gebouw in kwestie, met inbegrip van de bestaande daken, voor zover deze nog niet zijn aangesloten, worden op de hemelwaterput, de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de daken, berekend overeenkomstig artikel 8, §2, 2°."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-b9bb62197a1b895e2d3ed92c","quote":"Een deel van of alle verhardingen, met inbegrip van de bestaande verhardingen, voor zover deze nog niet zijn aangesloten, worden op de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de verhardingen, berekend overeenkomstig artikel 8, §2, 1°."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-80ac819dd79e2985fc3d1a7e","quote":"Voor de delen van het dakoppervlak die voorzien zijn van een groendak, is de aansluiting op een hemelwaterput niet verplicht."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-e230f7c7fa07d865dd073e3a","quote":"Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is."}],"actor":{"text":"Whoever carries out the acts of art. 4 and installs the rainwater facilities.","evidenceIds":["e1","e2"]},"action":{"text":"Connects roofs to the rainwater tank, infiltration or buffer facility and paving to the infiltration or buffer facility, including existing roofs and paving not yet connected.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Not where additional pipes under or through existing buildings would be needed, or where other regulation forbids the connection.","evidenceIds":["e1","e2"]},{"text":"Roof parts fitted with a green roof need not be connected to a rainwater tank (art. 7 § 5); that paragraph speaks only of the tank, not of the infiltration or buffer facility.","evidenceIds":["e3"]},{"text":"On a reasoned request of the permit applicant, the authority competent under art. 15 or 52 of the environmental permit decree of 25 April 2014 may, when assessing the permit application, allow exceptions to the obligations of the regulation where specific reasons relating to the possibilities of use, legal requirements or local site characteristics justify or require it (art. 12).","evidenceIds":["e4"]}],"quantities":[{"text":"The connected part is at least as large as the counted drained surface of the roofs (art. 8 § 2, 2°) and of the paving (art. 8 § 2, 1°).","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The obligations apply to the acts listed in art. 4 (building, rebuilding, extending or converting covered constructions with drainage works, laying or relaying paving, new drainage) unless rainwater infiltrates naturally on own land; the decree addresses the permit applicant and builder, and whether a contractor's own works trigger it was not assessed.","Art. 11 (passage p-18a7fac83783015e8050afec) allows the regulation's obligations to be met by separate or collective facilities for several covered constructions or pavings, to be shown in the permit application; it is an alternative way to comply and is not restated here.","LR5 improvement 2026-12-23: following the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026), the art. 12 permit-authority exception was added (quote e4) and the art. 11 collective-facility alternative noted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-827f6d2e-8ad9-45f7-b71c-033530861c5d

- inputSha256: `10581bca16c4412997c83cb8a213d97ccb0a9295509b7a58614d4c2a7932c838`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-1d9be1dc2daecbd80806940c (context), flemish-rainwater-decree-2023/p-1e8423ac283d9964237eb30a (cited), flemish-rainwater-decree-2023/p-eadbb54f4e2b1e31f758349d (cited), flemish-rainwater-decree-2023/p-c0dde57d3fb24129a823557f (cited), flemish-rainwater-decree-2023/p-50078d8aa3150b14ad0ac494 (cited), flemish-rainwater-decree-2023/p-c00a75c77bfe7fca58bfa324 (context), flemish-rainwater-decree-2023/p-8281c20143db477b170b1bb9 (context), flemish-rainwater-decree-2023/p-d4734a86157a8be54a1371b6 (cited), flemish-rainwater-decree-2023/p-18a7fac83783015e8050afec (context), flemish-rainwater-decree-2023/p-e230f7c7fa07d865dd073e3a (cited), flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-827f6d2e-8ad9-45f7-b71c-033530861c5d","kind":"obligation","title":"Flemish rainwater regulation 2023 art. 8 §§ 3-6 (version from 2 October 2023): infiltration facilities are built above ground unless the applicant shows with reasons that underground construction is unavoidable; the infiltration surface is at least 8% of the counted drained surface and the buffer volume at least 33 litres per m²; above 1000 m² of drained surface and a depth over 50 cm the permit application shows with a groundwater level measurement and at least three infiltration tests that the design is justified; volumes are measured between the lowest outlet and the average highest groundwater level; the emergency overflow lies less than 30 cm below ground level","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1e8423ac283d9964237eb30a","quote":"Infiltratievoorzieningen worden bovengronds aangelegd, tenzij de vergunningsaanvrager gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-eadbb54f4e2b1e31f758349d","quote":"De infiltratieoppervlakte van de infiltratievoorziening bedraagt minimaal 8% van de in rekening te brengen afwaterende oppervlakte, vermeld in paragraaf 2. Het buffervolume van de infiltratievoorziening bedraagt minimaal 33 liter per vierkante meter in rekening te brengen afwaterende oppervlakte als vermeld in paragraaf 2."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-eadbb54f4e2b1e31f758349d","quote":"Als de in rekening te brengen en aan te sluiten afwaterende oppervlakte vermeld in paragraaf 2, groter is dan 1.000 vierkante meter, en de infiltratievoorziening dieper dan 50 centimeter is, wordt in de vergunningsaanvraag aan de hand van een grondwaterpeilmeting en minstens drie infiltratieproeven aangetoond dat de wijze van aanleg verantwoord is."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c0dde57d3fb24129a823557f","quote":"Het infiltratievolume en de infiltratieoppervlakte van de infiltratievoorziening worden bepaald tussen de laagst gelegen afvoer en de gemiddelde hoogste grondwaterstand of de bodem van de infiltratievoorziening als die zich boven de gemiddelde hoogste grondwaterstand bevindt. Tot op een diepte van 50 centimeter wordt geacht dat de bodem boven de gemiddelde hoogste grondwaterstand gelegen is, tenzij uit de meting vermeld in paragraaf 4 dit anders blijkt te zijn."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-50078d8aa3150b14ad0ac494","quote":"De noodoverlaat van infiltratievoorzieningen wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik. De noodoverlaat bevindt zich op minder dan 30 centimeter onder het maaiveld."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-d4734a86157a8be54a1371b6","quote":"Als handelingen, vermeld in artikel 4, verricht worden, wordt in een of meerdere infiltratievoorzieningen voorzien volgens de bepalingen van dit besluit, behalve als de kadastrale percelen in kwestie die tot een eigendom behoren, samen kleiner dan 120 vierkante meter zijn."},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-e230f7c7fa07d865dd073e3a","quote":"Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is."}],"actor":{"text":"The permit applicant and whoever designs and builds the infiltration facility.","evidenceIds":["e1","e3"]},"action":{"text":"Builds the infiltration facility above ground with at least the minimum infiltration surface and buffer volume, and places the emergency overflow less than 30 cm below ground level.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"An infiltration facility is required where acts listed in art. 4 are carried out (art. 8, § 1).","evidenceIds":["e6"]},{"text":"Above 1000 m² of counted and connected drained surface and a facility deeper than 50 cm, the permit application must justify the design with a groundwater level measurement and at least three infiltration tests.","evidenceIds":["e3"]},{"text":"The emergency overflow is built in accordance with VLAREM II art. 6.2.2.1.2, § 4, except the duty of use.","evidenceIds":["e5"]}],"exceptions":[{"text":"Underground construction only if the applicant shows with reasons that it is unavoidable.","evidenceIds":["e1"]},{"text":"No infiltration facility is required where the cadastral parcels concerned that belong to one property together measure less than 120 m² (art. 8, § 1).","evidenceIds":["e6"]},{"text":"On a reasoned request of the permit applicant, the authority competent under art. 15 or 52 of the environmental permit decree of 25 April 2014 may, when assessing the permit application, allow exceptions to the obligations of the regulation where specific reasons relating to the possibilities of use, legal requirements or local site characteristics justify or require it (art. 12).","evidenceIds":["e7"]}],"quantities":[{"text":"Infiltration surface at least 8% and buffer volume at least 33 l/m² of the counted drained surface.","evidenceIds":["e2"]},{"text":"Volume and surface counted between the lowest outlet and the average highest groundwater level (or the bottom of the facility if higher); up to 50 cm depth the bottom is presumed above that level unless the measurement shows otherwise.","evidenceIds":["e4"]},{"text":"Overflow less than 30 cm below ground level.","evidenceIds":["e5"]},{"text":"No infiltration facility below 120 m² of cadastral parcels of one property.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The obligations apply to the acts listed in art. 4 (building, rebuilding, extending or converting covered constructions with drainage works, laying or relaying paving, new drainage) unless rainwater infiltrates naturally on own land; the decree addresses the permit applicant and builder, and whether a contractor's own works trigger it was not assessed.","VLAREM II art. 6.2.2.1.2 § 4 was not re-read for this proposition.","Where the site team builds the facility, a site checklist could hold the measured dimensions and overflow depth as the company's own record; Flie should not decide whether underground construction was justified.","LR5 improvement 2026-12-23: following the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026), the art. 8, § 1, trigger and its 120 m² exception (also recorded in lk-67c68819-9177-47c4-a7f1-f42e255d3157) and the art. 12 permit-authority exception were added (quotes e6, e7), and the VLAREM II overflow reference moved from the exceptions to the conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce

- inputSha256: `356159f0c7b1e6ee94b12f8d247230e933d489c037d8deb1b2326f772993f9a2`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-9821ac0879adc3b2676e99bd (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-76aea3365bdd8ad7183fccf9 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-12346bfad00a80e84e5d5947 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-2a64b06cce5c7f02009f9a9b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce","kind":"amendment","title":"Omgevingshandhavingsbesluit arts. 20 and 25, 3°: art. 20 repeals six instruments, among them the decree of 28 April 2000 on the administrative fine for breaching a stop order (stakingsbevel), the Milieuhandhavingsbesluit of 12 December 2008 implementing title XVI DABM and the Handhavingsbesluit Ruimtelijke Ordening of 9 February 2018; art. 20 sets no date of its own and takes effect with the decree on 1 April 2026 under art. 25, 3° (art. 18 from the day after publication in the Belgian Official Gazette)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;\n2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-12346bfad00a80e84e5d5947","versionStart":"2025-07-29","quote":"ART 18. (vanaf 2025-07-29)"}],"actor":{"text":"The Flemish Government.","evidenceIds":["e3"]},"action":{"text":"Repeals, with effect from the decree's entry into force on 1 April 2026, the instruments listed in art. 20, including the decree on the administrative fine for breaching a stop order, the Milieuhandhavingsbesluit and the Handhavingsbesluit Ruimtelijke Ordening.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"The repeals take effect on 1 April 2026, when the decree enters into force under art. 25, 3° (art. 25, 1° and 2° bring other instruments into force on the same date; see the limitations); art. 18 (allocation of enforcement proceeds to municipalities) from the day after publication, shown in Codex as 29 July 2025.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Stop orders on construction sites and fines for ignoring them now follow the Kaderdecreet (security measures, lk-d8904653; penalties, lk-ecf981d1) and the amended Spatial Planning Code, not the repealed 2000 decree; the replacement rules for spatial planning were not researched here.","Facts before 1 April 2026 may still be handled under transitional rules of the Kaderdecreet (lk-0b6f571f); not re-examined.","Points 3°, 5° and 6° of art. 20 (High Council members' fees; ministerial model forms for spatial-planning settlements and restoration certificates) were read and not restated.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Art. 25, 1° and 2° bring other instruments into force on the same date: chapters 2 to 10, 12 to 14, 16 to 22, 24, 28 and 29 of the decree of 26 April 2024 implementing the Kaderdecreet Vlaamse Handhaving in sectoral decrees (e5), and art. 57ter of the decree of 21 October 1997 on nature conservation (inserted by the decree of 26 April 2019). These commencements of other instruments are not claims of this record.","The decree's own transitional articles accompanying the repeals were read and are not restated: art. 21 (until the Vlaamse herstelraad is composed under art. 16 § 4, its powers are exercised by the Hoge Raad voor de Handhavingsuitvoering, members' mandates extended at most until 1 April 2027), art. 22 (the omgevingshandhavingsprogramma of 16 December 2022 is equated with an enforcement programme and continues until replaced, in so far as not contrary to Flemish rules or the art. 19 policy lines), art. 23 (institutions recognised and training begun under the repealed decree of 12 December 2008 are equated; the equation of institutions lapses on 31 December 2027 unless approved amended curricula exist) and art. 24 (reading of art. 6 § 5 until 8 April 2026).","Arts. 20 and 25 have one archived version each (from 1 April 2026); the authentic Belgian Official Gazette text and corrections were not verified. Nothing here states how facts before 1 April 2026 are dealt with.","LR5 improvement 2026-12-23: limitations now name art. 25, 2° and the transitional arts. 21 to 24; the text of the claims is unchanged. Reviewers asked to split the commencement (art. 25) from the repeals (art. 20); that split was not made in this improvement and remains open.","LR5 improvement 2026-12-23: after blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-8b87a5b6375810d5dfcfca4e), the action no longer states the commencement of the decree of 26 April 2024 (art. 25, 1°), which is now in a limitation with art. 25, 2°, and the title says that the three named decrees are among the six instruments repealed by art. 20. The record now states one legal effect, the repeal under art. 20, with the date on which it takes effect under art. 25, 3°; it is not split further, because art. 20 has no date of its own and repeals all six instruments by one provision at one time.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa

- inputSha256: `3aae251732ed678aebe5da957176a82be7be875392e733f785e694839a43f37c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (context), flemish-vlarem-ii-1995/p-4c038979db98f02370a19dbc (cited), flemish-vlarem-ii-1995/p-8cc892f45fc83f89f3ac4353 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa","kind":"obligation","title":"VLAREM II art. 6.5.2.2 (private heating-oil storage, above-ground tanks, version from 1 January 2025): tanks are placed in or above a bund, except double-walled tanks and prefabricated constructions of art. 6.5.2.1 with a permanent leak-detection system meeting annex 5.17.3; the bund contains only the tank and its fittings, only operating pipes pass through it and only above the level reached when it holds the tanks' full nominal capacity, rainwater is removed regularly without pollution, and the bund must always be able to hold the tanks' total maximum content; by art. 6.5.7.1 the chapter's construction and installation methods do not apply to existing tanks first filled before 1 August 1995, but a replacement tank must comply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"ART. 6.5.2.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"De houders dienen in of boven een inkuiping geplaatst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"Dubbelwandige houders en prefabconstructies als vermeld in artikel 6.5.2.1., dienen niet in of boven een inkuiping geplaatst mits ze uitgerust zijn met een permanent lekdetectiesysteem. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"Een inkuiping mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houder mogen door de inkuiping gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de inkuiping gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"Indien zich hemelwater in de inkuiping kan bevinden dienen de nodige maatregelen getroffen om dit regelmatig te verwijderen zonder vervuiling van het milieu. Ongeacht de hoeveelheid water die zich eventueel in de inkuiping bevindt, moet deze steeds de totale maximale inhoud van de erin geplaatste houders kunnen opvangen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."}],"actor":{"text":"Owner or user of a private above-ground heating-oil storage installation, and its installer.","evidenceIds":["e2","e6"]},"action":{"text":"Places the tanks in or above a bund that contains only the tank and fittings and can always hold the total maximum content of the tanks in it.","evidenceIds":["e2","e4","e5"]},"conditions":[{"text":"Only the pipes needed to operate the tank may pass through the bund, above the level reached if the bund held the tanks' total nominal content.","evidenceIds":["e4"]},{"text":"Rainwater that can collect in the bund is removed regularly without polluting the environment.","evidenceIds":["e5"]}],"exceptions":[{"text":"Double-walled tanks and prefabricated constructions referred to in art. 6.5.2.1 need no bund if they have a permanent leak-detection system meeting annex 5.17.3.","evidenceIds":["e3"]},{"text":"Art. 6.5.7.1 (version from 1 January 2025): tanks first filled before 1 August 1995 are existing tanks, to which the chapter's provisions on prohibition and distance rules and on construction and installation methods do not apply; when an existing tank is replaced, the new tank must meet the chapter's rules except the prohibition and distance rules. Reading the bund rule of art. 6.5.2.2 as an installation method is this record's reading; the article does not name it so.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.5.2.2 is shown in the version 'vanaf 2025-01-01', the only version of this provision in the archived text. Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 6.5.1.1, 6.5.2.2 and 6.5.7.1 (from 1 January 2025) and art. 6.5.2.1 (from 20 September 2013) with an open end date and no later or future version (table of contents, p-d947a77fef4f29dffe75fa28, p-2017aed61506e6027dc736dd and p-59d3933244af80437ad06d9b), and its text of those articles is identical to the archived copy quoted here. A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","The admissible above-ground tank types (art. 6.5.2.1) are covered by lk-910f502f-5d67-4930-a03c-85dcdc6a481b.","The rules on existing tanks (arts. 6.5.7.1 and 6.5.7.2) are also stated in lk-5eb64146-ae50-4668-8dc3-f6dac509f450, which has no typed link to this record and was not edited here.","LR5 improvement 2026-12-23: after a blind Opus initial review (claude-w25-rev-b f1), added the existing-tank exception of art. 6.5.7.1 with quotations and updated the force note to the Codex copy of 13 December 2026 (claude-w25-rev-a f1).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a055e6b9-683b-4583-9f2b-67a887388519

- inputSha256: `41ff8e428a0543b896d6903efc27fce79a008df064a45c35d4a3e5aa0bf3995f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), flemish-vlarem-ii-1995/p-32a956e5f9a96d92793b5555 (cited), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a055e6b9-683b-4583-9f2b-67a887388519","kind":"exception","title":"VLAREM II annex 1, classification list, rubric 1.2 (version from 3 November 2026): a store of more than 5000 kg of bitumen (aardpek), tar, asphalt, pitch and similar substances is a class 2 installation with VLAREBO letter A; temporary storage on a building site (bouwplaats) is not classified","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A"}],"actor":{"text":"The operator of a store of bitumen (aardpek), tar, asphalt, pitch or similar substances.","evidenceIds":["e3"]},"action":{"text":"Treats a store of more than 5000 kg of such substances as a class 2 installation (VLAREBO A), but temporary storage on a building site as not classified.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The stored quantity exceeds 5000 kg.","evidenceIds":["e3"]}],"exceptions":[{"text":"Temporary storage on a building site is not classified.","evidenceIds":["e3"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 5000 kg.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)'. Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists the annex 1 block 'Rubriek 1 tot 2.3.4.1.' (from 3 November 2026) with an open end date and no later or future version (table of contents, p-163d5435da6cc55abca26505), and its row for rubric 1.2 is identical to the archived copy quoted here. A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","Road-works and roofing contractors that store such substances at a yard are typical operators; the rubric classifies the store whoever operates it.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","'Temporary' is not defined in this rubric; the DABM definition of temporary installations linked to a construction site (at most one year, lk-52700450-…) may guide it but its application here was not verified.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","LR5 improvement 2026-12-23: after a blind Opus initial review (claude-w25-rev-a f1 and f2), the actor is now the operator of the store, with contractors kept as an example, and the force note was updated to the Codex copy of 13 December 2026.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07

- inputSha256: `dbacd85d53ca0a01c063734c68026d99c923f95c6246a126896a1c21323fdce4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cd4d0620b084098af773fd9c (context), flemish-vlarem-ii-1995/p-a259ad0f5685d821a2f4d40b (cited), flemish-vlarem-ii-1995/p-9817acd3612c8f5e50231748 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (cited), flemish-vlarem-ii-1995/p-4c038979db98f02370a19dbc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07","kind":"obligation","title":"VLAREM II art. 6.5.4.3 (private heating-oil tanks, chapter 6.5): within one month of installing the storage installation, the recognised technician or an environmental expert in the discipline of containers for gases or hazardous substances fixes a clearly legible, indelible green plate on the tank with its recognition number, the installation date and, for underground tanks, the latest date of the next inspection; without the plate, filling or having the tank filled is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a259ad0f5685d821a2f4d40b","versionStart":"2016-09-05","quote":"Binnen de maand na de aanleg van de opslaginstallatie conform de bepalingen van dit hoofdstuk, brengt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op de houder een duidelijk leesbare en onuitwisbare groene merkplaat aan waarop onuitwisbaar volgende gegevens dienen aangebracht :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a259ad0f5685d821a2f4d40b","versionStart":"2016-09-05","quote":"- zijn erkenningsnummer;\n- de datum van de plaatsing van de opslaginstallatie;\n- de uiterste datum van de eerstvolgende controle ingeval van opslag in ondergrondse houder."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a259ad0f5685d821a2f4d40b","versionStart":"2016-09-05","quote":"Als de merkplaat ontbreekt, is het verboden de houder te vullen of te laten vullen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2725fe15e6d8116eaf96dcb","versionStart":"2025-01-01","quote":"Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld."}],"actor":{"text":"The recognised technician or an environmental expert in the discipline of containers for gases or hazardous substances (for the plate); whoever fills the tank or has it filled (for the filling ban when the plate is missing).","evidenceIds":["e1","e3"]},"action":{"text":"Fix a clearly legible and indelible green plate on the tank showing the listed data.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose heating-oil tank holds less than 5,000 kg (art. 6.5.1.1, version from 1 January 2025).","evidenceIds":["e4"]},{"text":"A storage installation newly installed under chapter 6.5.","evidenceIds":["e1"]},{"text":"Consequence of a missing plate, addressed to whoever fills the tank or has it filled (not the technician): filling the tank or having it filled is prohibited (art. 6.5.4.3, second paragraph); art. 6.5.1.5 (version from 1 January 2025) repeats that a tank with a red plate or without a plate cannot be filled, a rule stated in lk-4b4f4ae7-fdbe-4741-ae57-50ec43ae4344.","evidenceIds":["e3","e5"]}],"timing":[{"text":"Within one month after the installation of the storage installation.","evidenceIds":["e1"]}],"quantities":[{"text":"Plate data: the technician's recognition number, the installation date and, for an underground tank, the latest date of the next inspection.","evidenceIds":["e2"]}],"limitations":["Chapter 6.5 was read at the review of 10 December 2026 (arts. 6.5.1.1 to 6.5.4.4; most articles have versions from 1 January 2025, art. 6.5.4.3 from 5 September 2016). The installation is placed under the supervision of the recognised technician or environmental expert, who also draws up the certificate (arts. 6.5.4.1 and 6.5.4.4). Which VLAREL recognition 'erkende technicus' means and the inspection intervals of the later articles are not claimed here.","Archived VLAREM II text from Codex Vlaanderen open data; the passage has no version ID. Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 6.5.4.3 (from 5 September 2016) and arts. 6.5.1.1 and 6.5.1.5 (from 1 January 2025) with an open end date and no later or future version (table of contents, p-1d30507da1cb9fc087cb820c and p-d947a77fef4f29dffe75fa28), and its text of those articles is identical to the archived copy quoted here. A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","LR5 improvement 2026-12-23: after two blind Opus initial reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1), the filling ban was moved from the quantities to a condition naming its own addressee, with a cross-reference to lk-4b4f4ae7-fdbe-4741-ae57-50ec43ae4344, and the force note was updated to the Codex copy of 13 December 2026.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a4b54a91-956c-4319-a413-b105d73b75c4

- inputSha256: `8c1693a8d4c775650c390f73c2923d529e6849249f0f27b8fb93ea6c0a729a58`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3074215f617b90ae0bdd7641 (context), flemish-vlarem-ii-1995/p-e189e1e9e5f391b78cd6a01d (cited), flemish-vlarem-ii-1995/p-89f7035e1410b6e3a3ecc445 (cited), flemish-vlarem-ii-1995/p-c6a377a23b99b2fcc7d1a9f0 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4b54a91-956c-4319-a413-b105d73b75c4","kind":"obligation","title":"VLAREM II art. 5.16.4.4.9 (LPG refuelling stations, checks): the station may not be put into service before the operator holds a report from an environmental expert in the discipline pressure equipment or gas and dangerous-substance containers showing that it meets VLAREM II; the check is renewed at least every five years and after every important modification of the installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e189e1e9e5f391b78cd6a01d","versionStart":"2019-10-01","quote":"Het bevoorradingsstation mag niet in dienst genomen worden alvorens de exploitant in het bezit is van een verslag afgele­verd door een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat het bevoorradingsstation vol­doet aan de voor­schriften van dit reglement."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e189e1e9e5f391b78cd6a01d","versionStart":"2019-10-01","quote":"De er­kende milieudes­kundige stelt dit verslag op aan de hand van onderzoe­kin­gen die hij zelf uitvoert of aan de hand van relevante, door een deskundi­ge opge­stelde attes­ten, die de exploi­tant kan voorleg­gen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89f7035e1410b6e3a3ecc445","versionStart":"2019-10-01","quote":"De controle op de naleving van onderhavige voor­schriften door een erkend milieudeskundige wordt tenminste vijfjaarlijks her­nieuwd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89f7035e1410b6e3a3ecc445","versionStart":"2019-10-01","quote":"Er dient eveneens een controle plaats te vinden na elke be­langrijke wijzi­ging van de betrokken installa­ties."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."}],"actor":{"text":"Operator of an LPG refuelling station (section 5.16.4, subrubric 16.4).","evidenceIds":["e1","e5"]},"action":{"text":"Obtain, before commissioning, a report of a recognised environmental expert (discipline pressure equipment, or containers for gases or dangerous substances) showing compliance; have the compliance check renewed periodically and after important modifications.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The expert bases the report on own examinations or on relevant certificates drawn up by an expert that the operator can produce.","evidenceIds":["e2"]},{"text":"Scope: section 5.16.4 applies to installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1), and subsection 5.16.4.4 sets conditions for the non-household filling of portable containers and the refuelling of motor vehicles with LPG (art. 5.16.4.4.0, opening words).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"For refuelling motor vehicles that stay within the company and are refuelled with LPG on site, the environmental permit may impose conditions that derogate from subsection 5.16.4.4, which includes this article (art. 5.16.4.4.0, 6°). The derogation exists only as far as the permit imposes it.","evidenceIds":["e7"]}],"timing":[{"text":"Before the station is put into service.","evidenceIds":["e1"]},{"text":"Renewed at least every five years.","evidenceIds":["e3"]},{"text":"After every important modification of the installations concerned.","evidenceIds":["e4"]}],"quantities":[{"text":"Five-year maximum interval between checks.","evidenceIds":["e3"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)'. Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.16.4.4.9 and 5.16.4.4.0 (from 1 October 2019) with an open end date and no later or future version (table of contents, p-054c6bfc59de173dcc4aaa1d and p-12b7640fec58a742f7080d15), and its text of both articles is identical to the archived copy quoted here; art. 5.16.4.1.1 is shown without a version date in both copies ('(... - ...)', p-b9250e64cd084b951f8e0775). A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","What counts as an 'important modification' is not defined in the passage. Expert recognition rules are in VLAREL (not checked). A company could track these dates for its own station, but the passage does not make the station the company's responsibility unless the company is the operator.","LR5 improvement 2026-12-23: after a blind Opus initial review (claude-w25-rev-a f1, f2 and f3), added the permit derogation for company-internal LPG refuelling of art. 5.16.4.4.0, 6° as an exception and the scope of arts. 5.16.4.1.1 and 5.16.4.4.0 as a condition, with quotations, and updated the force note to the Codex copy of 13 December 2026.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-af24bb53-dc42-4d59-bed9-dac3b857de36

- inputSha256: `251e0636146c4e732bdc06cf8c17bef9c1b630fee8139fd901db5482c53bb379`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (cited), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context), flemish-rainwater-decree-2023/p-e3688f1408c29b7fd82ba8d4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af24bb53-dc42-4d59-bed9-dac3b857de36","kind":"deadline","title":"Flemish rainwater regulation 2023 arts. 21-22: the regulation entered into force on 2 October 2023 and does not apply to permit applications and notifications filed before that date, nor to permit-exempt acts started before it; its obligations apply to public domain in environmental permit applications filed from 7 January 2025, except public domain that is part of an application for subdividing land","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4d314f3b8558fb42708b064a","quote":"Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.\nDit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat."}],"actor":{"text":"Permit applicants, notifiers and those carrying out permit-exempt acts (including public road and public domain works) in Flanders.","evidenceIds":["e2","e3"]},"action":{"text":"Apply the 2023 regulation to applications and notifications filed, and exempt acts started, from 2 October 2023; for public domain, to permit applications filed from 7 January 2025.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Applications and notifications filed, and exempt acts started, before 2 October 2023 are outside the regulation.","evidenceIds":["e3"]},{"text":"Public domain that is part of an application for subdividing land is not covered by the 7 January 2025 rule.","evidenceIds":["e2"]}],"timing":[{"text":"Entry into force: 2 October 2023.","evidenceIds":["e1"]},{"text":"Public domain: permit applications filed from 7 January 2025.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The guidance page (flemish-rainwater-guidance, INSTRUCTION, SHA-256 a5e14834…, passage p-b5ff6c568c5d35ecafd135c4) is an archived text snapshot of a government web page, not law, and is not cited as evidence. It gives both dates but says that works on public domain must comply from 7 January 2025, whereas art. 22 ties that date to permit applications filed from that date; the binding text governs. The rest of that page (flood-safe building, accessibility) states no rule.","Art. 4, last subparagraph, excludes public-domain acts fully exempt under art. 10 of the exemption decree of 16 July 2010; that was read as context, is not claimed here and is recorded in lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644. The art. 21 transitional rule is also stated in the art. 4 scope record lk-278071f6-16fb-4e55-9016-5439013ddf0f.","For a site record, the filing date of the permit application (or the start date of exempt works) decides which rainwater rules apply; Flie can store that date but should not decide applicability.","LR5 improvement 2026-12-23: following the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026), the guidance page was removed from the title and from the timing evidence (its quote e4 dropped) and kept only as a limitation; the dates rest on arts. 21 and 22 alone.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-b3170017-b064-48d7-94f1-e17330faafda

- inputSha256: `72e9b681a69de1e8bf47295b5bb00705c667bd97b894f4d482cc3db2489ec55c`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-rainwater-decree-2023/p-4dc82e955b7e7db11736821e (cited), flemish-rainwater-decree-2023/p-8faf2910091eda98ca68b45c (cited), flemish-rainwater-decree-2023/p-2b787a53633803d64dc26bf8 (context), flemish-rainwater-decree-2023/p-ed6c05103523fcca6b93f65d (cited), flemish-rainwater-decree-2023/p-857b0d04ecf6d4978f69fcaa (context), flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (cited), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (context), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (cited), flemish-permit-free-acts-decree-2010-07-16/p-965aafa027f24637f6687283 (cited), flemish-permit-free-acts-decree-2010-07-16/p-c05ab76186f3e24bedc530ce (context), flemish-permit-free-acts-decree-2010-07-16/p-9ea61b9b53b4a54371e22903 (context), flemish-permit-free-acts-decree-2010-07-16/p-b9395120f0315534306b1017 (cited), flemish-permit-free-acts-decree-2010-07-16/p-a6594a863b1e57cb3f7822bc (context), flemish-permit-free-acts-decree-2010-07-16/p-efbc60f7dbbe2ee54ad7eb1a (cited), flemish-permit-free-acts-decree-2010-07-16/p-3709dc3476f70a80f8c7b245 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b3170017-b064-48d7-94f1-e17330faafda","kind":"amendment","title":"Flemish rainwater regulation 2023 arts. 13, 14 and 16 (historical wording, applicable from 2 October 2023 until it was replaced from 24 August 2024): they amended the Flemish government decree of 16 July 2010 on works exempt from an environmental permit so that strictly necessary accesses and driveways to buildings (art. 2.1, 9°; art. 3.1, 8°) and to agricultural buildings (art. 5.2, 3°) were exempt only if the rainwater falling on them infiltrated naturally into the soil on the own property, and the exemption did not cover vaulting over or piping ditches; art. 2.1, 8° and 11° gained the same natural-infiltration condition. The Justel consolidation of the exemption decree shows these points replaced from 24 August 2024 by the decree of 7 June 2024 (arts. 3, 5 and 10): the rainwater must not be drained off the own land, accesses and driveways under art. 2.1, 9° and art. 3.1, 8° are those in the front garden, and the exclusion covers ditches and watercourses except vaulting or piping a road ditch ('baangracht')","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"1° aan punt 8° wordt de volgende zinsnede toegevoegd:\n“en voor zover het hemelwater dat op de niet-overdekte constructies valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert”;"},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"“9° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”;"},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"“Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem;”."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-8faf2910091eda98ca68b45c","quote":"In artikel 3.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2014, 15 juli 2016 en 7 mei 2021, wordt het punt 8° vervangen door wat volgt:"},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ed6c05103523fcca6b93f65d","quote":"“3° de strikt noodzakelijke toegangen tot en opritten naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"In artikel 2.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-38265b790236627d547b1344","quote":"de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-965aafa027f24637f6687283","quote":"(5)<BVR 2024-06-07/26, art. 5, 021; Inwerkingtreding : 24-08-2024>"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b9395120f0315534306b1017","quote":"de strikt noodzakelijke toegang tot en oprit naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht"},{"id":"e12","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-efbc60f7dbbe2ee54ad7eb1a","quote":"(7)<BVR 2024-06-07/26, art. 10, 021; Inwerkingtreding : 24-08-2024>"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(5)<BVR 2023-02-10/14, art. 13, 019; Inwerkingtreding : 02-10-2023>"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"[6 wordt niet afgevoerd van het eigen terrein]6"}],"actor":{"text":"Owners and contractors who laid driveways, accesses, uncovered constructions or outbuildings as permit-exempt works in Flanders between 2 October 2023 and 23 August 2024.","evidenceIds":["e6"]},"action":{"text":"Could rely on the permit exemption for these works only if the rainwater falling on them infiltrated naturally on the own property (wording in force from 2 October 2023 until 23 August 2024).","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"Under the 2023 wording: natural infiltration of rainwater on the own property for uncovered constructions (art. 2.1, 8°), accesses and driveways (art. 2.1, 9°; art. 3.1, 8°; art. 5.2, 3°) and outbuildings (art. 2.1, 11°).","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"From 24 August 2024 the Justel consolidation shows art. 2.1, 8°, 9° and 11°, art. 3.1, 8° and art. 5.2, 3° with the condition that the rainwater is not drained off the own land ('niet wordt afgevoerd van het eigen terrein'), inserted by the decree of 7 June 2024 (BVR 2024-06-07/26, arts. 3, 5 and 10); art. 2.1, 9° and art. 3.1, 8° now concern the access and driveway in the front garden.","evidenceIds":["e7","e8","e9","e10","e11","e12","e14"]}],"exceptions":[{"text":"Under the 2023 wording, vaulting over or piping ditches was not covered by the exemption for accesses and driveways; from 24 August 2024 the exclusion covers ditches and watercourses, except vaulting or piping a road ditch ('baangracht').","evidenceIds":["e2","e5","e7","e9","e11"]}],"timing":[{"text":"The amended wording applied from 2 October 2023 and was replaced from 24 August 2024 (Justel amendment notes for art. 2.1: BVR 2023-02-10/14 in force 2 October 2023; BVR 2024-06-07/26 in force 24 August 2024; the notes for arts. 3.1 and 5.2 give the same 2024 date).","evidenceIds":["e13","e8","e10","e12"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","These are amending articles. The consolidated exemption decree is archived (flemish-permit-free-acts-decree-2010-07-16, Justel, text updates to 26 November 2026) and was read for arts. 2.1, 3.1 and 5.2 and their amendment notes; the decree of 7 June 2024 itself is not archived and the Gazette was not read. The current wording is recorded in lk-44311a43-16ed-4519-bd6e-ccdd6460d09f (art. 2.1, 5° to 11°) and lk-fb7f3634-2929-4dc1-a733-20ca35877d34 (art. 3.1); later changes by BVR 2026-02-06/03 and BVR 2026-07-10/20 are not described here. Art. 3.1 concerns buildings other than dwellings and art. 5.2 agricultural areas according to the regulation's headings. Arts. 15, 17 and 18 of the regulation make similar changes and were read as context only.","Whether a planned driveway or paving is permit-exempt is decided by the company and its client on the full exemption decree; Flie could at most show this condition as a reminder.","LR5 improvement 2026-12-23: following the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026), the record is restated as a historical amendment: the 2023 natural-infiltration wording applied from 2 October 2023 until it was replaced from 24 August 2024 by BVR 2024-06-07/26, as the archived Justel consolidation of the exemption decree shows (quotes e7 to e14); the claim that the consolidated exemption decree was not read is withdrawn.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-traffic-regulation-government-decree-2024-07-19 p-c6811e36d20ff58989a2dc30 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 54. Het is verboden op de openbare weg reclameborden, uithangborden of andere inrichtingen aan te brengen die voldoen aan een van de volgende voorwaarden:
1° ze kunnen de bestuurders verblinden;
2° ze kunnen de bestuurders in dwaling brengen;
3° ze stellen verkeersborden voor of bootsen ze na, ook al is het maar gedeeltelijk;
4° ze kunnen van ver met verkeersborden worden verward;
5° ze verminderen op enige andere wijze, dan de wijze, vermeld in punt 1° tot en met 4°, de doelmatigheid van de verkeersborden.
Het is verboden een luminositeit met een rode of groene tint te geven aan alle reclameborden, uithangborden of inrichtingen die zich, binnen een afstand van 75 meter van een verkeerslicht, op minder dan zeven meter boven de grond bevinden.
Afdeling 2. - Signalisatie van werken en verkeersbelemmeringen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-07eb2ebb82cb67391885fc34 (cited by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert.
Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:
1° de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;
2° de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1°.
De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt.
Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn beëindigd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ee1947cf76b3130ca81e50d7 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 56. Verkeersbelemmeringen worden gesignaleerd door een van de volgende instanties of personen:
1° de overheid die het beheer van de openbare weg heeft, als het een belemmering betreft die niet te wijten is aan de daad van een derde;
2° diegene die de belemmering in het leven geroepen heeft.
Als diegene die de belemmering in het leven geroepen heeft, in gebreke blijft, signaleert de overheid die verantwoordelijk is voor het beheer van de openbare weg de verkeersbelemmeringen.
De kosten die voortvloeien uit de toepassing van het tweede lid, kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-964338148644d1b38ef50ff6 (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Tekst
Hoofdstuk 1. - Oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies
Afdeling 1. - Oprichting uniek loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6f4848c2cc4d55170fd4bb4f (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Artikel 1.Conform artikel 12.6.1, § 1 van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 1 van de Vlaamse Codex Wonen van 2021 wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:
1° de tegemoetkoming, vermeld in Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het besluit Vlaamse Codex Wonen van 2021;
2°[1 de premies, vermeld in artikel 6.4.1/6, &#1031; 1, van het Energiebesluit van 19 november 2010.]1.
----------
(1)<BVR 2023-06-16/13, art. 109, 006; Inwerkingtreding : 07-09-2023>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-37b28655a808fcbd443e7d0f (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 2.Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid [1 Wonen in Vlaanderen dat is opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen]1, hierna agentschap genoemd, wordt conform artikel 12.6.1, § 2, eerste lid van het Energiedecreet en artikel 5.75/1, § 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
[2 Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij titel II van het Energiebesluit van 19 november 2010, hierna het VEKA genoemd, wordt conform artikel 12.6.1, § 2, eerste lid van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.]2
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan mee in voor de behandeling en de verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan in voor de uitbetaling van de tegemoetkomingen en de premies, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij vorderen de onterecht uitbetaalde tegemoetkomingen en premies, vermeld in artikel 1, terug.
Als uitgekeerde tegemoetkomingen of premies worden teruggevorderd, gelden de volgende specifieke regelingen:
1° de teruggevorderde tegemoetkomingen waarvoor een vergoeding is toegekend conform artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021, worden met toepassing van artikel 5.2 van de Vlaamse Codex Wonen van 2021 toegewezen aan het Fonds voor de Huisvesting;
2° de teruggevorderde premies waarvoor een vergoeding is toegekend conform artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, worden met toepassing van artikel 3.2.1, § 2, 2° van het Energiedecreet van 8 mei 2009 toegewezen aan het Energiefonds;
3° de teruggevorderde premies of tegemoetkomingen waarvoor geen vergoeding is toegekend conform punt 1° of 2°, worden toegewezen aan de elektriciteitsdistributienetbeheerder die is aangewezen voor het geografisch gebied waar het gebouw waarvoor de teruggevorderde premie of tegemoetkoming is uitgekeerd, ligt.
Als er voor een premie of tegemoetkoming een samenloop is tussen meerdere vergoedingen als vermeld in artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021 en artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, wordt de teruggevorderde premie of tegemoetkoming, in afwijking van het vijfde lid, naar verhouding toegewezen aan het Fonds voor de Huisvesting, het Energiefonds, en de elektriciteitsdistributienetbeheerder, overeenkomstig het aandeel in de financiering ervan.
Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij het besluit van de Vlaamse regering van 19 november 2010, [2 ...]2 genoemd, wordt, conform artikel 13.1.1 van het Energiedecreet, belast met de controle op de taken uitgevoerd door de elektriciteitsdistributienetbeheerders of hun werkmaatschappij.
De verdeling van de taken, vermeld in dit artikel, tussen het agentschap en de elektriciteitsdistributienetbeheerders of hun werkmaatschappij en het VEKA, binnen het unieke loket, wordt verder gedetailleerd vastgelegd in een samenwerkingsovereenkomst.
----------
(1)<BVR 2023-12-08/12, art. 33, 004; Inwerkingtreding : 08-01-2024>
(2)<BVR 2024-05-03/42, art. 104, 008; Inwerkingtreding : 05-07-2024>
Afdeling 2. - Procedure voor aanvragen ingediend via het unieke loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-ac52bfad5e28fefa8e518381 (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 3.De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking.
De aanvragen, vermeld in artikel 1, bevatten:
1° het digitaal ondertekende en volledig ingevulde aanvraagformulier;
2° een gedetailleerde opsomming van de uitgevoerde werkzaamheden;
3° een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;
4° een attest van de aannemer over de uitgevoerde werkzaamheden;
5° het huurcontract met een woonmaatschappij, vermeld in artikel 4.36 van de Vlaamse Codex Wonen van 2021, als de verhuurder, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, de aanvraag indient;
6° in voorkomend geval, het attest, vermeld in artikel 5.189, § 2, eerste lid, 6°, a) van het Besluit Vlaamse Codex Wonen van 2021;
7° alle bewijsstukken die opgelegd zijn door de Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid;
8° in voorkomend geval, de meest recente attesten van de werkgever, die de noodzakelijke gegevens bevatten op basis waarvan het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten uit het buitenland of verworven bij een Europese of internationale instelling kunnen worden vastgesteld, als de aanvrager een ambtenaar van de Europese Unie of een andere internationale organisatie is;
9° in voorkomend geval, het meest recente buitenlandse aanslagbiljet waaruit het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten kunnen worden vastgesteld, als de aanvrager in het buitenland werkt.
De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket.
De aanvrager legt op eenvoudig verzoek van het unieke loket de originelen van de documenten, vermeld in het eerste lid, punt 3° tot en met 9°, voor.
De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan.
Het elektronisch formulier, vermeld in het eerste lid, alsook iedere wijziging aan het elektronisch formulier en in voorkomend geval de bijbehorende attesten die moeten worden gebruikt om de premies en de tegemoetkomingen, vermeld in artikel 1, te verkrijgen, worden ter goedkeuring voorgelegd aan het agentschap en het VEKA.
----------
(1)<BVR 2025-05-23/10, art. 34, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-9d167620e95f83a986da6e62 (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 4.§ 1. Het unieke loket bezorgt de aanvrager binnen een maand na de ontvangst van de aanvraag een ontvangstmelding met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, met vermelding van het verdere verloop van de procedure.
§ 2. Binnen [1 zes]1 maanden na de aanvraagdatum wordt het overzicht van de elementen die nuttig zijn voor de berekening van de tegemoetkoming of de premie, vermeld in artikel 1, desgevallend aangevuld met het overzicht van de facturen die in aanmerking worden genomen, of de beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, bezorgd aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt.
§ 3. Als de aanvrager het niet eens is met het overzicht, vermeld in paragraaf 2, kan die binnen een maand na de ontvangst ervan met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld, beroep instellen. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de beslissing in beroep overgemaakt aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, betwisten door binnen een maand na de ontvangst ervan beroep in te stellen bij het unieke loket, met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de weigering bevestigd, of worden de aangepaste berekeningselementen aan de aanvrager bezorgd via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen [1 zes]1 maanden na de aanvraagdatum noch een beslissing tot weigering, noch het overzicht, vermeld in paragraaf 2, heeft ontvangen, kan de aanvrager binnen een maand, na deze termijn van [1 zes]1 maanden beroep aantekenen bij het unieke loket tegen het stilzitten met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de aanvraag geweigerd, of worden de berekeningselementen aan de aanvrager bezorgd. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
§ 4. Het unieke loket bezorgt de definitieve beslissing tot het verlenen van de tegemoetkoming aan de aanvrager met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, en betaalt de tegemoetkoming uit binnen [1 tien]1 maanden na de aanvraagdatum. De tegemoetkoming wordt uitbetaald aan de aanvrager.
De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de tegemoetkomingen ter beschikking van het unieke loket en legt ze onmiddellijk voor op eenvoudig verzoek van het unieke loket.
§ 5. [1 ...]1.
----------
(1)<BVR 2025-05-23/10, art. 35, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-rainwater-decree-2023 p-c00a75c77bfe7fca58bfa324 (context by lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
Artikel 9. ( 02/10/2023 - ... )
Als er om technische redenen geen infiltratievoorziening kan worden aangelegd, wordt een buffervoorziening aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. Het volume van de buffervoorziening bedraagt 43 liter per vierkante meter van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2, met een maximaal lozingsdebiet van 5 l/s/ha van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2.
Het volume van de buffervoorziening wordt bepaald tussen de hoogte van de noodoverlaat en de vertraagde afvoer.
De noodoverlaat van de buffervoorziening wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik.
```

### flemish-rainwater-decree-2023 p-b9bb62197a1b895e2d3ed92c (cited by lk-727cf6b8-b0e5-4268-8fee-77964b08b099)

```text
Artikel 10. ( 02/10/2023 - ... )
Met betrekking tot het aansluiten van daken en verhardingen op de geplande voorzieningen zijn de volgende regels van toepassing.
Een deel van of alle daken van de overdekte constructie of het gebouw in kwestie, met inbegrip van de bestaande daken, voor zover deze nog niet zijn aangesloten, worden op de hemelwaterput, de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de daken, berekend overeenkomstig artikel 8, §2, 2°.
Een deel van of alle verhardingen, met inbegrip van de bestaande verhardingen, voor zover deze nog niet zijn aangesloten, worden op de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de verhardingen, berekend overeenkomstig artikel 8, §2, 1°.
```

### flemish-rainwater-decree-2023 p-18a7fac83783015e8050afec (context by lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
Artikel 11. ( 02/10/2023 - ... )
Aan de bepalingen van dit besluit kan worden voldaan door de aanleg van afzonderlijke voorzieningen of door de aanleg van collectieve voorzieningen voor verschillende overdekte constructies of verhardingen. Collectieve voorzieningen worden gedimensioneerd op basis van de som van de oppervlakten die erop aangesloten worden. Het geheel van afzonderlijke voorzieningen die onderling uitwisselbaar zijn, wordt beschouwd als collectieve voorziening.
Als de aanvrager ervoor kiest om aan de verplichtingen, opgenomen in dit besluit, gedeeltelijk of volledig collectief te voldoen, wordt dat in de omgevingsvergunningsaanvraag afdoende aangetoond. In de aanvraag wordt bijgevolg duidelijk opgenomen welke oppervlakten al zijn aangesloten op de collectieve voorziening om te garanderen dat er nog voldoende ruimte beschikbaar is. Op basis van de voormelde oplijsting wordt gegarandeerd dat de totale afstroming nog altijd in overeenstemming is met de normen, vermeld in artikel 7, 8 en 9.
Voor elk project met nieuwe of her aan te leggen wegenis is een collectieve infiltratievoorziening verplicht, gedimensioneerd conform artikel 8, §4. Als er om technische redenen geen collectieve infiltratievoorziening kan worden aangelegd, wordt een collectieve buffervoorziening, gedimensioneerd conform artikel 9, aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. De afwaterende oppervlakte is gelijk aan de aan te sluiten wegverharding vermeerderd met 80 vierkante meter per bebouwbaar perceel binnen het project of per bebouwbaar perceel dat grenst aan het openbaar domein. De verplichtingen op de individuele percelen, vermeld in de artikelen 7, 8 en 9 van dit besluit, blijven van toepassing.
```

### flemish-rainwater-decree-2023 p-0df3d7900a5b86d2279d7853 (context by lk-727cf6b8-b0e5-4268-8fee-77964b08b099)

```text
§4. Elke hemelwaterput wordt uitgerust met een operationele pompinstallatie en een of meer aftappunten die het gebruik van het opgevangen hemelwater mogelijk maken, tenzij de aftappunten gravitair gevoed kunnen worden. Er worden aanvoerleidingen aangelegd naar elk toilet en naar de plaats waar de wasmachine is gepland, van elke aan te sluiten woongelegenheid, en naar de tuin, indien aanwezig. Het opgevangen hemelwater wordt maximaal gebruikt voor toepassingen waar geen drinkwaterkwaliteit voor nodig is, waaronder toiletspoeling, poetswater, wasmachine en gebruik buiten.
De noodoverlaat van de hemelwaterput wordt aangesloten op een infiltratievoorziening of een buffervoorziening als die aanwezig of verplicht is conform artikel 8 of 9 van dit besluit. Als dat niet het geval is, voldoet de noodoverlaat aan de bepalingen, vermeld in artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
Het volume van de hemelwaterput wordt bepaald als het volledige volume water dat opgevangen kan worden onder de noodoverlaat of onder het peil waarop het water op een andere wijze de hemelwaterput kan verlaten in geval van gecombineerde voorzieningen.
```

### flemish-rainwater-decree-2023 p-80ac819dd79e2985fc3d1a7e (cited by lk-727cf6b8-b0e5-4268-8fee-77964b08b099)

```text
§5. Voor de delen van het dakoppervlak die voorzien zijn van een groendak, is de aansluiting op een hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-71f295c02bdfd03acc21c734 (context by lk-727cf6b8-b0e5-4268-8fee-77964b08b099)

```text
§6. De in rekening te brengen afwaterende oppervlakte voor de dimensionering van een hemelwaterput is de som van de horizontale dakoppervlakten van de nieuw te bouwen of de te herbouwen of verbouwen overdekte constructies of de horizontale dakoppervlakte van de uitbreiding van de overdekte constructies.
Bij uitbreiding van bestaande dakoppervlakten wordt de oppervlakte vermeld in het eerste lid vermeerderd met minimaal twee keer de oppervlakte vermeld in het eerste lid, maar nooit meer dan de volledige horizontale dakoppervlakte van de bestaande constructie waar tegenaan gebouwd wordt.
Om de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste en tweede lid, te bepalen, worden de horizontale dakoppervlakten van de delen van de daken die zijn uitgerust met een groendak met een minimale opslagcapaciteit van 50 liter per vierkante meter door twee gedeeld.
```

### flemish-rainwater-decree-2023 p-e230f7c7fa07d865dd073e3a (cited by lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
Artikel 12. ( 02/10/2023 - ... )
Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is.
De bevoegde overheid houdt daarbij rekening met de bepalingen vermeld in titel I van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de uitvoeringsbesluiten ervan, in het bijzonder met de bepalingen vermeld in artikel 1.3.1.1 van het voormelde decreet wat de watertoets betreft.
```

### flemish-rainwater-decree-2023 p-0b10f6680b331fa6ea4ad361 (context by lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d, lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Hoofdstuk 5. Wijzigingsbepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-1d9be1dc2daecbd80806940c (context by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§2. De in rekening te brengen afwaterende oppervlakte voor de dimensionering van een infiltratievoorziening is de som van:
1° als het verhardingen betreft:
a) de oppervlakte van de verhardingen die nieuw aangelegd of heraangelegd worden of de oppervlakte van de uitbreiding van de verharding, met uitzondering van de waterdoorlatende verhardingen die een hellingspercentage van minder dan 2% hebben;
b) bij uitbreiding van bestaande verhardingen, die niet tot het openbaar domein behoren, wordt de oppervlakte vermeld in punt a) vermeerderd met minimaal twee keer de oppervlakte vermeld in punt a), maar nooit meer dan de oppervlakte van de volledige bestaande verharding;
2° als het dakoppervlakten betreft, de totale oppervlakte berekend in artikel 7, §6.
Als in een nieuwe hemelwaterput wordt voorzien die voldoet aan de bepalingen van artikel 7 of als reeds een bestaande hemelwaterput aanwezig is waarop wordt aangesloten conform artikel 7, kan de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter per aangesloten woongelegenheid. Als er geen woongelegenheden aanwezig zijn, mag de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter. Wordt een grotere hemelwaterput aangelegd dan vereist door de verordening en een groter gebruik van het hemelwater in de hemelwaterput dan normaal verzekerd, mag de afwaterende oppervlakte met een overeenkomstig aantal vierkante meter verminderd worden, mits de vergunningsaanvrager dit gemotiveerd aantoont.
```

### flemish-rainwater-decree-2023 p-1e8423ac283d9964237eb30a (cited by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§3. Infiltratievoorzieningen worden bovengronds aangelegd, tenzij de vergunningsaanvrager gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is.
```

### flemish-rainwater-decree-2023 p-eadbb54f4e2b1e31f758349d (cited by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§4. De infiltratieoppervlakte van de infiltratievoorziening bedraagt minimaal 8% van de in rekening te brengen afwaterende oppervlakte, vermeld in paragraaf 2. Het buffervolume van de infiltratievoorziening bedraagt minimaal 33 liter per vierkante meter in rekening te brengen afwaterende oppervlakte als vermeld in paragraaf 2.
Als de in rekening te brengen en aan te sluiten afwaterende oppervlakte vermeld in paragraaf 2, groter is dan 1.000 vierkante meter, en de infiltratievoorziening dieper dan 50 centimeter is, wordt in de vergunningsaanvraag aan de hand van een grondwaterpeilmeting en minstens drie infiltratieproeven aangetoond dat de wijze van aanleg verantwoord is.
```

### flemish-rainwater-decree-2023 p-c0dde57d3fb24129a823557f (cited by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§5. Het infiltratievolume en de infiltratieoppervlakte van de infiltratievoorziening worden bepaald tussen de laagst gelegen afvoer en de gemiddelde hoogste grondwaterstand of de bodem van de infiltratievoorziening als die zich boven de gemiddelde hoogste grondwaterstand bevindt. Tot op een diepte van 50 centimeter wordt geacht dat de bodem boven de gemiddelde hoogste grondwaterstand gelegen is, tenzij uit de meting vermeld in paragraaf 4 dit anders blijkt te zijn.
```

### flemish-rainwater-decree-2023 p-50078d8aa3150b14ad0ac494 (cited by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§6. De noodoverlaat van infiltratievoorzieningen wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik. De noodoverlaat bevindt zich op minder dan 30 centimeter onder het maaiveld.
```

### flemish-rainwater-decree-2023 p-8281c20143db477b170b1bb9 (context by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
Artikel 8. ( 02/10/2023 - ... )
```

### flemish-rainwater-decree-2023 p-d4734a86157a8be54a1371b6 (cited by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§1. Als handelingen, vermeld in artikel 4, verricht worden, wordt in een of meerdere infiltratievoorzieningen voorzien volgens de bepalingen van dit besluit, behalve als de kadastrale percelen in kwestie die tot een eigendom behoren, samen kleiner dan 120 vierkante meter zijn.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (cited by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 20. (vanaf 2026-04-01)
De volgende regelingen worden opgeheven:
1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;
2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;
3° het besluit van de Vlaamse Regering van 4 september 2009 betreffende de selectiecriteria en de vergoedings-, presentie- en reiskostenregeling van de leden van de Hoge Raad voor de Handhavingsuitvoering, gewijzigd bij het besluit van de Vlaamse Regering van 9 februari 2018;
4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;
5° het ministerieel besluit van 23 juli 2020 over het model tot aanvraag van een minnelijke schikking inzake ruimtelijke ordening;
6° het ministerieel besluit van 11 februari 2022 over het model tot aanvraagformulier en herstelattest inzake ruimtelijke ordening.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9821ac0879adc3b2676e99bd (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 1. (vanaf 2026-04-01)
Dit besluit wordt aangehaald als: het Omgevingshandhavingsbesluit van 23 mei 2025.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-76aea3365bdd8ad7183fccf9 (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen.
De termijn van negentig dagen, vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden.
In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging.
Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-12346bfad00a80e84e5d5947 (cited by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 18. (vanaf 2025-07-29)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2a64b06cce5c7f02009f9a9b (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
§1. Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of een inbreuk als vermeld in titel XVI, van het decreet van 5 april 1995, titel VI van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld.
Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis wordt geïnd.
In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden.
```

### flemish-vlarem-ii-1995 p-c2725fe15e6d8116eaf96dcb (cited by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.1.5. (vanaf 2025-01-01)
De houder mag alleen gevuld zijn met die brandstoffen waarvoor hij gebouwd is. De nodige maatregelen dienen genomen om het morsen van brandstof tijdens het vullen te voorkomen. Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder.
Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd.
```

### flemish-vlarem-ii-1995 p-4c038979db98f02370a19dbc (cited by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.2.2. (vanaf 2025-01-01)
De houders dienen in of boven een inkuiping geplaatst.
Dubbelwandige houders en prefabconstructies als vermeld in artikel 6.5.2.1., dienen niet in of boven een inkuiping geplaatst mits ze uitgerust zijn met een permanent lekdetectiesysteem. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
Een inkuiping mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houder mogen door de inkuiping gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de inkuiping gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders.
Indien zich hemelwater in de inkuiping kan bevinden dienen de nodige maatregelen getroffen om dit regelmatig te verwijderen zonder vervuiling van het milieu. Ongeacht de hoeveelheid water die zich eventueel in de inkuiping bevindt, moet deze steeds de totale maximale inhoud van de erin geplaatste houders kunnen opvangen.
```

### flemish-vlarem-ii-1995 p-8cc892f45fc83f89f3ac4353 (context by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa)

```text
ART. 6.5.3.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (context by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa)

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

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (context by lk-a055e6b9-683b-4583-9f2b-67a887388519)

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

### flemish-vlarem-ii-1995 p-32a956e5f9a96d92793b5555 (cited by lk-a055e6b9-683b-4583-9f2b-67a887388519)

```text
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en failissement;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar.
B*= inrichting of activiteit waarvoor:
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de tien jaar.
Definitie van het begrip gebied in de hieronder vermelde indelingsrubrieken
De gebieden, vermeld in indelingsrubriek 4.3, rubriek 6.1, rubriek 6.2, rubriek 8, rubriek 9, rubriek 10, rubriek 11, rubriek 12.1, rubriek 12.4, rubriek 13.2, rubriek 14, rubriek 15, rubriek 16.3, rubriek 17, rubriek 19, rubriek 20.3.1, rubriek 20.3.3, rubriek 20.3.5, rubriek 21, rubriek 22, rubriek 23.2, rubriek 23.3, rubriek 25, rubriek 26, rubriek 28.2, rubriek 28.4, rubriek 29, rubriek 30, rubriek 31.1, rubriek 33, rubriek 34, rubriek 36, rubriek 40, rubriek 41, rubriek 42, 43.1, rubriek 44, rubriek 45 en rubriek 46 en rubriek 53.2 zijn de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning of omgevingsvergunning voor het verkavelen van gronden.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "industriegebied" de categorie van gebiedsaanduiding "bedrijvigheid" verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen :
- specifiek regionaal bedrijventerrein voor kantoren;
- specifiek regionaal bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "woongebied met landelijk karakter" de subcategorie van gebiedsaanduiding "gebied voor wonen en landbouw" verstaan
Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO
1. | Aardolie of aardolieproducten
1.1. | Niet in rubriek 20.1.2 begrepen inrichtingen voor de verwerking van aardolie of aardolieproducten (voor het raffineren van aardolie: zie rubriek 20.1.2) | 1 | M | A | M2 | B
1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A
1.3. | commerciële winning van aardolie als de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt | 1 | E,N | A | M2 | B
1.4. | ...
1.5. | winning van andere vloeibare koolwaterstoffen dan de vloeibare koolwaterstoffen, vermeld in 1.3, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2 | B
```

### flemish-vlarem-ii-1995 p-313e72fbca6825a3a6c88a65 (context by lk-a055e6b9-683b-4583-9f2b-67a887388519; excerpt; retrieve the complete passage with source.passages)

```text
2. | Afvalstoffen inrichtingen of activiteiten voor de verwerking van afvalstoffen overeenkomstig het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (Materialendecreet) en de uitvoeringsbesluiten ervan opmerkingen: De hieronder vermelde drempelwaarden hebben in het algemeen betrekking op de productiecapaciteit, op het vermogen, of op de opslagcapaciteit. Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld. Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties). Gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen als gevaarlijke afvalstoffen zijn gedefinieerd. Niet-gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen niet als gevaarlijke afvalstoffen zijn gedefinieerd. Voor de begrippen verwijdering en nuttige toepassing gelden de definities van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan: 1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen; 2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd; 3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars. Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten; 4. de voorlopige opslag en het sorteren van afvalstoffen in het kader van de aanvaardingsplicht, de terugnameplicht of de vrijwillige terugname van lege verpakkingen of afgedankte goederen, bij de eindverkoper, tussenhandelaar, producent of invoerder van de goederen als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen; dit geldt eveneens voor wie in opdracht van de eindverkoper, tussenhandelaar, producent of invoerder instaat voor de levering van de goederen; 5. de op- en overslag van afval in gesloten containers, inclusief tankcontainers en cubitainers, in functie van multimodaal vervoer; 6. de opslag van afgedankte draagbare batterijen, zoals gedefinieerd in het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), op een inzamelpunt waar alleen eindgebruikers ze kunnen inleveren als dat gekoppeld is aan educatieve acties inzake preventies; 7. hergebruikcentra voor EEA waar uitsluitend afgedankte EEA die een visuele voorselectie op herbruikbaarheid hebben ondergaan, worden opgeslagen, gesorteerd, getest en, als dat nodig is, worden gereinigd of hersteld; 8. de opslag van heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten als vermeld in artikel 1.2.1, § 3/1, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, met uitzondering van lampen en rookmelders als er cumulatief aan de volgende voorwaarden wordt voldaan: 1° de opslag vindt plaats in een geschikt recipiënt op een plaats waar maximaal tweemaal per jaar gedurende maximaal zeven aansluitende kalenderdagen heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten worden opgeslagen; 2° uiterlijk drie werkdagen na de afsluiting van de periode, vermeld in punt 1°, wordt alles opgehaald door een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, die daarover een overeenkomst heeft gesloten met een beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of met een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan; 3° de inzamelactie is goedgekeurd door de OVAM of georganiseerd door het beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of van een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan als vermeld in artikel 5.2.5.5 van het besluit van de Vlaamse 
[... 3988 more characters]
```

### flemish-vlarem-ii-1995 p-cd4d0620b084098af773fd9c (context by lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```

### flemish-vlarem-ii-1995 p-a259ad0f5685d821a2f4d40b (cited by lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.4.3. (vanaf 2016-09-05)
Binnen de maand na de aanleg van de opslaginstallatie conform de bepalingen van dit hoofdstuk, brengt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op de houder een duidelijk leesbare en onuitwisbare groene merkplaat aan waarop onuitwisbaar volgende gegevens dienen aangebracht :
- zijn erkenningsnummer;
- de datum van de plaatsing van de opslaginstallatie;
- de uiterste datum van de eerstvolgende controle ingeval van opslag in ondergrondse houder.
Als de merkplaat ontbreekt, is het verboden de houder te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-9817acd3612c8f5e50231748 (context by lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.8.0. (vanaf 2016-09-05)
...
```

### flemish-vlarem-ii-1995 p-3074215f617b90ae0bdd7641 (context by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
ART. 5.16.4.4.9. (vanaf 2019-10-01)
Controles
```

### flemish-vlarem-ii-1995 p-e189e1e9e5f391b78cd6a01d (cited by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
§ 1. Het bevoorradingsstation mag niet in dienst genomen worden alvorens de exploitant in het bezit is van een verslag afgele­verd door een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat het bevoorradingsstation vol­doet aan de voor­schriften van dit reglement. De er­kende milieudes­kundige stelt dit verslag op aan de hand van onderzoe­kin­gen die hij zelf uitvoert of aan de hand van relevante, door een deskundi­ge opge­stelde attes­ten, die de exploi­tant kan voorleg­gen.
```

### flemish-vlarem-ii-1995 p-89f7035e1410b6e3a3ecc445 (cited by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
§ 2. De controle op de naleving van onderhavige voor­schriften door een erkend milieudeskundige wordt tenminste vijfjaarlijks her­nieuwd. Er dient eveneens een controle plaats te vinden na elke be­langrijke wijzi­ging van de betrokken installa­ties.
```

### flemish-vlarem-ii-1995 p-c6a377a23b99b2fcc7d1a9f0 (context by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
ART. 5.16.4.4.10. (vanaf 2019-10-01)
Ondergrondse houder of ondergrondse leidingen
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (context by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-7aa8ed764fc42c9522e1b621 (context by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
§ 11. Minstens de vloeistofafname van de opslag­tanks dient voorzien te zijn van op afstand gestuurde afslui­ters.
```

### flemish-vlarem-ii-1995 p-856abbf196f87981d9073c1f (cited by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
ART. 5.16.4.4.0. (vanaf 2019-10-01)
Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:
1° de exploitant houdt de installatie in goede staat;
2° op ten minste één meter afstand van de houder wordt een hekwerk uit metaaldraadvlechtwerk met een minimumhoogte van twee meter aangebracht; het is verboden binnen die omheining motorvoertuigen binnen te laten;
3° als de houder definitief buiten dienst gesteld wordt, is de exploitant verplicht de houder te verwijderen, of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft en er voor te zorgen dat de stabiliteit van de houder gewaarborgd blijft;
4° lpg-stations die na 1 juli 2014 vergund zijn, voldoen wat de bouw van het station betreft onmiddellijk aan de voorwaarden, vermeld in bijlage 5.16.6.2;
5° de lpg-stations die voor 1 juli 2014 vergund zijn, voldoen aan de voorwaarden vermeld in bijlage 5.16.6.2, tegen uiterlijk 1 januari 2019;
6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling.
```

### flemish-vlarem-ii-1995 p-efef336957444a5005b069c4 (context by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
ART. 5.16.4.4.2. (vanaf 2019-10-01)
Vulplaats
```

### flemish-rainwater-decree-2023 p-4d314f3b8558fb42708b064a (cited by lk-af24bb53-dc42-4d59-bed9-dac3b857de36)

```text
Artikel 21. ( 02/10/2023 - ... )
Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.
Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat.
```

### flemish-rainwater-decree-2023 p-79831a29e6baba146fb84b03 (cited by lk-af24bb53-dc42-4d59-bed9-dac3b857de36)

```text
Artikel 22. ( 02/10/2023 - ... )
Dit besluit treedt in werking op 2 oktober 2023.
De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden.
```

### flemish-rainwater-decree-2023 p-d136b0b9ac76a72317a40337 (context by lk-af24bb53-dc42-4d59-bed9-dac3b857de36)

```text
Artikel 23. ( 02/10/2023 - ... )
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 07/12/2026
```

### flemish-rainwater-decree-2023 p-e3688f1408c29b7fd82ba8d4 (context by lk-af24bb53-dc42-4d59-bed9-dac3b857de36)

```text
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 16.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 13.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 14.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 17.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 18.
Inhoud
Het besluit van de Vlaamse Regering van 5 juli 2013 houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016 en 26 april 2019, wordt opgeheven.
```

### flemish-rainwater-decree-2023 p-4dc82e955b7e7db11736821e (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 13. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 2.1.
Inhoud
In artikel 2.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 juli 2020, worden de volgende wijzigingen doorgevoerd:
1° aan punt 8° wordt de volgende zinsnede toegevoegd:
“en voor zover het hemelwater dat op de niet-overdekte constructies valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert”;
2° het punt 9° wordt vervangen door wat volgt:
“9° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”;
3° aan punt 11° wordt de volgende zin toegevoegd:
“Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem;”.
```

### flemish-rainwater-decree-2023 p-8faf2910091eda98ca68b45c (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 14. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 3.1.
Inhoud
In artikel 3.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2014, 15 juli 2016 en 7 mei 2021, wordt het punt 8° vervangen door wat volgt:
“8° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”.
```

### flemish-rainwater-decree-2023 p-2b787a53633803d64dc26bf8 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 15. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 4.4.
Inhoud
Aan artikel 4.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016, wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° het hemelwater dat op de constructies valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem.”.
```

### flemish-rainwater-decree-2023 p-ed6c05103523fcca6b93f65d (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 16. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 5.2.
Inhoud
In artikel 5.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 17 januari 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 15 juli 2016, 7 mei 2021 en 25 november 2022, wordt het punt 3° vervangen door wat volgt:
“3° de strikt noodzakelijke toegangen tot en opritten naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”.
```

### flemish-rainwater-decree-2023 p-857b0d04ecf6d4978f69fcaa (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 17. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 8.2.
Inhoud
In artikel 8.2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, wordt punt 7° hernomen in de volgende lezing:
“7° het hemelwater dat op de gebouwen, constructies en verhardingen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem.”.
```

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 1.6.[1 De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van [5 artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen]5;
3° een afgebakende oeverzone als vermeld in [3 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]3.
[4 [5 In afwijking van het eerste lid, is dit besluit]5 van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 5, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 9, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2019-04-26/48, art. 96, 014; Inwerkingtreding : 01-01-2019>
(4)<BVR 2022-11-25/07, art. 18, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Handelingen in, aan en bij woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 2.1.[3 Een omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :
1° [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;
2° [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
2/1° [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;
3° [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]7;
4° [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2. [6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;
[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6
9° [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [7 vermeld in artikel 12/1.3]7]6]4;
9° /1 [7 ...]7;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodemzichtbaar vanaf de openbare weg;
```

### flemish-permit-free-acts-decree-2010-07-16 p-198352833445d4dccfdc8429 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen;
[2 14° [6 gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken]6. [7 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]7;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.]2
----------
(1)<BVR 2014-01-17/15, art. 2, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 6, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 666, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2021-05-07/18, art. 38, 016; Inwerkingtreding : 08-07-2021>
(5)<BVR 2023-02-10/14, art. 13, 019; Inwerkingtreding : 02-10-2023>
(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>
(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>
(8)<BVR 2026-07-10/20, art. 14, 024; Inwerkingtreding : 05-09-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 2.2.De vrijstelling, vermeld in artikel 2.1, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden :
1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3
2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
3° het aantal woongelegenheden blijft ongewijzigd;
4° [3 ...]3
5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;
[5 6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn]5.
----------
(1)<BVR 2014-01-17/15, art. 3, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(3)<BVR 2016-07-15/42, art. 7, 008; Inwerkingtreding : 29-09-2016>
(4)<BVR 2024-06-07/26, art. 4, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 3, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 3. - Handelingen in, aan en bij andere gebouwen dan woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 3.1.[2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen [5 in, aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen, die geen woningen zijn]5 :
1° [5 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]5;
2° [6 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
2/1° [6 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]6;
3° [6 zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]6;
4° [6 binnenverbouwingen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [1 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]1
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
[1 7° /1. open afsluitingen en toegangspoorten tot een hoogte van drie meter in een afgebakend zeehavengebied;]1
[5 7° /2 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [6 in de tuin, op een gevel of op een plat dak]6, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]5
8° [5 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [6 vermeld in artikel 12/1.3 van dit besluit]6]5]3;
[5 8° /1 het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter;]5
9° de plaatsing van seizoensgebonden, niet-overdekte terrassen bij horecazaken;
[1 10° [5 gebruikelijke technische constructies aan of op een gebouw, op voorwaarde dat ze niet meer dan drie meter boven de nok van het gebouw uitsteken]5. [6 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]6;
11° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen en barbecues;
```

### flemish-permit-free-acts-decree-2010-07-16 p-965aafa027f24637f6687283 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
12° de voorlopige opslag van afvalstoffen op hun plaats van productie, indien dit gebeurt in functie van een georganiseerde regelmatige afvoer van de afvalstoffen;
13° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan twintig vierkante meter;
14° de plaatsing van elektrische laadpalen.]1
----------
(1)<BVR 2016-07-15/42, art. 8, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 667, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2021-05-07/18, art. 39, 016; Inwerkingtreding : 08-07-2021>
(4)<BVR 2023-02-10/14, art. 14, 019; Inwerkingtreding : 02-10-2023>
(5)<BVR 2024-06-07/26, art. 5, 021; Inwerkingtreding : 24-08-2024>
(6)<BVR 2026-02-06/03, art. 4, 023; Inwerkingtreding : 01-03-2026>
(7)<BVR 2026-07-10/20, art. 15, 024; Inwerkingtreding : 05-09-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-c05ab76186f3e24bedc530ce (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 3.2.De vrijstelling, vermeld in artikel 3.1, geldt enkel als de handelingen voldoen aan de volgende voorwaarden :
1° [2 de handelingen, vermeld in [4 artikel 3.1, 1° tot en met 5°]4 en [3 7° /2 tot en met 13°]3, worden volledig uitgevoerd binnen een straal van 30 meter van [3 het betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw;]2
2° er wordt geen vergunningsplichtige functiewijziging uitgevoerd.
3° [2 ...]2;
[4 4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn]4.
----------
(1)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(2)<BVR 2016-07-15/42, art. 9, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2024-06-07/26, art. 6, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 5, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 4. - Handelingen in industriegebied
```

### flemish-permit-free-acts-decree-2010-07-16 p-9ea61b9b53b4a54371e22903 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
1) [5 ...]5 ;
2) een gebied dat erosiegevoelig is;
3) een gebied met middelgrote kans op overstromingen]4;]2
2° open afsluitingen of open afsluitingen met dwarslatten met een maximale hoogte van 2 meter;
3° [6 schuilhokken voor weidedieren. De schuilhokken hebben een maximale hoogte van drie meter. De totale oppervlakte per aaneengesloten groep van percelen in één eigendom is beperkt tot 80 vierkante meter. Als gedurende een periode van vijf opeenvolgende jaren geen weidedieren worden gehouden op de weide, wordt het schuilhok, dat na 1 januari 2026 met toepassing van deze vrijstelling wordt geplaatst, verwijderd]6]1;
[2 4° het aanleggen van een dam uit plantaardige materialen langs de stroomafwaartse perceelsgrens van een erosiegevoelig perceel, op voorwaarde dat de hoogte van de dam beperkt is tot een meter boven het maaiveld.]2
----------
(1)<BVR 2014-01-17/15, art. 5, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 14, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 669, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2022-11-25/07, art. 19, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 9, 021; Inwerkingtreding : 24-08-2024>
(6)<BVR 2026-02-06/03, art. 11, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b9395120f0315534306b1017 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 5.2.[1 Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de plaatsing van de volgende zaken, als ze in agrarisch gebied in de ruime zin liggen :
1° een krengenhuisje;
2° [8 het draineren van een goed om het gebruik of de exploitatie van landbouwgronden mogelijk te maken of te houden, door de aanleg van een geheel van ondergrondse zuig- of moerleidingen, omhullingsmaterialen en eindbuizen en van een geheel van boven- of ondergrondse uitmondingsvoorzieningen, controleputten en hulpstukken, op voorwaarde dat de drainagewerken niet worden uitgevoerd in of op minder dan 500 meter van volgende gebieden:
a) Speciale Beschermingszones;
b) het Vlaams Ecologisch Netwerk;
c) "valleigebied" of "vallei- en brongebied;
d) vastgestelde archeologische zones]8;
[8 2° /1 het omvormen van een bestaande gravitaire drainage naar een peilgestuurde drainage. De bestaande gravitaire drainage is ofwel vergund ofwel gaat het om een drainage als vermeld in punt 2° ;]8
3° [7 de strikt noodzakelijke toegang tot en oprit naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, vermeld in punt 3° /1]7 ;
3° /1 [8 het aanleggen, vervangen of herinrichten van perceelsopritten, met inbegrip van de eventueel daarvoor strikt noodzakelijke overwelving of inbuizing van grachten met een maximum van één overwelving of inbuizing per goed of landbouwgoed, voor zover niet gelegen in vastgestelde archeologische zones. De lengte van de overwelving of inbuizing bedraagt maximaal tien meter, als de aanliggende weg een rijbaanbreedte heeft die kleiner is dan vier meter, en maximaal 7,50 meter in de andere gevallen. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter]8;
4° bijenstallen of bijenkorven;
5° [8 ...]8;]1
[2 6° sleufsilo's op voorwaarde dat ze worden opgericht binnen een straal van vijftig meter van het gebouwencomplex van het landbouwbedrijf en er geen afvoer wordt voorzien naar de openbare riolering;
7° de seizoensgebonden opslag van met folie afgedekte groenvoeders op velden buiten ruimtelijk kwetsbaar gebied]2;
[8 8° de plaatsing van één pocketvergister, met aanhorigheden zoals bijhorende verharding, als aan al de volgende voorwaarden is voldaan:
a) de pocketvergister en zijn aanhorigheden hebben een maximale omschrijvende oppervlakte van 200 vierkante meter;
b) de afstand van de pocketvergister tot een bestaand bedrijfsgebouw bedraagt minder dan dertig meter;
c) de pocketvergister valt onder dezelfde indelingsrubriek als de veehouderij en er wordt enkel dierlijk mest afkomstig van deze veehouderij in vermengd zonder bijmenging van afval;
d) de pocketvergister ligt op minstens 40 meter van niet bedrijfseigen bebouwing;
e) de motor moet in een geluidsisolerende motorkast en container worden gezet;
```

### flemish-permit-free-acts-decree-2010-07-16 p-a6594a863b1e57cb3f7822bc (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
f) er is een waterslot en fakkel aanwezig op de pocketvergister;
g) de leidingen naar de pocketvergister zijn gesloten;
h) de bodem van de pocketvergister is zo opgebouwd dat water na calamiteiten kan worden opgevangen om later correct te worden afgevoerd;
i) de pocketvergister ligt niet in een vastgestelde archeologische zone;
9° de aanleg van één overdekte vul- en spoelplaats voor landbouwwerktuigen waaronder spuittoestellen als aan al de volgende voorwaarden is voldaan:
a) de vul- en spoelplaats heeft maximale omschrijvende oppervlakte van 150 vierkante meter;
b) de afstand van de vul- en spoelplaats tot een bestaand bedrijfsgebouw bedraagt minder dan dertig meter;
c) het rest- en spoelwater wordt opgevangen;
d) het eventuele hemelwater moet ter plaatse infiltreren;
e) er is geen overloop richting riolering of oppervlaktewater;
f) de vul- en spoelplaats ligt niet in een vastgestelde archeologische zone;
10° het voorzien in wateropslag voor de professionele teelt van landbouwgewassen of voor de professionele veeteelt met een maximaal volume van 200 m3, binnen een straal van vijftig meter van het gebouwencomplex van het landbouwbedrijf. De wateropslag voldoet aan volgende voorwaarden:
a) de wateropslag is niet verbonden met het grondwater;
b) de wanden zijn ofwel begroeid ofwel ingebed in het landschap via een groenscherm;
c) de wateropslag ligt niet in een vastgestelde archeologische zone;
11° de plaatsing van stuwen en andere maatregelen die de snelheid van het afstromende water remmen in onbevaarbare waterlopen en grachten als aan de volgende voorwaarden is voldaan :
a) er is een goedkeuring of machtiging van de waterloopbeheerder
b) de stuw of andere maatregel ligt niet in een vastgestelde archeologische zone]8.
----------
(1)<Ingevoegd bij BVR 2014-01-17/15, art. 6, 004; Inwerkingtreding : 28-02-2014>
```

### flemish-permit-free-acts-decree-2010-07-16 p-efbc60f7dbbe2ee54ad7eb1a (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
(2)<BVR 2016-07-15/42, art. 15, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 670, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2021-05-07/18, art. 40, 016; Inwerkingtreding : 08-07-2021>
(5)<BVR 2022-11-25/07, art. 20, 018; Inwerkingtreding : 01-01-2023>
(6)<BVR 2023-02-10/14, art. 16, 019; Inwerkingtreding : 02-10-2023>
(7)<BVR 2024-06-07/26, art. 10, 021; Inwerkingtreding : 24-08-2024>
(8)<BVR 2026-02-06/03, art. 10, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-3709dc3476f70a80f8c7b245 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 5.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van constructies, in agrarisch gebied in de ruime zin als aan al de volgende voorwaarden voldaan is:
1° de constructies staan in functie van de professionele teelt van landbouwgewassen of van de professionele veeteelt;
2° het betreft geen gebouwen [4 ...]4;
3° de constructies worden opgericht binnen een straal van dertig meter van een hoofdzakelijk vergund of vergund geacht landbouwbedrijfsgebouw;
4° de van vergunning vrijgestelde constructies zijn niet groter dan 100 vierkante meter per goed;
5° de constructies liggen op minstens vijf meter van de zijdelingse en achterste perceelsgrenzen;
6° de constructies zijn niet hoger dan tien meter;
7° de constructies liggen niet voor de rooilijn;
8° de handelingen gaan niet gepaard met een ontbossing;
9° [3 ...]3.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 16, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 12, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2024-06-07/26, art. 11, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 11, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 6. - Groen
```

