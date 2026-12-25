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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-03602093-9e55-432b-bfdd-4915c72ddc66

- inputSha256: `c265c572a097767da662a4907bbb26d0c78626e01d8df6bae97fdcf959d8533e`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-96a3e864a565cd357fe57997 (context), flemish-accessibility-decree-2009/p-cd89831c7a5d3ec638ce1d2c (cited), flemish-accessibility-decree-2009/p-bec8aba7c02d88314b89a6c2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-03602093-9e55-432b-bfdd-4915c72ddc66","kind":"threshold","title":"Flemish accessibility regulation, art. 27 (version from 31 March 2011): a construction with 1 to 100 own parking spaces must have at least 6% and at least one adapted space, which from 5 to 100 spaces must also be reserved; above 100 spaces one more adapted and reserved space per extra band of 50; if fewer than 6% of the spaces are new, the duty is limited to the new spaces; an adapted space lies as close as possible to the accessible entrance or the pedestrian exit, is at least 350 cm wide (perpendicular or angled parking) or 600 cm long (parallel parking) and slopes at most 2%; a reserved space is reserved and signed for persons with a disability under the road traffic code and the 1976 ministerial decree on traffic signs","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cd89831c7a5d3ec638ce1d2c","quote":"Artikel 27. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cd89831c7a5d3ec638ce1d2c","quote":"Als een constructie beschikt over één tot en met honderd eigen parkeerplaatsen, moet minstens zes procent van het totale aantal parkeerplaatsen, en minstens één parkeerplaats, een aangepaste parkeerplaats zijn. Vanaf vijf tot en met honderd eigen parkeerplaatsen, moeten de aangepaste parkeerplaatsen ook voorbehouden parkeerplaatsen zijn.\nAls een constructie beschikt over meer dan honderd eigen parkeerplaatsen, moet bovendien per extra schijf van vijftig parkeerplaatsen, telkens één parkeerplaats een aangepaste en voorbehouden parkeerplaats zijn.\nAls het totale aantal nieuw aan te leggen parkeerplaatsen minder bedraagt dan zes procent van het totale aantal parkeerplaatsen, beperkt de verplichting van het eerste en het tweede lid zich tot de nieuw aan te leggen parkeerplaatsen."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cd89831c7a5d3ec638ce1d2c","quote":"1° ze bevindt zich zo dicht mogelijk bij de toegankelijke ingang van de constructie of bij de voetgangersuitgang van de parkeervoorziening;\n2° bij dwarsparkeren en schuinparkeren bedraagt de breedte van de aangepaste parkeerplaats minstens 350 cm en bij langsparkeren bedraagt de lengte van de aangepaste parkeerplaats minstens 600 cm;\n3° het oppervlak van de aangepaste parkeerplaats helt niet meer dan twee procent."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cd89831c7a5d3ec638ce1d2c","quote":"Om als voorbehouden parkeerplaats in aanmerking te komen, moet een parkeerplaats aan de bepalingen van de derde alinea voldoen en voorbehouden worden voor personen met een handicap, conform het koninklijk besluit houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg van 1 december 1975, en aangegeven volgens de bepalingen van het voormelde koninklijk besluit en het ministerieel besluit van 11 oktober 1976 waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald."}],"actor":{"text":"Builders of parking facilities of constructions within the regulation's scope.","evidenceIds":["e2"]},"action":{"text":"Provide the required number of adapted (and, from five spaces, reserved) parking spaces with the minimum dimensions.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Reserved space: meets the adapted-space norms and is reserved and signed for persons with a disability under the royal decree of 1 December 1975 and the ministerial decree of 11 October 1976.","evidenceIds":["e4"]}],"exceptions":[{"text":"If fewer than 6% of all spaces are newly laid out, the duty is limited to the new spaces.","evidenceIds":["e2"]}],"quantities":[{"text":"1-100 spaces: at least 6% and at least one adapted; 5-100: adapted spaces also reserved; above 100: one more per extra band of 50.","evidenceIds":["e2"]},{"text":"Adapted space: at least 350 cm wide (perpendicular/angled) or 600 cm long (parallel); slope at most 2%; as close as possible to the accessible entrance.","evidenceIds":["e3"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-cd89831c…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","The article says the reserved space must meet 'de derde alinea'; in the extracted text the adapted-space norms follow in the fourth paragraph; read as a reference to those norms. Rounding of 6% is not stated.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## lk-1f159ee0-f26e-41c4-b7f9-672e60b9570d

- inputSha256: `6360548a292a012e294c6194e753a69536de5e849701539c1a5c9acd89a922ac`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-1509816b02c0e7639468ea47 (context), brussels-waste-ordinance-2012/p-fd7c30be8f72a9d94e4aa726 (cited), brussels-waste-ordinance-2012/p-08186b5a012c972b2b1c3f04 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1f159ee0-f26e-41c4-b7f9-672e60b9570d","kind":"threshold","title":"Brussels waste ordinance art. 22, § 2: from 2020, preparation for reuse, recycling and other material recovery, including backfilling, of non-hazardous construction and demolition waste, excluding naturally occurring material of list code 17 05 04, must reach at least 70 % by weight; the Government may take the measures needed to reach it","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd7c30be8f72a9d94e4aa726","quote":"Vanaf 2020 moeten de voorbereiding voor hergebruik, recycling en andere nuttige toepassingen van materiaal, met inbegrip van opvulactiviteiten waarbij afval ter vervanging van ander materiaal gebruikt wordt, van niet-gevaarlijk bouw- en sloopafval met uitzondering van in de natuur voorkomende materialen zoals omschreven in categorie 17 05 04 van de lijst van afvalstoffen zoals bedoeld in artikel 10, een minimum van 70 % in gewicht bereiken."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd7c30be8f72a9d94e4aa726","quote":"De Regering is ertoe gemachtigd de nodige maatregelen te treffen"},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd7c30be8f72a9d94e4aa726","quote":"De voorschriften inzake de berekening van de mate waarin de doelstellingen van de paragrafen 2 en 3 verwezenlijkt zijn, zijn opgenomen in bijlage 6."}],"actor":{"text":"The Brussels-Capital Region and its Government, as a regional target; not an individual contractor's quota on the face of the text.","evidenceIds":["e1","e2"]},"action":{"text":"Preparation for reuse, recycling and other material recovery of non-hazardous construction and demolition waste must reach a minimum of 70 % by weight.","evidenceIds":["e1"]},"exceptions":[{"text":"Naturally occurring material as defined in category 17 05 04 of the waste list (soil and stones) is excluded from the target.","evidenceIds":["e1"]}],"timing":[{"text":"Applies from 2020.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 70 % by weight; the calculation rules are in annex 6, which was not read.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-66c1fdbe306dc206e4b53e2a2ff91a8a (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","This is a regional performance target, not a duty that a single site must prove. Flie may at most show a company's own recovery share from its own records as information, never as compliance with this target.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist."]}
```

## lk-53edb712-3923-438c-8897-21e24a70d8cd

- inputSha256: `f962433944c077c6877819cbfe565f929f20a1e93ff12e62218721ab86b865fd`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-20df597c9967c3d0f0efb60d (context), brussels-waste-ordinance-2012/p-c869eb75ea46edb00c53c57e (cited), brussels-waste-ordinance-2012/p-ddb1cfa08e2c7ed08832096c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-53edb712-3923-438c-8897-21e24a70d8cd","kind":"definition","title":"Brussels waste ordinance art. 8, § 1: a substance or object resulting from a production process whose primary aim is not its production may be treated as a by-product and not as waste only if its further use is certain, it can be used directly without processing beyond normal industrial practice, it is produced as an integral part of a production process and its further use is lawful","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c869eb75ea46edb00c53c57e","quote":"kan een stof die of een voorwerp dat het resultaat is van een productieproces dat niet in de eerste plaats bedoeld is voor de productie van die stof of dat voorwerp, alleen als een bijproduct en niet als een afvalstof worden aangemerkt, indien wordt voldaan aan de volgende voorwaarden :"},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c869eb75ea46edb00c53c57e","quote":"het is zeker dat de stof of het voorwerp zal worden gebruikt ;"},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c869eb75ea46edb00c53c57e","quote":"de stof of het voorwerp kan onmiddellijk worden gebruikt zonder verdere andere behandeling dan die welke bij de normale productie gangbaar is ;"},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c869eb75ea46edb00c53c57e","quote":"de stof of het voorwerp wordt geproduceerd als een integraal onderdeel van een productieproces ; en"},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c869eb75ea46edb00c53c57e","quote":"verder gebruik is rechtmatig, m.a.w. de stof of het voorwerp voldoet aan alle voorschriften inzake producten, milieu en gezondheidsbescherming voor het specifieke gebruik en zal niet leiden tot over het geheel genomen ongunstige effecten op het milieu of de menselijke gezondheid."},{"id":"e6","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c869eb75ea46edb00c53c57e","quote":"Indien geen criteria op het niveau van de Unie zijn vastgesteld, kan de Regering gedetailleerde criteria vaststellen voor de toepassing van de in paragraaf 1 vastgelegde voorwaarden op specifieke stoffen of voorwerpen."}],"actor":{"text":"Whoever produces a substance or object as a side result of a production process and wants it treated as a by-product rather than waste.","evidenceIds":["e1"]},"action":{"text":"Such a substance or object may be classified as a by-product, not waste, only if all four conditions of § 1 are met.","evidenceIds":["e1"]},"conditions":[{"text":"Further use is certain.","evidenceIds":["e2"]},{"text":"It can be used directly without further processing other than normal production practice.","evidenceIds":["e3"]},{"text":"It is produced as an integral part of a production process.","evidenceIds":["e4"]},{"text":"Further use is lawful: it meets all product, environmental and health-protection requirements for the specific use and will not lead to overall adverse effects on the environment or human health.","evidenceIds":["e5"]}],"exceptions":[{"text":"Where no EU criteria exist, the Government may set detailed criteria for specific substances or objects; such implementing criteria were not read.","evidenceIds":["e6"]}],"limitations":["Research package rq-928bceffd63ccb9ba072d955b83e045e (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","§ 1 was replaced by the ordinance of 6 May 2021 (in force 22 May 2021 per the footnote). Whether construction or demolition work is a 'production process' in this sense, and whether surplus excavated soil or reusable materials from a site can be by-products in Brussels, was not verified; Brudalex (brussels-brudalex-2016) and the soil ordinance (brussels-soil-ordinance-2009) were searched for the follow-up of 10 December 2026: no by-product procedure under art. 8 was found (searching for 'bijproduct' and for references to art. 8; an empty search does not prove absence). For soils and recycled aggregates Brudalex instead sets conditions of use and traceability (chapters 8 and 9 of title IV) and an end-of-waste route (art. 3.6.3, marked as future law with entry into force 13 August 2027 in the copy), and soil ordinance art. 72 leaves the conditions for excavated soil to the Government. Flie must not classify a material as a by-product on its own.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist."]}
```

## lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9

- inputSha256: `4847a37abc68f5cc0e7dddf4c89740112521c211377f795aafb0653bdf88a7e4`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-fd7c30be8f72a9d94e4aa726 (context), brussels-waste-ordinance-2012/p-08186b5a012c972b2b1c3f04 (cited), brussels-waste-ordinance-2012/p-185c4befd873a2d5a14e07e2 (cited), brussels-waste-ordinance-2012/p-41f8e43e8ddce22e28f25ef9 (context), brussels-brudalex-2016/p-7014d11d38f98b9a4337408a (context), brussels-brudalex-2016/p-0c57958f912cae5e3441d6a4 (cited), brussels-brudalex-2016/p-887e64be3229d9eb1b766b4e (context), brussels-brudalex-2016/p-9c52a37bce94901285631853 (context), brussels-brudalex-2016/p-9855cc938a84708e66073f74 (cited), brussels-brudalex-2016/p-4aee311ab360c9ed2c1f83c9 (cited), brussels-brudalex-2016/p-08cb072e3683f74841c83075 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9","kind":"obligation","title":"Brussels waste ordinance arts. 23 and 24, § 1: the first producer or other holder treats its waste itself or has it treated by a dealer, installation, undertaking or collector, keeps responsibility for the full recovery or disposal when handing it over, must be able to prove how non-hazardous non-household waste was treated (own register, a contract or document from the installation, or a written contract or document from the collector or dealer confirming regular collection), and bears the cost of waste management","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"Elke eerste afvalproducent of andere houder van afvalstoffen verricht zelf de afvalverwerking of laat die verwerking verrichten door een handelaar, een installatie of een onderneming die afvalverwerkingshandelingen verricht, of laat daartoe regelingen treffen door een inzamelaar van afvalstoffen, met inachtneming van de artikelen 6 en 17."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"wordt de eerste producent of houder hierdoor niet vrijgesteld van zijn verantwoordelijkheid met betrekking tot de nuttige toepassing of verwijdering van het aldus overgedragen afval in zijn geheel."},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"Elke houder van niet-gevaarlijk afval ander dan huishoudelijk afval moet kunnen aantonen dat hij zelf de afvalstoffen verwerkt of dat laat doen door een handelaar, een installatie of onderneming die afvalverwerkingsoperaties verricht of door een inzamelaar."},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"als hij de afvalstoffen zelf verwerkt in een voor deze verwerking vergunde installatie, hij dit zelf moet kunnen bewijzen aan de hand van het bij artikel 45 beoogde afvalstoffenregister;"},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"als hij de afvalstoffen naar een verwerkingsinstallatie of -onderneming brengt of laat brengen, hij dit moet kunnen bewijzen aan de hand van een contract of eender welk door de installatie of onderneming afgeleverd document en, in voorkomend geval, kunnen aantonen dat deze installatie of onderneming de voorschriften van de artikelen 6 en 17 van de ordonnantie naleeft;"},{"id":"e6","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"indien hij het afval toevertrouwt aan een handelaar of een afvalinzamelaar, dient hij dat aan te tonen middels een schriftelijk contract of een geschreven document, afgeleverd door de afvalinzamelaar of de handelaar, dat bevestigt dat het afval regelmatig en systematisch wordt opgehaald, ongeacht de hoeveelheid op te halen afval."},{"id":"e7","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"De Regering kan de vorm en de inhoud van het contract of het bewijsdocument bepalen en legt de controleregels vast."},{"id":"e8","sourceId":"brussels-waste-ordinance-2012","passageId":"p-185c4befd873a2d5a14e07e2","quote":"moeten de kosten van het afvalbeheer [1 , met inbegrip van de kosten voor de noodzakelijke infrastructuur en de exploitatie ervan,]1 worden gedragen door de eerste afvalproducent, de huidige of de vorige houders van afvalstoffen."},{"id":"e9","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"De inzamelaars en vervoerders leveren het ingezamelde en vervoerde afval af bij de vergunde verwerkingsinstallaties"},{"id":"e10","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"Onverminderd Verordening (EG) nr. 1013/2006, kan de Regering de voorwaarden voor de verantwoordelijkheid nader bepalen en besluiten in welke gevallen de eerste producent de verantwoordelijkheid voor de gehele verwerkingsketen behoudt of in welke gevallen de verantwoordelijkheid van de eerste producent en de houder kan worden gedeeld met of overgedragen aan de verschillende actoren van de verwerkingsketen."},{"id":"e11","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"De factuur die de gegevens van vorige paragrafen 1 en 2 bevat, kan gelden als traceerbaarheidsdocument."},{"id":"e12","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"wordt elke afgifte van afvalstoffen aangetoond door een traceerbaarheidsdocument, ondertekend door de persoon die de afvalstoffen aanvaardt."},{"id":"e13","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"De afvalstoffenproducent die afvalstoffen produceert in het kader van zijn professionele activiteit aan een installatie of op de site van een derde geeft een traceerbaarheidsdocument af aan de eigenaar en/of beheerder van de installatie of site waar de afvalstoffen worden geproduceerd, indien hij de verantwoordelijkheid neemt voor het verwijderen van de afvalstoffen."},{"id":"e14","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"3. het bewijs van het beheer van ander dan huishoudelijk afval zoals vermeld in artikel 23 paragraaf 4 van de ordonnantie afvalstoffen"}],"actor":{"text":"Every first waste producer or other holder of waste; for the proof duty, every holder of non-hazardous waste other than household waste.","evidenceIds":["e1","e3"]},"action":{"text":"Treats its waste itself or has it treated by a dealer, an installation or undertaking performing waste treatment, or has a waste collector arrange it, and must be able to show which of these it did.","evidenceIds":["e1","e3"]},"conditions":[{"text":"If it treats the waste itself in a permitted installation, the proof is the waste register of art. 45.","evidenceIds":["e4"]},{"text":"If it brings or has the waste brought to a treatment installation or undertaking, the proof is a contract or any document issued by that installation or undertaking, and where relevant that it complies with arts. 6 and 17.","evidenceIds":["e5"]},{"text":"If it entrusts the waste to a dealer or collector, the proof is a written contract or written document issued by the collector or dealer confirming that the waste is collected regularly and systematically, whatever the quantity.","evidenceIds":["e6"]},{"text":"Collectors and transporters deliver collected waste to permitted treatment installations.","evidenceIds":["e9"]},{"text":"The Government may set the form and content of the contract or proof document and lays down the control rules.","evidenceIds":["e7"]},{"text":"Brudalex: every handover of waste is shown by a traceability document signed by the person accepting the waste, apart from the cases of art. 1.6, §§ 2 and 3 (art. 1.6, § 1); an invoice carrying the data of art. 1.4, §§ 1 and 2 can serve as traceability document (art. 1.4, § 3); the waste register holds the art. 23, § 4 proof (art. 1.7, § 2, 3).","evidenceIds":["e12","e11","e14"]},{"text":"Brudalex art. 1.6, § 4: a waste producer that produces waste in its professional activity at a third party's installation or site, and takes responsibility for removing it, gives a traceability document to the owner or manager of that installation or site. On a reading, this covers a contractor that removes the waste of its works from a client's site.","evidenceIds":["e13"]}],"exceptions":[{"text":"Handing waste over for preliminary treatment does not release the first producer or holder from responsibility for the full recovery or disposal; the Government may specify when responsibility is shared or transferred along the chain.","evidenceIds":["e2","e10"]}],"quantities":[{"text":"Under the polluter-pays principle, waste-management costs, including the necessary infrastructure and its operation, are borne by the first producer or the current or previous holders.","evidenceIds":["e8"]}],"limitations":["Research package rq-66c1fdbe306dc206e4b53e2a2ff91a8a (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","The Government may set the form and content of the contract or proof document and the control rules (art. 23, § 4, last paragraph); Brudalex arts. 1.3 to 1.7 (archived Justel consolidation brussels-brudalex-2016, text updated to 13 February 2025) were read for the follow-up of 10 December 2026 and are recorded above; the exceptions of art. 1.6, §§ 2 and 3 (handover to certain installations, yearly documents for non-hazardous waste collected at the first producer) were read but not detailed. Point 3° was replaced with effect from 1 January 2016 and part of it was repealed in 2021. Flie can keep such contracts and documents per site as the company's own evidence; it must not state that a document satisfies the legal proof requirement.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist."]}
```

## lk-a4126cc8-1428-492d-b00c-1b809be83e19

- inputSha256: `5516cf31f03757f78df95ccfc930a7ed44518898791a21aadbf756b6f902c9f6`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-c358db3611002261480a0313 (cited), brussels-waste-ordinance-2012/p-fd271a235cb26e82f58a86a8 (cited), brussels-waste-ordinance-2012/p-aca1393f2d7c7b10b479c5bb (context), brussels-waste-ordinance-2012/p-5c1a46ecb80cbec6a735a44f (context), brussels-waste-ordinance-2012/p-cb346d00e59f519d6c0ea120 (context), brussels-waste-ordinance-2012/p-fd0784c097c61df916454ce6 (cited), brussels-waste-ordinance-2012/p-d371caaf54272236c597901f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4126cc8-1428-492d-b00c-1b809be83e19","kind":"prohibition","title":"Brussels waste ordinance art. 18: abandoning waste in a public or private place outside places provided by the competent administrative authority, or without complying with the waste-management provisions, is prohibited; the Agency manages abandoned waste ex officio","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd271a235cb26e82f58a86a8","quote":"Het is verboden om afvalstoffen achter te laten op een openbare of privéplaats buiten de plaatsen die hiertoe door de bevoegde administratieve overheid voorzien zijn of zonder de bepalingen betreffende het beheer van afvalstoffen na te leven."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd271a235cb26e82f58a86a8","quote":"zorgt het Agentschap ambtshalve voor het beheer van achtergelaten afvalstoffen of laat daarvoor zorgen."},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c358db3611002261480a0313","quote":"Er moet voor gezorgd worden dat het afvalstoffenbeheer geen gevaar oplevert voor de gezondheid van de mens en geen nadelige gevolgen heeft voor het milieu"},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd0784c097c61df916454ce6","quote":"Art. 48.Wordt gestraft [1 met de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, degene die afvalstoffen achterlaat, in overtreding van artikel 18, § 1."}],"actor":{"text":"Anyone who leaves waste behind, including a contractor leaving site waste.","evidenceIds":["e1"]},"action":{"text":"Must not abandon waste in a public or private place outside the places provided for it by the competent administrative authority, or without complying with the waste-management provisions.","evidenceIds":["e1"]},"conditions":[{"text":"Waste management in general must not endanger human health or harm the environment (art. 17).","evidenceIds":["e3"]},{"text":"Art. 48 punishes whoever abandons waste in breach of art. 18, § 1 with the penalty of art. 31, § 1 of the Code of inspection, prevention, finding and punishment of environmental offences; the amount of that penalty is not in this ordinance.","evidenceIds":["e4"]}],"exceptions":[{"text":"Without prejudice to the ordinance of 25 March 1999, the regional Agency manages abandoned waste ex officio or has it managed.","evidenceIds":["e2"]}],"limitations":["Research package rq-928bceffd63ccb9ba072d955b83e045e (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","The criminal sanction is art. 48 (chapter 9), which refers to art. 31, § 1 of the Code of inspection, prevention, finding and punishment of environmental offences; that Code and the ordinance of 25 March 1999 were not read. Art. 25 (not quoted) charges the Agency's costs to whoever abandoned the waste unlawfully, otherwise to the occupier or owner of the place. Whether skips or containers on the public road need a municipal permit is a separate question not covered here.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-waste-ordinance-2012 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa

- inputSha256: `6b31a990cf78117c70020c98f3dbc953a134229b2e9b4abce9e7fb251ecacce1`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-88fa75306343117f24b960be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa","kind":"obligation","title":"Brudalex art. 4.8.1 (recycled aggregates, inserted by the decree of 24 October 2024): chapter 8 covers recycled aggregates used durably either bound in another material by a binder that prevents mixing with and leaching to soil or groundwater, or unbound without mixing with the soil, in which case they must cause no soil or groundwater pollution, not contact run-off or groundwater, stay clearly distinguishable and separately removable, have a stabilising or load-bearing function, and have a functional thickness justified in the planning or environmental permit application or standard specifications; other applications need a written request to Bruxelles Environnement (30 days to decide); temporary use on a worksite is allowed if the aggregates meet sections 4 and 5, the use is functionally necessary and described in the permit or worksite authorisation application, lasts at most three non-renewable years and the aggregates are fully removed at the end","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:\n1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;\n2. zich niet vermengen met de bodem."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 2. De aard van het bindmiddel van de gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 1, worden gebruikt, voorkomt dat de gerecycleerde granulaten zich vermengen met en uitlogen naar de bodem of het grondwater. Het bindmiddel zelf dat wordt gebruikt bij het toepassen van de gerecycleerde granulaten vermengt zich niet met, of loogt niet uit naar de bodem of het grondwater."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 3. De gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 2, worden gebruikt, voldoen aan de volgende cumulatieve voorwaarden:\n1. ze brengen geen bodem- en grondwaterverontreiniging teweeg in de zin van de ordonnantie bodem;\n2. ze komen niet in contact met het afstromend water en het grondwater. De verharding of de afdekking is zo aangebracht dat het water maximaal wegstroomt van het toepassingsgebied;\n3. ze zijn duidelijk te onderscheiden van de onderliggende en omringende bodem, zodanig dat ze eenvoudig en afzonderlijk te verwijderen zijn bij het wegvallen van de functie;\n4. ze hebben een stabiliserende of dragende functie voor de constructie;\n5. ze hebben een functionele toepassing en waarvan de dikte gemotiveerd is in de aanvraag van stedenbouwvergunning, milieuvergunning of, in voorkomend geval, in het typebestek;\n6. deze voorwaarden worden vermeld in het typebestek indien aanwezig."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 4. Wie beroep wilt doen op een toepassing die niet is opgenomen in paragraaf 2 of 3, dient een schriftelijke aanvraag in bij Leefmilieu Brussel. De aanvraag bevat een gedetailleerde beschrijving van de geplande toepassing van gerecycleerde granulaten en een rechtvaardiging waaruit blijkt dat de toepassing geen bodem- en grondwaterverontreiniging teweegbrengt. Leefmilieu Brussel beschikt over 30 dagen om de aanvraag goed te keuren of te weigeren."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:\n1. de gerecycleerde granulaten voldoen aan de voorwaarden van afdeling 4 en 5 van dit hoofdstuk;\n2. het gebruik functioneel noodzakelijk is voor het verloop van de werf en duidelijk omschreven is in de aanvraag tot stedenbouwkundige vergunning, milieuvergunning of werftoelating;\n3. het gebruik beperkt is tot de duur van de werf en voor maximaal drie jaar. Deze termijn is niet hernieuwbaar;\n4. de gerecycleerde granulaten op het einde van de werf, en ten laatste drie jaar na hun plaatsing, volledig verwijderd worden."}],"actor":{"text":"Producers and users of recycled aggregates in the Brussels-Capital Region: crusher operators, contractors, designers and clients applying recycled aggregates in a construction.","evidenceIds":["e1"]},"action":{"text":"Use recycled aggregates durably only bound in another material or unbound under the § 3 conditions, ask Bruxelles Environnement in writing for any other application, and keep temporary worksite use within the § 5 limits.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Bound use: the binder prevents the aggregates from mixing with and leaching to soil or groundwater, and the binder itself does not mix or leach.","evidenceIds":["e2"]},{"text":"Unbound use (cumulative): no soil or groundwater pollution; no contact with run-off or groundwater, the paving or cover sheds water away; clearly distinguishable and separately removable when the function ends; stabilising or load-bearing function for the construction; functional thickness justified in the planning or environmental permit application or standard specifications; conditions stated in the standard specifications if any.","evidenceIds":["e3"]},{"text":"Temporary worksite use: the aggregates meet sections 4 and 5 of the chapter; the use is functionally necessary and clearly described in the planning permit, environmental permit or worksite authorisation application; limited to the worksite's duration and at most three years.","evidenceIds":["e5"]}],"exceptions":[{"text":"Another application is possible on a written request to Bruxelles Environnement with a detailed description and a justification that it causes no soil or groundwater pollution.","evidenceIds":["e4"]}],"timing":[{"text":"Bruxelles Environnement decides on a request for another application within 30 days.","evidenceIds":["e4"]},{"text":"Temporary worksite use for at most three years, not renewable; full removal at the end of the worksite and at the latest three years after placing.","evidenceIds":["e5"]}],"quantities":[{"text":"Maximum three years of temporary use.","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 4.8.1 was inserted by the decree of 24 October 2024 (art. 2); the note after the article in the archive reads 'Inwerkingtreding : 01-08-2025' (block after the passage, not quoted), while other parts of chapter 8 (for example arts. 4.8.4, 4.8.7, 4.8.8) are future law from 13 August 2027. Whether art. 4.8.1 is in force on 9 December 2026 was not verified against the Moniteur.","§ 6 (aggregates used under chapter 9) and § 7 (titles I and III apply) are not covered; sections 4 and 5 of chapter 8 were only partly read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587

- inputSha256: `d02666232d85716a7afb6163071d697919caa726cc33dd8a952c624e385345b5`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (context), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (cited), brussels-brudalex-2016/p-8a8c23d6a792ded19845b76e (cited), brussels-brudalex-2016/p-8965177a059f3d222a656328 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587","kind":"obligation","title":"Brudalex art. 3.7.1 (separate collection of non-household waste, version of 23 June 2022): under art. 19 of the waste ordinance, the holder of non-household waste sorts sixteen listed streams, including PMD packaging, paper and cardboard, glass, bio-waste, hazardous waste, extended-producer-responsibility waste, textiles, metals, wood, hard plastics, expanded polystyrene, plastic film, plastic strapping and rubble; waste of chapter 17 of the waste list (construction and demolition waste) is sorted by the holder or carried to a permitted sorting installation; holders of waste from building and demolition sites that need no declaration or environmental permit are exempt from § 1 except for sorting hazardous waste (art. 3.7.1 § 3 does not mention § 2, so the chapter 17 rule is not stated to be lifted)","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;\n2. afvalstoffen van papier en karton, droog en proper;\n3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;\n4. bioafval bestaande uit volgende fracties:\na) biologisch afbreekbaar tuin- en parkafval;\nb) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;\n5. gevaarlijke afvalstoffen;\n6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;\n7. textielafvalstoffen;\n8. metaalafvalstoffen;\n9. houtafvalstoffen;\n10. afvalstoffen van harde kunststoffen;\n11. afvalstoffen van geëxpandeerd polystyreen;\n12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;\n13. afvalstoffen van plastic spanbanden;\n14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;\n15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;\n16. puin]1."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"§ 2. De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>"}],"actor":{"text":"Holder of non-household waste in the Brussels-Capital Region, including the holder of waste produced on a building or demolition site.","evidenceIds":["e1","e4"]},"action":{"text":"Sorts the listed streams (PMD packaging up to 8 litres, dry clean paper and cardboard, packaging glass, bio-waste, hazardous waste, EPR waste and used cooking oil, textiles, metals, wood, hard plastics, EPS, plastic film, plastic strapping, animal by-products, infectious care waste, rubble), and either sorts chapter 17 construction and demolition waste or carries it, or has it carried, to a permitted sorting installation.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The holder of waste from building and demolition sites that are not subject to a declaration or environmental permit under the permits ordinance is exempt from § 1, except for sorting hazardous waste.","evidenceIds":["e4"]}],"timing":[{"text":"§ 1 in the wording of the decree of 23 June 2022, in force on 8 August 2022.","evidenceIds":["e5"]}],"quantities":[{"text":"PMD stream covers empty packaging of at most 8 litres.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether this wording is in force on 9 December 2026 was not verified.","Which building and demolition sites are subject to a declaration or permit is set by the classification list (rubric 28 for worksites, amended by Brudalex art. 5.1; separate proposition); whether § 2 (chapter 17 waste) also falls under the § 3 exemption is not stated in the text: § 3 only excludes § 1.","Art. 19 of the waste ordinance of 14 June 2012 is archived (brussels-waste-ordinance-2012) and is not quoted here: its § 2 obliges every producer or holder of waste to sort it in accordance with the regulations in force. The waste list (Commission Decision 2000/532/EC, per Brudalex art. 1.9) was not read. § 4 of art. 3.7.1 (waste arising on board vehicles, trains, aircraft and ships) is not covered.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-08","evidenceIds":["e5"],"note":"Start of the present wording of Art. 3.7.1 of the Brussels waste decree of 1 December 2016 (Brudalex), changed by the Decree of 23 June 2022 with effect from 8 August 2022. An earlier wording applied before. §§ 2 and 3 carry no marker of their own."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cbf53107-b4ef-4191-9720-3f804cecbe3a

- inputSha256: `089b7da792df2caad4ef4a039035654c49e457f625b48ba724763de407f57ebe`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-d613bd655a356f87a7effdec (context), brussels-brudalex-2016/p-894a6a635a0a14272fb854e2 (cited), brussels-brudalex-2016/p-672298096b2c5ae3b0be74e2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cbf53107-b4ef-4191-9720-3f804cecbe3a","kind":"obligation","title":"Brudalex art. 4.9.14 (soil management report, in force from 1 August 2025): on the basis of the use declaration or receipt declaration, the registered soil management organisation issues a soil management report to the waste producer and the end user, or the contractor or subcontractor it engaged, confirming the intended use in or on the soil and its compliance with the approved technical report and transport authorisation; no report is issued for soils used in a soil treatment authorised by Bruxelles Environnement, where the final declaration confirms compliance","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-894a6a635a0a14272fb854e2","quote":"§ 1. Op basis van de aangifte tot gebruik of de ontvangstverklaring levert de geregistreerde grondbeheerorganisatie een grondbeheerrapport af aan de afvalstoffenproducent en de eindgebruiker, of de door hem gelaste aannemer of onderaannemer.\nHet grondbeheerrapport bevestigt het beoogde gebruik van de gronden of gerecycleerde granulaten in of op de bodem, en bevestigt dat dit gebruik voldoet aan de voorwaarden vermeld in de goedkeuring van het technisch verslag en de vervoerstoelating."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-894a6a635a0a14272fb854e2","quote":"§ 2. In afwijking van paragraaf 1 wordt geen grondbeheerrapport over gemaakt indien de gronden gebruikt werden in het kader van een door Leefmilieu Brussel toegelaten bodembehandeling.\nIn dit geval bevestigt de slotverklaring dat dit gebruik voldoet aan de voorwaarden van dit hoofdstuk.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-894a6a635a0a14272fb854e2","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Registered soil management organisation; recipients: the waste producer and the end user or the contractor or subcontractor it engaged.","evidenceIds":["e1"]},"action":{"text":"Issues a soil management report confirming the intended use and its compliance with the approved technical report and transport authorisation.","evidenceIds":["e1"]},"exceptions":[{"text":"No soil management report for soils used in a soil treatment authorised by Bruxelles Environnement; the final declaration confirms compliance instead.","evidenceIds":["e2"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025 per the archived notes. Whether this wording is in force unchanged on 9 December 2026 was not verified.","Under art. 3.6.3 (future law from 13 August 2027) soils not used in accordance with the management report lose end-of-waste status (separate proposition). A contractor would typically keep this report in the site file; that is a product inference, not in the text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-d910e98c-efb7-4ce3-bc5a-3b709689d032

- inputSha256: `4a60fca75ed941b7f86a84ff4644c03ad01ca5ca2cbeb4a3fe5f33e61f9efc63`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-e4ebcf4fde990015ae578473 (context), brussels-brudalex-2016/p-ab2132c9a6196180a0d2af90 (cited), brussels-brudalex-2016/p-7bac1a1bcb0ae9756961a79f (cited), brussels-brudalex-2016/p-ef5ecd1f1d70991cfc21d3e0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d910e98c-efb7-4ce3-bc5a-3b709689d032","kind":"definition","title":"Brudalex art. 4.9.1 (soils and recycled aggregates in or on the soil, in force from 1 August 2025): 'soil' (grond) is excavated or treated solid soil material with at most 25% by mass stony foreign matter and at most 1% by mass and volume other foreign matter; 'use in or on the soil' is filling, levelling, stabilising or raising ground in contact with the soil, outside a construction; 'existing fill' is a man-made layer placed before 20 January 2005; for chapter 9 the 'waste holder' is, in this order, the client of the earthworks at the excavation site (developer, owner of real rights), the contractor responsible for the earthworks, the collector, dealer or broker, or the permitted collection or treatment facility; the chapter covers soils and recycled aggregates used in or on the soil","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"1° \"grond\": vaste bestanddelen van de bodem, die vrij komen naar aanleiding van ontgravingen of bodembehandeling en waarvan het gehalte aan steenachtige bodemvreemde stoffen niet hoger is dan vijfentwintig massaprocent en waarvan het gehalte aan andere bodemvreemde stoffen niet hoger is dan één massa- en volumeprocent.\nDitzelfde type materiaal dat afkomstig is van een vergund grondbehandelingscentrum, een tijdelijke opslagplaats of een ontginning is inbegrepen in deze definitie;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"2° \"gebruik in of op de bodem\": een toepassing in contact met de bodem, met als doel het opvullen van ontgravingen, het nivelleren, het stabiliseren of het ophogen van terreinen en waarbij de toepassing geen deel uitmaakt van een constructie;"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"4° \"reeds bestaande ophoging\": bodemlaag die vóór 20 januari 2005 door de mens werd aangebracht om de topografie aan te passen naar zijn behoeften en die wordt gekenmerkt door een heterogene samenstelling (slib, zand, klei, bakstenen, beton, puin van metselwerk) die soms verontreinigd is door zware metalen en/of polycyclische aromatische koolwaterstoffen (PAK);"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"§ 2. Onverminderd artikel 3, 8° van de ordonnantie afvalstoffen wordt in dit hoofdstuk verstaan onder \"afvalstoffenhouder\", in de aangegeven volgorde:\n1. de opdrachtgever van de grondwerken op de plaats van uitgraving, zoals een bouwheer, een projectontwikkelaar, een houder van zakelijke rechten, of;\n2. de aannemer verantwoordelijk voor de grondwerken op de plaats van uitgraving, of;\n3. de inzamelaar, handelaar of makelaar van afvalstoffen, of;\n4. de hiervoor vergunde inzamel- of verwerkingsinrichting van afvalstoffen."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"§ 3. Dit hoofdstuk is van toepassing op het gebruik van:\n1. gronden;\n2. gerecycleerde granulaten die in of op de bodem gebruikt worden, in tegenstelling tot gerecycleerde granulaten behandeld in hoofdstuk 8."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-7bac1a1bcb0ae9756961a79f","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Clients, earthworks contractors, waste collectors and treatment facilities dealing with excavated soil or recycled aggregates used in or on the soil in the Brussels-Capital Region.","evidenceIds":["e4"]},"action":{"text":"Apply the chapter 9 definitions, including the ranked designation of the 'waste holder' (client first, then the contractor responsible for the earthworks).","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The ranking applies 'in the given order' at the excavation site; it is without prejudice to the general definition in art. 3, 8° of the waste ordinance.","evidenceIds":["e4"]}],"timing":[{"text":"'Existing fill' covers layers placed by man before 20 January 2005.","evidenceIds":["e3"]},{"text":"Art. 4.9.1 was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025.","evidenceIds":["e6"]}],"quantities":[{"text":"Soil: stony foreign matter at most 25% by mass, other foreign matter at most 1% by mass and volume.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025 per the archived notes. Whether this wording is in force unchanged on 9 December 2026 was not verified.","Point 3° (list of foreign matter) and 5° ('work zone') are summarised only in part; the ranking of the waste holder decides who bears duties such as the technical report (art. 4.9.11 § 2) but the passage does not say how the ranking works when the client is absent.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-e2044324-950c-428f-8769-02d3923bc2be

- inputSha256: `8d085bb437339bc534ffa9a25caf1c612497a752b5e07bfdbd19288ece81a359`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-b5301b70fd07695cfff023f8 (cited), brussels-brudalex-2016/p-a5b24b84b838b0f9c136b737 (cited), brussels-brudalex-2016/p-152c6e95ceb199406b9a64af (context), brussels-brudalex-2016/p-fa10355aaf03d15f5a1fce5f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2044324-950c-428f-8769-02d3923bc2be","kind":"obligation","title":"Brudalex art. 4.9.11 (technical report, in force from 1 August 2025): before soil or recycled aggregates are used in or on the soil, the initial waste holder has a technical report drawn up and sends it to a registered soil management organisation, which approves or rejects it or asks for additions within 30 days (then 15 days after receiving them) and states the conditions of use; no report is needed for soil from a parcel not in the soil-status inventory or only in category 1 with less than 250 m³ excavated on that parcel, soil from a soil treatment used under its conformity declaration or limited-duration treatment, soil reused on the spot on the public road where the works are not on a category 0 parcel, or soil from outside Brussels below 250 m³ with no sign of pollution","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 1. Voor het gebruik van gronden of gerecycleerde granulaten in of op de bodem wordt een technisch verslag opgemaakt, behalve in de volgende gevallen:\n1. de gronden zijn afkomstig van een perceel dat niet in de inventaris van de bodemtoestand opgenomen is of dat enkel opgenomen is in categorie 1, en waarvan het volume gronden dat op dit perceel uitgegraven wordt minder dan 250 m3 bedraagt, of;\n2. de gronden zijn afkomstig van een uitgraving in het kader van een bodembehandeling en ze worden gebruikt volgens de voorwaarden van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel, of volgens de voorwaarden van een behandeling van beperkte duur, overeenkomstig de bepalingen van de ordonnantie bodem, of;\n3. de gronden op de openbare weg ter plaatse hergebruikt worden en de werken niet plaatsvinden op een perceel in categorie 0 van de inventaris van de bodemtoestand, of;\n4. de gronden zijn afkomstig van een terrein buiten het Brussels Hoofdstedelijk Gewest, het totale volume bedraagt minder dan 250 m3 en er zijn geen aanwijzingen dat ze verontreinigd zijn volgens de voor die gronden geldende criteria."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 2. Het opstellen van het technisch verslag is ten laste van de initiële afvalstoffenhouder."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 3. Het technisch verslag wordt aan de geregistreerde grondbeheerorganisatie overgemaakt, vóór het gebruik van de grond of de gerecycleerde granulaten."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 4. Na ontvangst van het technisch verslag heeft de geregistreerde grondbeheerorganisatie 30 dagen de tijd om:\n- ofwel het al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk;\n- ofwel aanvullingen op te leggen, binnen een door hen gestelde redelijke termijn. Na ontvangst van de aanvullingen heeft de grondbeheerorganisatie vijftien dagen de tijd om het technisch verslag al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk.\n§ 5. In het document van de goedkeuring van het technisch verslag bevestigt de geregistreerde grondbeheerorganisatie, in voorkomend geval, op basis van de conclusies van het technisch verslag, onder welke voorwaarden de gronden of de gerecycleerde granulaten gebruikt kunnen worden.\n§ 6. De goedkeuring van het technisch verslag wordt aan de volgende personen ter kennis gebracht:\n- de initiële afvalstoffenhouder die de verplichting heeft om het technisch verslag op te stellen;\n- de houder van zakelijke rechten van het perceel waarop de gronden zullen worden uitgegraven.]1"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-b5301b70fd07695cfff023f8","quote":"§ 2. Het technisch verslag wordt opgesteld door een bodemverontreinigingsdeskundige volgens de codes van goede praktijken ter beschikking gesteld door Leefmilieu Brussel."}],"actor":{"text":"The initial waste holder of the excavated soil or aggregates (under art. 4.9.1 § 2 first the client of the earthworks, then the contractor responsible for them).","evidenceIds":["e2"]},"action":{"text":"Has a technical report drawn up by a soil-pollution expert and sends it to a registered soil management organisation before the soil or aggregates are used in or on the soil.","evidenceIds":["e1","e2","e3","e6"]},"conditions":[{"text":"The organisation approves or not within 30 days, or imposes additions within a reasonable period and then decides within 15 days; the approval states the conditions of use and is notified to the initial waste holder and the holder of real rights of the excavation parcel.","evidenceIds":["e4"]}],"exceptions":[{"text":"No technical report: (1) soil from a parcel not in the soil-status inventory or only in category 1, with less than 250 m³ excavated on that parcel; (2) soil from a soil treatment used under the conformity declaration of the remediation or risk-management proposal or a limited-duration treatment; (3) soil reused on the spot on the public road, the works not being on a category 0 parcel; (4) soil from outside the Brussels-Capital Region, less than 250 m³ in total, with no indication of pollution.","evidenceIds":["e1"]}],"timing":[{"text":"Report sent before use; 30 days for the organisation's decision, 15 days after additions; in force from 1 August 2025.","evidenceIds":["e3","e4","e5"]}],"quantities":[{"text":"250 m³ thresholds in exceptions (1) and (4).","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025 per the archived notes. Whether this wording is in force unchanged on 9 December 2026 was not verified.","Arts. 4.9.9, 4.9.12 and 4.9.13 (same archived source, in force 1 August 2025) were read for the second opinion; they are not quoted here and have no proposition yet. Art. 4.9.12: the party ordering the transport and the carrier are registered with a registered soil management organisation; a prior transport declaration (or, for reuse on the parcel of excavation, a use declaration by the waste holder) goes to the organisation, which answers within five days with a request to complete, an objection, or a transport or use authorisation; the traceability documents follow within five days after each transport. Art. 4.9.13: the end user, or the contractor or subcontractor it engaged, sends a receipt declaration within fifteen days after receiving the material. Art. 4.9.9: the waste holder and the end user put clauses in the tender or contract documents that guarantee the chapter is applied. Art. 4.9.8 (electronic exchange) is marked with an in-force date of 13 August 2027.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e5"],"note":"Start of Art. 4.9.11 of the Brussels waste decree of 1 December 2016 (Brudalex), inserted by Art. 3 of the Decree of 24 October 2024 and in force 1 August 2025. That amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-accessibility-decree-2009 p-96a3e864a565cd357fe57997 (context by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
Afdeling V. Bepalingen met betrekking tot parkeerplaatsen (... - ...)
```

### flemish-accessibility-decree-2009 p-cd89831c7a5d3ec638ce1d2c (cited by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
Artikel 27. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 21.
Inhoud
Als een constructie beschikt over één tot en met honderd eigen parkeerplaatsen, moet minstens zes procent van het totale aantal parkeerplaatsen, en minstens één parkeerplaats, een aangepaste parkeerplaats zijn. Vanaf vijf tot en met honderd eigen parkeerplaatsen, moeten de aangepaste parkeerplaatsen ook voorbehouden parkeerplaatsen zijn.
Als een constructie beschikt over meer dan honderd eigen parkeerplaatsen, moet bovendien per extra schijf van vijftig parkeerplaatsen, telkens één parkeerplaats een aangepaste en voorbehouden parkeerplaats zijn.
Als het totale aantal nieuw aan te leggen parkeerplaatsen minder bedraagt dan zes procent van het totale aantal parkeerplaatsen, beperkt de verplichting van het eerste en het tweede lid zich tot de nieuw aan te leggen parkeerplaatsen.
Een aangepaste parkeerplaats voldoet aan de volgende normen :
1° ze bevindt zich zo dicht mogelijk bij de toegankelijke ingang van de constructie of bij de voetgangersuitgang van de parkeervoorziening;
2° bij dwarsparkeren en schuinparkeren bedraagt de breedte van de aangepaste parkeerplaats minstens 350 cm en bij langsparkeren bedraagt de lengte van de aangepaste parkeerplaats minstens 600 cm;
3° het oppervlak van de aangepaste parkeerplaats helt niet meer dan twee procent.
Om als voorbehouden parkeerplaats in aanmerking te komen, moet een parkeerplaats aan de bepalingen van de derde alinea voldoen en voorbehouden worden voor personen met een handicap, conform het koninklijk besluit houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg van 1 december 1975, en aangegeven volgens de bepalingen van het voormelde koninklijk besluit en het ministerieel besluit van 11 oktober 1976 waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald.
```

### flemish-accessibility-decree-2009 p-bec8aba7c02d88314b89a6c2 (context by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
Afdeling VI. Bepalingen met betrekking tot vaste inrichtingselementen (... - ...)
```

### brussels-waste-ordinance-2012 p-1509816b02c0e7639468ea47 (context by lk-1f159ee0-f26e-41c4-b7f9-672e60b9570d)

```text
Art. 21.§ 1. De activiteiten ter voorbereiding van hergebruik, de nuttige toepassing van afvalstoffen door recycling en hergebruik worden aangemoedigd.
§ 2. [1 Hiertoe treft de Regering alle nodige maatregelen om met name :]1
1° [1 het opzetten en ondersteunen van netwerken voor voorbereiding voor hergebruik en reparatie aan te moedigen, inclusief voor elektrische en elektronische apparatuur, textiel en meubelen, alsmede verpakkingen, bouwmaterialen en -producten, door met name onder de door haar vastgestelde voorwaarden subsidies toe te kennen aan actoren die in deze sector actief zijn en door het vergemakkelijken, wanneer dat verenigbaar is met correct afvalbeheer, van de toegang van deze netwerken tot door inzamelingsregelingen of -installaties gehouden afval dat kan worden voorbereid voor hergebruik maar niet bestemd is voor voorbereiding voor hergebruik door diezelfde regelingen of installaties ;]1
2° economische instrumenten en aanbestedingscriteria te gebruiken, zoals de opname, in de bestekken van het bestuur, de instellingen van openbaar nut van het Brussels Hoofdstedelijk Gewest en de lokale besturen, van bepalingen [1 ter stimulering]1 om bestanddelen te hergebruiken, bijproducten of stoffen te gebruiken afkomstig van recycling of andere vormen van nuttige toepassing;
[1 3° de uitvoering van de maatregelen inzake hergebruik te monitoren en te evalueren door het hergebruik te meten ;
4° de ontwikkeling van de activiteiten van bedrijven en verenigingen uit de sociale economie die zich bezighouden met het inzamelen, sorteren, hergebruiken, recyclen en nuttig toepassen van afval specifiek te bevorderen.]1
§ 3. De aan de erkende ondernemingen voor hergebruik toevertrouwde opdracht is een opdracht van algemeen nut.
[1 § 4. De Regering neemt maatregelen ter bevordering van selectieve sloop om de verwijdering en veilige verwerking van gevaarlijke stoffen mogelijk te maken en hergebruik, voorbereiding voor hergebruik, en recycling van hoge kwaliteit door middel van selectieve verwijdering van materialen te faciliteren, en ter bevordering van het opzetten van sorteersystemen voor bouw- en sloopafval voor ten minste het volgende : hout, minerale bestanddelen (beton, bakstenen, tegels en keramische producten, stenen), metaal, glas, plastic en pleister.]1
----------
(1)<ORD 2021-05-06/01, art. 12, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-waste-ordinance-2012 p-fd7c30be8f72a9d94e4aa726 (cited by lk-1f159ee0-f26e-41c4-b7f9-672e60b9570d, lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9)

```text
Art. 22.§ 1. Onverminderd paragraaf 2 bepaalt de Regering de doelstellingen inzake de streefcijfers op het vlak van voorbereiding voor hergebruik, recycling en elke andere vorm van nuttige toepassing. De doelstellingen kunnen voor sommige categorieën van afvalstoffen verduidelijkt worden.
§ 2. Vanaf 2020 moeten de voorbereiding voor hergebruik en recycling van afvalstoffen, zoals ten minste papier, karton, metaal, plastic en glas uit [1 huishoudelijk afval]1, minimum in totaal 50 gewichtsprocent bereiken.
Vanaf 2020 moeten de voorbereiding voor hergebruik, recycling en andere nuttige toepassingen van materiaal, met inbegrip van opvulactiviteiten waarbij afval ter vervanging van ander materiaal gebruikt wordt, van niet-gevaarlijk bouw- en sloopafval met uitzondering van in de natuur voorkomende materialen zoals omschreven in categorie 17 05 04 van de lijst van afvalstoffen zoals bedoeld in artikel 10, een minimum van 70 % in gewicht bereiken.
De Regering is ertoe gemachtigd de nodige maatregelen te treffen om de in alinea's 1 en 2 beschreven doelstellingen te verwezenlijken.
[1 § 3. Vanaf 2025 wordt de voorbereiding voor hergebruik en de recycling van stedelijk afval verhoogd tot minimaal 55 gewichtsprocent.
Vanaf 2030 wordt de voorbereiding voor hergebruik en de recycling van stedelijk afval verhoogd tot minimaal 60 gewichtsprocent.
Vanaf 2035 wordt de voorbereiding voor hergebruik en de recycling van stedelijk afval verhoogd tot minimaal 65 gewichtsprocent.
§ 4. De voorschriften inzake de berekening van de mate waarin de doelstellingen van de paragrafen 2 en 3 verwezenlijkt zijn, zijn opgenomen in bijlage 6.
§ 5. De Regering zet een doeltreffend systeem op voor de kwaliteitscontrole en traceerbaarheid van stedelijk afval om te waarborgen dat aan de voorwaarden van paragraaf 1, punt c), en paragraaf 2 van bijlage 6 wordt voldaan. Om de betrouwbaarheid en nauwkeurigheid van de verzamelde gegevens over gerecycleerd afval te verzekeren, kan het systeem bestaan uit elektronische registers, technische specificaties voor de kwaliteitseisen voor gesorteerd afval of gemiddelde verliespercentages voor gesorteerd afval voor verschillende soorten afval en afvalbeheerpraktijken. Gemiddelde verliespercentages mogen alleen worden gebruikt wanneer er niet op een andere wijze betrouwbare gegevens kunnen worden verkregen.]1
----------
(1)<ORD 2021-05-06/01, art. 13, 008; Inwerkingtreding : 22-05-2021>
HOOFDSTUK 5. - Verantwoordelijkheid voor het beheer van afvalstoffen en uitgebreide producentenverantwoordelijkheid van producten
Afdeling 1. - Materiële verantwoordelijkheid voor het beheer van afvalstoffen
```

### brussels-waste-ordinance-2012 p-08186b5a012c972b2b1c3f04 (cited by lk-1f159ee0-f26e-41c4-b7f9-672e60b9570d, lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9)

```text
Art. 23.§ 1. Elke eerste afvalproducent of andere houder van afvalstoffen verricht zelf de afvalverwerking of laat die verwerking verrichten door een handelaar, een installatie of een onderneming die afvalverwerkingshandelingen verricht, of laat daartoe regelingen treffen door een inzamelaar van afvalstoffen, met inachtneming van de artikelen 6 en 17.
§ 2. De inzamelaars en vervoerders leveren het ingezamelde en vervoerde afval af bij de vergunde verwerkingsinstallaties, in overeenstemming met de bepalingen van de artikelen 6 en 17.
§ 3. Indien er, voor voorafgaande behandeling, afval van de eerste producent of houder wordt afgegeven aan één van de in paragraaf 1 bedoelde natuurlijke of rechtspersonen, wordt de eerste producent of houder hierdoor niet vrijgesteld van zijn verantwoordelijkheid met betrekking tot de nuttige toepassing of verwijdering van het aldus overgedragen afval in zijn geheel.
Onverminderd Verordening (EG) nr. 1013/2006, kan de Regering de voorwaarden voor de verantwoordelijkheid nader bepalen en besluiten in welke gevallen de eerste producent de verantwoordelijkheid voor de gehele verwerkingsketen behoudt of in welke gevallen de verantwoordelijkheid van de eerste producent en de houder kan worden gedeeld met of overgedragen aan de verschillende actoren van de verwerkingsketen.
§ 4. Elke houder van niet-gevaarlijk afval ander dan huishoudelijk afval moet kunnen aantonen dat hij zelf de afvalstoffen verwerkt of dat laat doen door een handelaar, een installatie of onderneming die afvalverwerkingsoperaties verricht of door een inzamelaar.
Daarbij geldt dat :
1° als hij de afvalstoffen zelf verwerkt in een voor deze verwerking vergunde installatie, hij dit zelf moet kunnen bewijzen aan de hand van het bij artikel 45 beoogde afvalstoffenregister;
2° als hij de afvalstoffen naar een verwerkingsinstallatie of -onderneming brengt of laat brengen, hij dit moet kunnen bewijzen aan de hand van een contract of eender welk door de installatie of onderneming afgeleverd document en, in voorkomend geval, kunnen aantonen dat deze installatie of onderneming de voorschriften van de artikelen 6 en 17 van de ordonnantie naleeft;
3° [1 indien hij het afval toevertrouwt aan een handelaar of een afvalinzamelaar, dient hij dat aan te tonen middels een schriftelijk contract of een geschreven document, afgeleverd door de afvalinzamelaar of de handelaar, dat bevestigt dat het afval regelmatig en systematisch wordt opgehaald, ongeacht de hoeveelheid op te halen afval. [2 ...]2]1
De Regering kan de vorm en de inhoud van het contract of het bewijsdocument bepalen en legt de controleregels vast.
[1 ...]1
----------
(1)<ORD 2015-12-18/36, art. 21, 004; Inwerkingtreding : 01-01-2016>
(2)<ORD 2021-05-06/01, art. 14, 008; Inwerkingtreding : 22-05-2021>
Afdeling 2. - Financiële verantwoordelijkheid voor het beheer van afvalstoffen
```

### brussels-waste-ordinance-2012 p-20df597c9967c3d0f0efb60d (context by lk-53edb712-3923-438c-8897-21e24a70d8cd)

```text
Art. 7. § 1. De Regering neemt passende maatregelen, in samenwerking met de andere entiteiten die samen de Belgische Staat vormen, en de andere Lidstaten van de Europese Unie, wanneer zulks noodzakelijk of raadzaam is, om een adequaat geïntegreerd netwerk tot stand te brengen van afvalverwijderingsinstallaties en van installaties voor de nuttige toepassing van gemengd gemeentelijk afval, ingezameld van particuliere huishoudens, ook indien die inzameling dergelijk afval van andere producenten omvat, rekening houdend met de beste beschikbare technieken. Dit past in het perspectief om tot een geringere afvalverwijdering te komen en om preventie, voorbereiding tot hergebruik en recycleren te verhogen.
§ 2. Dit netwerk moet het mogelijk maken om afval te verwijderen of afval als bedoeld in paragraaf 1 nuttig toe te passen in een van de meest nabijgelegen daartoe geschikte installaties, met behulp van de geschiktste methoden en technologieën, om een hoog niveau van bescherming van het milieu en de volksgezondheid te waarborgen.
§ 3. Dit netwerk moet zo worden opgezet, rekening houdend met de geografische omstandigheden en de behoefte aan gespecialiseerde installaties voor bepaalde soorten afval, met als doelstelling zelfvoorzienend te worden zowel voor afvalverwijdering als voor nuttige toepassing van afval als bedoeld in paragraaf 1, zonder dat het Gewest hoeft te beschikken over de volledige waaier aan installaties voor een definitieve nuttige toepassing op zijn grondgebied.
Afdeling 4. - Kwalificatiecriteria
Onderafdeling 1. - Bijproducten
```

### brussels-waste-ordinance-2012 p-c869eb75ea46edb00c53c57e (cited by lk-53edb712-3923-438c-8897-21e24a70d8cd)

```text
Art. 8.§ 1. [1 In overeenstemming met eventuele criteria die op het niveau van de Europese Unie bepaald zouden worden, kan een stof die of een voorwerp dat het resultaat is van een productieproces dat niet in de eerste plaats bedoeld is voor de productie van die stof of dat voorwerp, alleen als een bijproduct en niet als een afvalstof worden aangemerkt, indien wordt voldaan aan de volgende voorwaarden :
1° het is zeker dat de stof of het voorwerp zal worden gebruikt ;
2° de stof of het voorwerp kan onmiddellijk worden gebruikt zonder verdere andere behandeling dan die welke bij de normale productie gangbaar is ;
3° de stof of het voorwerp wordt geproduceerd als een integraal onderdeel van een productieproces ; en
4° verder gebruik is rechtmatig, m.a.w. de stof of het voorwerp voldoet aan alle voorschriften inzake producten, milieu en gezondheidsbescherming voor het specifieke gebruik en zal niet leiden tot over het geheel genomen ongunstige effecten op het milieu of de menselijke gezondheid.]1
§ 2. Rekening houdend met paragraaf 1 :
1° kan de Regering de procedures vastleggen volgens welke een stof of een voorwerp beschouwd wordt als een bijproduct en niet als een afvalstof;
2° kan de Regering, overeenkomstig artikel 6 van de ordonnantie van 5 juni 1997, algemene exploitatievoorwaarden vastleggen waarin, voor een ingedeelde inrichting, een stof of een voorwerp als een bijproduct wordt beschouwd;
3° kunnen de bevoegde overheden voor het afleveren van een milieuvergunning en de bevoegde overheden voor het vastleggen van de bijzondere exploitatievoorwaarden voor ingedeelde inrichtingen waarvoor een aangifte moet worden gedaan, exploitatievoorwaarden vastleggen die de omstandigheden preciseren waarin voor een ingedeelde inrichting, een stof of een voorwerp als een bijproduct wordt beschouwd.
[1 § 3. Indien geen criteria op het niveau van de Unie zijn vastgesteld, kan de Regering gedetailleerde criteria vaststellen voor de toepassing van de in paragraaf 1 vastgelegde voorwaarden op specifieke stoffen of voorwerpen.]1
----------
(1)<ORD 2021-05-06/01, art. 6, 008; Inwerkingtreding : 22-05-2021>
Onderafdeling 2. - Einde-afvalfase
```

### brussels-waste-ordinance-2012 p-ddb1cfa08e2c7ed08832096c (context by lk-53edb712-3923-438c-8897-21e24a70d8cd)

```text
Art. 9.§ 1. Sommige specifieke afvalstoffen zijn niet langer afvalstoffen, wanneer zij een recyclingsbehandeling of een andere behandeling voor nuttige toepassing hebben ondergaan en voldoen aan op Europees niveau bepaalde specifieke criteria.
§ 2. [1 Voor de afvalstoffen waarvoor er geen enkel specifiek criterium werd bepaald op het niveau van de Europese Unie, zorgt de Regering ervoor dat afval dat een behandeling voor recycling of andere nuttige toepassing heeft ondergaan, niet langer als afval wordt beschouwd indien het aan de volgende voorwaarden voldoet :
1° de stof of het voorwerp is bestemd om te worden gebruikt voor specifieke doelen ;
2° er is een markt voor of vraag naar de stof of het voorwerp ;
3° de stof of het voorwerp voldoet aan de technische voorschriften voor de specifieke doelen en aan de voor producten geldende wetgeving en normen ; en tevens
4° het gebruik van de stof of het voorwerp heeft over het geheel genomen geen ongunstige effecten voor het milieu of de menselijke gezondheid.]1
§ 3. Rekening houdend met het bepaalde in paragraaf 1 en 2 :
1° kan de Regering procedures vastleggen voor het bepalen van de einde-afvalfase van afval;
2° kan de Regering, in overeenstemming met artikel 6 van de ordonnantie van 5 juni 1997, algemene exploitatievoorwaarden goedkeuren, die de voorwaarden preciseren, waaronder specifieke afvalstoffen, binnen een ingedeelde inrichting, niet langer afvalstoffen zijn;
3° kunnen de bevoegde overheden voor de aflevering van een milieuvergunning en de bevoegde overheden voor de bepaling van bijzondere exploitatievoorwaarden bij ingedeelde inrichtingen onderworpen aan aangifte, exploitatievoorwaarden goedkeuren die de voorwaarden preciseren waaronder specifieke afvalstoffen, binnen een ingedeelde inrichting, niet langer afvalstoffen zijn [1 op grond van de voorwaarden van paragraaf 2 en dit, in voorkomend geval, in lijn met de vereisten van paragraaf 4, onder 1° tot en met 5°, en rekening houdend met grenswaarden voor verontreinigende stoffen en eventuele negatieve gevolgen voor het milieu en de menselijke gezondheid.
Deze overheden kunnen informatie over hun besluiten per geval en het resultaat van de verificatie door bevoegde autoriteiten langs elektronische weg bekendmaken.]1.
§ 4. [1 Indien geen criteria op het niveau van de Unie zijn vastgesteld, kan de Regering gedetailleerde criteria vaststellen voor de toepassing van de in paragraaf 2 vastgelegde voorwaarden op bepaalde soorten afval. Die gedetailleerde criteria houden rekening met eventuele nadelige effecten voor het milieu en de menselijke gezondheid van de stof of het voorwerp en zijn in overeenstemming met de volgende eisen :
1° afvalmateriaal dat als input voor de handeling voor nuttige toepassing mag worden gebruikt ;
2° toegelaten verwerkingsprocessen en -technieken ;
3° kwaliteitscriteria voor eindeafvalmaterialen die het resultaat zijn van de handeling voor nuttige toepassing overeenkomstig de toepasselijke productnormen, waaronder indien nodig grenswaarden voor verontreinigende stoffen ;
4° vereisten waaraan beheerssystemen moeten voldoen om aan te tonen dat de eindeafvalcriteria zijn nageleefd, met inbegrip van kwaliteitscontrole en interne controle en, in voorkomend geval, accreditatie ; en
5° een vereiste inzake een conformiteitsverklaring.]1
[1 § 5. Een natuurlijke of rechtspersoon die :
a) voor de eerste maal een materiaal gebruikt dat niet langer afval is en niet in de handel is gebracht, of
b) een materiaal voor het eerst sinds het niet langer afval is in de handel brengt,
```

### brussels-waste-ordinance-2012 p-185c4befd873a2d5a14e07e2 (cited by lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9)

```text
Art. 24.[1 § 1.]1 Overeenkomstig het beginsel " de vervuiler betaalt " moeten de kosten van het afvalbeheer [1 , met inbegrip van de kosten voor de noodzakelijke infrastructuur en de exploitatie ervan,]1 worden gedragen door de eerste afvalproducent, de huidige of de vorige houders van afvalstoffen.
Daartoe ontwikkelt de Regering de regels van de tarifering voor het inzamelen of het behandelen van afvalstoffen, die preventie, voorbereiding voor hergebruik en recycling van afval bevorderen.
[1 § 2. Onverminderd de artikelen 26 en 26/1 kan de Regering besluiten de kosten van het afvalbeheer geheel of gedeeltelijk te laten dragen door de producent van het product waaruit het afval is voortgekomen, en de distributeurs van een dergelijk product in deze kosten te laten delen.]1
----------
(1)<ORD 2021-05-06/01, art. 15, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-waste-ordinance-2012 p-41f8e43e8ddce22e28f25ef9 (context by lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9)

```text
Art. 24/1. [1 GEANNULEERD (Zie NOTA)]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/36, art. 22, 004; Inwerkingtreding : 01-01-2016>
(NOTA : bij arrest nr 123/2016 van 22-09-2016 (B.St. 12-10-2016, p. 69419), heeft het Grondwettelijk Hof het wijzigende artikel 22 vernietigd)
```

### brussels-brudalex-2016 p-7014d11d38f98b9a4337408a (context by lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9)

```text
Art. 1.3. De traceerbaarheid van afvalstoffen in de zin van artikel 46 van de ordonnantie afvalstoffen wordt gegarandeerd door het traceerbaarheidsdocument. Deze traceerbaarheid is niet van toepassing voor afvalstoffen afkomstig van huishoudens totdat deze worden aanvaard voor inzameling, verwijdering of nuttige toepassing door een vergunde installatie of onderneming.
```

### brussels-brudalex-2016 p-0c57958f912cae5e3441d6a4 (cited by lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9)

```text
Art. 1.4.Traceerbaarheidsdocument
§ 1. Het traceerbaarheidsdocument voor niet gevaarlijke afvalstoffen bevat minstens de volgende gegevens:
1. datum van vervoer, afgifte of indien van toepassing de frequentie van ophaling;
2. naam, adres en ondernemingsnummer van de afvalstoffenhouder en het adres van inontvangstneming van de afvalstoffen, indien verschillend;
3. naam, adres en registratie- of erkenningsnummer van de inzamelaar, handelaar of makelaar, indien van toepassing;
4. naam, adres en registratienummer van de vervoerder(s), indien van toepassing;
5. naam, ondernemingsnummer en adres van de uitbatingszetel van de onderneming waar de afvalstoffen worden afgegeven;
6. aard van de verwerking in overeenstemming met de in bijlagen 1 en 2 van de ordonnantie afvalstoffen opgenomen lijsten (D- of R-code);
7. hoeveelheid in ton, kg, mü of indien van toepassing de verzamelstaat van de opgehaalde hoeveelheden;
8. omschrijving van de afvalstoffen;
9. de code van de afvalstoffenlijst.
§ 2. Aanvullend bij de gegevens van § 1, bevat het traceerbaarheidsdocument voor gevaarlijke afvalstoffen de volgende gegevens:
1. samenstelling en fysische eigenschappen van de afvalstof;
2. type en aantal verpakkingen;
3. speciale instructies voor het vervoer indien van toepassing.
§ 3. De factuur die de gegevens van vorige paragrafen 1 en 2 bevat, kan gelden als traceerbaarheidsdocument.
§ 4. Het Instituut kan een model van het traceerbaarheidsdocument ter beschikking stellen aan het publiek.
[1 § 5. 1. In het geval van een grensoverschrijdende overbrenging van afvalstoffen zoals bedoeld in de Verordening (EG) nr. 1013/2006 gelden de door deze verordening opgelegde documenten als traceerbaarheidsdocument in de zin van dit besluit.
2. In het geval van een overbrenging van dierlijke bijproducten, met uitzondering van keukenafval en etensresten van categorie 3, geldt het handelsdocument zoals bedoeld in bijlage VIII, hoofdstuk III, punt 6 van de Verordening (EU) nr. 142/2011 als traceerbaarheidsdocument in de zin van dit besluit.]1
[2 § 6. In afwijking van de gegevens van paragrafen 1 en 2, bevat het traceerbaarheidsdocument voor gerecycleerde granulaten met een beoogd gebruik niet in of op de bodem, de gegevens vermeld in de conformiteitsverklaring zoals vastgelegd in artikelen 4.8.15 en 4.8.16 van huidig besluit en bevestigd in het afgeleverd granulatenbeheerrapport.
```

### brussels-brudalex-2016 p-887e64be3229d9eb1b766b4e (context by lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9)

```text
§ 7. Aanvullend bij de gegevens van paragrafen 1 en 2, bevat het traceerbaarheidsdocument voor gronden en gerecycleerde granulaten met een beoogd gebruik in of op de bodem, in voorkomend geval, de volgende gegevens:
1. de referentie en de datum van de goedkeuring van het technisch verslag en de grondverzettoelating;
2. de referentie en de datum van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel;
3. de referentie en de datum van de melding tot behandeling van beperkte duur.]2
----------
(1)<BESL 2022-06-23/14, art. 1.4, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-9c52a37bce94901285631853 (context by lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9)

```text
[2 § 6. Het traceerbaarheidsdocument van gerecycleerde granulaten wordt ingevuld en ondertekend, vóór het vervoer aanvangt, door de producent van de gerecycleerde granulaten.
Hij is verantwoordelijk voor het aanmelden van het document in het digitaal platform van de geregistreerde beheerorganisatie waarbij hij is aangesloten.
Het document wordt overhandigd aan de vervoerder.]2
----------
(1)<BESL 2022-06-23/14, art. 1.5, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.4, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-9855cc938a84708e66073f74 (cited by lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9)

```text
Art. 1.6.Traceerbaarheid bij overdracht
§ 1. Uitgezonderd de gevallen voorzien in paragrafen 2 en 3, wordt elke afgifte van afvalstoffen aangetoond door een traceerbaarheidsdocument, ondertekend door de persoon die de afvalstoffen aanvaardt.
§ 2. [1 § 2. De afgifte van afvalstoffen aan een inrichting zoals bepaald in artikel 3.5.15, 1° door de afvalstoffenhouder kan gebeuren zonder een traceerbaarheidsdocument.]1
§ 3. [1 § 3. In volgende gevallen kan de afgifte van afvalstoffen gebeuren door, minstens jaarlijks een traceerbaarheidsdocument te bezorgen aan de afvalstoffenhouder:
1. de afgifte van niet gevaarlijke niet huishoudelijke afvalstoffen, met uitzondering van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009, ingezameld bij de eerste afvalproducent;
2. de afgifte van afvalstoffen aan een inrichting zoals bepaald in punt 3° van artikel 3.5.15;
3. in afwijking van punt 1, de afgifte van keukenafval en etensresten van categorie 3 ingezameld bij de eerste afvalproducent]1.
§ 4. De afvalstoffenproducent die afvalstoffen produceert in het kader van zijn professionele activiteit aan een installatie of op de site van een derde geeft een traceerbaarheidsdocument af aan de eigenaar en/of beheerder van de installatie of site waar de afvalstoffen worden geproduceerd, indien hij de verantwoordelijkheid neemt voor het verwijderen van de afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.6, 005; Inwerkingtreding : 08-08-2022>
Afdeling 2. [1 Register en rapport van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-4aee311ab360c9ed2c1f83c9 (cited by lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9)

```text
Art. 1.7.Afvalstoffenregister
§ 1. Het afvalstoffenregister wordt bijgehouden door:
1. de afvalstoffenhouder van ander dan huishoudelijk afval voor de afvalstoffen die hij produceert of bezit;
2. de vervoerder van afvalstoffen voor de afvalstoffen die hij vervoert;
3. de inzamelaar, handelaar en makelaar voor de afvalstoffen die hij inzamelt, verhandelt of makelt;
4. de uitbater van een inzamel- of verwerkingsinrichting voor de afvalstoffen die hij inzamelt en/of verwerkt. Hij houdt eveneens een afvalstoffenregister bij als afvalstoffenhouder,
[2 5. de producent van gerecycleerde granulaten;
6. de eindgebruiker van gerecycleerde granulaten en gronden]2.
§ 2. Het afvalstoffenregister bevat, in voorkomend geval:
1. de traceerbaarheidsdocumenten, en
2. indien de afvalstoffenproducent zijn afvalstoffen zelf verwerkt, informatie over de hoeveelheid, de omschrijving en de code van de afvalstoffenlijst, en
3. het bewijs van het beheer van ander dan huishoudelijk afval zoals vermeld in artikel 23 paragraaf 4 van de ordonnantie afvalstoffen [2 , en]2
[2 4. de documenten die de productie, het beheer en het gebruik van gerecycleerde granulaten met een beoogd gebruik niet in of op de bodem aantoont, en
5. de documenten die de productie, het beheer en het gebruik van gronden en gerecycleerde granulaten met een beoogd gebruik in of op de bodem aantoont.]2
§ 3. Het [2 afvalstoffen- en materialenregister]2 ligt ter inzage op de uitbatingszetel en voor binnenschippers op het schip. Deze bepaling geldt niet voor de uitbater van de uitbatingszetel voor zijn afvalstoffen die hij overbrengt naar een inrichting zoals omschreven in punten 1° en 3° van artikel 3.5.15.
§ 4. Het [2 afvalstoffen- en materialenregister]2 wordt op eenvoudig verzoek aan de overheden die belast zijn met het toezicht voorgelegd.
§ 5. De persoon zoals omschreven [2 in punten 1 tot 3 en 5 en 6]2 van paragraaf 1 voegt op regelmatige wijze de bewijsdocumenten toe aan het [2 afvalstoffen- en materialenregister]2. De uitbater van een inzamel- of verwerkingsinrichting voegt dagelijks de bewijsstukken toe.
[1 § 6. De beheerder van de afvalstoffen controleert de gegevens op de traceerbaarheidsdocumenten.
In geval van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009 brengt de afvalstoffenhouder Leefmilieu Brussel schriftelijk op de hoogte als op de traceerbaarheidsdocumenten de vermeldingen ontbreken die de afvalstoffen beschrijven en die bewijzen dat de afvalstoffen gehanteerd, verzameld, verwerkt of gebruikt zijn.]1
----------
```

### brussels-brudalex-2016 p-08cb072e3683f74841c83075 (context by lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9)

```text
(1)<BESL 2022-06-23/14, art. 1.7, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-waste-ordinance-2012 p-c358db3611002261480a0313 (cited by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 17. Er moet voor gezorgd worden dat het afvalstoffenbeheer geen gevaar oplevert voor de gezondheid van de mens en geen nadelige gevolgen heeft voor het milieu, met name :
1° zonder risico voor water, lucht, bodem, fauna en flora;
2° zonder geluids- of geurhinder te veroorzaken; en tevens
3° zonder schade te berokkenen aan natuur- en landschapsschoon.
```

### brussels-waste-ordinance-2012 p-fd271a235cb26e82f58a86a8 (cited by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 18. § 1. Het is verboden om afvalstoffen achter te laten op een openbare of privéplaats buiten de plaatsen die hiertoe door de bevoegde administratieve overheid voorzien zijn of zonder de bepalingen betreffende het beheer van afvalstoffen na te leven.
§ 2. Onverminderd de toepassing van de ordonnantie van 25 maart 1999, zorgt het Agentschap ambtshalve voor het beheer van achtergelaten afvalstoffen of laat daarvoor zorgen.
```

### brussels-waste-ordinance-2012 p-aca1393f2d7c7b10b479c5bb (context by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 19. § 1. [2 Overeenkomstig de artikelen 6 en 17 maken de afvalstoffen het voorwerp uit van een voorbereiding voor hergebruik, hoogwaardige recycling of andere behandelingen voor nuttige toepassing.]2
§ 2. Elke producent of houder van afvalstoffen is verplicht zijn afval te sorteren in overeenstemming met de vigerende reglementering.
§ 3. [2 De afvalstoffen worden gescheiden ingezameld indien dit noodzakelijk is om het afvalbeheer conform te stellen met artikelen 6, 17, 21 of 22 en indien het de voorbereiding voor hergebruik, recycling of andere behandelingen voor nuttige toepassing vergemakkelijkt of verbetert.
Ze worden niet gemengd met andere afvalstoffen of materialen die andere eigenschappen hebben.]2
§ 4. [2 Onder voorbehoud van paragraaf 3 is de gescheiden inzameling verplicht voor :
1° papier ;
2° karton ;
3° metaal ;
4° plastic ;
5° glas ;
6° gevaarlijke huishoudelijke afvalstoffen ;]2
[3 7° bioafval ;]3
[4 8° textiel.]4
§ 5. De Regering bepaalt de regels voor het afvalbeheer en kan de verplichting inzake gescheiden inzameling uitbreiden naar andere categorieën van afvalstoffen.
[1 § 6. [2 ...]2 onverminderd de paragrafen 3 en 4, kunnen de gemeenten, in voorkomend geval, op hun hele grondgebied of op een deel ervan, de producenten of houders van afvalstoffen verplichten om op het terrein waarvan ze eigenaar zijn, of op de weg, gebruik te maken van individuele harde vuilnisbakken waarin de vuilniszakken bestemd voor de ophaling van [2 bioafval]2 en restafval worden geplaatst rekening houdend met de stedenbouwkundige kenmerken van het grondgebied in kwestie en de mogelijkheden van de producenten of houders van afvalstoffen om die harde vuilnisbakken binnen te zetten.
Het Gewestelijk Agentschap voor Netheid bezorgt de bovenvermelde gemeenten een eensluidend advies over hun reglement ter zake. Indien het Gewestelijk Agentschap voor Netheid geen advies uitbrengt binnen dertig dagen, wordt het advies geacht positief te zijn.
Het Gewestelijk Agentschap voor Netheid stelt een standaardmodel van individuele harde vuilnisbak vast.]1
[2 § 7. De Minister tot wiens bevoegdheid het leefmilieu behoort mag afwijkingen van paragraaf 3 toestaan, mits aan ten minste een van de volgende voorwaarden wordt voldaan :
a) het inzamelen van bepaalde soorten afval is niet van invloed op het potentieel ervan om overeenkomstig artikel 6 voorbereiding voor hergebruik, recycling of andere behandelingen voor nuttige toepassing te ondergaan en levert een output van die handelingen op waarvan de kwaliteit vergelijkbaar is met die welke door middel van gescheiden inzameling wordt bereikt ;
b) gescheiden inzameling levert niet de beste milieuresultaten op als de algehele milieueffecten van het beheer van de desbetreffende afvalstromen in aanmerking worden genomen ;
```

### brussels-waste-ordinance-2012 p-5c1a46ecb80cbec6a735a44f (context by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
3° de producten in kaart te brengen die kritieke grondstoffen bevatten om te voorkomen dat die materialen afval worden ;
4° in voorkomend geval en onverminderd de intellectuele-eigendomsrechten, de beschikbaarheid aan te moedigen van losse onderdelen, handleidingen, technische informatie of andere instrumenten, apparatuur of software die de reparatie en het hergebruik van producten mogelijk maken, zonder afbreuk te doen aan de kwaliteit en veiligheid ervan ;
5° de afvalproductie te verminderen in processen in verband met de industriële productie, de winning van mineralen, de verwerkende industrie en bouw- en sloopwerkzaamheden, rekening houdend met de beste beschikbare technieken ;
6° de productie van levensmiddelenafval in de primaire productie, de verwerking en de industrie, in de detailhandel en de overige distributie van levensmiddelen, in restaurants, catering en huishoudens te verminderen als bijdrage aan de doelstelling van de Verenigde Naties inzake duurzame ontwikkeling om tegen 2030 de hoeveelheid levensmiddelenafval per hoofd van de bevolking wereldwijd op het niveau van de detailhandel en de consument te halveren en het levensmiddelenverlies in de gehele productie- en toeleveringsketen terug te dringen ;
7° voedselschenkingen en andere herverdeling voor menselijke consumptie aan te moedigen, waarbij het menselijk gebruik voorrang heeft op diervoeding en herverwerking tot niet voor de voeding bestemde producten ;
8° de productie van afvalstoffen te verminderen, met name afvalstoffen die niet geschikt zijn voor voorbereiding voor hergebruik of recycling ;
9° vast te stellen welke producten de belangrijkste bronnen van zwerfafval vormen, met name in het natuurlijke en mariene milieu, en nemen passende maatregelen om zwerfafval van die producten te voorkomen en te verminderen. Wanneer deze verplichting uitgevoerd wordt door middel van marktbeperkingen, moeten deze beperkingen evenredig en niet-discriminerend zijn ;
10° ernaar te streven de productie van zwerfvuil in zee een halt toe te roepen als bijdrage aan de doelstelling van de Verenigde Naties inzake duurzame ontwikkeling om mariene verontreiniging van elke soort te voorkomen en aanzienlijk te verminderen ;
11° voorlichtingscampagnes te ontwikkelen en te steunen om de bewustwording inzake afvalpreventie en zwerfafval te bevorderen ;
12° de uitvoering van de afvalpreventiemaatregelen te monitoren en te evalueren door gebruik te maken van passende kwalitatieve en kwantitatieve indicatoren en doelstellingen, met name voor de hoeveelheid afval die wordt geproduceerd ;
13° de uitvoering van de maatregelen ter preventie van levensmiddelenafval te monitoren en te evalueren door de hoeveelheden levensmiddelenafval te meten.]1
----------
(1)<ORD 2021-05-06/01, art. 10, 008; Inwerkingtreding : 22-05-2021>
Afdeling 2. - Bepalingen betreffende het beheer
Onderafdeling 1. - Algemene bepalingen betreffende het beheer
```

### brussels-waste-ordinance-2012 p-cb346d00e59f519d6c0ea120 (context by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 47. § 1. In overeenstemming met de bepalingen van hoofdstuk II van de ordonnantie van 25 maart 1999, worden aan passende periodieke inspecties onderworpen :
1° de producenten van gevaarlijke afvalstoffen en hun inrichtingen;
2° de personen die afvalverwerkingsactiviteiten verrichten en hun inrichtingen;
3° de inzamelaars en hun inrichtingen;
4° de vervoerders en hun inrichtingen;
5° de handelaars en hun inrichtingen;
6° de makelaars en hun inrichtingen;
7° de inrichtingen of de personen die de Regering aanduidt.
§ 2. - De inspecties betreffende inzamelings- en vervoershandelingen hebben met name betrekking op de oorsprong, de aard, de samenstelling, de hoeveelheid en de bestemming van de ingezamelde en vervoerde afvalstoffen.
Afdeling 3. - Strafrechtelijke sancties
```

### brussels-waste-ordinance-2012 p-fd0784c097c61df916454ce6 (cited by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 48.Wordt gestraft [1 met de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, degene die afvalstoffen achterlaat, in overtreding van artikel 18, § 1.
----------
(1)<ORD 2014-05-08/54, art. 142, 003; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
```

### brussels-waste-ordinance-2012 p-d371caaf54272236c597901f (context by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 49.Wordt gestraft[1 met de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, degene die :
1° de afvalstoffen niet beheert in overeenstemming met de artikelen 17, 19 en 20 en hun uitvoeringsmaatregelen;
2° niet zelf overgaat tot de verwerking van de afvalstoffen of niet laat overgaan tot de verwerking van de afvalstoffen door een handelaar, een installatie of een onderneming die afvalverwerkingshandelingen verricht of door een persoon die afvalstoffen inzamelt, in overeenstemming met artikel 23, § 1;
3° de ingezamelde en vervoerde afvalstoffen niet aflevert in overeenstemming met artikel 23, § 2;
4° afgewerkte olie inzamelt, laat inzamelen, verwerkt of laat verwerken op een manier die indruist tegen artikel 33 en zijn uitvoeringsmaatregelen;
5° overgaat tot een illegale overbrenging van afvalstoffen in de zin van artikel 2, § 35, van Verordening (EG) nr. 1013/2006, buiten de hypothese zoals bedoeld in artikel 51, 2° ;
6° [2 de bepalingen van de door de Regering in uitvoering van de artikelen [3 9/1,]3 16, § 1 en § 3, 21, § 2 en § 4, 22, 26, 26/1, 27, 32, 34, 35 en 56, § 1, tweede lid goedgekeurde besluiten overtreedt ;]2
7° [1 ...]1
8° [1 ...]1
[2 9° niet voldoet aan de vereisten van het artikel 9, § 5.]2
[1 Het minimumbedrag van de geldboete wordt verdubbeld ingeval de afvalstoffen gevaarlijke afvalstoffen zijn.]1
----------
(1)<ORD 2014-05-08/54, art. 143, 003; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
(2)<ORD 2021-05-06/01, art. 26, 008; Inwerkingtreding : 22-05-2021>
(3)<ORD 2025-02-13/04, art. 43, 011; Inwerkingtreding : 18-02-2025>
```

### brussels-brudalex-2016 p-ffa04b194e33f2685d9064d1 (context by lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa)

```text
Art. 4.7.14. [1 Inrichting voor de verwerking door desinfectie
§ 1. De inrichting voor verwerking door desinfectie voldoet minimum aan de volgende vereisten:
1. de reductie van het aantal micro-organismen, gemeten door telling van de levensvatbare aerobe bacterieflora, is gelijk aan of hoger dan 5 log10;
2. het monster omvat geen specifieke bacteriële indicatoren zoals enterobacteriën, Staphylococcus aureus, Pseudomonas aeruginosa, en andere indicator micro-organismes als daartoe aanleiding is;
3. indien de wijziging van het uitzicht van de afvalstoffen wordt veroorzaakt door vermaling, heeft minstens 80 % van het verwerkte afval een granulometrie kleiner dan 30 mm.
§ 2. De inrichting voor de verwerking door desinfectie is uitgerust met middelen voor continue controle van het goede procesverloop. Een alarmsysteem meldt alle onregelmatigheden. In het geval van een onregelmatigheid en/of wanneer het resultaat van de verwerking door desinfectie niet gegarandeerd kan worden, wordt de afvalstoffen verwerkt als risicohoudende afvalstoffen van de zorg.
§ 3. In de inrichting voor de verwerking door desinfectie mogen enkel risicohoudende afvalstoffen van de zorg worden gehanteerd die verpakt zijn conform bijlage 18.
§ 4. De verwerking door desinfectie van risicohoudende afvalstoffen van de zorg vindt plaats binnen een termijn die toelaat dat alle gevaar en hinder voor het leefmilieu en de volksgezondheid vermeden wordt.
§ 5. Er wordt een register van verwerking van risicohoudende afvalstoffen van de zorg bijgehouden. Voor elke cyclus van de verwerking door desinfectie vermeldt het:
1. de registratie van gedetailleerde gegevens betreffende de kritieke parameters voor beheersing van de behandeling;
2. het verslag van de vastgestelde technische problemen en de eventueel uitgevoerde herstellingen.
De gegevens worden geregistreerd voor elke cyclus en bijgehouden op zodanige manier dat de exploitant en de bevoegde overheid de werking van de inrichting kunnen controleren. ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 7, 005; Inwerkingtreding : 29-07-2023>
HOOFDSTUK 8. [1 - Gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-988c73ae428f0b4152ed934a (cited by lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa)

```text
Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:
1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;
2. zich niet vermengen met de bodem.
§ 2. De aard van het bindmiddel van de gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 1, worden gebruikt, voorkomt dat de gerecycleerde granulaten zich vermengen met en uitlogen naar de bodem of het grondwater. Het bindmiddel zelf dat wordt gebruikt bij het toepassen van de gerecycleerde granulaten vermengt zich niet met, of loogt niet uit naar de bodem of het grondwater.
§ 3. De gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 2, worden gebruikt, voldoen aan de volgende cumulatieve voorwaarden:
1. ze brengen geen bodem- en grondwaterverontreiniging teweeg in de zin van de ordonnantie bodem;
2. ze komen niet in contact met het afstromend water en het grondwater. De verharding of de afdekking is zo aangebracht dat het water maximaal wegstroomt van het toepassingsgebied;
3. ze zijn duidelijk te onderscheiden van de onderliggende en omringende bodem, zodanig dat ze eenvoudig en afzonderlijk te verwijderen zijn bij het wegvallen van de functie;
4. ze hebben een stabiliserende of dragende functie voor de constructie;
5. ze hebben een functionele toepassing en waarvan de dikte gemotiveerd is in de aanvraag van stedenbouwvergunning, milieuvergunning of, in voorkomend geval, in het typebestek;
6. deze voorwaarden worden vermeld in het typebestek indien aanwezig.
§ 4. Wie beroep wilt doen op een toepassing die niet is opgenomen in paragraaf 2 of 3, dient een schriftelijke aanvraag in bij Leefmilieu Brussel. De aanvraag bevat een gedetailleerde beschrijving van de geplande toepassing van gerecycleerde granulaten en een rechtvaardiging waaruit blijkt dat de toepassing geen bodem- en grondwaterverontreiniging teweegbrengt. Leefmilieu Brussel beschikt over 30 dagen om de aanvraag goed te keuren of te weigeren.
§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:
1. de gerecycleerde granulaten voldoen aan de voorwaarden van afdeling 4 en 5 van dit hoofdstuk;
2. het gebruik functioneel noodzakelijk is voor het verloop van de werf en duidelijk omschreven is in de aanvraag tot stedenbouwkundige vergunning, milieuvergunning of werftoelating;
3. het gebruik beperkt is tot de duur van de werf en voor maximaal drie jaar. Deze termijn is niet hernieuwbaar;
4. de gerecycleerde granulaten op het einde van de werf, en ten laatste drie jaar na hun plaatsing, volledig verwijderd worden.
§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9.
§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1
----------
```

### brussels-brudalex-2016 p-88fa75306343117f24b960be (context by lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Toelatingen voor de productie van gerecycleerde granulaten met behulp van een breker]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-da344e4a8db687faaa2292fa (context by lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587)

```text
1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;
2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan.
§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1
----------
(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>
HOOFDSTUK 7. - Gescheiden inzameling van afvalstoffen andere dan huishoudelijke
```

### brussels-brudalex-2016 p-3e7cb22a324b8c7f6f9c008c (cited by lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587)

```text
Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:
1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;
2. afvalstoffen van papier en karton, droog en proper;
3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;
4. bioafval bestaande uit volgende fracties:
a) biologisch afbreekbaar tuin- en parkafval;
b) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
5. gevaarlijke afvalstoffen;
6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;
7. textielafvalstoffen;
8. metaalafvalstoffen;
9. houtafvalstoffen;
10. afvalstoffen van harde kunststoffen;
11. afvalstoffen van geëxpandeerd polystyreen;
12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;
13. afvalstoffen van plastic spanbanden;
14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;
15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;
16. puin]1.
§ 2. De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering.
```

### brussels-brudalex-2016 p-8a8c23d6a792ded19845b76e (cited by lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587)

```text
§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
§ 4. De houder van afvalstoffen die aan boord van voertuigen, treinen, vliegtuigen en schepen zijn ontstaan, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-8965177a059f3d222a656328 (context by lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587)

```text
Art. 3.7.2.[1 De verschillende afvalstromen bedoeld in artikel 3.7.1 § 1 en ingezameld in het Brussels Hoofdstedelijk Gewest, mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders.]1
----------
(1)<BESL 2024-10-24/16, art. 1.17, 006; Inwerkingtreding : 01-08-2025>
HOOFDSTUK 8. - Verbranding van afvalstoffen
Afdeling 1. - Het energetisch rendement
```

### brussels-brudalex-2016 p-d613bd655a356f87a7effdec (context by lk-cbf53107-b4ef-4191-9720-3f804cecbe3a)

```text
Art. 4.9.13. [1 Ontvangstverklaring
Na de ontvangst van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, maakt de eindgebruiker, of de door hem gelaste aannemer of onderaannemer, binnen een termijn van vijftien dagen, een ontvangstverklaring over aan de grondbeheerorganisatie.
Door middel van deze ontvangstverklaring bevestigt ofwel de eindgebruiker ofwel de aannemer of de door hem gelaste aannemer of onderaannemer, de geleverde hoeveelheden en het beoogde gebruik overeenkomstig de bepalingen van dit hoofdstuk.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-894a6a635a0a14272fb854e2 (cited by lk-cbf53107-b4ef-4191-9720-3f804cecbe3a)

```text
Art. 4.9.14. [1 Grondbeheerrapport
§ 1. Op basis van de aangifte tot gebruik of de ontvangstverklaring levert de geregistreerde grondbeheerorganisatie een grondbeheerrapport af aan de afvalstoffenproducent en de eindgebruiker, of de door hem gelaste aannemer of onderaannemer.
Het grondbeheerrapport bevestigt het beoogde gebruik van de gronden of gerecycleerde granulaten in of op de bodem, en bevestigt dat dit gebruik voldoet aan de voorwaarden vermeld in de goedkeuring van het technisch verslag en de vervoerstoelating.
§ 2. In afwijking van paragraaf 1 wordt geen grondbeheerrapport over gemaakt indien de gronden gebruikt werden in het kader van een door Leefmilieu Brussel toegelaten bodembehandeling.
In dit geval bevestigt de slotverklaring dat dit gebruik voldoet aan de voorwaarden van dit hoofdstuk.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 4. [1 - Grondbeheerorganisatie]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-672298096b2c5ae3b0be74e2 (context by lk-cbf53107-b4ef-4191-9720-3f804cecbe3a)

```text
Art. 4.9.15. [1 § 1. Om in aanmerking te komen voor een registratie als een geregistreerde grondbeheerorganisatie van gerecycleerde granulaten voor het Brussels Hoofdstedelijk Gewest dient de aanvrager een registratie in te dienen.
§ 2. De registratieaanvraag gebeurt met behulp van het formulier dat Leefmilieu Brussel ter beschikking stelt. De minimale inhoud van dit formulier is vastgesteld in bijlage 21 van huidig besluit.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-e4ebcf4fde990015ae578473 (context by lk-d910e98c-efb7-4ce3-bc5a-3b709689d032)

```text
Art. 4.8.30. [1 Rapportering aan Leefmilieu Brussel
De geregistreerde beheerorganisatie bezorgt jaarlijks aan Leefmilieu Brussel, vóór 15 maart van het jaar volgend op het boekjaar, een rapport dat minstens volgende gegevens bevat:
1. de hoeveelheid geproduceerde gerecycleerde granulaten voor een gebruik niet in of op de bodem in het Brussels Hoofdstedelijk Gewest, per breker op basis van de conformiteitsverklaringen en plaats van productie;
2. de hoeveelheid gebruikte gerecycleerde granulaten niet in of op de bodem in het Brussels Hoofdstedelijk Gewest op basis van de ontvangstmeldingen en de toepassingen zoals bepaald in artikel 4.8.1;
3. het jaarverslag van de werking van de geregistreerde beheerorganisatie met inbegrip van het aantal periodieke controles per breker.
De vorm en de modaliteiten van deze rapportering worden bepaald door Leefmilieu Brussel.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
HOOFDSTUK 9. [1 - Gronden en gerecycleerde granulaten gebruikt in of op de bodem]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ab2132c9a6196180a0d2af90 (cited by lk-d910e98c-efb7-4ce3-bc5a-3b709689d032)

```text
Art. 4.9.1. [1 § 1. In dit hoofdstuk zijn de volgende definities van toepassing:
1° "grond": vaste bestanddelen van de bodem, die vrij komen naar aanleiding van ontgravingen of bodembehandeling en waarvan het gehalte aan steenachtige bodemvreemde stoffen niet hoger is dan vijfentwintig massaprocent en waarvan het gehalte aan andere bodemvreemde stoffen niet hoger is dan één massa- en volumeprocent.
Ditzelfde type materiaal dat afkomstig is van een vergund grondbehandelingscentrum, een tijdelijke opslagplaats of een ontginning is inbegrepen in deze definitie;
2° "gebruik in of op de bodem": een toepassing in contact met de bodem, met als doel het opvullen van ontgravingen, het nivelleren, het stabiliseren of het ophogen van terreinen en waarbij de toepassing geen deel uitmaakt van een constructie;
3° "bodemvreemde stoffen": stoffen of afvalstoffen die niet aanwezig zijn in een natuurlijke onverstoorde bodem, waaronder:
- bodemvreemde stenen zoals metselwerkpuin, betonpuin en steenslag;
- bodemvreemd steenachtig materiaal zoals asfaltpuin, freesasfalt, slakken, assen, sintels, glas, tegels, keramiek, kunstleien, cellenbeton, geëxpandeerde klei;
- bodemvreemd niet-steenachtig materiaal zoals plastic, gips, kalk, roofing, bitumen, rubber, isolatiematerialen (zoals piepschuim), metalen (zoals bouten, moeren, schroot), hout (behandeld of onbehandeld), asbestverdacht materiaal, papier, kurk, textiel;
4° "reeds bestaande ophoging": bodemlaag die vóór 20 januari 2005 door de mens werd aangebracht om de topografie aan te passen naar zijn behoeften en die wordt gekenmerkt door een heterogene samenstelling (slib, zand, klei, bakstenen, beton, puin van metselwerk) die soms verontreinigd is door zware metalen en/of polycyclische aromatische koolwaterstoffen (PAK);
5° "werkzone": de zone die vastgesteld is in het kader van eenzelfde project en die bestaat uit een geheel van aaneensluitende percelen met soortgelijke kenmerken. Het betreft kenmerken die een betekenisvol effect op het milieu hebben of een betekenisvol risico voor de volksgezondheid inhouden.
§ 2. Onverminderd artikel 3, 8° van de ordonnantie afvalstoffen wordt in dit hoofdstuk verstaan onder "afvalstoffenhouder", in de aangegeven volgorde:
1. de opdrachtgever van de grondwerken op de plaats van uitgraving, zoals een bouwheer, een projectontwikkelaar, een houder van zakelijke rechten, of;
2. de aannemer verantwoordelijk voor de grondwerken op de plaats van uitgraving, of;
3. de inzamelaar, handelaar of makelaar van afvalstoffen, of;
4. de hiervoor vergunde inzamel- of verwerkingsinrichting van afvalstoffen.
§ 3. Dit hoofdstuk is van toepassing op het gebruik van:
1. gronden;
2. gerecycleerde granulaten die in of op de bodem gebruikt worden, in tegenstelling tot gerecycleerde granulaten behandeld in hoofdstuk 8.
§ 4. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1
----------
```

### brussels-brudalex-2016 p-7bac1a1bcb0ae9756961a79f (cited by lk-d910e98c-efb7-4ce3-bc5a-3b709689d032)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Voorwaarden voor gebruik]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ef5ecd1f1d70991cfc21d3e0 (context by lk-d910e98c-efb7-4ce3-bc5a-3b709689d032)

```text
Art. 4.9.2. [1 § 1. Het is verboden om verschillende partijen gronden of gerecycleerde granulaten met een verschillende milieuhygiënische kwaliteit, of met andere materialen, te mengen met als doel of resultaat voor de gemengde partij een gebruik in aanmerking te laten komen die voor de niet-gemengde partijen niet is toegestaan.
§ 2. Om aan de voorwaarden van dit hoofdstuk te voldoen, kunnen gronden of gerecycleerde granulaten een fysische, chemische of biologische behandeling ondergaan.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-b5301b70fd07695cfff023f8 (cited by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.10. [1 Technisch verslag
§ 1. Het technisch verslag bepaalt de milieuhygiënische kwaliteit van de gronden en de gerecycleerde granulaten met een beoogd gebruik in of op de bodem.
§ 2. Het technisch verslag wordt opgesteld door een bodemverontreinigingsdeskundige volgens de codes van goede praktijken ter beschikking gesteld door Leefmilieu Brussel.
§ 3. Een verslag met betrekking tot het gebruik van gronden, opgesteld overeenkomstig de bepalingen van een ander Belgisch gewest, kan gelijk gesteld worden met een technisch verslag, overeenkomstig de bepalingen van dit besluit, onder de volgende cumulatieve voorwaarden:
1. het is opgesteld door een volgens de ordonnantie bodem erkend bodemverontreinigingsdeskundige;
2. het omvat een evaluatie van de gebruiksvoorwaarden zoals bepaald in artikelen 4.9.4, 4.9.5 et 4.9.6.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-a5b24b84b838b0f9c136b737 (cited by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.11. [1 Uitvoering, kennisgeving en goedkeuring van het technisch verslag
§ 1. Voor het gebruik van gronden of gerecycleerde granulaten in of op de bodem wordt een technisch verslag opgemaakt, behalve in de volgende gevallen:
1. de gronden zijn afkomstig van een perceel dat niet in de inventaris van de bodemtoestand opgenomen is of dat enkel opgenomen is in categorie 1, en waarvan het volume gronden dat op dit perceel uitgegraven wordt minder dan 250 m3 bedraagt, of;
2. de gronden zijn afkomstig van een uitgraving in het kader van een bodembehandeling en ze worden gebruikt volgens de voorwaarden van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel, of volgens de voorwaarden van een behandeling van beperkte duur, overeenkomstig de bepalingen van de ordonnantie bodem, of;
3. de gronden op de openbare weg ter plaatse hergebruikt worden en de werken niet plaatsvinden op een perceel in categorie 0 van de inventaris van de bodemtoestand, of;
4. de gronden zijn afkomstig van een terrein buiten het Brussels Hoofdstedelijk Gewest, het totale volume bedraagt minder dan 250 m3 en er zijn geen aanwijzingen dat ze verontreinigd zijn volgens de voor die gronden geldende criteria.
§ 2. Het opstellen van het technisch verslag is ten laste van de initiële afvalstoffenhouder.
§ 3. Het technisch verslag wordt aan de geregistreerde grondbeheerorganisatie overgemaakt, vóór het gebruik van de grond of de gerecycleerde granulaten.
§ 4. Na ontvangst van het technisch verslag heeft de geregistreerde grondbeheerorganisatie 30 dagen de tijd om:
- ofwel het al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk;
- ofwel aanvullingen op te leggen, binnen een door hen gestelde redelijke termijn. Na ontvangst van de aanvullingen heeft de grondbeheerorganisatie vijftien dagen de tijd om het technisch verslag al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk.
§ 5. In het document van de goedkeuring van het technisch verslag bevestigt de geregistreerde grondbeheerorganisatie, in voorkomend geval, op basis van de conclusies van het technisch verslag, onder welke voorwaarden de gronden of de gerecycleerde granulaten gebruikt kunnen worden.
§ 6. De goedkeuring van het technisch verslag wordt aan de volgende personen ter kennis gebracht:
- de initiële afvalstoffenhouder die de verplichting heeft om het technisch verslag op te stellen;
- de houder van zakelijke rechten van het perceel waarop de gronden zullen worden uitgegraven.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-152c6e95ceb199406b9a64af (context by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.12. [1 Vervoer en vervoerstoelating
§ 1. Voor de uitvoering van grondwerken en voor het vervoer van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, is de opdrachtgever voor het vervoer, zoals bepaald in artikel 3.2.7 § 1 en de vervoerder, ingeschreven bij een geregistreerde grondbeheerorganisatie.
§ 2. Vóór het vervoer van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, bezorgt de opdrachtgever voor het vervoer, een voorafgaande aangifte tot vervoer aan de grondbeheerorganisatie.
§ 3. Vóór het gebruik van gronden op hetzelfde perceel van waar ze ontgraven zijn, bezorgt de afvalstoffenhouder een aangifte tot gebruik aan de grondbeheerorganisatie.
§ 4. Na ontvangst van de voorafgaande aangifte zoals bepaald in paragrafen 2 en 3, maakt de geregistreerde grondbeheerorganisatie binnen een termijn van vijf dagen, aan de aangever het volgende over:
- ofwel een beslissing dat de aangifte onvolledig is en waarin wordt verzocht om ze te vervolledigen. Na de ontvangst van de aanvullingen herbegint de procedure overeenkomstig de huidige paragraaf;
- ofwel een beslissing die zich verzet tegen het vervoer en het gebruik van grond of de gerecycleerde granulaten, wegens niet-naleving van de voorwaarden van dit hoofdstuk;
- ofwel een vervoerstoelating of een gebruikstoelating.
§ 5. De vervoerstoelating bevestigt het beoogde gebruik en staat toe dat de gronden of de gerecycleerde granulaten verplaatst worden naar een voorziene plaats van opslag, behandeling of gebruik.
§ 6. De opdrachtgever voor het vervoer maakt binnen een termijn van vijf dagen na elk transport, de traceerbaarheidsdocumenten over aan de grondbeheerorganisatie.
§ 7. Enkel partijen gronden of gerecycleerde granulaten van dezelfde milieuhygiënische kwaliteit mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders teneinde fysicochemische kruisverontreinigingen te voorkomen.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-fa10355aaf03d15f5a1fce5f (context by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.9. [1 De afvalstoffenhouder en de eindgebruiker nemen in de aanbestedingsdocumenten, de prijsvraag of de contractuele documenten, clausules op die waarborgen dat de regels met betrekking tot de bepalingen van dit hoofdstuk, toegepast worden.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 2. [1 - Administratieve procedure]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

